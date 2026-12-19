// Globo dibujado en código (canvas 2D, proyección ortográfica). Sin librerías ni imágenes.
// Tres usos: icono del inicio (solo retícula), fondo de la entrada y la ruta de "Sobre mí".
import { PASO, TIERRA } from './tierra.js';

const RAD = Math.PI / 180, TAU = Math.PI * 2;
export const vec = (lon, lat) => { const c = Math.cos(lat * RAD); return [c * Math.sin(lon * RAD), Math.sin(lat * RAD), c * Math.cos(lon * RAD)]; };

// Tierra firme: una lista de puntos sobre la esfera, sacada de los bits de tierra.js
let tierra = null;
function puntosTierra() {
  if (tierra) return tierra;
  const bin = atob(TIERRA), v = [];
  let i = 0;
  for (let lat = -90 + PASO / 2; lat < 90; lat += PASO) {
    const n = Math.max(1, Math.round(360 * Math.cos(lat * RAD) / PASO));
    for (let j = 0; j < n; j++, i++) if (bin.charCodeAt(i >> 3) & (1 << (i & 7))) v.push(...vec(-180 + (j + 0.5) * 360 / n, lat));
  }
  return (tierra = new Float32Array(v));
}

// Arco entre dos lugares por el camino más corto, levantado sobre la superficie
function arco(a, b, n = 80) {
  const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(w), alto = 0.05 + 0.075 * w;
  const p = new Float32Array((n + 1) * 3);
  for (let i = 0; i <= n; i++) {
    const t = i / n, ka = Math.sin((1 - t) * w) / s, kb = Math.sin(t * w) / s, h = 1 + alto * Math.sin(Math.PI * t);
    p[i * 3] = (a[0] * ka + b[0] * kb) * h; p[i * 3 + 1] = (a[1] * ka + b[1] * kb) * h; p[i * 3 + 2] = (a[2] * ka + b[2] * kb) * h;
  }
  return p;
}

// Retícula del icono: meridianos y paralelos como polilíneas
function reticula() {
  const L = [];
  for (let lon = 0; lon < 180; lon += 45) { const p = []; for (let a = 0; a <= 360; a += 6) p.push(...vec(lon + (a > 90 && a <= 270 ? 180 : 0), a <= 90 ? a : a <= 270 ? 180 - a : a - 360)); L.push(new Float32Array(p)); }
  for (const lat of [-42, 0, 42]) { const p = []; for (let a = 0; a <= 360; a += 6) p.push(...vec(a, lat)); L.push(new Float32Array(p)); }
  return L;
}

export function crearGlobo(canvas, o = {}) {
  const ctx = canvas.getContext('2d');
  const modo = o.modo || 'mundo';                      // 'mundo' | 'icono'
  const kR = o.radio || 0.94;                            // radio del disco respecto a media caja
  const lugares = (o.lugares || []).map(l => vec(l[0], l[1]));
  const arcos = lugares.slice(1).map((b, i) => arco(lugares[i], b));
  const lineas = modo === 'icono' ? reticula() : null;
  const P = modo === 'icono' ? null : puntosTierra();
  let W = 0, R = 0, dpr = 1, cl = 1, sl = 0, cf = 1, sf = 0;

  function medir() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * dpr);
    if (w && w !== W) { W = w; canvas.width = canvas.height = W; }
    R = W / 2 * kR;
  }
  // Gira un punto del mundo a la vista: [x a la derecha, y hacia arriba, z hacia quien mira]
  const X = (x, z) => x * cl - z * sl;
  const Y = (x, y, z) => y * cf - (x * sl + z * cl) * sf;
  const Z = (x, y, z) => y * sf + (x * sl + z * cl) * cf;

  function trazo(p, hasta, levantado) {
    const n = p.length / 3, fin = Math.max(0, Math.min(n - 1, hasta * (n - 1)));
    let abierto = false, ux = 0, uy = 0, uv = false;
    ctx.beginPath();
    for (let i = 0; i <= Math.ceil(fin); i++) {
      let x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
      if (i > fin) { const k = fin - (i - 1), j = (i - 1) * 3; x = p[j] + (x - p[j]) * k; y = p[j + 1] + (y - p[j + 1]) * k; z = p[j + 2] + (z - p[j + 2]) * k; }
      const vx = X(x, z), vy = Y(x, y, z), vz = Z(x, y, z);
      const ve = vz > 0 || (levantado && vx * vx + vy * vy > 1);   // delante, o asomando por fuera del disco
      const sx = W / 2 + vx * R, sy = W / 2 - vy * R;
      if (ve) { if (abierto) ctx.lineTo(sx, sy); else { ctx.moveTo(sx, sy); abierto = true; } } else abierto = false;
      ux = sx; uy = sy; uv = ve;
    }
    ctx.stroke();
    return uv ? [ux, uy] : null;
  }

  // e: { lon, lat, tramos:[0..1 por arco], futuro:índice del primer arco punteado, actual:lugar que late,
  //      todos:true enciende todos los lugares, t:ms, tinta, acento, alfa }
  function dibuja(e) {
    if (!W) medir();
    if (!W) return;
    cl = Math.cos(e.lon * RAD); sl = Math.sin(e.lon * RAD); cf = Math.cos(e.lat * RAD); sf = Math.sin(e.lat * RAD);
    const c = W / 2, tinta = e.tinta || '244,243,239', acento = e.acento || '242,176,30';
    ctx.clearRect(0, 0, W, W);
    ctx.lineJoin = ctx.lineCap = 'round';

    if (modo === 'icono') {
      ctx.strokeStyle = `rgb(${tinta})`; ctx.lineWidth = (o.linea || 1.3) * dpr;
      ctx.beginPath(); ctx.arc(c, c, R, 0, TAU); ctx.stroke();
      for (const l of lineas) trazo(l, 1, false);
      return;
    }

    // Disco y borde
    ctx.fillStyle = `rgba(${tinta},.035)`; ctx.beginPath(); ctx.arc(c, c, R, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(${tinta},.2)`; ctx.lineWidth = dpr; ctx.stroke();

    // Tierra: los puntos del lado de atrás se ven tenues, como a través de un cristal
    const r0 = Math.max(0.7 * dpr, R * PASO * RAD * 0.21), cubos = [[], [], [], []];
    for (let i = 0; i < P.length; i += 3) {
      const x = P[i], y = P[i + 1], z = P[i + 2], vz = Z(x, y, z);
      cubos[vz < 0 ? 0 : vz < 0.35 ? 1 : vz < 0.7 ? 2 : 3].push(c + X(x, z) * R, c - Y(x, y, z) * R, vz);
    }
    const alfas = [0.09, 0.34, 0.6, 0.86];
    cubos.forEach((q, k) => {
      ctx.fillStyle = `rgba(${tinta},${alfas[k] * (e.alfa ?? 1)})`; ctx.beginPath();
      for (let i = 0; i < q.length; i += 3) { const r = r0 * (k ? 0.5 + 0.5 * q[i + 2] : 0.62); ctx.moveTo(q[i] + r, q[i + 1]); ctx.arc(q[i], q[i + 1], r, 0, TAU); }
      ctx.fill();
    });

    // Ruta: tramo recorrido en línea continua, tramo que sigue en punteada
    ctx.strokeStyle = `rgb(${acento})`; ctx.lineWidth = 1.7 * dpr;
    arcos.forEach((a, i) => {
      const k = e.tramos ? e.tramos[i] : 0;
      if (k <= 0) return;
      ctx.setLineDash(i >= (e.futuro ?? 99) ? [1, 6 * dpr] : []);
      const punta = trazo(a, k, true);
      ctx.setLineDash([]);
      if (punta && k < 1) { ctx.fillStyle = `rgb(${acento})`; ctx.beginPath(); ctx.arc(punta[0], punta[1], 3.2 * dpr, 0, TAU); ctx.fill(); }
    });

    // Lugares: se encienden cuando la ruta llega; el actual late
    lugares.forEach((l, i) => {
      const vz = Z(l[0], l[1], l[2]); if (vz <= 0.02) return;
      const x = c + X(l[0], l[2]) * R, y = c - Y(l[0], l[1], l[2]) * R, llego = e.todos || i === 0 || (e.tramos && e.tramos[i - 1] >= 1);
      const f = Math.min(1, vz * 4);
      if (i === e.actual && llego) {
        const u = ((e.t || 0) / 1900) % 1;
        ctx.strokeStyle = `rgba(${acento},${(1 - u) * 0.7 * f})`; ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath(); ctx.arc(x, y, (5 + u * 15) * dpr, 0, TAU); ctx.stroke();
      }
      ctx.fillStyle = llego ? `rgba(${acento},${f})` : `rgba(21,19,15,${f})`;
      ctx.strokeStyle = `rgba(${acento},${f})`; ctx.lineWidth = 1.4 * dpr;
      ctx.beginPath(); ctx.arc(x, y, 4.4 * dpr, 0, TAU); ctx.fill(); ctx.stroke();
    });
  }
  return { medir, dibuja };
}
