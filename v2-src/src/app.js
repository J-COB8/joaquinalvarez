// Versión directa del portafolio. Sin motor 3D: scroll suave (Lenis) y un solo bucle por cuadro.
import Lenis from 'lenis';
import { crearGlobo } from './globo.js';

const d = document, R = d.documentElement;
const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
const q = new URLSearchParams(location.search);
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => t * t * (3 - 2 * t);

/* ---------- Idioma: un solo idioma a la vez ---------- */
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch {}
let idioma = q.get('l') || guardado || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en');
const textos = $$('[data-es]');
textos.forEach(e => { e.dataset.en = e.innerHTML; });

function partir() {
  $$('.pal').forEach(p => {
    const palabras = p.textContent.trim().split(/\s+/);
    p.textContent = '';
    palabras.forEach((t, i) => {
      const w = d.createElement('span'), s = d.createElement('span');
      w.className = 'w'; s.textContent = t; s.style.transitionDelay = (i * 16) + 'ms';
      w.append(s); p.append(w, ' ');
    });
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
const lenis = quieto ? null : new Lenis({ lerp: 0.11 });
const ir = el => lenis ? lenis.scrollTo(el, { duration: 1.3 }) : el.scrollIntoView();

/* ---------- Menú lateral ---------- */
const menu = $('#menu'), ham = $('.ham'), abreMenu = $('.abre-menu');
let abridor = null;
function abrir(si, quien) {
  R.classList.toggle('menu-on', si);
  ham.setAttribute('aria-expanded', String(si));
  menu.inert = !si;
  if (si) { abridor = quien || ham; lenis?.stop(); setTimeout(() => $('a', menu).focus({ preventScroll: true }), 60); }
  else { lenis?.start(); abridor?.focus({ preventScroll: true }); abridor = null; }
}
ham.addEventListener('click', () => abrir(!R.classList.contains('menu-on'), ham));
abreMenu.addEventListener('click', () => abrir(true, abreMenu));
$('.velo').addEventListener('click', () => abrir(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && R.classList.contains('menu-on')) abrir(false); });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault();
  if (R.classList.contains('menu-on')) { abridor = null; abrir(false); }
  ir(t);
}));

/* ---------- Trabajo: filas que se abren ---------- */
const filas = $$('.fila');
filas.forEach(f => f.addEventListener('click', () => {
  const li = f.parentElement, abre = !li.classList.contains('abierta');
  filas.forEach(o => { o.parentElement.classList.remove('abierta'); o.setAttribute('aria-expanded', 'false'); });
  if (abre) { li.classList.add('abierta'); f.setAttribute('aria-expanded', 'true'); }
  rotulo();
}));

/* Vista previa que sigue al cursor (solo con ratón) */
const vista = $('.vista'), tira = $('.vista-t'), cur = $('.vista-c'), curT = $('span', cur);
let tx = 0, ty = 0, px = 0, py = 0, cx = 0, cy = 0, sobreFila = null, apaga = 0;
function rotulo() {
  if (!sobreFila) return;
  const abierta = sobreFila.parentElement.classList.contains('abierta');
  curT.textContent = idioma === 'es' ? (abierta ? 'Cerrar' : 'Abrir') : (abierta ? 'Close' : 'Open');
  vista.classList.toggle('on', !abierta);
}
if (fino) {
  filas.forEach((f, i) => {
    f.addEventListener('mouseenter', e => {
      clearTimeout(apaga);
      if (!sobreFila) { px = cx = e.clientX; py = cy = e.clientY; }
      sobreFila = f; tx = e.clientX; ty = e.clientY;
      tira.style.transform = `translateY(${-i * 100}%)`;
      cur.classList.add('on'); rotulo();
    });
    f.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    f.addEventListener('mouseleave', () => {
      apaga = setTimeout(() => { sobreFila = null; vista.classList.remove('on'); cur.classList.remove('on'); }, 70);
    });
  });
}

/* ---------- Botones con imán ---------- */
if (fino && !quieto) $$('[data-iman]').forEach(el => {
  const f = +el.dataset.iman || 0.35, hijo = $('[data-iman-in]', el);
  let ox = 0, oy = 0;
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left - ox + r.width / 2), dy = e.clientY - (r.top - oy + r.height / 2);
    ox = dx * f; oy = dy * f;
    el.style.transition = 'transform .25s ease-out, color .3s, border-color .3s';
    el.style.transform = `translate(${ox}px,${oy}px)`;
    if (hijo) { hijo.style.transition = 'transform .25s ease-out'; hijo.style.transform = `translate(${dx * f * 0.45}px,${dy * f * 0.45}px)`; }
  });
  el.addEventListener('mouseleave', () => {
    ox = oy = 0;
    el.style.transition = 'transform .9s cubic-bezier(.2,1.7,.35,1), color .3s, border-color .3s'; el.style.transform = '';
    if (hijo) { hijo.style.transition = 'transform .9s cubic-bezier(.2,1.7,.35,1)'; hijo.style.transform = ''; }
  });
});

/* ---------- Relleno de los botones: entra por abajo y sale por arriba ---------- */
if (fino) $$('.bola,.pastilla').forEach(b => {
  b.addEventListener('mouseenter', () => { b.classList.remove('sale'); void b.offsetWidth; b.classList.add('entra'); });
  b.addEventListener('mouseleave', () => { b.classList.remove('entra'); b.classList.add('sale'); });
});

/* ---------- Globo: icono del inicio y ruta de "Sobre mí" ---------- */
const LUGARES = [[-100.9, 29.3], [78.5, 21], [121.5, 31.2]];        // México, India, Shanghái
const VISTAS = [[-65, 15], [114, 8], [157.5, 17]];                  // hacia dónde mira el globo en cada parada (el lugar queda a la izquierda de la figura)
const TINTA = '21,19,15';
const lienzoIcono = $('.g-icono'), lienzoMundo = $('.g-mundo'), paradas = $$('.ruta li');
const icono = lienzoIcono && crearGlobo(lienzoIcono, { modo: 'icono', radio: 0.9, linea: 1.25 });
const mundo = lienzoMundo && crearGlobo(lienzoMundo, { radio: 0.78, lugares: LUGARES });
let gLon = VISTAS[0][0], gLat = VISTAS[0][1], mira = -1, nx = 0.5;
function vistaMundo(p) {
  const a = suave(entre((p - 0.06) / 0.58)), b = suave(entre((p - 0.72) / 0.28));
  let lon = VISTAS[0][0] + (VISTAS[1][0] - VISTAS[0][0]) * a + (VISTAS[2][0] - VISTAS[1][0]) * b;
  let lat = VISTAS[0][1] + (VISTAS[1][1] - VISTAS[0][1]) * a + 22 * Math.sin(Math.PI * a) + (VISTAS[2][1] - VISTAS[1][1]) * b;
  if (mira >= 0) { lon = VISTAS[mira][0]; lat = VISTAS[mira][1]; }
  return { lon, lat, a, b };
}
function pintaMundo(p, t, directo) {
  const v = vistaMundo(p), k = directo ? 1 : 0.09;
  gLon += (v.lon + (nx - 0.5) * 7 - gLon) * k; gLat += (v.lat - gLat) * k;
  mundo.dibuja({ lon: gLon, lat: gLat, tramos: [v.a, v.b], futuro: 1, actual: 1, t });
  paradas[0]?.classList.toggle('on', p > 0.03);
  paradas[1]?.classList.toggle('on', v.a >= 1);
}
if (fino && !quieto) {
  addEventListener('pointermove', e => { nx = e.clientX / innerWidth; }, { passive: true });
  paradas.forEach((li, i) => { li.addEventListener('mouseenter', () => { mira = i; }); li.addEventListener('mouseleave', () => { mira = -1; }); });
}

/* ---------- Texto que sube al entrar en pantalla ---------- */
const ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); ojo.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
$$('.pal').forEach(p => ojo.observe(p));

/* ---------- Bucle por cuadro ---------- */
const cinta = $('.marq-t'), heroIn = $('.hero-in'), hero = $('.hero');
const curvas = $$('.curva').map(c => [c, c.firstElementChild]);
const pars = $$('[data-par]').map(e => [e, +e.dataset.par]);
const trazo = $('.ruta path'), ruta = $('.ruta'), figura = $('.figura'), sobre = $('.sobre'), contacto = $('.contacto'), contactoIn = $('.contacto-in');
let anchoCinta = 0, mx = 0, dir = -1, sy = scrollY, t0 = performance.now();
function medir() {
  anchoCinta = cinta.firstElementChild.getBoundingClientRect().width || 1;
  icono?.medir(); mundo?.medir();
  if (quieto) { icono?.dibuja({ lon: 30, lat: 16, tinta: TINTA }); if (mundo) pintaMundo(0.68, 0, true); }
}
addEventListener('resize', medir);
d.fonts?.ready.then(medir);
addEventListener('load', medir);

function cuadro(t) {
  const dt = Math.min(50, t - t0); t0 = t;
  lenis?.raf(t);
  const y = scrollY, v = y - sy, vh = innerHeight; sy = y;
  if (Math.abs(v) > 0.4) dir = v > 0 ? -1 : 1;
  ham.classList.toggle('ver', y > vh * 0.5);

  if (!quieto) {
    // Nombre que corre; cambia de sentido con el scroll
    mx += dir * (innerWidth * 0.00007 * dt + Math.abs(v) * 0.4);
    mx = ((mx % anchoCinta) - anchoCinta) % anchoCinta;
    cinta.style.transform = `translate3d(${mx}px,0,0)`;
    // El inicio baja más lento que la página
    if (y < vh * 1.3) heroIn.style.transform = `translate3d(0,${y * 0.3}px,0)`;
    // Piezas con paralaje
    for (const [e, k] of pars) {
      const r = e.parentElement.getBoundingClientRect();
      if (r.bottom > -200 && r.top < vh + 200) e.style.transform = `translate3d(0,${(r.top + r.height / 2 - vh / 2) * k}px,0)`;
    }
    // Curvas entre escenas: empiezan como un arco enorme y se aplanan al subir
    for (const [c, i] of curvas) {
      const r = c.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      // el arco siempre cruza todo el ancho; solo pierde altura hasta quedar plano
      i.style.transform = `translate(-50%,-86.666%) scaleY(${entre(r.top / (vh * 0.96)).toFixed(4)})`;
    }
    // Globo del inicio: gira de verdad, sobre su eje
    if (icono && y < vh) icono.dibuja({ lon: (t * 0.022) % 360, lat: 16, tinta: TINTA });
    // Globo de la ruta: gira de México a India y a Shanghái con el scroll
    if (mundo) { const sr = sobre.getBoundingClientRect(); if (sr.top < vh && sr.bottom > 0) pintaMundo(entre((vh * 0.62 - sr.top) / (vh * 0.92 + Math.max(0, sr.height - vh))), t); }
    // Ruta México → India → Shanghái
    const rr = ruta.getBoundingClientRect();
    if (rr.top < vh + 100 && rr.bottom > -100) trazo.style.strokeDashoffset = 1 - entre((vh * 0.95 - rr.top) / (vh * 0.5));
    const fr = figura.parentElement.getBoundingClientRect();
    if (fr.top < vh && fr.bottom > 0) figura.style.transform = `translate3d(0,${entre(fr.top / vh, -1, 1) * 70}px,0)`;
    // El contacto aparece desde atrás
    const cr = contacto.getBoundingClientRect();
    if (cr.top < vh + 50) contactoIn.style.transform = `translate3d(0,${-entre(cr.top / vh) * vh * 0.22}px,0)`;
    // Vista previa
    if (fino && (sobreFila || vista.classList.contains('on'))) {
      px += (tx - px) * 0.11; py += (ty - py) * 0.11; cx += (tx - cx) * 0.24; cy += (ty - cy) * 0.24;
      vista.style.transform = `translate3d(${px}px,${py}px,0)`;
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    }
  }
  requestAnimationFrame(cuadro);
}

/* ---------- Entrada: el globo gira por su ruta, un saludo por parada, y se abre un círculo ---------- */
const pre = $('.pre');
function listo() { R.classList.add('lista'); }
function entrada() {
  if (!pre || quieto || q.has('sinpre')) { pre?.remove(); listo(); return; }
  lenis?.stop();
  const saludo = $('#saludo'), g = crearGlobo($('.g-pre'), { radio: 0.96, lugares: LUGARES });
  const pasos = [['Hola', -100.9, 6, 480], ['नमस्ते', 78.5, -2, 480], ['你好', 121.5, 8, 400]];   // saludo, vista (el lugar queda arriba de la palabra), duración
  let i = 0, lon = -150, lat = 0, lon0 = lon, lat0 = lat, ini = performance.now(), abre = 0, vivo = true;
  const max = Math.hypot(innerWidth, innerHeight) / 2 + 6;
  const paso = t => {
    if (!vivo) return;
    const [, hLon, hLat, dur] = pasos[i], k = entre((t - ini) / dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    lon = lon0 + (hLon - lon0) * e; lat = lat0 + (hLat - lat0) * e;
    if (k > 0.45 && saludo.textContent !== pasos[i][0]) saludo.textContent = pasos[i][0];
    g.dibuja({ lon, lat, tramos: [0, 0], todos: true, actual: i, t, alfa: 0.62 });
    if (abre) {
      const u = entre((t - abre) / 850), c = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      pre.style.setProperty('--r', (c * max).toFixed(1) + 'px');
      if (u >= 1) { vivo = false; pre.remove(); lenis?.start(); return; }
    } else if (k >= 1) {
      if (i < pasos.length - 1) { i++; lon0 = lon; lat0 = lat; ini = t; }
      else if (t - ini > dur + 110) { abre = t; listo(); }
    }
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

poner(idioma, false);
entrada();
requestAnimationFrame(cuadro);
window.__v2 = { lenis, poner };
