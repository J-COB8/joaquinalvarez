// Fotos reales como impresiones: papel que se dobla con el viento del scroll. Viven frente a la cámara.
import * as THREE from 'three';
import { textura, clamp, paso, movil } from './base.js';
import { video } from './mundos.js';

// a/b: entra y sale (en pantallas). pos: x,y en [-1,1], w = ancho en fracción del lado corto
const F = '/v2/img/fotos/', A = '/assets/img/';
const LISTA = [
  { v: '/v2/media/ch01-acuna.mp4', r: 950 / 714, a: 5.45, b: 6.5, d: [.66, .50, .36, .05], m: [.1, -.5, .66, .04] },
  { i: A + 'acuna-grupo-1000.webp', r: 1.5, a: 9.25, b: 10.5, d: [.60, .34, .50, -.04], m: [.1, -.5, .78, -.04] },
  { i: F + 'ch02-arboles.webp', r: 819 / 1456, a: 11.55, b: 12.75, d: [.72, -.06, .40, .05], m: [.5, -.52, .36, .06] },
  { i: A + 'acuna-fundadores-600.webp', r: 1.5, a: 9.45, b: 10.55, d: [.66, -.40, .36, .05], m: [-.4, -.76, .44, .05] },
  { i: F + 'ch03-flint.webp', r: 434 / 767, a: 14.55, b: 15.55, d: [.64, 0, .4, .06], m: [.45, -.5, .42, .06] },
  { i: F + 'ch06-brand-wars.webp', r: 761 / 526, a: 29.05, b: 30.1, d: [.66, .42, .42, .05], m: [.4, -.72, .5, .05] },
  { v: '/v2/media/ch06-berri-puesto.mp4', r: 762 / 1018, a: 28.9, b: 30.05, d: [.74, -.32, .34, -.05], m: [-.48, -.68, .38, -.05] },
  { i: A + 'ahora-peesafe-600.webp', r: .75, a: 30.75, b: 31.5, esp: 1, d: [.68, .05, .40, .05], m: [.48, -.62, .42, .05] },
  ...[['ahora-taj-700', .75], ['ahora-grupo-800', 4 / 3], ['ahora-build-700', .75], ['ahora-delhi-800', 1.5], ['ahora-corbata-700', .75], ['ahora-brazos-700', .75]].map(([n, r], i) => ({ i: `${A}${n}.webp`, r, a: 34.45 + i * .1, b: 35.75 + i * .04, d: [-.80 + i * .32, [-.16, -.42, -.2, -.46, -.18, -.4][i], r > 1 ? .46 : .36, (i % 2 ? 1 : -1) * .06], m: [[-.5, .3, .5, -.4, -.2, .55][i], [-.02, -.12, -.48, -.46, -.78, -.8][i], r > 1 ? .52 : .36, (i % 2 ? 1 : -1) * .07] })),
  { v: '/v2/media/ch07-mirador.mp4', r: 762 / 1020, a: 36.35, b: 37.35, d: [.66, .02, .58, -.05], m: [.35, -.55, .52, -.05] },
];

export class Impresos extends THREE.Group {
  constructor() {
    super(); this.vel = { value: 0 }; this.t = { value: 0 };
    const g = new THREE.PlaneGeometry(1, 1, 18, 18);
    this.hojas = LISTA.map((c, n) => {
      let map; if (c.i) map = textura(c.i); else { const o = video(c.v); map = o.t; c.el = o.v; o.v.preload = 'metadata'; }
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { m: { value: map }, r: { value: c.r }, vel: this.vel, t: this.t, esp: { value: c.esp || 0 }, f: { value: n * 1.7 }, o: { value: 0 } },
        vertexShader: `uniform float vel,t,f,o; varying vec2 v; varying float s; void main(){ v=uv; vec3 p=position; float c=.05*sin(p.y*2.2+t*.9+f)+vel*.22*(p.y*p.y-.08)+.07*(1.-o)*p.x*p.x*4.; p.z+=c; s=.05*2.2*cos(p.y*2.2+t*.9+f)+vel*.44*p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
        fragmentShader: `uniform sampler2D m; uniform float r,o,esp; varying vec2 v; varying float s; void main(){ vec2 b=vec2(.032,.032*r); if(r<1.) b=vec2(.032/r,.032); vec2 q=(v-b)/(1.-2.*b); vec2 qq=clamp(q,0.,1.); qq.x=mix(qq.x,1.-qq.x,esp); vec3 c=texture2D(m,qq).rgb; vec2 e=step(vec2(0.),q)*step(q,vec2(1.)); c=mix(vec3(.87,.86,.83),c,e.x*e.y); c*=1.+s*1.5; gl_FragColor=vec4(c,smoothstep(0.,.12,o)); }` }));
      m.renderOrder = 50 + n; m.frustumCulled = false; m.visible = false; this.add(m); return m;
    });
  }
  mover(T, t, cam, w, h) {
    this.t.value = t; const D = 3, alto = Math.tan(cam.fov * Math.PI / 360) * D, ancho = alto * w / h, vertical = w / h < .9, lado = Math.min(alto, ancho) * 2;
    LISTA.forEach((c, i) => {
      const m = this.hojas[i], e = paso(T, c.a, c.a + .38), s = paso(T, c.b - .3, c.b + .05), on = e > .001 && s < .999; m.visible = on;
      if (c.el) { if (on && c.el.paused && !document.hidden) c.el.play().catch(() => {}); else if (!on && !c.el.paused) c.el.pause(); }
      if (!on) return;
      const [x, y, W, rot] = vertical ? c.m : c.d, an = W * lado * (c.r > 1 ? 1 : Math.sqrt(c.r) * 1.15);
      m.scale.set(an, an / c.r, an); m.position.set(x * ancho, (y - (1 - e) * 1.9 + s * 2.1) * alto, -D); m.rotation.set((1 - e) * .9 - s * .5, (1 - e) * -.5, rot + (1 - e) * rot * 7); m.material.uniforms.o.value = Math.min(e * 1.2, 1 - s);
    });
  }
}
