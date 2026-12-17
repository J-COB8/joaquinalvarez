// Los mundos por los que pasa la caja. Cada uno es un grupo en el origen.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { movil, manager, azar, paso, mezcla, clamp, lienzo, textura } from './base.js';

const glb = new GLTFLoader(manager);
const RUIDO = `
  float hh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }`;

// ---------- Capítulo 1: el Río Bravo, río arriba ----------
export const LARGO = 80;
const curva = (z) => 1.5 * Math.sin(z / LARGO * Math.PI * 4) + .7 * Math.sin(z / LARGO * Math.PI * 10 + 1);
export class Rio extends THREE.Group {
  constructor() {
    super(); const r = azar(11);
    this.tierra = new THREE.Group(); this.add(this.tierra);
    // ruido periódico en z para que el río no tenga costura
    const fases = Array.from({ length: 18 }, () => [r() * 6.28, r() * 6.28, (r() - .5) * 3, Math.ceil(r() * 26)]);
    const ruido = (x, z) => { let s = 0; for (const [a, b, kx, kz] of fases) s += Math.sin(z / LARGO * 6.2832 * kz + a) * Math.cos(x * kx + b) / Math.sqrt(kz + 2); return s * .34; };
    const alto = this.alto = (x, z) => {
      const d = Math.abs(x - curva(z)) - 2.1 - .35 * ruido(z * .3, z);
      return -.45 + paso(d, -.5, .7) * .62 + paso(d, .6, 7) * 1.1 + ruido(x, z) * .22 * paso(d, 0, 2) + paso(Math.abs(x), 9, 26) * 2.4 * (1 + .5 * ruido(x * .4, z));
    };
    const g = new THREE.PlaneGeometry(64, LARGO * 2, movil ? 110 : 180, movil ? 200 : 340); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), arena = new THREE.Color('#b98a58'), seco = new THREE.Color('#7c7440'), lodo = new THREE.Color('#4a3524');
    for (let i = 0; i < p.count; i++) {
      // más vértices cerca del agua
      let x = p.getX(i) / 32; x = Math.sign(x) * Math.pow(Math.abs(x), 1.7) * 32; const z = p.getZ(i), y = alto(x, z); p.setXYZ(i, x, y, z);
      const n = ruido(x * 2.3, z) + (r() - .5) * .35;
      c.copy(arena).lerp(seco, clamp(.45 + n + y * .22)).lerp(lodo, 1 - paso(y, -.12, .16)); col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const suelo = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: .5 })); suelo.receiveShadow = true; this.tierra.add(suelo);
    // carrizo: lo que de verdad crece en la orilla
    this.uT = { value: 0 };
    const hojas = []; for (let k = 0; k < 7; k++) {
      const b = new THREE.PlaneGeometry(.035, 1, 1, 4); b.translate(0, .5, 0); const q = b.attributes.position, cl = new Float32Array(q.count * 3), lean = .12 + r() * .38;
      for (let i = 0; i < q.count; i++) { const y = q.getY(i); q.setX(i, q.getX(i) * (1 - y * .9)); q.setZ(i, lean * y * y); cl.set([.45 + y * .6, .45 + y * .6, .4 + y * .4], i * 3); }
      b.setAttribute('color', new THREE.BufferAttribute(cl, 3)); b.scale(1, .6 + r() * .6, 1); b.rotateY(k * 2.4 + r()); b.translate((r() - .5) * .2, 0, (r() - .5) * .2); hojas.push(b);
    }
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: 2, roughness: .85, envMapIntensity: .5 });
    mat.onBeforeCompile = (s) => { s.uniforms.uT = this.uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float fs=instanceMatrix[3][0]*.6+instanceMatrix[3][2]*.8; vec4 raizW=modelMatrix*vec4(instanceMatrix[3].xyz,1.); transformed*=smoothstep(2.6,4.6,distance(raizW.xz,cameraPosition.xz)); transformed.x+=sin(uT*1.3+fs)*.09*position.y*position.y; transformed.z+=cos(uT*1.05+fs)*.06*position.y*position.y;`); };
    const N = movil ? 1500 : 3600, reeds = new THREE.InstancedMesh(mergeGeometries(hojas), mat, N), o = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const z = (r() - .5) * LARGO * 2, lado = r() < .5 ? -1 : 1, x = curva(z) + lado * (2.0 + Math.pow(r(), 2.2) * 5.5), y = alto(x, z), zm = ((z % LARGO) + LARGO) % LARGO, libre = (Math.abs(zm - (LARGO - 12)) < 4 || Math.abs(zm - 12) < 4) && Math.abs(x - curva(z)) > 2.2 || (Math.abs(zm - (LARGO - 60)) < 8 && x < curva(z) - 1.9);
      o.position.set(x, y - .04 - (libre ? 5 : 0), z); o.rotation.y = r() * 6.28; o.scale.setScalar((.45 + r() * .75) * (y < -.2 ? .3 : 1)); o.updateMatrix(); reeds.setMatrixAt(i, o.matrix);
      reeds.setColorAt(i, c.set(r() < .3 ? '#b59a52' : '#6f8440').multiplyScalar(.7 + r() * .6));
    }
    reeds.frustumCulled = false; this.tierra.add(reeds);
    // agua
    this.u = { t: this.uT, off: { value: 0 }, cielo: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: new THREE.Vector3(-.35, .16, -1).normalize() }, solC: { value: new THREE.Color('#ffb164') }, caja: { value: new THREE.Vector2() }, deriva: { value: 0 } };
    const agua = new THREE.Mesh(new THREE.PlaneGeometry(60, 120).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: this.u,
      vertexShader: 'varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }',
      fragmentShader: `uniform float t,off; uniform vec3 cielo,hor,sol,solC; uniform vec2 caja; varying vec3 w; ${RUIDO}
        float olas(vec2 p){ return vn(p*vec2(1.3,.8)+vec2(t*.18,-t*.5))*.55+vn(p*vec2(3.1,2.1)+vec2(-t*.3,-t*.8))*.28+vn(p*7.3+vec2(t*.5,-t*1.3))*.12; }
        void main(){ vec2 p=w.xz-vec2(0.,off); float e=.03; float a=olas(p); vec2 d=vec2(olas(p+vec2(e,0.))-a, olas(p+vec2(0.,e))-a)/e;
          vec2 q=w.xz-caja; float rr=length(q*vec2(1.,.85)); float estela=sin(rr*11.-t*4.)*exp(-rr*1.15)*smoothstep(.6,1.1,rr); d+=normalize(q+.001)*estela*.5;
          float lejos=length(w-cameraPosition); float k=1./(1.+lejos*.07);
          vec3 n=normalize(vec3(-d.x*.17*k,1.,-d.y*.17*k)), V=normalize(cameraPosition-w), R=reflect(-V,n);
          float F=.04+.96*pow(1.-max(dot(n,V),0.),4.2);
          vec3 refl=mix(hor,cielo,smoothstep(.02,.55,R.y)); float s=max(dot(R,sol),0.); refl+=solC*(pow(s,900.)*26.+pow(s,60.)*.9);
          vec3 c=mix(vec3(.020,.052,.045),refl,clamp(F+.06,0.,1.));
          float cs=smoothstep(1.35,.55,length(max(abs(q)-vec2(.45,.3),0.))+.45); c*=1.-.72*cs; c+=vec3(.5,.42,.33)*pow(max(estela,0.),2.)*.7;
          c=mix(c,hor,smoothstep(16.,42.,lejos)); gl_FragColor=vec4(c,1.); }` }));
    agua.position.y = -.13; this.add(agua); this.agua = agua;
    // los nombres, pintados en la tierra de cada orilla
    const letrero = (txt, x, z) => { const t = lienzo(1024, 256, (c, w, h) => { c.fillStyle = '#fff3dc'; c.font = '900 expanded 210px Archivo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 10, w - 20); });
      const g = new THREE.PlaneGeometry(6.4, 1.6, 40, 10).rotateX(-Math.PI / 2).rotateY(x < 0 ? Math.PI / 2 : -Math.PI / 2); const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, alto(q.getX(i) + x, q.getZ(i) + z) + .07);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 })); m.position.set(x, 0, z); this.tierra.add(m); };
    for (const z of [-12, -12 - LARGO, 12]) { letrero('MÉXICO', curva(z) - 4.2, z); letrero('TEXAS', curva(z) + 4.2, z); }
    glb.load('/v2/3d/acuna.glb', (o) => { const m = this.letras = o.scene; m.traverse((x) => { if (x.isMesh) { x.material = new THREE.MeshStandardMaterial({ color: '#c9ccd0', metalness: .75, roughness: .38 }); x.castShadow = x.receiveShadow = true; } });
      const b = new THREE.Box3().setFromObject(m), s = 5.4 / (b.max.x - b.min.x); m.scale.setScalar(s); m.rotation.y = .42; this.add(m); });
  }
  mover(off, t, caja) {
    this.uT.value = t; this.u.off.value = off + t * .25; const o = ((off % LARGO) + LARGO) % LARGO;
    const cx = curva(-o); this.tierra.position.set(-cx, 0, o); this.u.caja.value.set(caja.x, caja.z); this.centro = cx;
    if (this.letras) { const z = -64 + off; this.letras.position.set(curva(-64) - 4.3 - cx, this.alto(curva(-64) - 4.3, -64) - .1, z); this.letras.visible = z > -45 && z < 12; }
  }
}

// ---------- Capítulo 2: 1,400 botellas y 14 árboles ----------
export const BOTELLAS = 1400;
export class Parque extends THREE.Group {
  constructor() {
    super(); const r = azar(5), seg = movil ? 7 : 11;
    const pts = [[0, 0], [.1, 0], [.112, .02], [.112, .16], [.1, .19], [.112, .22], [.112, .4], [.09, .5], [.04, .58], [.036, .62]].map((a) => new THREE.Vector2(...a));
    const cuerpo = new THREE.LatheGeometry(pts, seg), tapa = new THREE.CylinderGeometry(.044, .044, .05, seg).translate(0, .635, 0), etq = new THREE.CylinderGeometry(.1145, .1145, .13, seg, 1, true).translate(0, .31, 0);
    const marca = (g, v) => { g.deleteAttribute('uv'); g.setAttribute('parte', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(v), 1)); return g; };
    const base = mergeGeometries([marca(cuerpo.index ? cuerpo : cuerpo, 0), marca(tapa, 1), marca(etq, 2)]); base.translate(0, -.3, 0);
    const g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
    const pos = new Float32Array(BOTELLAS * 3), qu = new Float32Array(BOTELLAS * 4), az = new Float32Array(BOTELLAS * 4), celdas = {}, q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < BOTELLAS; i++) {
      let x, z, k, n, v = 0; do { const a = r() * 6.283, R = 1.15 + Math.pow(r(), .75) * 4.6; x = Math.cos(a) * R * 1.25; z = Math.sin(a) * R; k = Math.round(x / .42) + ',' + Math.round(z / .42); n = (celdas[k] || 0) + 1; } while (n > 4 + 3 * Math.max(0, 1 - Math.hypot(x, z) / 3) && ++v < 30); celdas[k] = n;
      pos.set([x, .11 + (n - 1) * .115, z], i * 3); e.set(Math.PI / 2 + (r() - .5) * .5 * Math.min(1, n * .5), r() * 6.283, (r() - .5) * .4, 'YXZ'); q.setFromEuler(e); qu.set([q.x, q.y, q.z, q.w], i * 4);
      az.set([clamp((n - 1) * .13 + r() * .45, 0, .9), r(), r(), r()], i * 4);
    }
    g.setAttribute('iP', new THREE.InstancedBufferAttribute(pos, 3)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(qu, 4)); g.setAttribute('iA', new THREE.InstancedBufferAttribute(az, 4)); g.instanceCount = BOTELLAS;
    this.u = { cae: { value: 0 }, entra: { value: 0 }, sol: { value: new THREE.Vector3(.5, .8, .35).normalize() } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, side: 2,
      vertexShader: `attribute float parte; attribute vec3 iP; attribute vec4 iQ, iA; uniform float cae, entra; varying vec3 n, vw; varying float vp, vr, vy;
        vec3 rot(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
        void main(){ float f=clamp((cae*1.12-iA.x)/.16,0.,1.); float g=f*f; float reb=sin(clamp((f-.0)/1.,0.,1.)*3.1416)*.0;
          float s=clamp((entra*1.35-iA.y*.35-(1.-iA.x)*.0)/1.,0.,1.); s=s*s*(3.-2.*s);
          vec3 v=rot(iQ,position); float an=(1.-g)*(6.+iA.z*8.)+s*9.*(iA.z-.3); float c=cos(an), se=sin(an); v.xy=mat2(c,-se,se,c)*v.xy; vec3 no=rot(iQ,normal); no.xy=mat2(c,-se,se,c)*no.xy;
          vec3 p=iP+vec3(0.,(1.-g)*(8.+iA.w*4.),0.)+vec3(iA.z-.5,0.,iA.w-.5)*(1.-g)*1.2;
          float ang=s*(2.2+iA.z*2.); vec2 xz=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*p.xz*(1.-s); p=vec3(xz.x,mix(p.y,.35,s)+sin(s*3.1416)*(.9+iA.w*.8),xz.y);
          float esc=(1.-smoothstep(.82,1.,s))*step(.001,f); vec4 w=modelMatrix*vec4(p+v*esc,1.); n=no; vw=w.xyz; vp=parte; vr=iA.z; vy=position.y; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `uniform vec3 sol; varying vec3 n, vw; varying float vp, vr, vy;
        void main(){ vec3 N=normalize(n), V=normalize(cameraPosition-vw); if(dot(N,V)<0.) N=-N; float f=pow(1.-dot(N,V),2.2); vec3 R=reflect(-V,N); float s=pow(max(dot(R,sol),0.),50.), cielo=smoothstep(-.2,.9,R.y), ao=smoothstep(-.05,.6,vw.y)*.45+.55;
          vec3 tinte=vr<.18?vec3(.10,.42,.22):vr<.3?vec3(.22,.42,.60):vec3(.62,.72,.74); vec3 c=tinte*(.35+.55*cielo)+vec3(.9)*f*cielo*.7; float a=.34+.6*f;
          if(vp>.5){ vec3 k=vr<.35?vec3(.62,.03,.04):vr<.6?vec3(.02,.12,.5):vr<.8?vec3(.85,.85,.82):vec3(.02,.34,.14); c=k*(.3+.8*max(dot(N,sol),0.)+.25*cielo); a=1.; }
          gl_FragColor=vec4(c*ao+s*1.6,min(1.,a+s)); }` })); m.frustumCulled = false; m.renderOrder = 2; this.add(m); this.botellas = m;
    // árboles como los de la foto: tronco delgado, bolsa negra de vivero
    this.uH = { value: 0 }; this.arboles = [];
    const madera = new THREE.MeshStandardMaterial({ color: '#6b5138', roughness: 1 }), bolsa = new THREE.MeshStandardMaterial({ color: '#141416', roughness: .42 }), tierra = new THREE.MeshStandardMaterial({ color: '#4b3422', roughness: 1 });
    const verde = new THREE.MeshStandardMaterial({ vertexColors: true, side: 2, roughness: .7 });
    verde.onBeforeCompile = (s) => { s.uniforms.uH = this.uH; s.uniforms.uT = this.uT = { value: 0 }; s.vertexShader = 'attribute vec3 cen; uniform float uH,uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `float k=smoothstep(0.,1.,uH*1.6-cen.y*.25); vec3 transformed=cen+(position-cen)*k; transformed.x+=sin(uT*1.2+cen.y*2.+cen.z*3.)*.02*cen.y;`); };
    const variante = () => {
      const tubos = [], hs = [], alto = 2.1 + r() * .8, tronco = new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map((k) => new THREE.Vector3((r() - .5) * .1 * k, alto * k / 4, (r() - .5) * .1 * k))); tubos.push(new THREE.TubeGeometry(tronco, 12, .026, 6));
      const ramas = [tronco]; for (let k = 0; k < 8; k++) { const t = .38 + k * .075, o = tronco.getPoint(t), a = k * 2.4 + r(), l = .75 - t * .35; const b = new THREE.CatmullRomCurve3([o, o.clone().add(new THREE.Vector3(Math.cos(a) * l * .5, l * .45, Math.sin(a) * l * .5)), o.clone().add(new THREE.Vector3(Math.cos(a) * l * .75, l * 1.05, Math.sin(a) * l * .75))]); ramas.push(b); tubos.push(new THREE.TubeGeometry(b, 6, .011, 5)); }
      const col = new THREE.Color();
      for (let k = 0; k < 330; k++) { const b = ramas[1 + Math.floor(r() * 8)], o = b.getPoint(.25 + r() * .75).add(new THREE.Vector3(r() - .5, r() - .5, r() - .5).multiplyScalar(.24)), g = new THREE.PlaneGeometry(.085, .19, 1, 2); const q = g.attributes.position; q.setX(0, 0); q.setX(1, 0); q.setX(4, 0); q.setX(5, 0); g.rotateX(r() * 6); g.rotateY(r() * 6); g.rotateZ(r() * 6); g.translate(o.x, o.y, o.z); col.set(r() < .25 ? '#a7b545' : '#4f8a2c').multiplyScalar(.7 + r() * .6); const cc = [], ce = []; for (let i = 0; i < 6; i++) { cc.push(col.r, col.g, col.b); ce.push(o.x, o.y, o.z); } g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setAttribute('cen', new THREE.Float32BufferAttribute(ce, 3)); hs.push(g); }
      return [mergeGeometries(tubos), mergeGeometries(hs)];
    };
    const vs = [variante(), variante(), variante()], gB = new THREE.CylinderGeometry(.2, .17, .38, 18, 3).translate(0, .19, 0), gT = new THREE.CircleGeometry(.19, 18).rotateX(-Math.PI / 2).translate(0, .375, 0);
    { const q = gB.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + .05 * Math.sin(a * 7) * (q.getY(i) / .38); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k); } gB.computeVertexNormals(); }
    for (let i = 0; i < 14; i++) { const alto = innerWidth / innerHeight < .9, col = alto ? 5 : 14, fila = alto ? Math.floor(i / 5) : i % 2, tx = alto ? ((i % 5) - 2 + (fila % 2) * .5 - (fila === 2 ? -.0 : 0)) * 1.0 : (i - 6.5) * .78, tz = -1.5 - fila * 1.15, t = new THREE.Group(), [gt, gh] = vs[i % 3]; const tr = new THREE.Mesh(gt, madera), ho = new THREE.Mesh(gh, verde), bo = new THREE.Mesh(gB, bolsa), ti = new THREE.Mesh(gT, tierra); tr.position.y = ho.position.y = .36; for (const x of [tr, ho, bo]) x.castShadow = true; bo.receiveShadow = ti.receiveShadow = true; t.add(tr, ho, bo, ti); t.position.set(tx, 0, tz); t.rotation.y = r() * 6.28; this.add(t); this.arboles.push(t); }
  }
  mover(cae, entra, crece, t) {
    this.u.cae.value = cae; this.u.entra.value = entra; this.botellas.visible = cae > 0 && entra < .999; this.uH.value = paso(crece, .3, 1); if (this.uT) this.uT.value = t;
    this.arboles.forEach((a, i) => { const k = clamp((crece * 1.9 - i * .06) / 1), e = 1 - Math.pow(1 - k, 3) * Math.cos(k * 7); a.visible = k > 0; a.scale.setScalar(Math.max(.001, e)); });
  }
}

// ---------- Capítulos 3 y 4: el teléfono y las vistas ----------
const formaTel = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
export function video(src) { const v = document.createElement('video'); Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: 'auto', crossOrigin: 'anonymous' }); v.setAttribute('playsinline', ''); const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; return { v, t }; }
let gTel;
export class Telefono extends THREE.Group {
  constructor(texA, texB) {
    super(); const w = .78, h = 1.62;
    gTel ||= (() => { const g = new THREE.ExtrudeGeometry(formaTel(w - .03, h - .03, .12), { depth: .05, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 5, curveSegments: 14 }); g.translate(0, 0, -.025); return g; })();
    const c = new THREE.Mesh(gTel, new THREE.MeshStandardMaterial({ color: '#6a6a72', metalness: .9, roughness: .32 })); c.castShadow = true; this.add(c);
    this.u = { a: { value: texA }, b: { value: texB || texA }, k: { value: 0 }, luz: { value: 1 }, ra: { value: .466 }, rb: { value: .5625 } };
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w - .045, h - .045), new THREE.ShaderMaterial({ uniforms: this.u, transparent: true,
      vertexShader: 'varying vec2 v; varying vec3 n, e; void main(){ v=uv; n=normalMatrix*normal; vec4 q=modelViewMatrix*vec4(position,1.); e=-q.xyz; gl_Position=projectionMatrix*q; }',
      fragmentShader: `uniform sampler2D a,b; uniform float k,luz,ra,rb; varying vec2 v; varying vec3 n,e; const float R=.4667;
        vec2 cub(vec2 u,float r){ return r>R? vec2((u.x-.5)*R/r+.5,u.y) : vec2(u.x,(u.y-.5)*r/R+.5); }
        void main(){ vec2 p=(v-.5)*vec2(.735,1.575); vec2 q=abs(p)-vec2(.735,1.575)*.5+.105; float d=length(max(q,0.))-.105; if(d>0.) discard;
          vec3 c=mix(texture2D(a,cub(v,ra)).rgb,texture2D(b,cub(v,rb)).rgb,k)*luz; float f=pow(1.-abs(dot(normalize(n),normalize(e))),3.); c+=vec3(.5,.55,.62)*f*.35+vec3(.016,.017,.021); c*=smoothstep(0.,-.012,d);
          gl_FragColor=vec4(c,1.); }` })); p.position.z = .0445; this.add(p);
  }
}

export const PUNTOS = movil ? 55000 : 110000;   // 1 punto = 20 o 10 vistas → 1.1 millones
export class Vistas extends THREE.Points {
  constructor() {
    const r = azar(3), p = new Float32Array(PUNTOS * 3), s = new Float32Array(PUNTOS * 2);
    for (let i = 0; i < PUNTOS; i++) { const R = 1.1 + Math.pow(i / PUNTOS, .62) * 34, a = i * 2.39996 + (r() - .5) * .5; p.set([Math.cos(a) * R, 0, Math.sin(a) * R], i * 3); s.set([i / PUNTOS, r()], i * 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 2));
    const u = { t: { value: 0 }, k: { value: 0 }, px: { value: 1 }, al: { value: 1 } };
    super(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec2 s; uniform float t,k,px,al; varying float b; varying vec3 c; void main(){ vec3 p=position; float R=length(p.xz); float on=smoothstep(s.x-.004,s.x+.0005,k);
        float o=sin(R*.75-t*1.5)*.5+sin(p.x*.4+t*.6)*.35+sin(p.z*.33-t*.45)*.35; p.y=o*smoothstep(1.5,9.,R)*.75+R*R*.0035+s.y*.12+(1.-on)*-.4; p.xz+=vec2(sin(t+s.y*60.),cos(t*.9+s.y*40.))*.04;
        vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float tw=.55+.45*sin(t*(1.+s.y*3.)+s.y*99.); float frente=exp(-abs(s.x-k)*60.)*step(.004,k)*step(k,.995);
        b=on*al*tw*(1.+frente*3.)*smoothstep(44.,14.,-q.z)*(R<1.75?.5:1.); c=mix(vec3(1.,.83,.32),vec3(.55,.70,1.),smoothstep(.45,1.,s.y)*.8); gl_PointSize=px*(.022+.02*s.y)*(1.+frente)/-q.z; gl_PointSize=max(gl_PointSize,1.1); }`,
      fragmentShader: 'varying float b; varying vec3 c; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c*1.25,smoothstep(.5,.1,d)*b); }' }));
    this.u = u; this.frustumCulled = false;
  }
}

// ---------- Capítulo 5: la banda del aeropuerto ----------
export class Banda extends THREE.Group {
  constructor() {
    super();
    const hule = new THREE.MeshStandardMaterial({ color: '#1d1e21', roughness: .62 }), metal = new THREE.MeshStandardMaterial({ color: '#b9bec4', metalness: .9, roughness: .32 });
    this.n = 44; this.placas = new THREE.InstancedMesh(new RoundedBoxGeometry(.47, .05, 2.1, 2, .014), hule, this.n); this.placas.receiveShadow = true; this.add(this.placas); this.o = new THREE.Object3D();
    for (const z of [-1.2, 1.2]) { const b = new THREE.Mesh(new RoundedBoxGeometry(24, .2, .2, 3, .05), metal); b.position.set(0, -.02, z); b.receiveShadow = b.castShadow = true; this.add(b); const f = new THREE.Mesh(new THREE.BoxGeometry(24, 1.3, .06), new THREE.MeshStandardMaterial({ color: '#8d949b', metalness: .6, roughness: .5 })); f.position.set(0, -.76, z); this.add(f); }
    // la ventana es su foto real en el aeropuerto
    const t = textura('/v2/img/fotos/ch05-aeropuerto.webp');
    this.foto = new THREE.Mesh(new THREE.PlaneGeometry(13, 13 * 657 / 950), new THREE.ShaderMaterial({ uniforms: { m: { value: t } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D m; varying vec2 v; void main(){ vec3 c=texture2D(m,v).rgb; c=c*c*.35+c*.5; gl_FragColor=vec4(c*mix(.05,1.,smoothstep(.12,.44,v.x)),1.); }' })); this.foto.position.set(0, 2.5, -6); this.add(this.foto);
  }
  mover(x) { for (let i = 0; i < this.n; i++) { const q = ((x + i * .5) % 22 + 22) % 22 - 11; this.o.position.set(q, -.025, 0); this.o.updateMatrix(); this.placas.setMatrixAt(i, this.o.matrix); } this.placas.instanceMatrix.needsUpdate = true; }
}

// ---------- Capítulo 6: Berri, con su empaque real ----------
export class Berri extends THREE.Group {
  constructor() {
    super(); const r = azar(21);
    glb.load('/v2/3d/berri.glb', (o) => { const m = o.scene, b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3()), s = 1.15 / (b.max.y - b.min.y); m.scale.setScalar(s); m.position.copy(c).multiplyScalar(-s); this.bolsa = new THREE.Group(); this.bolsa.add(m); m.traverse((x) => { if (x.isMesh) { x.castShadow = true; x.material.roughness = Math.min(x.material.roughness, .5); } }); this.add(this.bolsa); });
    const g = new THREE.IcosahedronGeometry(.17, movil ? 10 : 18), p = g.attributes.position, v = new THREE.Vector3(), cen = []; for (let i = 0; i < 46; i++) { const y = 1 - 2 * (i + .5) / 46, a = i * 2.39996, R = Math.sqrt(1 - y * y); cen.push(new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R)); }
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let m = -1; for (const c of cen) m = Math.max(m, v.dot(c)); const bulto = Math.sqrt(Math.max(0, 1 - Math.pow((1 - m) / .052, 2))) * .075; v.multiplyScalar(.17 * (.93 + bulto + .012 * Math.sin(v.x * 9) * Math.cos(v.z * 8))); p.setXYZ(i, v.x, v.y * 1.06, v.z); }
    g.computeVertexNormals();
    const choc = new THREE.MeshPhysicalMaterial({ color: '#3a1a10', roughness: .38, clearcoat: .45, clearcoatRoughness: .3 });
    this.frutas = Array.from({ length: 11 }, (_, i) => { const m = new THREE.Mesh(g, choc); m.castShadow = true; m.u = { a: i / 11 * 6.283 + r(), R: .85 + r() * .55, y: r(), v: .2 + r() * .3, s: .75 + r() * .5 }; this.add(m); return m; });
  }
  mover(k, t) {
    this.visible = k > .001; const e = paso(k, 0, 1);
    if (this.bolsa) { this.bolsa.position.y = mezcla(.5, 1.75, e) + Math.sin(t * .9) * .03 * e; this.bolsa.rotation.set(.06, Math.sin(t * .35) * .28 + (1 - e) * 2.5, Math.sin(t * .6) * .03); this.bolsa.scale.setScalar(mezcla(.55, 1, e)); }
    this.frutas.forEach((m) => { const q = m.u, f = paso(k, q.y * .4, .6 + q.y * .4), a = q.a + t * q.v * .6 + (1 - f) * 2; m.position.set(Math.cos(a) * q.R * f, mezcla(.5, 1.15 + q.y * 1.35, f) + Math.sin(t + q.a) * .05, Math.sin(a) * q.R * f * .8); m.rotation.set(t * q.v, t * q.v * 1.3, q.a); m.scale.setScalar(q.s * (.3 + .7 * f)); });
  }
}
