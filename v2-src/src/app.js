// Versión directa del portafolio. Sin motor 3D: scroll suave (Lenis) y un solo bucle por cuadro.
import Lenis from 'lenis';
import { crearGlobo } from './globo.js';
import { crearBorde } from './bordes.js';

const d = document, R = d.documentElement;
const $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
const sinMov = matchMedia('(prefers-reduced-motion: reduce)').matches;
// En teléfono (clase .calmo, la pone el <head>) la página se mueve lo mínimo: solo el nombre que corre y la palabra que cambia
const calmo = R.classList.contains('calmo'), tel = matchMedia('(max-width:760px)').matches;
const quieto = sinMov || calmo;
const fino = matchMedia('(hover:hover) and (pointer:fine)').matches;
const q = new URLSearchParams(location.search);
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => t * t * (3 - 2 * t);

// Cada proyecto lleva en su panel la misma imagen que se ve al pasar el mouse.
// (Se arma antes de leer los textos, para que lo copiado también cambie de idioma.)
$$('.obras>li').forEach(li => {
  const f = d.createElement('div');
  f.className = 'det-f';
  f.innerHTML = `<div class="det-img">${$('.obra-img', li).innerHTML}</div>`;
  $('.det-in', li).prepend(f);
});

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
const ir = el => lenis ? lenis.scrollTo(el, { duration: 1.3 }) : el.scrollIntoView({ behavior: sinMov ? 'auto' : 'smooth' });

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
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (R.classList.contains('menu-on')) abrir(false);
});
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault();
  if (R.classList.contains('menu-on')) { abridor = null; abrir(false); }
  ir(t);
}));

/* ---------- Trabajo: al picar un proyecto se abre hacia abajo ---------- */
// La tira que se veía bajo el mouse baja y se vuelve la imagen del panel; una fila abierta a la vez.
const filas = $$('.fila'), obras = $$('.obras>li'), vuela = $('.vuela');
let abierta = -1, cajaVuelo = null, finVuelo = 0;
// La dirección cambia con cada proyecto; si el navegador no deja tocar el historial (página incrustada), abre igual
const hist = (que, ...a) => { try { history[que](...a); } catch {} };
const px_ = v => v.toFixed(1) + 'px';
filas.forEach((f, i) => {
  f.setAttribute('aria-expanded', 'false');
  f.addEventListener('mouseenter', () => obras[i].classList.add('enc'));
  f.addEventListener('mouseleave', () => obras[i].classList.remove('enc'));
  f.addEventListener('click', () => alterna(i));
});

// La caja que vuela dentro de la fila: sale de `desde`, llega a `hasta` y al final deja ver la imagen de verdad (`caja`)
function volar(caja, desde, hasta, li) {
  const s = vuela.style;
  clearTimeout(finVuelo); if (cajaVuelo) cajaVuelo.style.visibility = '';
  li.append(vuela);
  cajaVuelo = caja; caja.style.visibility = 'hidden';
  vuela.innerHTML = caja.innerHTML;
  s.transition = 'none'; s.display = 'grid'; s.left = px_(desde.left); s.top = px_(desde.top); s.width = px_(desde.width); s.height = px_(desde.height);
  void vuela.offsetWidth;
  s.transition = ''; s.left = px_(hasta.left); s.top = px_(hasta.top); s.width = px_(hasta.width); s.height = px_(hasta.height);
  finVuelo = setTimeout(() => { caja.style.visibility = ''; s.display = 'none'; cajaVuelo = null; }, 720);
}

function alterna(i, vuelo = true) {
  const li = obras[i], antes = abierta, abre = antes !== i;
  const quita = antes >= 0 && antes < i ? $('.det', obras[antes]).offsetHeight : 0;   // lo que se cierra arriba sube esta fila
  if (antes >= 0) { obras[antes].classList.remove('abierta'); filas[antes].setAttribute('aria-expanded', 'false'); }
  abierta = abre ? i : -1;
  hist('replaceState', history.state, '', location.pathname + location.search + (abre ? '#/' + li.dataset.id : ''));
  if (!abre) return;
  li.classList.add('abierta'); filas[i].setAttribute('aria-expanded', 'true');
  const caja = $('.det-img', li), a = li.getBoundingClientRect(), alto = filas[i].offsetHeight;
  if (vuelo && !quieto && li.classList.contains('enc') && caja.offsetWidth) {
    const b = caja.getBoundingClientRect();
    volar(caja, { left: 0, top: 0, width: a.width, height: alto }, { left: b.left - a.left, top: b.top - a.top, width: b.width, height: b.height }, li);
  }
  // Si el panel no va a caber en pantalla, la página lo acompaña
  const arriba = a.top - quita, abajo = arriba + alto + $('.det-in', li).offsetHeight, vh = innerHeight;
  if (vuelo && (!calmo && abajo > vh - 16 || arriba < 70)) { const y = Math.max(0, scrollY + arriba - vh * 0.1); lenis ? lenis.scrollTo(y, { duration: 1 }) : scrollTo(0, y); }
}

const obraDeHash = () => obras.findIndex(li => '#/' + li.dataset.id === location.hash);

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

/* ---------- Colores de la página, para lo que se dibuja en canvas ---------- */
const COL = {};
for (const n of ['mar', 'tinta', 'papel']) COL[n] = getComputedStyle(R).getPropertyValue(`--${n}-rgb`).trim().split(/\s+/).join(',');

/* ---------- Globo: el chico del inicio y la ruta de "Sobre mí" ---------- */
const LUGARES = [[-100.9, 29.3], [78.5, 21], [121.5, 31.2]];        // México, India, Shanghái
const VISTAS = [[-88, 15], [92, 8], [136, 17]];                     // hacia dónde ve el globo en cada parada (el lugar queda cerca del centro, para que su etiqueta no toque los videos)
const lienzoMini = $('.g-mini'), lienzoMundo = $('.g-mundo'), paradas = $$('.paradas li'), figura = $('.figura'), sobre = $('.sobre');
// "Con honor, México" se queda quieta con la pantalla toda azul mientras el scroll gira el mundo (ver .pin en el CSS)
const pin = $('.sobre-pin'), olaFin = $('.curva[data-calada]');
let largoPin = 1;
if (!quieto) R.classList.add('pin');
const mini = lienzoMini && crearGlobo(lienzoMini, { radio: 0.76, lugares: LUGARES.slice(0, 2), escala: 0.62 });
const mundo = lienzoMundo && crearGlobo(lienzoMundo, { radio: 0.78, lugares: LUGARES });
// El chico gira despacio sobre el color del inicio: de México a India, e India late
const pintaMini = t => mini.dibuja({ lon: quieto ? 62 : (40 + t * 0.009) % 360, lat: 18, tramos: [1], actual: 1, atras: 0.3, t, tinta: COL.tinta, acento: tel ? COL.mar : COL.papel, fondo: tel ? COL.papel : COL.mar });
let pRuta = 0, gLon = VISTAS[0][0], gLat = VISTAS[0][1], nx = 0.5, tiraLon = 0, tiraLat = 0, tirando = false;
let tam = [], figX = 0, lado = 0, altoG = 0, viaje = 70;                         // medidas de las etiquetas y del globo, tomadas en medir()
const ver = [0, 0, 0];
function vistaMundo(p) {
  if (calmo) return { lon: 130, lat: 14, a: 1, b: 1 };            // quieto y con India y Shanghái a la vista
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
    rr = radio(e); if (!rr || e.button || e.target.closest('a')) return;   // un enlace encima del globo sigue siendo enlace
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
// Bordes entre secciones: onda (bajo el inicio y antes del contacto) y horizonte (antes de "Sobre mí").
// La del contacto va encima del final de "Sobre mí" y es calada: la ola corta la foto en vez de dejarla cortada en recto.
const curvas = $$('.curva').map(c => ({ c, b: crearBorde(c, +c.dataset.fase || 0), forma: c.dataset.borde, arriba: COL[c.dataset.arriba], abajo: COL[c.dataset.abajo], sube: 'sube' in c.dataset, calada: 'calada' in c.dataset }));
function pintaBordes(y, vh) {
  for (const q of curvas) {
    const r = q.c.getBoundingClientRect();
    if (!quieto && (r.bottom < -50 || r.top > vh + 50)) continue;   // sin movimiento se dibujan todos de una vez
    // La del inicio no se ve con la página quieta arriba: la ola se levanta al empezar a bajar y se calma al subir.
    // Las demás entran con toda su forma por abajo de la pantalla y se calman hasta llegar arriba.
    const p = q.sube ? (quieto ? 0 : suave(entre(y / (vh * 0.18))) * entre(r.bottom / vh)) : quieto ? 0.6 : entre(r.top / (vh * 0.96));
    q.b.dibuja({ forma: q.forma, p, y, arriba: q.arriba, abajo: q.abajo, sube: q.sube, calada: q.calada });
  }
}
const pars = $$('[data-par]').map(e => [e, +e.dataset.par]);
const cajaDe = e => { let p = e.parentElement, r = p.getBoundingClientRect(); while (!r.height && p.parentElement) { p = p.parentElement; r = p.getBoundingClientRect(); } return r; };
const contacto = $('.contacto'), contactoIn = $('.contacto-in');
let anchoCinta = 0, mx = 0, dir = -1, sy = scrollY, t0 = performance.now();
function medir() {
  anchoCinta = cinta.firstElementChild.getBoundingClientRect().width || 1;
  mini?.medir(); mundo?.medir();
  curvas.forEach(q => q.b.medir());
  viaje = Math.min(70, figura.clientWidth * 0.2);
  sobre.style.setProperty('--azul', (sobre.offsetHeight - olaFin.offsetHeight) + 'px');
  largoPin = Math.max(1, pin.offsetHeight - sobre.offsetHeight);
  obras.forEach((li, i) => li.style.setProperty('--fh', filas[i].offsetHeight + 'px'));
  if (mundo) {
    tam = paradas.map(li => [li.offsetWidth, li.offsetHeight]);
    figX = figura.getBoundingClientRect().left; lado = (figura.clientWidth - lienzoMundo.clientWidth) / 2; altoG = lienzoMundo.offsetTop;
  }
  if (quieto) { if (mini) pintaMini(0); if (mundo) pintaMundo(1, 0, true); pintaBordes(0, innerHeight); }
}
// En teléfono la barra del navegador aparece y se esconde al bajar: eso no es un cambio de tamaño
let anchoV = innerWidth;
addEventListener('resize', () => { if (calmo && innerWidth === anchoV) return; anchoV = innerWidth; medir(); });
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
      const r = cajaDe(e);
      if (r.bottom > -200 && r.top < vh + 200) e.style.transform = `translate3d(0,${(r.top + r.height / 2 - vh / 2) * k}px,0)`;
    }
    // Bordes entre secciones
    pintaBordes(y, vh);
    // Globo chico del inicio
    if (mini && y < vh) pintaMini(t);
    // Globo de la ruta: mientras la sección está quieta, el scroll lo gira de México a India y a Shanghái
    if (mundo) {
      const gr = lienzoMundo.getBoundingClientRect();
      if (gr.top < vh && gr.bottom > 0) {
        // cuánto ha bajado la página con la sección detenida; el último tramo es un respiro con la ruta ya completa
        const meta = entre((sobre.getBoundingClientRect().top - pin.getBoundingClientRect().top) / (largoPin * 0.86));
        pRuta += (meta - pRuta) * Math.min(1, dt * 0.009);
        pintaMundo(pRuta, t);
      }
    }
    const fr = figura.parentElement.getBoundingClientRect();
    if (fr.top < vh && fr.bottom > 0) figura.style.transform = `translate3d(0,${entre(fr.top / vh, -1, 1) * viaje}px,0)`;
    // El contacto aparece desde atrás (menos que su margen de arriba, para que el título nunca se corte)
    const cr = contacto.getBoundingClientRect();
    if (cr.top < vh + 50) contactoIn.style.transform = `translate3d(0,${-entre(cr.top / vh) * Math.min(vh * 0.1, 56)}px,0)`;
  }
  requestAnimationFrame(cuadro);
}

/* ---------- Entrada: el globo gira por su ruta, un saludo por parada, y se abre un círculo ---------- */
const pre = $('.pre');
function listo() { R.classList.add('lista'); }
function entrada() {
  if (!pre || quieto || q.has('sinpre') || obraDeHash() >= 0) { pre?.remove(); listo(); return; }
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


/* ---------- Descripción del inicio: una palabra a la vez ---------- */
const palabrasRol = $$('.rol-c span');
let turnoRol = 0;
palabrasRol[0]?.classList.add('on');
const rolC = $('.rol-c');
let relojRol = 0, esperaRol = 0, giroRol = -1e9;
const giraRol = () => {
  const sale = palabrasRol[turnoRol]; turnoRol = (turnoRol + 1) % palabrasRol.length;
  const entra = palabrasRol[turnoRol];
  sale.classList.add('va'); sale.classList.remove('on');
  entra.style.transition = 'none'; entra.classList.remove('va'); void entra.offsetWidth; entra.style.transition = ''; entra.classList.add('on');
  giroRol = performance.now();
};
const andaRol = () => { clearInterval(relojRol); if (!sinMov && palabrasRol.length) relojRol = setInterval(giraRol, 1900); };
andaRol();

// Con el mouse encima se ven las tres a la vez: la ventana se abre y la lista baja entera hasta su orden
// (la palabra que se veía se desliza a su renglón); al salir vuelve a quedar solo esa y sigue el cambio.
// --y es el renglón de cada palabra (1 renglón = 1.08em, ver .rol-c.lista en el CSS).
const FUERA = 1.16;   // renglones que separan a las que no se ven cuando la ventana es de una sola línea
let rezagada = null, subeRol = 0;
const filaDe = s => new DOMMatrix(getComputedStyle(s).transform).m42 / (parseFloat(getComputedStyle(rolC).fontSize) * 1.08);
const aFila = (s, y) => s.style.setProperty('--y', y);
const sinTransicion = (cuales, f) => { cuales.forEach(s => s.style.transition = 'none'); f(); void rolC.offsetWidth; cuales.forEach(s => s.style.transition = ''); };
const llegaRezagada = () => { const s = rezagada, n = palabrasRol.length; rezagada = null; if (!s) return; sinTransicion([s], () => aFila(s, n)); aFila(s, n - 1); };
function abreRol() {
  clearInterval(relojRol); clearTimeout(esperaRol);
  const n = palabrasRol.length;
  if (!rolC.classList.contains('lista')) {
    // Se parte de donde está cada palabra en este instante (puede ir a medio cambio), leído antes de tocar nada
    const enVuelo = performance.now() - giroRol < 620, sale = enVuelo ? (turnoRol + n - 1) % n : -1;
    const y0 = filaDe(palabrasRol[turnoRol]), ySale = sale < 0 ? 0 : filaDe(palabrasRol[sale]);
    sinTransicion(palabrasRol, () => {
      palabrasRol.forEach((s, j) => aFila(s, j === turnoRol ? y0 : j === sale ? ySale : (j - turnoRol) * FUERA + y0));
      rolC.classList.add('lista');
    });
    // Si la que va saliendo hacia arriba es la última de la lista, termina de salir y luego entra por abajo: así no cruza a las demás
    rezagada = sale > turnoRol ? palabrasRol[sale] : null;
    // Cuánto tiene que subir el bloque para que la lista abierta no toque el nombre que corre abajo
    const em = parseFloat(getComputedStyle(rolC).fontSize), cinta = $('.marq');
    subeRol = cinta ? Math.max(0, Math.min(2.1 * em, rolC.getBoundingClientRect().top + 3.37 * em - cinta.getBoundingClientRect().top)) : 0;
  }
  rolC.parentElement.style.setProperty('--sube', subeRol.toFixed(1));
  palabrasRol.forEach((s, j) => aFila(s, s === rezagada ? -FUERA : j));
  if (rezagada) esperaRol = setTimeout(llegaRezagada, 620);
  rolC.classList.add('todas');
}
function cierraRol() {
  clearTimeout(esperaRol);
  if (!rolC.classList.contains('lista')) { andaRol(); return; }
  palabrasRol.forEach((s, j) => { if (s !== rezagada) aFila(s, (j - turnoRol) * FUERA); });
  rolC.classList.remove('todas'); rolC.parentElement.style.setProperty('--sube', 0);
  esperaRol = setTimeout(() => {
    rezagada = null;
    sinTransicion(palabrasRol, () => { palabrasRol.forEach((s, j) => { s.classList.toggle('on', j === turnoRol); s.classList.remove('va'); }); rolC.classList.remove('lista'); });
    andaRol();
  }, 640);
}
if (rolC && fino && palabrasRol.length > 1) { rolC.addEventListener('mouseenter', abreRol); rolC.addEventListener('mouseleave', cierraRol); }

poner(idioma, false);
// Enlace directo a un proyecto (#/berri…): llega ya abierto
{
  const i = obraDeHash();
  if (i >= 0) {
    alterna(i, false);
    const llega = () => { const y = Math.max(0, scrollY + obras[i].getBoundingClientRect().top - innerHeight * 0.1); lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); };
    llega(); addEventListener('load', llega, { once: true });
  }
}
entrada();
requestAnimationFrame(cuadro);
window.__v2 = { lenis, poner };
