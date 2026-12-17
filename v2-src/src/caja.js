// La caja: cartón con bisagras de verdad. fold 0 = plana, 1 = armada. Solapas en radianes.
import * as THREE from 'three';
import { textura } from './base.js';

const G = .028;
let mats;
export function materiales() {
  if (mats) return mats;
  const map = textura('/v2/3d/carton.webp', { rep: true }), n = textura('/v2/3d/carton-n.webp', { rep: true, srgb: false });
  const canto = textura('/v2/3d/canto.webp', { rep: true }), cinta = textura('/assets/img/cinta-textura.webp');
  mats = {
    carton: new THREE.MeshStandardMaterial({ map, normalMap: n, normalScale: new THREE.Vector2(.55, .55), roughness: .93, vertexColors: true, envMapIntensity: .8 }),
    canto: new THREE.MeshStandardMaterial({ map: canto, roughness: 1, envMapIntensity: .6 }),
    cinta: new THREE.MeshStandardMaterial({ map: cinta, color: 0xffffff, roughness: .42, envMapIntensity: .9 }),
  };
  return mats;
}

function hoja(w, l, pandeo, sombra) {
  // hoja acostada: ancho en x, largo en +z; la cara de adentro mira a +y
  const g = new THREE.BoxGeometry(w, G, l, 10, 1, 10); g.translate(0, 0, l / 2);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, col = new Float32Array(p.count * 3);
  const dx = Math.random() * 5, dz = Math.random() * 5;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = x / w + .5, v = z / l;
    if (Math.abs(n.getY(i)) > .5) uv.setXY(i, x * .8 + dx, z * .8 + dz);
    else uv.setXY(i, (Math.abs(n.getX(i)) > .5 ? z : x) * 2.2, y > 0 ? 1 : 0);
    let c = 1;
    if (y > 0 && sombra) c = sombra === 2 ? .34 + .25 * Math.max(Math.abs(u - .5), Math.abs(v - .5)) : .42 + .58 * Math.pow(Math.max(0, v), .8);
    // cantos gastados: el papel se aclara donde dobla
    const borde = Math.min(u, 1 - u, v, 1 - v); if (borde < .02) c *= 1.1;
    col.set([c, c, c], i * 3);
    p.setY(i, y + pandeo * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.max(0, v) * .5));
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  return g;
}

export class Caja extends THREE.Group {
  constructor({ w = 1.5, h = 1, d = 1.1 } = {}) {
    super(); Object.assign(this, { w, h, d });
    const m = materiales(), M = [m.canto, m.canto, m.carton, m.carton, m.canto, m.canto];
    const malla = (g) => { const x = new THREE.Mesh(g, M); x.castShadow = x.receiveShadow = true; return x; };
    const piso = malla(hoja(w - G, d - G, 0, 2)); piso.position.set(0, G / 2, -d / 2 + G / 2); this.add(piso);
    this.lados = {};
    const lado = (nombre, ancho, radio, giro, alto) => {
      const marco = new THREE.Group(); marco.rotation.y = giro; this.add(marco);
      const bis = new THREE.Group(); bis.position.set(0, G / 2, radio - G / 2); marco.add(bis); bis.add(malla(hoja(ancho, alto, -.006, 1)));
      const sol = new THREE.Group(); sol.position.z = alto; bis.add(sol); sol.add(malla(hoja(ancho - .012, d / 2 - .006, .016, 0)));
      this.lados[nombre] = { bis, sol, ancho, alto };
    };
    lado('frente', w, d / 2, 0, h); lado('atras', w, d / 2, Math.PI, h);
    lado('der', d - G * 2, w / 2, Math.PI / 2, h - G); lado('izq', d - G * 2, w / 2, -Math.PI / 2, h - G);
    // cinta: arriba y dos colas que bajan por los costados
    this.cinta = new THREE.Group(); this.add(this.cinta);
    const tira = (a, b) => { const x = new THREE.Mesh(new THREE.BoxGeometry(a, .004, b), m.cinta); x.castShadow = false; x.receiveShadow = true; return x; };
    this.larga = tira(w + .02, .17); this.larga.geometry.translate((w + .02) / 2, 0, 0); this.larga.position.set(-w / 2 - .01, h + G * 1.45, 0);
    this.colaA = tira(.26, .17); this.colaA.geometry.translate(.13, 0, 0); this.colaA.position.set(-w / 2 - .008, h + G * 1.45, 0); this.colaA.rotation.z = -Math.PI / 2;
    this.colaB = this.colaA.clone(); this.colaB.position.x = w / 2 + .008;
    this.cinta.add(this.larga, this.colaA, this.colaB);
    this.poner({ fold: 1, a: 1, b: 1, cinta: 1 });
  }
  // a/b: 1 cerrada, 0 vertical, negativo hacia afuera
  poner({ fold = 1, a = 1, b = 1, cinta = 0 }) {
    const q = Math.PI / 2, { frente, atras, izq, der } = this.lados;
    for (const l of [frente, atras, izq, der]) l.bis.rotation.x = -q * fold;
    frente.sol.rotation.x = -q * a; atras.sol.rotation.x = -q * a * (a > 0 ? 1 : .86);
    izq.sol.rotation.x = -q * b * 1.012; der.sol.rotation.x = -q * b * (b > 0 ? 1.012 : .8);
    this.cinta.visible = cinta > .001;
    this.larga.scale.x = Math.max(.001, Math.min(1, cinta)); this.colaA.visible = cinta > .02; this.colaB.visible = cinta > .99;
  }
  pegar(lado, tex, w, h, x = 0, y = .5, opts = {}) {
    const l = this.lados[lado];
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2, envMapIntensity: .8, ...opts });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    p.rotation.x = Math.PI / 2; p.position.set(x, -G / 2 - .004, y * l.alto); p.receiveShadow = true; l.bis.add(p);
    return p;
  }
}
