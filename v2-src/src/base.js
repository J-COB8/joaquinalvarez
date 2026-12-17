// Render, posproceso, materiales compartidos y utilidades.
import * as THREE from 'three';

export const movil = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const paso = (x, a, b) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mezcla = (a, b, t) => a + (b - a) * t;
export const rgb = (hex) => { const c = new THREE.Color(hex); return { r: c.r, g: c.g, b: c.b }; };
export function azar(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

const manager = new THREE.LoadingManager();
export { manager };
const texLoader = new THREE.TextureLoader(manager);
export function textura(url, { rep = false, srgb = true } = {}) {
  const t = texLoader.load(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export function lienzo(w, h, pintar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.pintar = () => { const x = c.getContext('2d'); x.clearRect(0, 0, w, h); x.save(); pintar(x, w, h); x.restore(); t.needsUpdate = true; };
  t.pintar();
  return t;
}

// ---- Ambiente de estudio propio: dos cajas de luz y un techo suave ----
export function ambiente(renderer) {
  const s = new THREE.Scene();
  const panel = (w, h, i, p, tono = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tono).multiplyScalar(i), side: 2 }));
    m.position.set(...p); m.lookAt(0, 0, 0); s.add(m);
  };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), new THREE.MeshBasicMaterial({ color: 0x6e6a66, side: 1 })));
  panel(9, 9, 5, [0, 9, 0]); panel(3, 9, 9, [-9, 3, 4], 0xfff1dd); panel(2, 8, 6, [9, 2, -3], 0xdfeaff); panel(10, 2, 2.2, [0, 1, 10]);
  const g = new THREE.PMREMGenerator(renderer); const t = g.fromScene(s, 0.03).texture; g.dispose();
  return t;
}

const QUAD = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';

export class Pantalla {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    r.setClearColor(0, 0); r.autoClear = true;
    this.maxDpr = Math.min(devicePixelRatio || 1, movil ? 1.6 : 2); this.escala = 1;
    const op = { type: THREE.HalfFloatType, depthBuffer: true };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...op, samples: movil ? 2 : 4 });
    this.a = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.b = this.a.clone();
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.esc = new THREE.Scene(); this.esc.add(this.quad);
    const mat = (fs, u) => new THREE.ShaderMaterial({ vertexShader: QUAD, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
    this.mBrillo = mat(`uniform sampler2D t; varying vec2 v; void main(){ vec4 c=texture2D(t,v); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(min(c.rgb,vec3(12.))*smoothstep(1.,2.2,l),1.); }`, { t: { value: null } });
    this.mBlur = mat(`uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb*.2; for(int i=1;i<7;i++){ float f=float(i); float w=.2*exp(-f*f*.085); c+=(texture2D(t,v+d*f).rgb+texture2D(t,v-d*f).rgb)*w; } gl_FragColor=vec4(c*.42,1.); }`, { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.mFin = mat(`
      uniform sampler2D t, g; uniform vec3 arr, aba, luz; uniform vec4 hz; uniform vec3 foco; uniform float asp, tiempo, vin; varying vec2 v;
      vec3 neutral(vec3 c){ float s=.76; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float d=1.-s; float n=1.-d*d/(p+d-s); c*=n/p; return mix(c,vec3(n),1.-1./(.15*(p-n)+1.)); }
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){
        vec4 c=texture2D(t,v); float a=clamp(c.a,0.,1.);
        vec3 f=mix(aba,arr,smoothstep(hz.x-hz.y,hz.x+hz.y,v.y));
        vec2 q=(v-foco.xy)*vec2(asp,1.); f+=luz*foco.z*exp(-dot(q,q)*2.6);
        vec3 col=neutral(c.rgb/max(a,.001))*a+f*(1.-a);
        col+=texture2D(g,v).rgb*.55;
        vec2 e=v-.5; col*=1.-vin*dot(e,e)*1.1;
        col=mix(col*12.92,1.055*pow(max(col,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,col));
        col+=(h(gl_FragCoord.xy+fract(tiempo)*911.)-.5)*.022;
        gl_FragColor=vec4(col,1.);
      }`, {
      t: { value: this.rt.texture }, g: { value: this.a.texture }, arr: { value: new THREE.Color() }, aba: { value: new THREE.Color() }, luz: { value: new THREE.Color() },
      hz: { value: new THREE.Vector4(.5, .5, 0, 0) }, foco: { value: new THREE.Vector3(.5, .5, 0) }, asp: { value: 1 }, tiempo: { value: 0 }, vin: { value: .3 } });
  }
  medir(w, h) {
    this.w = w; this.h = h; const d = this.maxDpr * this.escala;
    this.r.setPixelRatio(d); this.r.setSize(w, h, false);
    const W = Math.round(w * d), H = Math.round(h * d);
    this.rt.setSize(W, H); this.a.setSize(W >> 2, H >> 2); this.b.setSize(W >> 2, H >> 2);
    this.mFin.uniforms.asp.value = w / h;
  }
  pase(m, destino) { this.quad.material = m; this.r.setRenderTarget(destino); this.r.render(this.esc, this.cam); }
  pintar(escena, camara) {
    const { r, rt, a, b } = this;
    r.setRenderTarget(rt); r.render(escena, camara);
    r.shadowMap.autoUpdate = false;
    this.mBrillo.uniforms.t.value = rt.texture; this.pase(this.mBrillo, a);
    for (const k of [1, 2.4]) {
      this.mBlur.uniforms.t.value = a.texture; this.mBlur.uniforms.d.value.set(k / a.width, 0); this.pase(this.mBlur, b);
      this.mBlur.uniforms.t.value = b.texture; this.mBlur.uniforms.d.value.set(0, k / a.height); this.pase(this.mBlur, a);
    }
    this.pase(this.mFin, null);
    r.shadowMap.autoUpdate = true;
  }
}
