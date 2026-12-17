import * as THREE from 'three';
import Lenis from 'lenis';
import { Pantalla, ambiente, manager, movil, lienzo, textura, clamp, paso, mezcla } from './base.js';
import { Caja, materiales } from './caja.js';
import { Rio, Parque, Telefono, Vistas, Banda, Berri, video } from './mundos.js';
import { Impresos } from './impresos.js';
import { Sonido } from './sonido.js';
import { crear, LARGOS, INICIO, TOTAL, mundoEn } from './guion.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], raiz = document.documentElement;
let idioma = 'es';

// ---------- Idioma (mismo sistema que la página principal) ----------
const alCambiar = [];
function ponerIdioma(l) {
  idioma = l; raiz.lang = l;
  for (const e of $$('[data-en]')) { e.dataset.es ??= e.textContent; e.textContent = e.dataset[l]; }
  for (const at of ['aria-label', 'alt']) for (const e of $$(`[data-en-${at}]`)) { const k = `data-es-${at}`; if (!e.hasAttribute(k)) e.setAttribute(k, e.getAttribute(at)); e.setAttribute(at, e.getAttribute(`data-${l}-${at}`)); }
  const b = $('[data-idioma]'); b.textContent = l === 'es' ? 'EN' : 'ES'; b.setAttribute('aria-label', l === 'es' ? 'Read this page in English' : 'Leer en español'); b.lang = l === 'es' ? 'en' : 'es';
  alCambiar.forEach((f) => f());
}
$('[data-idioma]').addEventListener('click', () => { const l = idioma === 'es' ? 'en' : 'es'; try { localStorage.setItem('idioma', l); } catch {} ponerIdioma(l); });
$('[data-copiar]')?.addEventListener('click', async (e) => { try { await navigator.clipboard.writeText(e.currentTarget.dataset.copiar); e.target.textContent = idioma === 'es' ? 'Copiado' : 'Copied'; } catch {} });
let guardado; try { guardado = localStorage.getItem('idioma'); } catch {}
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
let gl = !quieto && !new URLSearchParams(location.search).has('simple');
if (gl) { try { const c = document.createElement('canvas').getContext('webgl2'); gl = !!c; c?.getExtension('WEBGL_lose_context')?.loseContext(); } catch { gl = false; } }

if (!gl) { raiz.classList.remove('gl'); raiz.classList.add('simple'); ponerIdioma(guardado === 'en' ? 'en' : 'es'); } else iniciar().catch((e) => { console.error(e); raiz.classList.remove('gl'); raiz.classList.add('simple'); });

async function iniciar() {
  raiz.classList.add('gl');
  const secciones = $$('[data-cap]'); secciones.forEach((s, i) => { s.style.height = `calc(var(--vh) * ${LARGOS[i] * 100})`; });
  await Promise.all([document.fonts.load('900 expanded 40px Archivo'), document.fonts.load('600 40px Archivo'), document.fonts.load('40px Kalam')]).catch(() => {});

  const P = new Pantalla($('#lienzo')), escena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(33, 1, .05, 120); escena.add(cam);
  escena.environment = ambiente(P.r); escena.fog = new THREE.Fog(0xffffff, 14, 44);
  const key = new THREE.DirectionalLight(0xffffff, 3); key.castShadow = true; key.shadow.mapSize.setScalar(movil ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 24 }); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = 5; escena.add(key, key.target);
  const spot = new THREE.SpotLight(0xffdfb0, 0, 20, .30, 1, 1.6); spot.position.set(-1.2, 7, 1); spot.castShadow = true; spot.shadow.mapSize.setScalar(1024); spot.shadow.bias = -.0005; spot.shadow.radius = 4; escena.add(spot, spot.target);

  const { S, tl, E } = crear();
  // ---- etiquetas y sellos ----
  const tr = (es, en) => (idioma === 'en' ? en : es), tex = [];
  const L = (w, h, f) => { const t = lienzo(w, h, f); tex.push(t); return t; };
  const papel = (c, w, h) => { c.fillStyle = '#f4f2ec'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 14); c.fill(); };
  const guia = L(1024, 640, (c, w, h) => { papel(c, w, h); c.fillStyle = '#111'; c.font = '600 34px Archivo'; c.fillText(tr('De', 'From'), 56, 88); c.font = '800 62px Archivo'; c.fillText('Joaquín Álvarez', 56, 156); c.fillText('Mercado', 56, 222); c.fillRect(56, 262, w - 112, 5); c.font = '600 34px Archivo'; c.fillText(tr('Contenido', 'Contents'), 56, 322); c.font = '62px Kalam'; c.fillText(tr('Cosas. Algunas', 'Things. Some of'), 56, 396); c.fillText(tr('funcionan.', 'them work.'), 56, 466); for (let i = 0, x = 56; x < w - 70; i++) { const a = 3 + (i * 7919 % 5) * 3; c.fillRect(x, 520, a, 74); x += a + 4 + (i * 104729 % 4) * 3; } });
  const nombre = (t, pie, pieEn) => L(900, 420, (c, w, h) => { papel(c, w, h); c.fillStyle = '#111'; let z = 150; do { c.font = `900 ${z}px Archivo`; z -= 4; } while (c.measureText(t).width > w - 100); c.fillText(t, 50, 190); c.fillRect(50, 238, w - 100, 5); c.font = '62px Kalam'; c.fillText(tr(pie, pieEn), 50, 336); });
  const vacia = L(900, 520, (c, w, h) => { papel(c, w, h); c.fillStyle = '#111'; c.font = '600 40px Archivo'; c.fillText(tr('Para', 'To'), 56, 100); c.fillRect(56, 250, w - 112, 5); c.fillRect(56, 380, w - 112, 5); c.font = '104px Kalam'; c.fillStyle = '#2a4fae'; c.fillText(tr('¿tú?', 'you?'), 76, 226); });
  const sello = (es, en, pie, pieEn, color, giro) => L(800, 560, (c, w, h) => { c.translate(w / 2, h / 2); c.rotate(giro); c.strokeStyle = c.fillStyle = color; c.lineWidth = 16; c.beginPath(); c.roundRect(-330, -180, 660, 360, 34); c.stroke(); c.lineWidth = 5; c.beginPath(); c.roundRect(-306, -156, 612, 312, 22); c.stroke(); c.textAlign = 'center'; const n = tr(es, en).toUpperCase(); let z = 150; do { c.font = `900 ${z}px Archivo`; z -= 4; } while (c.measureText(n).width > 540); c.fillText(n, 0, 34); c.font = '600 50px Archivo'; c.fillText(tr(pie, pieEn), 0, 112);
    c.globalCompositeOperation = 'destination-out'; let s = 5; for (let i = 0; i < 1500; i++) { s = s * 16807 % 2147483647; const x = s % 760 - 380; s = s * 16807 % 2147483647; const y = s % 460 - 230; c.globalAlpha = .75; c.fillRect(x, y, 1 + s % 5, 1 + s % 4); } });

  // ---- objetos ----
  const caja = new Caja(); escena.add(caja); caja.pegar('frente', guia, .62, .388, .34, .5);
  const sellos = [['frente', sello('México', 'Mexico', 'De donde vengo', 'Where I’m from', '#8e1f2d', -.1), -.36, .42], ['der', sello('India', 'India', 'Ahora', 'Now', '#23408f', .07), 0, .40], ['atras', sello('Shanghái', 'Shanghai', 'Desde enero', 'From January', '#8e1f2d', -.06), 0, .46], ['izq', sello('Dubái', 'Dubai', 'Otro semestre', 'Another term', '#1d5a42', .09), 0, .40]].map(([l, t, x, y]) => caja.pegar(l, t, l === 'atras' ? 1.0 : .78, l === 'atras' ? .70 : .546, x, y, { roughness: 1 }));
  const otras = [new Caja(), new Caja({ w: 1.35, h: .95 }), new Caja(), new Caja()]; otras.forEach((c, i) => { c.position.x = E[i + 1]; escena.add(c); });
  otras[0].rotation.y = -.32; otras[1].rotation.y = .36; otras[2].rotation.y = .5; otras[3].rotation.y = -.2;
  caja.berri = caja.pegar('frente', nombre('Berri.co', 'Vendiendo', 'Selling'), .56, .261, -.36, .68);
  otras[0].pegar('frente', nombre('Pee Safe', 'India → México', 'India → Mexico'), .78, .364, -.2, .5); otras[1].pegar('frente', nombre('ScaNxt', 'Explorando', 'Exploring'), .74, .345, .12, .48); otras[2].pegar('frente', nombre('Hachi', 'Empezando', 'Just starting'), .78, .364, 0, .5); otras[3].pegar('frente', vacia, .80, .462, 0, .36);
  const rio = new Rio(), parque = new Parque(), banda = new Banda(), vistas = new Vistas(), berri = new Berri(), fotos = new Impresos(); escena.add(rio, parque, banda, vistas, berri); cam.add(fotos);
  vistas.position.y = -.25;
  const app = textura('/v2/3d/app.webp'), vids = ['trisol', 'kidzania', 'kavak', 'clip', 'theory11'].map((n) => video(`/assets/video/abre-${n}.mp4`));
  const tels = vids.map((v, i) => { const t = new Telefono(i ? v.t : app, v.t); escena.add(t); return t; });
  const fondoCaja = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: materiales().carton.map.clone(), normalMap: materiales().carton.normalMap, roughness: 1 })); { const uv = fondoCaja.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 9, uv.getY(i) * 9); } fondoCaja.receiveShadow = true; escena.add(fondoCaja);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .4, color: 0x1a1208, fog: false })); piso.receiveShadow = true; piso.position.y = .004; escena.add(piso);
  const rot = lienzo(2048, 1280, (c, w) => { c.fillStyle = '#0d0c0a'; c.textBaseline = 'alphabetic'; c.font = '900 expanded 560px Archivo'; c.textAlign = 'left'; const a = tr('Hago', 'I make'), b = tr('cosas.', 'things.'); c.fillText(a, 20, 480, w - 60); c.textAlign = 'right'; c.fillText(b, w - 20, 1180, w - 60); }); tex.push(rot);
  const titulo = new THREE.Mesh(new THREE.PlaneGeometry(5.3, 3.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: rot, transparent: true, fog: false })); titulo.position.set(0, .002, -.05); titulo.renderOrder = -1; escena.add(titulo);
  const luzCaja = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.6, 1.1), transparent: true, opacity: 0, fog: false })); luzCaja.position.set(E[4], .08, 0); luzCaja.rotation.y = -.2; escena.add(luzCaja);
  alCambiar.push(() => tex.forEach((t) => t.pintar()));
  ponerIdioma(guardado === 'en' ? 'en' : 'es');

  // ---------- Textos ----------
  const textos = []; const reg = () => { textos.length = 0; secciones.forEach((s, i) => $$('[data-a]', s).forEach((e) => { const a = INICIO[i] + +e.dataset.a, b = INICIO[i] + +e.dataset.b; const ps = []; $$('[data-p]', e).forEach((l) => { const pal = l.textContent.trim().split(/\s+/); l.replaceChildren(...pal.flatMap((w) => { const o = document.createElement('span'), n = document.createElement('span'); o.className = 'pal'; n.textContent = w; o.append(n); ps.push(n); return [o, ' ']; })); }); textos.push({ e, a, b, ps, u: -1 }); })); };
  reg(); alCambiar.push(reg);
  const nums = $$('[data-num]').map((e) => ({ e, hasta: +e.dataset.num, a: +e.dataset.na, b: +e.dataset.nb, pot: +(e.dataset.pot || 1) })), fmt = (n) => Math.round(n).toLocaleString('en-US');
  function moverTextos(T) {
    for (const x of textos) {
      const p = clamp((T - x.a) / .5), q = clamp((T - x.b) / .28), id = p * 2 + q * 7 + (p ? 0 : -1); if (id === x.u) continue; x.u = id;
      const vis = p > 0 && q < 1; x.e.style.opacity = vis ? (x.ps.length ? 1 : paso(p, .25, .9)) * (1 - q) : 0; x.e.style.pointerEvents = vis && p > .5 && q < .5 ? 'auto' : 'none'; x.e.style.transform = `translate3d(0,${(-q * q * 9).toFixed(2)}vh,0)`;
      const n = x.ps.length; for (let i = 0; i < n; i++) { const k = clamp((p * (1 + .6) - i / n * .6)), e = 1 - Math.pow(1 - k, 3); x.ps[i].style.transform = `translate3d(0,${((1 - e) * 112).toFixed(1)}%,0) rotate(${((1 - e) * 5).toFixed(2)}deg)`; }
    }
    for (const n of nums) { const v = n.hasta * Math.pow(clamp((T - n.a) / (n.b - n.a)), n.pot), s = fmt(v); if (s !== n.s) { n.s = s; n.e.textContent = s; } }
  }

  // ---------- Scroll ----------
  let W, H, HT; const medir = () => { W = innerWidth; H = innerHeight; HT = secciones[0].offsetHeight / LARGOS[0]; P.medir(W, H); cam.aspect = W / H; };
  let lenis; // nace al final: mientras carga, el scroll de la toma es el nativo
  medir(); let ancho = W; addEventListener('resize', () => { if (movil && innerWidth === ancho && Math.abs(innerHeight - H) < 160) return; ancho = innerWidth; medir(); lenis?.resize(); });
  const ir = (T, o = {}) => lenis?.scrollTo(T * HT, { duration: 1.8, ...o });
  const DESTINO = [0, 3.0, 7.95, 14.35, 18.2, 23.7, 29.0, 37.6];
  $$('[data-ir]').forEach((a) => a.addEventListener('click', (e) => { if (!lenis) return; e.preventDefault(); const c = +a.dataset.ir; ir(DESTINO[c], { duration: 2.2 }); history.replaceState(null, '', c ? `#cap-${c}` : location.pathname); }));
  document.addEventListener('focusin', (e) => { const x = textos.find((t) => t.e.contains(e.target)); if (lenis && x && e.target.matches(':focus-visible')) { const T = lenis.scroll / HT; if (T < x.a + .45 || T > x.b) ir(Math.min(x.a + .55, TOTAL - 1), { immediate: true }); } });

  const raton = { x: 0, y: 0, sx: 0, sy: 0 }; addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { raton.x = e.clientX / W * 2 - 1; raton.y = e.clientY / H * 2 - 1; } }, { passive: true });
  const son = new Sonido(), bs = $('[data-sonido]'); bs.addEventListener('click', () => { const on = son.alternar(); bs.setAttribute('aria-pressed', on); });

  // ---------- Cuadro ----------
  const cinta = $('[data-cinta]'), rotulo = $('[data-rotulo]'), nav = $$('.guia a'), v3 = new THREE.Vector3(), tg = new THREE.Vector3(); let capAct = -1, intro = 0, vel = 0, tAnt = 0;
  const copiar = (c, o) => c.setRGB(o.r, o.g, o.b);
  function cuadro(T, t) {
    tl.time(clamp(T, 0, TOTAL - 1)); const m = mundoEn(T), vertical = W / H < .9;
    const c = S.cam, b = S.b;
    // mundo visible
    rio.visible = m === 1; parque.visible = m === 2; banda.visible = m === 5; berri.visible = m === 6; vistas.visible = m === 3 && S.vis.k > 0 && S.vis.al > 0; titulo.visible = m === 0; piso.visible = m !== 1 && m !== 3 && m !== 5;
    fondoCaja.visible = m === 3 && S.spot.i > .5; caja.visible = m !== 3 || T > 21.9; otras.forEach((o, i) => { o.visible = m === 6 && Math.abs(c.tx - E[i + 1]) < 9; }); luzCaja.visible = otras[3].visible && S.brillo.v > 0;
    tels.forEach((x, i) => { x.visible = m === 3 && T > 13.6 && S.tel.y > .36 * (T > 22) && (i === 0 || S.fan.v > .01); const v = vids[i].v, toca = x.visible && T > 17.1; if (toca && v.paused && !document.hidden) v.play().catch(() => {}); else if (!toca && !v.paused) v.pause(); });
    // caja
    const fl = b.flota, caida = m === 0 ? Math.pow(1 - clamp(intro * 1.9), 2) * 6 : 0, reb = m === 0 && intro < 1 ? Math.abs(Math.sin(clamp((intro - .526) / .474) * Math.PI)) * .16 * (1 - intro) * 2 : 0;
    caja.position.set(b.x, b.y + fl * (Math.sin(t * 1.5) * .035 + Math.sin(t * 2.3) * .015) + caida + reb, b.z); caja.rotation.set(b.rx + fl * Math.sin(t * 1.1) * .045, b.ry + fl * Math.sin(t * .5) * .08 + caida * .12, b.rz + fl * Math.cos(t * 1.35) * .04);
    caja.poner({ a: b.a, b: b.bb, cinta: b.cinta }); caja.berri.visible = m === 6;
    ['a', 'b', 'c', 'd'].forEach((n, i) => { const s = S.sel[n], q = sellos[i]; q.visible = s > .02 && !(m === 6 && i === 0); q.material.opacity = Math.min(1, s * 1.1) * .92; q.scale.setScalar(1 + (1 - s) * .8); });
    if (m === 6) { otras[0].poner({ a: 1, b: 1, cinta: S.c2.cinta }); otras[1].poner({ a: S.c3.a, b: S.c3.a * .9 }); otras[2].poner({ fold: S.c4.f, a: 0, b: 0 }); otras[3].poner({ fold: S.c5.f, a: S.c5.a, b: S.c5.bb }); berri.mover(S.berri.v, t); berri.visible &&= c.tx < 7; luzCaja.material.opacity = S.brillo.v; }
    if (m === 1) { rio.mover(S.rio.off, t, caja.position); rio.u.cielo.value.setRGB(S.arr.r, S.arr.g, S.arr.b); rio.u.hor.value.setRGB(S.aba.r, S.aba.g, S.aba.b); }
    if (m === 2) parque.mover(S.par.cae, S.par.entra, S.par.crece, t);
    if (m === 5) banda.mover(S.banda.x + t * .25);
    if (m === 3) { const q = S.tel, f = S.fan.v; tels.forEach((x, i) => { const l = [0, -1, 1, -2, 2][i]; x.position.set(q.x + l * 1.06 * f, q.y - Math.abs(l) * .05 * f + Math.sin(t * 1.1 + i) * .025 * (T > 18 ? 1 : 0), q.z - Math.abs(l) * .38 * f); x.rotation.set(q.rx, q.ry - l * .24 * f, q.rz); x.scale.setScalar(q.s); x.u.luz.value = q.luz; x.u.k.value = q.mix; }); vistas.u.k.value = S.vis.k; vistas.u.al.value = S.vis.al; vistas.u.t.value = t; vistas.u.px.value = P.rt.height / (2 * Math.tan(cam.fov * Math.PI / 360)); }
    // luz
    key.intensity = S.key.i; copiar(key.color, S.key); tg.set(c.tx, 0, m === 1 ? -1 : 0); key.target.position.copy(tg); key.position.set(S.key.x, S.key.y, S.key.z).normalize().multiplyScalar(13).add(tg); spot.intensity = S.spot.i; if (m !== cuadro.m) { cuadro.m = m; const d = m === 3 ? 0 : 400; spot.position.set(-1.2 + d, 7, 1); spot.target.position.set(d, 0, 0); spot.target.updateMatrixWorld(); spot.shadow.needsUpdate = true; } spot.shadow.autoUpdate = m === 3; escena.environmentIntensity = S.amb.v; piso.material.opacity = S.som.v;
    copiar(escena.fog.color, S.aba); escena.fog.near = m === 1 ? 10 : 200; escena.fog.far = m === 1 ? 40 : 400;
    // fondo
    const u = P.mFin.uniforms; copiar(u.arr.value, S.arr); copiar(u.aba.value, S.aba); copiar(u.luz.value, S.luzC); u.foco.value.set(S.foco.x, S.foco.y, S.foco.i); u.hz.value.set(S.hz.y, S.hz.w, 0, 0); u.vin.value = S.vin.v; u.tiempo.value = t;
    // cámara: en vertical se aleja, salvo cuando está pegada al cartón
    raton.sx += (raton.x - raton.sx) * .05; raton.sy += (raton.y - raton.sy) * .05; tg.set(c.tx, c.ty, c.tz); v3.set(c.x, c.y, c.z).sub(tg); const dist = v3.length(), libre = paso(dist, 1.1, 3.6); if (vertical) v3.multiplyScalar(1 + libre * (.42 + (m === 0 ? .5 * (1 - paso(T, .1, 1.3)) : 0)));
    const g = libre * .05; v3.applyAxisAngle(THREE.Object3D.DEFAULT_UP, -raton.sx * g); v3.y += raton.sy * g * dist * .5; cam.position.copy(tg).add(v3); cam.fov = c.fov; cam.lookAt(tg);
    const dx = vertical ? -.25 * paso(T, 5, 5.6) * (1 - paso(T, 6.35, 6.8)) : .085 * libre * LADO(T), dy = vertical ? .07 * libre + .11 * paso(T, 28.2, 28.9) * (1 - paso(T, 30, 30.6)) + .13 * paso(T, 36.9, 37.5) : 0; cam.setViewOffset(W, H, -dx * W, -dy * H, W, H);
    fotos.position.set(0, 0, 0); if (vertical) { const al = Math.tan(c.fov * Math.PI / 360) * 6; fotos.position.set(-dx * al * W / H, dy * al, 0); } cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    if (m === 1) { // el horizonte del fondo sigue a la cámara
      v3.set(0, 0, -1).transformDirection(cam.matrixWorld); v3.y = 0; v3.normalize().multiplyScalar(90).add(cam.position); v3.y = cam.position.y - 1; v3.project(cam); const hy = v3.y * .5 + .5; u.hz.value.set(hy + .24, .24, 0, 0); u.foco.value.y = hy + .03; }
    fotos.vel.value = clamp(vel, -1, 1); fotos.mover(T, t, cam, W, H);
    P.pintar(escena, cam);
  }
  // hacia dónde se corre el objeto para dejarle sitio al texto (+1 derecha)
  function LADO(T) { const k = [[0, 0], [2.6, 0], [3, 1], [7, .6], [8, .5], [11, 0], [12.6, 0], [13.3, 0], [14.2, 1], [17.2, 1], [18, 1], [20.5, .6], [21, 0], [23.2, 0], [23.8, 1.3], [27.2, 1.3], [27.8, 0], [28.6, .5], [34, .9], [34.6, 0], [36.2, 0], [36.9, 1.6], [40, 1.6]]; for (let i = 1; i < k.length; i++) if (T < k[i][0]) return mezcla(k[i - 1][1], k[i][1], paso(T, k[i - 1][0], k[i][0])); return 1.6; }

  function marco(T) {
    let cap = 0; for (let i = 0; i < 8; i++) if (T >= INICIO[i] - .25) cap = i;
    cinta.style.transform = `scaleX(${clamp(T / (TOTAL - 1)).toFixed(4)})`;
    if (cap !== capAct) { capAct = cap; raiz.dataset.capitulo = cap; nav.forEach((a, i) => { if (i + 1 === cap) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); }); rotulo.textContent = cap ? `${cap}. ${nav[cap - 1].textContent}` : ''; }
    return cap;
  }
  alCambiar.push(() => { capAct = -1; });

  // ---------- Carga: precalentar cada mundo para que no haya tirones ----------
  const barra = $('[data-carga]'), cuenta = $('[data-cuenta]'); let visto = 0;
  const avance = (p) => { visto = Math.max(visto, p); barra.style.transform = `scaleX(${visto})`; cuenta.textContent = `${Math.round(visto * 100)}%`; };
  await new Promise((ok) => { let listo = false; const fin = () => { if (!listo) { listo = true; ok(); } }; manager.onProgress = (_, n, tot) => avance(n / tot * .8); manager.onLoad = fin; setTimeout(fin, 15000); manager.itemStart('x'); manager.itemEnd('x'); });
  for (const [i, T] of [.5, 4, 5.9, 9.5, 12.4, 14.6, 19.5, 21.8, 25, 29.4, 33.4, 35.2, 37.5].entries()) { cuadro(T, 1); avance(.8 + (i + 1) / 13 * .2); await new Promise(requestAnimationFrame); }
  fotos.hojas.forEach((h) => { const q = h.material.uniforms.m.value; if (!q.isVideoTexture) P.r.initTexture(q); });

  let T0 = performance.now(), lento = 0, n = 0; const ini = T0; let listoIntro = false;
  // los capítulos aparecen hasta ahora; al recargar se vuelve a donde se estaba
  raiz.classList.add('lista'); medir(); lenis = new Lenis({ lerp: .085, wheelMultiplier: .9, syncTouch: false, anchors: false });
  const tipo = performance.getEntriesByType('navigation')[0]?.type; let previo = 0; try { previo = +sessionStorage.getItem('v2-T') || 0; } catch {} if ((tipo === 'reload' || tipo === 'back_forward') && previo > 2.3 && !location.hash) lenis.scrollTo(previo * HT, { immediate: true, force: true });
  addEventListener('pagehide', () => { try { sessionStorage.setItem('v2-T', lenis.scroll / HT); } catch {} });
  const h = /^#cap-([1-7])$/.exec(location.hash); if (h) lenis.scrollTo(DESTINO[+h[1]] * HT, { immediate: true, force: true });
  function bucle(ahora) {
    if (!bucle.off) requestAnimationFrame(bucle);
    if (document.hidden) { T0 = ahora; return; }
    const dt = Math.min(100, ahora - T0); T0 = ahora; lenis.raf(ahora);
    const t = (ahora - ini) / 1000, T = lenis.scroll / HT; intro = clamp((t - .25) / 1.25); if (intro === 1 && !listoIntro) { listoIntro = true; raiz.classList.add('abierta'); }
    vel += ((T - tAnt) / dt * 16 * 9 - vel) * .12; tAnt = T;
    if (T > 2.15 || !window.__toma?.activa) cuadro(T, t); moverTextos(T); son.mover(T, marco(T), vel);
    // si el equipo no puede, baja resolución poco a poco; nunca se traba
    if (t > 4 && ++n > 40) { lento += ((dt > 22 ? 1 : 0) - lento) * .04; if (lento > .55 && P.escala > .5) { P.escala = Math.max(.5, P.escala - .12); P.medir(W, H); lento = 0; n = 0; } }
    M.dt = dt; M.T = T;
  }
  const M = window.__v2 = { ir: (T) => { lenis.scrollTo(T * HT, { immediate: true, force: true }); }, P, S, info: () => ({ T: M.T, dt: M.dt, escala: P.escala, calls: P.r.info.render.calls, tris: P.r.info.render.triangles, prog: P.r.info.programs.length }) };
  requestAnimationFrame(bucle);
}
