// Bordes entre secciones (a prueba, para comparar contra la curva de siempre).
// Cada modo dibuja en un canvas del tamaño de la franja cómo entra el color de la sección de arriba en la de abajo.
// p va de 1 (la franja apenas asoma por abajo de la pantalla) a 0 (ya llegó arriba). El modo 0 es la curva hecha en CSS.
import { puntosTierra } from './globo.js';
import { PASO } from './tierra.js';

const TAU = Math.PI * 2, RAD = Math.PI / 180;
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => t * t * (3 - 2 * t);
const ORDEN = [5, 2, 8, 0, 10, 3, 7, 1, 11, 4, 9, 6];   // en qué turno se recoge cada columna

export function crearBorde(franja, cual) {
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

  // Horizonte: la sección de abajo asoma como un planeta de puntos que gira con el scroll
  function horizonte(p, y, arriba, abajo) {
    ctx.fillStyle = `rgb(${arriba})`; ctx.fillRect(0, 0, W, H);
    const flecha = H * 0.6, Rg = (W * W / 4 + flecha * flecha) / (2 * flecha), cx = W / 2, cy = H * (0.05 + 0.3 * p) + Rg;
    ctx.fillStyle = `rgb(${abajo})`; ctx.beginPath(); ctx.arc(cx, cy, Rg, 0, TAU); ctx.fill();
    const P = puntosTierra(), lon = (y * 0.018 + 20 - cual * 95) * RAD, lat = -46 * RAD;
    const cl = Math.cos(lon), sl = Math.sin(lon), cf = Math.cos(lat), sf = Math.sin(lat);
    const r0 = Rg * PASO * RAD * 0.2, minY = 1 - (H + r0) / Rg, maxX = (W / 2 + r0) / Rg, cubos = [[], [], [], []];
    for (let i = 0; i < P.length; i += 3) {
      const x = P[i], yy = P[i + 1], z = P[i + 2], gz = x * sl + z * cl, vy = yy * cf - gz * sf;
      if (vy < minY) continue;
      const vx = x * cl - z * sl;
      if (vx > maxX || vx < -maxX) continue;
      const vz = yy * sf + gz * cf;
      if (vz <= 0.03) continue;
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

  // Puntos: el color de arriba se deshace en puntos cada vez más chicos (la trama del globo)
  function puntos(p, arriba) {
    const s = entre(W / dpr / 84, 11, 17) * dpr, fila = s * 0.866, frente = H * (0.15 + 0.85 * p);
    ctx.fillStyle = `rgb(${arriba})`; ctx.beginPath();
    for (let r = 0, yy = 0; yy - s < H; r++, yy = r * fila) {
      const rad = s * 0.62 * entre(1.06 - yy / frente);
      if (rad < 0.4 * dpr) break;
      for (let x = r % 2 ? s / 2 : 0; x - s < W; x += s) { ctx.moveTo(x + rad, yy); ctx.arc(x, yy, rad, 0, TAU); }
    }
    ctx.fill();
  }

  // El resto son un solo contorno: de izquierda a derecha, qué tan abajo llega el color de arriba
  function contorno(arriba, pts) {
    ctx.fillStyle = `rgb(${arriba})`; ctx.beginPath(); ctx.moveTo(0, 0);
    for (let i = 0; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.lineTo(W, 0); ctx.fill();
  }
  function onda(p, y) {
    const pts = [], n = 72, f = y * 0.0045 + cual * 2.1;
    for (let k = 0; k <= n; k++) {
      const a = k / n * TAU, u = 0.5 + 0.3 * Math.sin(a * 1.2 + f) + 0.2 * Math.sin(a * 2.7 - f * 1.6);
      pts.push(W * k / n, H * p * (0.1 + 0.9 * u));
    }
    return pts;
  }
  function columnas(p) {
    const n = W / dpr < 760 ? 6 : 12, orden = ORDEN.filter(v => v < n), pts = [];
    for (let j = 0; j < n; j++) {
      const h = H * suave(entre((p - orden[j] / (n - 1) * 0.55) / 0.45));
      pts.push(W * j / n, h, W * (j + 1) / n, h);
    }
    return pts;
  }

  function dibuja(modo, p, y, arriba, abajo) {
    if (!W) medir();
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    if (modo === 1) horizonte(p, y, arriba, abajo);
    else if (modo === 2) puntos(p, arriba);
    else if (modo === 3) contorno(arriba, onda(p, y));
    else if (modo === 4) contorno(arriba, cual % 2 ? [0, H * p, W, 0] : [0, 0, W, H * p]);
    else if (modo === 5) contorno(arriba, columnas(p));
    // modo 6 (recto): nada, queda la línea recta
  }
  return { medir, dibuja };
}
