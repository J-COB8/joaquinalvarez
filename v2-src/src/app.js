// Versión directa del portafolio. Sin motor 3D: scroll suave (Lenis) y un solo bucle por cuadro.
import Lenis from 'lenis';
import { crearGlobo } from './globo.js';
import { crearBorde } from './bordes.js';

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

/* ---------- A prueba (temporal): botones para comparar el color que acompaña al cobalto y el borde entre secciones ---------- */
const prueba = window.__prueba, COL = {};
const trio = n => getComputedStyle(R).getPropertyValue(n).trim().split(/\s+/).join(',');
function colores() { COL.mar = trio('--mar-rgb'); COL.tinta = trio('--tinta-rgb'); COL.papel = trio('--papel-rgb'); }
colores();
let modoBorde = prueba ? prueba.b : 0;
if (prueba) {
  const caja = d.createElement('div');
  caja.className = 'paletas';
  // cada fila: ‹ [qué es · nombre · n/total] ›
  const fila = (que, total, cero, pinta, cambia) => {
    const f = d.createElement('div');
    f.className = 'fila'; f.setAttribute('role', 'group'); f.setAttribute('aria-label', que);
    f.innerHTML = `<button type="button" aria-label="${que}: anterior">‹</button><button type="button" class="cual" aria-live="polite"></button><button type="button" aria-label="${que}: siguiente">›</button>`;
    const [ant, cual, sig] = f.children;
    const ve = () => { const [i, nombre, muestra] = pinta(); cual.innerHTML = `${muestra}<em>${que}</em><span>${nombre}</span><small>${i ? i + '/' + total : cero}</small>`; };
    const va = k => { cambia(k); ve(); };
    ant.addEventListener('click', () => va(-1)); sig.addEventListener('click', () => va(1)); cual.addEventListener('click', () => va(1));
    ve(); caja.append(f);
  };
  const guarda = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  fila('Borde', prueba.bordes.length - 1, 'el de ahora', () => [prueba.b, prueba.bordes[prueba.b], ''], k => {
    modoBorde = prueba.b = prueba.borde(prueba.b + k); guarda('borde', prueba.b);
    medir(); if (quieto) pintaBordes(scrollY, innerHeight);
  });
  fila('Color', prueba.colores.length - 1, 'el de ahora', () => { const c = prueba.colores[prueba.c]; return [prueba.c, c[0], `<i><b style="background:${c[1]}"></b><b style="background:rgb(${COL.tinta})"></b></i>`]; }, k => {
    prueba.c = prueba.color(prueba.c + k); guarda('acento', prueba.c); colores();
    if (quieto) { medir(); pintaBordes(scrollY, innerHeight); }
  });
  d.body.append(caja);
}

/* ---------- Globo: el chico del inicio y la ruta de "Sobre mí" ---------- */
const LUGARES = [[-100.9, 29.3], [78.5, 21], [121.5, 31.2]];        // México, India, Shanghái
const VISTAS = [[-65, 15], [114, 8], [157.5, 17]];                  // hacia dónde ve el globo en cada parada (el lugar queda a la izquierda de la figura)
const lienzoMini = $('.g-mini'), lienzoMundo = $('.g-mundo'), paradas = $$('.paradas li'), figura = $('.figura'), sobre = $('.sobre');
const mini = lienzoMini && crearGlobo(lienzoMini, { radio: 0.76, lugares: LUGARES.slice(0, 2), escala: 0.62 });
const mundo = lienzoMundo && crearGlobo(lienzoMundo, { radio: 0.78, lugares: LUGARES });
// El chico gira despacio sobre el color del inicio: de México a India, e India late
const pintaMini = t => mini.dibuja({ lon: quieto ? 62 : (40 + t * 0.009) % 360, lat: 18, tramos: [1], actual: 1, atras: 0.3, t, tinta: COL.tinta, acento: COL.papel, fondo: COL.mar });
let pRuta = 0, gLon = VISTAS[0][0], gLat = VISTAS[0][1], nx = 0.5, tiraLon = 0, tiraLat = 0, tirando = false;
let tam = [], figX = 0, lado = 0, altoG = 0;                         // medidas de las etiquetas y del globo, tomadas en medir()
const ver = [0, 0, 0];
function vistaMundo(p) {
  const a = suave(entre((p - 0.06) / 0.58)), b = suave(entre((p - 0.72) / 0.28));
  const lon = VISTAS[0][0] + (VISTAS[1][0] - VISTAS[0][0]) * a + (VISTAS[2][0] - VISTAS[1][0]) * b;
  const lat = VISTAS[0][1] + (VISTAS[1][1] - VISTAS[0][1]) * a + 22 * Math.sin(Math.PI * a) + (VISTAS[2][1] - VISTAS[1][1]) * b;
  return { lon, lat, a, b };
}
function pintaMundo(p, t, directo) {
  const v = vistaMundo(p), k = directo ? 1 : 0.09;
  if (!tirando) { tiraLon *= 0.93; tiraLat *= 0.93; }               // al soltarlo, el globo regresa solo a su ruta
  gLon += (v.lon + (nx - 0.5) * 7 - gLon) * k; gLat += (v.lat - gLat) * k;
  mundo.dibuja({ lon: gLon + tiraLon, lat: entre(gLat + tiraLat, -80, 80), tramos: [v.a, v.b], futuro: 1, actual: 1, t, tinta: COL.papel, acento: COL.mar, fondo: COL.tinta });
  // Etiquetas pegadas a su lugar en el globo: aparecen cuando la ruta llega y se apagan al irse al otro lado
  const quiere = [true, v.a > 0.9, v.b > 0.82];
  paradas.forEach((li, i) => {
    const [x, y, z] = mundo.punto(i);
    ver[i] += ((quiere[i] ? 1 : 0) - ver[i]) * (directo ? 1 : 0.12);
    const o = ver[i] * entre((z - 0.1) / 0.22);
    li.style.opacity = o.toFixed(3);
    if (o < 0.01 || !tam[i]) return;
    const lx = Math.max(14 - figX, lado + x - 6 - tam[i][0]), ly = altoG + y + (i === 1 ? 12 : -12 - tam[i][1]);   // India abajo, las otras arriba: así no se enciman al final
    li.style.transform = `translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,0)`;
  });
  paradas[1]?.classList.toggle('on', v.a >= 0.995);
}
if (fino && !quieto && mundo) {
  addEventListener('pointermove', e => { nx = e.clientX / innerWidth; }, { passive: true });
  // El globo se puede girar arrastrándolo
  const radio = e => { const c = lienzoMundo.getBoundingClientRect(), rr = c.width / 2 * 0.78; return Math.hypot(e.clientX - c.left - c.width / 2, e.clientY - c.top - c.height / 2) < rr ? rr : 0; };
  let ux = 0, uy = 0, rr = 1;
  sobre.addEventListener('pointerdown', e => {
    rr = radio(e); if (!rr || e.button) return;
    tirando = true; ux = e.clientX; uy = e.clientY; sobre.setPointerCapture(e.pointerId); sobre.classList.add('tirando'); e.preventDefault();
  });
  sobre.addEventListener('pointermove', e => {
    if (!tirando) { sobre.classList.toggle('agarra', !!radio(e)); return; }
    tiraLon -= (e.clientX - ux) / rr * 57.3; tiraLat = entre(tiraLat + (e.clientY - uy) / rr * 57.3, -70, 70); ux = e.clientX; uy = e.clientY;
  });
  const suelta = () => { if (!tirando) return; tirando = false; sobre.classList.remove('tirando'); tiraLon = ((tiraLon + 180) % 360 + 360) % 360 - 180; };
  sobre.addEventListener('pointerup', suelta); sobre.addEventListener('pointercancel', suelta);
}

/* ---------- Texto que sube al entrar en pantalla ---------- */
const ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); ojo.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
$$('.pal').forEach(p => ojo.observe(p));

/* ---------- Bucle por cuadro ---------- */
const cinta = $('.marq-t'), heroIn = $('.hero-in'), hero = $('.hero');
const curvas = $$('.curva').map((c, k) => [c, c.firstElementChild, crearBorde(c, k), c.dataset.arriba, c.dataset.abajo]);
// Bordes a prueba (los que no son la curva): se dibujan en su canvas según por dónde va la franja
function pintaBordes(y, vh) {
  for (const [c, , b, arriba, abajo] of curvas) {
    const r = c.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh + 50) continue;
    b.dibuja(modoBorde, quieto ? 0.6 : entre(r.top / (vh * 0.96)), y, COL[arriba], COL[abajo]);
  }
}
const pars = $$('[data-par]').map(e => [e, +e.dataset.par]);
const contacto = $('.contacto'), contactoIn = $('.contacto-in');
let anchoCinta = 0, mx = 0, dir = -1, sy = scrollY, t0 = performance.now();
function medir() {
  anchoCinta = cinta.firstElementChild.getBoundingClientRect().width || 1;
  mini?.medir(); mundo?.medir();
  curvas.forEach(q => q[2].medir());
  if (mundo) {
    tam = paradas.map(li => [li.offsetWidth, li.offsetHeight]);
    figX = figura.getBoundingClientRect().left; lado = (figura.clientWidth - lienzoMundo.clientWidth) / 2; altoG = lienzoMundo.offsetTop;
  }
  if (quieto) { if (mini) pintaMini(0); if (mundo) pintaMundo(1, 0, true); if (modoBorde) pintaBordes(scrollY, innerHeight); }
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
    if (modoBorde) pintaBordes(y, vh);
    else for (const [c, i] of curvas) {
      const r = c.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      // el arco siempre cruza todo el ancho; solo pierde altura hasta quedar plano
      i.style.transform = `translate(-50%,-86.666%) scaleY(${entre(r.top / (vh * 0.96)).toFixed(4)})`;
    }
    // Globo chico del inicio
    if (mini && y < vh) pintaMini(t);
    // Globo de la ruta: gira de México a India y a Shanghái con el scroll
    if (mundo) {
      const gr = lienzoMundo.getBoundingClientRect();
      if (gr.top < vh && gr.bottom > 0) {
        // la meta la pone el scroll (según dónde va el centro del globo), pero la ruta avanza a su ritmo para que se alcance a ver cada parada
        const meta = entre((vh * 0.85 - (gr.top + gr.height / 2)) / (vh * 0.35)), paso = dt * 0.0003;
        pRuta += entre(meta - pRuta, -paso, paso);
        pintaMundo(pRuta, t);
      }
    }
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
    g.dibuja({ lon, lat, tramos: [0, 0], todos: true, actual: i, t, alfa: 0.62, tinta: COL.papel, acento: COL.mar, fondo: COL.tinta });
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
