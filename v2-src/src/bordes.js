// Bordes entre secciones, dibujados en un canvas del tamaño de la franja. Dos formas:
//   onda       el borde es una ola que se mueve con el scroll y se calma hasta quedar recta
//   horizonte  la sección de abajo asoma como un planeta de puntos que gira con el scroll
// p es cuánto se nota el borde: 1 con toda su forma, 0 recto.
import { puntosTierra } from './globo.js';
import { PASO } from './tierra.js';

const TAU = Math.PI * 2, RAD = Math.PI / 180;
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// El horizonte es un planeta enorme: cada punto de tierra se parte en 3x3 para que no se vean gigantes
let fina = null;
function tierraFina() {
  if (fina) return fina;
  const P = puntosTierra(), v = [], d = PASO / 3 * RAD;
  for (let i = 0; i < P.length; i += 3) {
    const lat = Math.asin(P[i + 1]), lon = Math.atan2(P[i], P[i + 2]);
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const f = lat + a * d, l = lon + b * d / Math.cos(lat), c = Math.cos(f);
      v.push(c * Math.sin(l), Math.sin(f), c * Math.cos(l));
    }
  }
  return (fina = new Float32Array(v));
}

// franja: el <div class="curva">. fase: desfasa una franja de otra para que no se vean iguales.
export function crearBorde(franja, fase = 0) {
  const lienzo = document.createElement('canvas');
  lienzo.setAttribute('aria-hidden', 'true');
  franja.append(lienzo);
  const ctx = lienzo.getContext('2d');
  let W = 0, H = 0, dpr = 1;

  function medir() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(franja.clientWidth * dpr), h = Math.round(franja.clientHeight * dpr);
    if (w && h && (w !== W || h !== H)) { W = lienzo.width = w; H = lienzo.height = h; }
  }

  // Altura de la ola en cada punto del ancho, de 0.1 a 1
  const ola = (k, f) => { const a = k * TAU; return 0.1 + 0.9 * (0.5 + 0.3 * Math.sin(a * 1.2 + f) + 0.2 * Math.sin(a * 2.7 - f * 1.6)); };

  // Onda que baja: el color de arriba entra en la franja (el fondo de la franja es el color de abajo)
  // Onda que sube (sube:true): el color de abajo se levanta sobre lo que haya detrás de la franja
  function onda(p, y, color, sube) {
    const n = 72, f = y * 0.0045 + fase * 2.1;
    ctx.fillStyle = `rgb(${color})`; ctx.beginPath(); ctx.moveTo(0, sube ? H : 0);
    for (let k = 0; k <= n; k++) { const h = H * p * ola(k / n, f); ctx.lineTo(W * k / n, sube ? H - h : h); }
    ctx.lineTo(W, sube ? H : 0); ctx.fill();
  }

  // Onda calada: pinta solo el color de abajo, de la ola hacia abajo. Arriba queda transparente,
  // así la franja puede ir encima del final de una sección y la ola corta lo que haya ahí (una foto).
  function calada(p, y, color) {
    const n = 72, f = y * 0.0045 + fase * 2.1;
    ctx.fillStyle = `rgb(${color})`; ctx.beginPath(); ctx.moveTo(0, H);
    for (let k = 0; k <= n; k++) ctx.lineTo(W * k / n, H * p * ola(k / n, f));
    ctx.lineTo(W, H); ctx.fill();
  }

  function horizonte(p, y, arriba, abajo) {
    ctx.fillStyle = `rgb(${arriba})`; ctx.fillRect(0, 0, W, H);
    const Rg = Math.max(W * 2, 1500 * dpr), cx = W / 2, cy = H * (0.05 + 0.3 * p) + Rg;
    ctx.fillStyle = `rgb(${abajo})`; ctx.beginPath(); ctx.arc(cx, cy, Rg, 0, TAU); ctx.fill();
    const P = tierraFina(), lon = (y * 0.018 + 20 - fase * 95) * RAD, lat = -46 * RAD;
    const cl = Math.cos(lon), sl = Math.sin(lon), cf = Math.cos(lat), sf = Math.sin(lat);
    const r0 = Rg * PASO / 3 * RAD * 0.2, minY = 1 - (H + r0) / Rg, maxX = (W / 2 + r0) / Rg, cubos = [[], [], [], []];
    for (let i = 0; i < P.length; i += 3) {
      const x = P[i], yy = P[i + 1], z = P[i + 2], gz = x * sl + z * cl, vy = yy * cf - gz * sf;
      if (vy < minY) continue;
      const vx = x * cl - z * sl;
      if (vx > maxX || vx < -maxX) continue;
      const vz = yy * sf + gz * cf;
      if (vz <= 0.03) continue;
      // los puntos se apagan hacia abajo (para fundirse con la sección) y junto al borde del planeta
      const sy = cy - vy * Rg, a = entre((H - sy) / (H * 0.5)) * entre(vz * 7);
      if (a <= 0.02) continue;
      cubos[Math.min(3, a * 4 | 0)].push(cx + vx * Rg, sy, vz, Math.atan2(vx, vy));
    }
    cubos.forEach((q, k) => {
      ctx.fillStyle = `rgba(${arriba},${(k + 1) * 0.2})`; ctx.beginPath();
      for (let i = 0; i < q.length; i += 4) { ctx.moveTo(q[i] + r0, q[i + 1]); ctx.ellipse(q[i], q[i + 1], r0, r0 * Math.max(0.1, q[i + 2]), q[i + 3], 0, TAU); }
      ctx.fill();
    });
  }

  // e: { forma:'onda'|'horizonte', p, y:scroll en px, arriba, abajo:colores "r,g,b", sube }
  function dibuja(e) {
    if (!W) medir();
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    if (e.forma === 'horizonte') horizonte(e.p, e.y, e.arriba, e.abajo);
    else if (e.calada) calada(e.p, e.y, e.abajo);
    else if (e.p > 0.001) onda(e.p, e.y, e.sube ? e.abajo : e.arriba, e.sube);
  }
  return { medir, dibuja };
}
