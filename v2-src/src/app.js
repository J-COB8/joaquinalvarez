// Portafolio directo, tercera vuelta. Página blanca y corta: inicio, presentación, lista de trabajo,
// sobre mí, contacto. Scroll suave (Lenis) y un solo bucle por cuadro, sin lecturas de layout dentro.
import Lenis from 'lenis';

const d = document, R = d.documentElement;
const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
const q = new URLSearchParams(location.search);
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => 1 - Math.pow(1 - t, 3);
const WMIN = 62, WMAX = 125, REPOSO = 88;   // eje de ancho de la tipografía

/* ---------- Idioma: un solo idioma a la vez ---------- */
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch {}
let idioma = q.get('l') || guardado || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en');
const textos = $$('[data-es]');
textos.forEach(e => { e.dataset.en = e.innerHTML; });
const lee = $('.lee');
let palabras = [];
function partir() {
  const t = lee.textContent.trim().split(/\s+/);
  lee.textContent = '';
  palabras = t.map(p => { const s = d.createElement('span'); s.className = 'w'; s.textContent = p; lee.append(s, ' '); return s; });
  pLee = -1;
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
const lenis = quieto ? null : new Lenis({ lerp: 0.11 });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const obj = $(a.getAttribute('href')); if (!obj) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(obj, { duration: 1.2 }); else obj.scrollIntoView();
}));

/* ---------- Medidas ---------- */
const nombre = $('.nombre'), partes = $$('span', nombre);
const cab = $('.arriba'), foto = $('.arco img'), ruta = $('.ruta'), fin = $('.contacto'), finT = $('h2', fin), fig = $('.figura img'), sobre = $('.sobre');
let vw = 0, vh = 0, movil = false;
let leeTop = 0, rutaTop = 0, finTop = 0, sobreTop = 0, altoMain = 0;
const wBase = [REPOSO, REPOSO, REPOSO], wAct = [WMIN, WMIN, WMIN];

function ajustaNombre() {
  const caja = nombre.clientWidth;
  nombre.style.fontSize = '200px';
  let fs;
  if (movil) {
    // teléfono: tres renglones; cada uno toma el ancho que lo deja justo del ancho de la pantalla
    const m = partes.map(s => {
      s.style.setProperty('--w', WMIN); const a = s.offsetWidth / 2;
      s.style.setProperty('--w', WMAX); const b = s.offsetWidth / 2;
      return [a, b];
    });
    const en = (i, w) => m[i][0] + (m[i][1] - m[i][0]) * (w - WMIN) / (WMAX - WMIN);
    fs = Math.min(caja / Math.max(en(0, 72), en(1, 72), en(2, 72)) * 100, vh * 0.3 / (3 * 0.92));
    partes.forEach((s, i) => {
      wBase[i] = entre(WMIN + (caja * 0.985 / fs * 100 - m[i][0]) / (m[i][1] - m[i][0]) * (WMAX - WMIN), WMIN, WMAX);
      s.style.setProperty('--w', wAct[i].toFixed(2));
    });
    nombre.style.removeProperty('--w');
  } else {
    // escritorio: un renglón de lado a lado
    partes.forEach(s => s.style.removeProperty('--w'));
    nombre.style.setProperty('--w', REPOSO + 5);
    const a = partes[0], b = partes[2];
    fs = Math.min(caja / (b.offsetLeft + b.offsetWidth - a.offsetLeft) * 200, vh * 0.24);
    wBase[0] = REPOSO;
    nombre.style.setProperty('--w', wAct[0].toFixed(2));
  }
  nombre.style.fontSize = '';
  nombre.style.setProperty('--fs', fs.toFixed(1) + 'px');
}

function posiciones() {
  const y = scrollY, top = el => el.getBoundingClientRect().top + y;
  leeTop = top(lee); rutaTop = top(ruta); finTop = top(fin); sobreTop = top(sobre);
  altoMain = $('main').offsetHeight;
}
function medir() {
  vw = innerWidth; vh = innerHeight; movil = vw <= 760;
  ajustaNombre();
  posiciones();
}

/* ---------- Filas de trabajo: una abierta a la vez ---------- */
const filas = $$('.fila');
function abrir(f, si) {
  f.setAttribute('aria-expanded', String(si));
  f.parentElement.classList.toggle('abierta', si);
  $$('video', f.parentElement).forEach(v => { if (si && !quieto) v.play().catch(() => {}); else v.pause(); });
}
filas.forEach(f => f.addEventListener('click', () => {
  const si = f.getAttribute('aria-expanded') !== 'true';
  filas.forEach(o => { if (o !== f) abrir(o, false); });
  abrir(f, si);
}));

/* ---------- Cursor ---------- */
let px = 0.5, cx = 0.5, movio = false;
if (fino && !quieto) addEventListener('pointermove', e => { px = e.clientX / vw; movio = true; }, { passive: true });

/* ---------- Bucle ---------- */
let yAnt = 0, pLee = -1, pRuta = -1, wFin = -1, fyFoto = -1, fyFig = -1, arranco = false;
function cuadro(t) {
  if (lenis) lenis.raf(t);
  const y = lenis ? lenis.scroll : scrollY;

  // Encabezado: se va al bajar, vuelve al subir
  const dy = y - yAnt; yAnt = y;
  if (y < 40) { cab.classList.remove('pegada', 'fuera'); }
  else { cab.classList.add('pegada'); if (dy > 3) cab.classList.add('fuera'); else if (dy < -3) cab.classList.remove('fuera'); }

  if (!quieto) {
    const ph = entre(y / vh);
    // Nombre: se abre al entrar y se cierra al bajar
    if (arranco && ph < 1) {
      cx += (px - cx) * 0.08;
      if (movil) {
        for (let i = 0; i < 3; i++) {
          const obj = entre(wBase[i] + Math.sin(t / 2400 + i * 1.9) * 1.6 - ph * 12, WMIN, WMAX);
          if (Math.abs(obj - wAct[i]) > 0.02) { wAct[i] += (obj - wAct[i]) * (0.1 - i * 0.02); partes[i].style.setProperty('--w', wAct[i].toFixed(2)); }
        }
      } else {
        const obj = entre(REPOSO - ph * 30 + (movio ? (cx - 0.5) * 9 : 0), WMIN, REPOSO + 5);
        if (Math.abs(obj - wAct[0]) > 0.02) { wAct[0] += (obj - wAct[0]) * 0.09; nombre.style.setProperty('--w', wAct[0].toFixed(2)); }
      }
      const f = Math.round(ph * 90) / 10;
      if (f !== fyFoto) { fyFoto = f; foto.style.setProperty('--fy', f + '%'); }
    }
    // La frase se enciende palabra por palabra
    const pl = entre((y + vh * 0.86 - leeTop) / (vh * 0.5));
    if (pl !== pLee) {
      pLee = pl;
      const N = palabras.length;
      palabras.forEach((p, j) => p.style.setProperty('--o', (0.16 + 0.84 * entre(pl * (N + 2) - j)).toFixed(3)));
    }
    // La ruta se traza
    const rp = Math.round(entre((y + vh * 0.9 - rutaTop) / (vh * 0.35)) * 200) / 200;
    if (rp !== pRuta) { pRuta = rp; ruta.style.setProperty('--p', rp); }
    // La figura sube un poco más lento que la página
    const ff = Math.round((1 - entre((y + vh - sobreTop) / (vh * 1.4))) * 80) / 10;
    if (ff !== fyFig) { fyFig = ff; fig.style.setProperty('--fy', ff + '%'); }
    // "Hablemos" se abre al entrar
    const wf = Math.round((WMIN + (100 - WMIN) * suave(entre((y + vh - finTop) / (vh * 0.75)))) * 4) / 4;
    if (wf !== wFin) { wFin = wf; finT.style.setProperty('--w', wf); }
  }
  requestAnimationFrame(cuadro);
}

/* ---------- Arranque ---------- */
partir();
poner(idioma, false);
if (quieto || q.has('sinpre')) {
  for (let i = 0; i < 3; i++) wAct[i] = wBase[i];
  if (q.has('sinpre')) R.classList.add('ya');
  ajustaNombre();
  if (quieto) palabras.forEach(p => p.style.removeProperty('--o'));
}
let anchoAnt = innerWidth, altoAnt = innerHeight, espera = 0;
addEventListener('resize', () => {
  // en teléfono la barra del navegador cambia el alto al bajar: no se vuelve a medir por eso
  if (innerWidth === anchoAnt && Math.abs(innerHeight - altoAnt) < 140) return;
  anchoAnt = innerWidth; altoAnt = innerHeight;
  clearTimeout(espera); espera = setTimeout(medir, 120);
});
addEventListener('load', medir);
if ('ResizeObserver' in window) new ResizeObserver(() => { if (Math.abs($('main').offsetHeight - altoMain) > 1) posiciones(); }).observe($('main'));
Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1400))]).then(() => {
  medir();
  requestAnimationFrame(() => { R.classList.add('listo'); arranco = true; });
});
requestAnimationFrame(cuadro);

window.__v2 = { lenis, poner, medir };
