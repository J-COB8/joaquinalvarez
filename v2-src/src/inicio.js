// El inicio: 96 cuadros renderizados en Cycles que avanzan con el scroll. No usa motor 3D.
// Se muestra de inmediato y deja que los capítulos (app.js) carguen detrás.
const raiz = document.documentElement, $ = (s) => document.querySelector(s);
const N = 96, FIN = 2.25, L0 = 2.5, RUTA = '/v2/inicio/';
const clamp = (x) => Math.min(1, Math.max(0, x));
let pedida = false; const motor = () => { if (pedida) return; pedida = true; const s = document.createElement('script'); s.type = 'module'; s.src = '/v2/app.js'; document.body.append(s); };
if (matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('simple')) motor(); else tomar();

function tomar() {
  raiz.classList.add('gl');
  const toma = $('#toma'), c = toma.querySelector('canvas'), x = c.getContext('2d', { alpha: false }), textos = [...document.querySelectorAll('#inicio .t')], inicio = $('#inicio');
  const orden = []; for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!orden.includes(i)) orden.push(i); orden.splice(1, 0, N - 1); // de lo grueso a lo fino
  let modo = '', gen = 0, blobs = [], T = scrollY / (inicio.offsetHeight / L0), visto = -1, afuera = false; const mapas = new Map(), pend = new Set();
  const E = window.__toma = { listos: 0, activa: true, T: 0, f: 0, i: -1 };
  async function cargar(g) {
    let k = 0; const uno = async () => { while (k < N && g === gen) { const i = orden[k++]; if (blobs[i]) continue; try { const r = await fetch(`${RUTA}${modo}/${String(i).padStart(3, '0')}.webp`); if (!r.ok) continue; const b = await r.blob(); if (g !== gen) return; blobs[i] = b; if (++E.listos >= 24) motor(); } catch {} } };
    await Promise.all(Array.from({ length: 6 }, uno)); motor();
  }
  function medir() {
    const m = matchMedia('(max-aspect-ratio:58/100)').matches ? 'r' : matchMedia('(min-aspect-ratio:110/100)').matches ? 'p' : 't'; if (m === modo) return;
    modo = m; gen++; blobs = []; mapas.forEach((b) => b.close()); mapas.clear(); pend.clear(); visto = -1; E.listos = 0; c.style.visibility = 'hidden'; cargar(gen);
  }
  function decodificar(i) { if (!blobs[i] || mapas.has(i) || pend.has(i) || pend.size > 3) return; const g = gen; pend.add(i); createImageBitmap(blobs[i]).then((b) => { if (g !== gen) return b.close(); pend.delete(i); mapas.set(i, b); }, () => pend.delete(i)); }
  const cerca = (tiene, f) => { for (let d = 0; d < N; d++) { if (f - d >= 0 && tiene(f - d)) return f - d; if (f + d < N && tiene(f + d)) return f + d; } return -1; };
  function cuadro() {
    if (raiz.classList.contains('simple')) { E.activa = false; toma.style.opacity = ''; c.style.visibility = 'hidden'; return; }
    requestAnimationFrame(cuadro);
    const lista = raiz.classList.contains('lista'), meta = scrollY / (inicio.offsetHeight / L0); T += (meta - T) * (lista ? .4 : .18); if (Math.abs(meta - T) < .001 || Math.abs(meta - T) > 3) T = meta; E.T = T;
    raiz.classList.toggle('espera', !lista && (T > 1.9 || /^#cap-[1-7]$/.test(location.hash)));
    const op = lista ? 1 - clamp((T - FIN - .05) / .13) : 1; E.activa = op >= 1;
    if (op <= 0) { if (!afuera) { afuera = true; toma.style.display = 'none'; mapas.forEach((b) => b.close()); mapas.clear(); visto = -1; } return; }
    if (afuera) { afuera = false; toma.style.display = ''; }
    toma.style.opacity = op; if (!lista) textos.forEach((e) => { e.style.opacity = 1 - clamp((T - .3) / .25); });
    const f = Math.round(clamp(T / FIN) * (N - 1)), q = cerca((i) => blobs[i], f); if (q >= 0) decodificar(q); for (let d = 1; d <= 5; d++) { decodificar(f + d); decodificar(f - d); }
    for (const [i, b] of mapas) if (Math.abs(i - f) > 9 && i !== visto) { b.close(); mapas.delete(i); }
    const i = cerca((k) => mapas.has(k), f); if (i >= 0 && i !== visto) { const b = mapas.get(i); if (c.width !== b.width || c.height !== b.height) { c.width = b.width; c.height = b.height; } x.drawImage(b, 0, 0); visto = i; c.style.visibility = 'visible'; } E.f = f; E.i = i;
  }
  addEventListener('resize', medir); medir(); requestAnimationFrame(cuadro); setTimeout(motor, 6000);
}
