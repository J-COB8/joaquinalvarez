// Portafolio directo, segunda vuelta. Hojas de color que se apilan y letras que se estiran
// (eje de ancho de Archivo). Scroll suave con Lenis y un solo bucle por cuadro, sin lecturas de layout.
import Lenis from 'lenis';

const d = document, R = d.documentElement;
const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
const q = new URLSearchParams(location.search);
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => 1 - Math.pow(1 - t, 3);
const WMIN = 62, WMAX = 125, WTIT = 112;

/* ---------- Idioma: un solo idioma a la vez ---------- */
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch {}
let idioma = q.get('l') || guardado || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en');
const textos = $$('[data-es]');
textos.forEach(e => { e.dataset.en = e.innerHTML; });

const titulos = $$('.tit');
const lee = $('.lee');
let palabras = [];
function partir() {
  // La frase: palabra por palabra, para encenderla con el scroll
  const t = lee.textContent.trim().split(/\s+/);
  lee.textContent = '';
  palabras = t.map(p => { const s = d.createElement('span'); s.className = 'w'; s.textContent = p; lee.append(s, ' '); return s; });
  // Los títulos: por palabra, para medir la más larga en teléfono
  titulos.forEach(h => {
    const ps = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    ps.forEach((p, i) => { const s = d.createElement('span'); s.textContent = p; h.append(s, i < ps.length - 1 ? ' ' : ''); });
  });
}
function poner(l, guardar) {
  idioma = l === 'es' ? 'es' : 'en';
  R.lang = idioma;
  textos.forEach(e => { e.innerHTML = idioma === 'es' ? e.dataset.es : e.dataset.en; });
  $$('[data-l]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === idioma)));
  partir();
  if (guardar) { try { localStorage.setItem('idioma', idioma); } catch {} }
  medir();
}
$$('[data-l]').forEach(b => b.addEventListener('click', () => poner(b.dataset.l, true)));

/* ---------- Scroll suave ---------- */
const lenis = quieto ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 1 });

/* ---------- Medidas ---------- */
const hojas = $$('.hoja'), ins = hojas.map(h => $('.hoja-in', h));
const tops = [], alt = [], pega = [];
const lineas = $$('.n'), letras = lineas.map(l => $('b', l));
const fig = $('.h-fig img'), nombre = $('.nombre');
const wAct = [WMIN, WMIN, WMIN], wBase = [100, 100, 100], wCerca = [];   // ancho actual, de reposo y medidas
let vw = 0, vh = 0, movil = false, total = 0;

function anchoTexto(el) { const a = el.firstElementChild, b = el.lastElementChild; return b.offsetLeft + b.offsetWidth - a.offsetLeft; }

function ajustaNombre() {
  const caja = nombre.clientWidth;
  // ancho de cada línea a 100 px en los dos extremos del eje
  // (offsetWidth: medida de layout, no cambia aunque la hoja esté escalada)
  lineas.forEach(l => { l.style.fontSize = '200px'; });
  const m = lineas.map((l, i) => {
    l.style.setProperty('--w', WMIN); const a = letras[i].offsetWidth / 2;
    l.style.setProperty('--w', WMAX); const b = letras[i].offsetWidth / 2;
    return [a, b];
  });
  const en = (i, w) => m[i][0] + (m[i][1] - m[i][0]) * (w - WMIN) / (WMAX - WMIN);   // ancho a 100 px con eje w
  const para = (i, px, fs) => entre(WMIN + (px / fs * 100 - m[i][0]) / (m[i][1] - m[i][0]) * (WMAX - WMIN), WMIN, WMAX);
  let fs;
  if (movil) {
    // teléfono: letra alta y estrecha; las tres líneas quedan justo del mismo ancho
    const ref = Math.max(en(0, 70), en(1, 70), en(2, 70));
    fs = Math.min(caja / ref * 100, vh * 0.36 / (3 * 0.9));
    lineas.forEach((l, i) => { wBase[i] = para(i, caja * 0.985, fs); });
  } else {
    const ref = Math.max(m[0][1], m[1][1], m[2][1]);
    fs = Math.min(caja / ref * 100, vh * 0.68 / (3 * 0.9));
    [0.80, 0.66, 0.90].forEach((f, i) => { wBase[i] = para(i, caja * f, fs); });
  }
  lineas.forEach((l, i) => { l.style.fontSize = ''; l.style.setProperty('--w', wAct[i].toFixed(2)); });
  nombre.style.setProperty('--fs', fs.toFixed(1) + 'px');
}

function ajustaTitulos() {
  titulos.forEach(h => {
    const cs = getComputedStyle(h.parentElement);
    const caja = h.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const antes = h.style.getPropertyValue('--w');
    h.style.minHeight = ''; h.style.fontSize = '200px'; h.style.whiteSpace = 'nowrap'; h.style.setProperty('--w', WTIT);
    let fs;
    if (movil) {
      const larga = Math.max(...[...h.children].map(s => s.offsetWidth));
      fs = Math.min(caja / larga * 200, vw * 0.3);
    } else {
      fs = Math.min(caja / anchoTexto(h) * 200, vw * 0.21, vh * 0.36);
    }
    h.style.fontSize = ''; h.style.whiteSpace = '';
    h.style.setProperty('--fs', fs.toFixed(1) + 'px');
    h.style.minHeight = h.offsetHeight + 'px';   // el alto no cambia aunque la letra se estreche
    h.style.setProperty('--w', antes || WTIT);
  });
  // "Con honor, México." parte en renglones: se reserva el alto del estado más ancho
  $$('.tit2').forEach(h => {
    const antes = h.style.getPropertyValue('--w');
    h.style.minHeight = ''; h.style.setProperty('--w', WTIT);
    h.style.minHeight = h.offsetHeight + 'px';
    h.style.setProperty('--w', antes || WTIT);
  });
}

function medir() {
  vw = innerWidth; vh = innerHeight; movil = vw <= 760;
  ajustaNombre(); ajustaTitulos();
  medirHojas();
  if (quieto) { palabras.forEach(p => p.style.removeProperty('--o')); }
}
function medirHojas() {
  let y = 0;
  hojas.forEach((h, i) => {
    const a = h.offsetHeight;
    alt[i] = a; tops[i] = y; pega[i] = Math.min(0, vh - a); y += a;
    h.style.setProperty('--top', pega[i] + 'px');
  });
  total = y;
  marca(true);
}

/* ---------- Barra: sección actual ---------- */
const enlaces = $$('.barra a'), barra = $('.barra'), ind = $('.barra-i');
let actual = '';
function marca(forzar) {
  const y = (lenis ? lenis.scroll : scrollY) + vh * 0.5;
  let i = 0; for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
  const s = hojas[i].dataset.s;
  if (s === actual && !forzar) return;
  actual = s;
  enlaces.forEach(a => {
    const si = a.getAttribute('href') === '#' + s;
    if (si) { a.setAttribute('aria-current', 'true'); barra.style.setProperty('--ix', a.offsetLeft + 'px'); barra.style.setProperty('--iw', a.offsetWidth + 'px'); }
    else a.removeAttribute('aria-current');
  });
}
enlaces.forEach(a => a.addEventListener('click', e => {
  const obj = $(a.getAttribute('href')); if (!obj) return;
  e.preventDefault();
  const y = tops[hojas.indexOf(obj)] || 0;
  if (lenis) lenis.scrollTo(y, { duration: 1.3 }); else scrollTo(0, y);
}));

/* ---------- Cursor ---------- */
let px = 0.5, py = 0.5, cx = 0.5, cy = 0.5, movio = false;
if (fino && !quieto) addEventListener('pointermove', e => { px = e.clientX / vw; py = e.clientY / vh; movio = true; }, { passive: true });

/* ---------- Bucle ---------- */
const fotos = $$('.foto img, .marco img').map(el => ({ el, i: hojas.indexOf(el.closest('.hoja')), k: el.closest('.marco') ? 5.2 : 10.2, v: -1 }));
const tits = $$('.tit, .tit2').map(el => ({ el, i: hojas.indexOf(el.closest('.hoja')), v: -1 }));
const ruta = $('.ruta'), iRuta = hojas.indexOf(ruta.closest('.hoja')), iLee = hojas.indexOf(lee.closest('.hoja'));
const clips = $$('.clips video'), iClips = clips.length ? hojas.indexOf(clips[0].closest('.hoja')) : -1;
let clipsOn = false, pRuta = -1, pLee = -1;
const cAnt = hojas.map(() => -1);

function cuadro(t) {
  if (lenis) lenis.raf(t);
  const y = lenis ? lenis.scroll : scrollY;
  const n = hojas.length;
  // e: cuánto ha entrado cada hoja (0 abajo, 1 arriba). c: cuánto la tapa la siguiente.
  const e = [], c = [], pr = [];
  for (let i = 0; i < n; i++) { e[i] = entre((y + vh - tops[i]) / vh); pr[i] = entre((y + vh - tops[i]) / alt[i]); }
  for (let i = 0; i < n; i++) c[i] = i < n - 1 ? e[i + 1] : 0;

  if (!quieto) {
    for (let i = 0; i < n; i++) {
      const v = Math.round(c[i] * 500) / 500;
      if (v !== cAnt[i]) {
        cAnt[i] = v;
        ins[i].style.setProperty('--c', v);
        ins[i].style.setProperty('--rb', (v > 0 ? 28 : 0) + 'px');
        hojas[i].style.setProperty('--tapa', v > 0 ? 1 : 0);
        hojas[i].style.visibility = v >= 1 ? 'hidden' : '';
      }
    }
    // Títulos: se ensanchan al entrar
    for (const o of tits) {
      const v = Math.round((WMIN + (WTIT - WMIN) * suave(e[o.i])) * 4) / 4;
      if (v !== o.v) { o.v = v; o.el.style.setProperty('--w', v); }
    }
    // La frase se enciende palabra por palabra
    const pl = entre((pr[iLee] - 0.3) / 0.62);
    if (pl !== pLee) {
      pLee = pl;
      const N = palabras.length;
      palabras.forEach((p, j) => p.style.setProperty('--o', (0.14 + 0.86 * entre(pl * (N + 2) - j)).toFixed(3)));
    }
    // Fotos: se deslizan dentro de su marco
    for (const o of fotos) {
      const v = Math.round((pr[o.i] * 0.6 + c[o.i] * 0.4) * o.k * 20) / 20;
      if (v !== o.v) { o.v = v; o.el.style.setProperty('--py', -v + '%'); }
    }
    const rp = Math.round(entre((pr[iRuta] - 0.5) / 0.45) * 200) / 200;
    if (rp !== pRuta) { pRuta = rp; ruta.style.setProperty('--p', rp); }

    // Inicio: cada línea del nombre busca su ancho, con retraso distinto
    if (c[0] < 1) {
      cx += (px - cx) * 0.08; cy += (py - cy) * 0.08;
      const vel = [0.11, 0.075, 0.05];
      for (let i = 0; i < 3; i++) {
        let obj = wBase[i];
        if (movil) obj += Math.sin(t / 2300 + i * 1.9) * 2.2 - c[0] * 10;
        else obj += (movio ? (cx - 0.5) * 46 : 0) + Math.sin(t / 2600 + i * 1.7) * 1.5 - c[0] * 34;
        obj = entre(obj, WMIN, WMAX);
        if (Math.abs(obj - wAct[i]) > 0.02) { wAct[i] += (obj - wAct[i]) * vel[i]; lineas[i].style.setProperty('--w', wAct[i].toFixed(2)); }
      }
      if (!movil) {
        fig.style.transform = `translate3d(${((0.5 - cx) * 26).toFixed(1)}px,${((0.5 - cy) * 12 - c[0] * vh * 0.05).toFixed(1)}px,0)`;
        const tn = `translate3d(${((cx - 0.5) * 10).toFixed(1)}px,${(-c[0] * vh * 0.1).toFixed(1)}px,0)`;
        lineas.forEach(l => { l.style.transform = tn; });
      } else {
        const tn = `translate3d(0,${(-c[0] * vh * 0.08).toFixed(1)}px,0)`;
        lineas.forEach(l => { l.style.transform = tn; });
      }
    }
  }
  // Videos: solo corren mientras su hoja se ve
  if (iClips >= 0) {
    const on = e[iClips] > 0.35 && c[iClips] < 0.9 && !quieto;
    if (on !== clipsOn) { clipsOn = on; clips.forEach(v => { if (on) v.play().catch(() => {}); else v.pause(); }); }
  }
  marca(false);
  requestAnimationFrame(cuadro);
}

/* ---------- Arranque ---------- */
partir();
poner(idioma, false);
if (quieto) { lineas.forEach((l, i) => { wAct[i] = wBase[i]; l.style.setProperty('--w', wBase[i].toFixed(2)); }); tits.forEach(o => o.el.style.setProperty('--w', WTIT)); }
let anchoAnt = innerWidth, altoAnt = innerHeight, espera = 0;
addEventListener('resize', () => {
  // en teléfono la barra del navegador cambia el alto al bajar: no se vuelve a medir por eso
  if (innerWidth === anchoAnt && Math.abs(innerHeight - altoAnt) < 140) return;
  anchoAnt = innerWidth; altoAnt = innerHeight;
  clearTimeout(espera); espera = setTimeout(medir, 120);
});
addEventListener('load', medir);
if ('ResizeObserver' in window) new ResizeObserver(() => { if (Math.abs($('main').offsetHeight - total) > 1) medirHojas(); }).observe($('main'));
const listo = () => { medir(); requestAnimationFrame(() => R.classList.add('listo')); };
if (q.has('sinpre')) { R.classList.add('ya'); lineas.forEach((l, i) => { wAct[i] = wBase[i]; }); }
Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1400))]).then(listo);
requestAnimationFrame(cuadro);

window.__v2 = { lenis, poner, tops, medir };
