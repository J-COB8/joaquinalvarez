// El guion. La unidad de tiempo es una pantalla de scroll.
import gsap from 'gsap';
import { rgb } from './base.js';

export const LARGOS = [2.5, 5, 6, 4, 5.5, 5, 8, 3.5];
export const INICIO = LARGOS.map((_, i) => LARGOS.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = LARGOS.reduce((a, b) => a + b, 0);
// cortes: siempre con el cartón llenando la pantalla, o dentro de la caja
export const CORTES = [2.3, 7.35, 13.45, 23.05, 28.0];
export const mundoEn = (t) => [0, 1, 2, 3, 5, 6][CORTES.filter((c) => t >= c).length];
const Q = Math.PI / 2;

export function crear() {
  const S = {
    cam: { x: .9, y: 5.4, z: 5.6, tx: 0, ty: .15, tz: 0, fov: 33, sx: 0 },
    b: { x: 0, y: 0, z: 0, rx: 0, ry: -.38, rz: 0, a: 1, bb: 1, cinta: 1, flota: 0 },
    arr: rgb('#ffdf2b'), aba: rgb('#fccb04'), luzC: rgb('#fff2a0'), foco: { x: .5, y: .6, i: .1 }, hz: { y: .5, w: .5 },
    key: { i: 3.4, x: -4, y: 7, z: 3.5, ...rgb('#fff4e2') }, amb: { v: .75 }, spot: { i: 0 }, vin: { v: .22 }, som: { v: .42 }, titulo: { v: 1 },
    rio: { off: 0 }, niebla: { n: 14, f: 44 }, par: { cae: 0, entra: 0, crece: 0 },
    tel: { x: 0, y: 6, z: 0, rx: -Q, ry: 0, rz: .25, luz: 1, mix: 0, s: 1 }, fan: { v: 0 }, vis: { k: 0, al: 1 },
    banda: { x: 0 }, sel: { a: 0, b: 0, c: 0, d: 0 }, berri: { v: 0 }, c2: { cinta: .0 }, c3: { a: .2 }, c4: { f: 0 }, c5: { f: 0, a: 0, bb: 0 }, brillo: { v: 0 },
  };
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } });
  const k = (t, d, o, p, ease) => tl.to(o, { ...p, duration: d, ...(ease ? { ease } : {}) }, t);
  const ya = (t, o, p) => tl.set(o, p, t);
  const fondo = (t, d, arr, aba, hy, hw) => { k(t, d, S.arr, rgb(arr)); k(t, d, S.aba, rgb(aba)); if (hy != null) k(t, d, S.hz, { y: hy, w: hw }); };
  const fondoYa = (t, arr, aba, hy, hw) => { ya(t, S.arr, rgb(arr)); ya(t, S.aba, rgb(aba)); ya(t, S.hz, { y: hy, w: hw }); };

  // ---- Prólogo: estudio amarillo ----
  k(.15, 1.25, S.cam, { x: -1.6, y: 1.5, z: 4.6, tx: 0, ty: .5 }); k(.15, 1.35, S.b, { ry: 0 });
  k(1.4, .9, S.cam, { x: -.34, y: .42, z: 1.02, tx: -.34, ty: .42, tz: .5, fov: 30 }, 'power2.in'); k(1.2, .6, S.foco, { i: 0 });

  // ---- 1. La frontera ----
  ya(2.3, S.key, { x: -5, y: 3.2, z: -5, i: 4.2, ...rgb('#ffc58a') }); ya(2.3, S.amb, { v: .62 }); ya(2.3, S.vin, { v: .5 }); ya(2.3, S.foco, { x: .38, y: .56, i: .55 }); ya(2.3, S.luzC, rgb('#ff9a4a'));
  fondoYa(2.3, '#23466b', '#e99a5c', .72, .28); k(2.35, .5, S.b, { y: -.36, flota: 1 });
  k(2.3, 1.1, S.cam, { x: 2.3, y: 1.55, z: 4.7, tx: -.1, ty: .25, tz: -1.6, fov: 38 }, 'power2.out');
  tl.fromTo(S.rio, { off: 0 }, { off: 55.5, duration: 4.6, ease: 'sine.inOut' }, 2.3);
  k(3.4, 1.5, S.cam, { x: -1.9, y: .62, z: 4.2, tx: .15, ty: .45, tz: -3 }); k(3.2, 1.5, S.b, { ry: .5 });
  k(4.9, 1.2, S.cam, { x: 2.6, y: 1.15, z: 4.9, tx: -1.0, ty: 1.15, tz: -3.2 }); k(4.8, 1.5, S.b, { ry: -.35 });
  k(5.2, 1.6, S.foco, { i: .8 }); fondo(5, 1.5, '#1c3557', '#d9793f');
  k(6.35, .95, S.cam, { x: 0, y: 1.86, z: .03, tx: 0, ty: 1, tz: 0, fov: 30 }, 'power2.in'); k(6.35, .8, S.b, { ry: 0, y: 0, flota: 0 });

  // ---- 2. Sin presupuesto ----
  ya(7.35, S.key, { x: 4.5, y: 7.5, z: 3.5, i: 3.6, ...rgb('#fff0d6') }); ya(7.35, S.amb, { v: .85 }); ya(7.35, S.vin, { v: .35 }); ya(7.35, S.foco, { x: .7, y: .85, i: .3 }); ya(7.35, S.luzC, rgb('#fff3cf')); ya(7.35, S.som, { v: .5 });
  fondoYa(7.35, '#a9c9dc', '#c8a478', .62, .16);
  k(7.35, .9, S.cam, { x: 1.4, y: 2.0, z: 7.2, tx: 0, ty: 1.25, fov: 36 }, 'power2.out');
  k(7.7, .25, S.b, { cinta: 0 }, 'power1.in'); k(7.95, .5, S.b, { a: -1.05 }, 'back.out(1.6)'); k(8.1, .5, S.b, { bb: -.9 }, 'back.out(1.6)');
  k(8.05, 1.7, S.par, { cae: 1 }, 'none');
  k(8.3, 2.2, S.cam, { x: -2.4, y: 2.2, z: 8.2, ty: 1.6 });
  k(10.4, 1.25, S.par, { entra: 1 }, 'none'); k(10.4, 1.4, S.cam, { x: 0, y: 2.3, z: 8.6, ty: 1.75 });
  k(11.35, 1.2, S.par, { crece: 1 }, 'none'); k(11.3, 1.2, S.key, { i: 4.2 });
  k(11.8, 1, S.cam, { x: .9, y: 1.7, z: 9, ty: 2.15 });
  k(12.75, .7, S.cam, { x: 0, y: .5, z: .02, tx: 0, ty: 0, tz: 0, fov: 44 }, 'power3.in'); fondo(13.15, .28, '#000000', '#000000'); k(13.1, .3, S.key, { i: 0 }); k(13.1, .3, S.amb, { v: .05 }); k(13.1, .3, S.foco, { i: 0 });

  // ---- 3. El primer fracaso: adentro de la caja ----
  ya(13.45, S.cam, { x: 0, y: 7, z: 1.5, tx: 0, ty: 0, tz: 0, fov: 32 }); ya(13.45, S.vin, { v: .6 }); ya(13.45, S.amb, { v: .12 });
  k(13.5, .5, S.spot, { i: 62 }); k(13.45, 1.2, S.cam, { y: 3.5, z: 2.3 }, 'power2.out');
  k(13.65, .42, S.tel, { y: .075 }, 'power2.in'); k(14.07, .16, S.tel, { y: .3, rx: -Q + .16 }, 'power2.out'); k(14.23, .16, S.tel, { y: .075, rx: -Q }, 'power2.in');
  k(14.7, .9, S.cam, { x: -1, y: 2.5, z: 2.7 }); k(15.5, .05, S.tel, { luz: .25 }); k(15.58, .04, S.tel, { luz: .9 }); k(15.7, .12, S.tel, { luz: 0 });
  k(15.6, .9, S.spot, { i: 20 }); k(15.6, 1.5, S.cam, { x: .7, y: 5.2, z: 3.8 });

  // ---- 4. Aprendí a vender: el mismo teléfono ----
  ya(17.1, S.tel, { mix: 1 });
  k(17.15, .9, S.tel, { y: 1.25, rx: 0, rz: 0, ry: -.3 }, 'power2.inOut'); k(17.15, 1.1, S.cam, { x: 0, y: 1.35, z: 4.5, ty: 1.2, fov: 34 }); k(17.75, .25, S.tel, { luz: 1.15 }); k(17.2, .7, S.spot, { i: 0 }); k(17.3, 1, S.amb, { v: .9 });
  k(17.8, .8, S.vis, { k: .0027 }, 'none'); fondo(17.6, 1, '#05070f', '#0b0f1e', .5, .4);
  k(18.5, 1.4, S.cam, { y: 2, z: 6.4, ty: 1 }); k(18.4, 1.6, S.tel, { ry: .25 });
  k(19.3, 1.4, S.vis, { k: 1 }, 'power2.in'); k(19.5, 1.7, S.cam, { x: 1.2, y: 4.6, z: 10.5, ty: .6, fov: 42 });
  k(21.0, .75, S.fan, { v: 1 }, 'power2.out'); k(20.95, .9, S.cam, { x: 0, y: 1.45, z: 6.6, ty: 1.0, fov: 34 }); k(21, .9, S.tel, { ry: 0, y: 1.45 }); k(21.2, .8, S.vis, { al: .55 });
  // los teléfonos bajan a la caja y la caja se cierra
  ya(21.9, S.b, { x: 0, y: -2.6, z: 0, ry: .0, a: -1, bb: -1, cinta: 0 });
  k(22.0, .45, S.b, { y: 0 }, 'power2.out'); k(22.0, .4, S.fan, { v: 0 }); k(22.0, .35, S.tel, { y: 1.9 }); k(22.35, .28, S.tel, { y: .35, s: .55 }, 'power2.in'); k(22.4, .3, S.vis, { al: 0 }); k(22.0, .5, S.key, { i: 2.2, x: -3, y: 6, z: 5, ...rgb('#ffffff') });
  k(22.55, .16, S.b, { bb: 1 }); k(22.64, .16, S.b, { a: 1 }); k(22.76, .12, S.b, { cinta: 1 });
  k(22.3, .75, S.cam, { x: .35, y: .45, z: 1.0, tx: .35, ty: .45, tz: .5, fov: 30 }, 'power2.in');

  // ---- 5. Afuera ----
  ya(23.05, S.key, { x: 3, y: 6.5, z: 4.5, i: 2.6, ...rgb('#fff6ea') }); ya(23.05, S.amb, { v: .7 }); ya(23.05, S.vin, { v: .5 }); fondoYa(23.05, '#14161a', '#23262b', .4, .3);
  k(23.05, .9, S.cam, { x: 0, y: 1.35, z: 5.9, tx: 0, ty: .95, tz: 0, fov: 34 }, 'power2.out');
  tl.fromTo(S.banda, { x: 0 }, { x: 15, duration: 4.95, ease: 'none' }, 23.05);
  k(23.45, .14, S.sel, { a: 1 }, 'power3.in');
  [['b', 24.5], ['c', 25.6], ['d', 26.7]].forEach(([n, t], i) => { k(t - .12, .55, S.b, { ry: -Q * (i + 1) }, 'power2.inOut'); k(t + .46, .12, S.sel, { [n]: 1 }, 'power3.in'); });
  k(24.2, 1.6, S.cam, { x: .7, z: 5.4, y: 1.1 }); k(25.8, 1.4, S.cam, { x: -.5, z: 5.2, y: 1.5 });
  k(27.3, .7, S.cam, { x: .3, y: .42, z: 1.15, tx: .3, ty: .42, tz: .7, fov: 28 }, 'power2.in');

  // ---- 6. Ahora: cuatro cajas, cuatro etapas ----
  const E = [0, 6.5, 13, 20, 27.5];
  ya(28, S.key, { x: -3.5, y: 8, z: 5, i: 3.1, ...rgb('#fff7ee') }); ya(28, S.amb, { v: .8 }); ya(28, S.vin, { v: .25 }); ya(28, S.som, { v: .34 }); ya(28, S.b, { ry: Q }); fondoYa(28, '#d3dce4', '#b9c6d1', .45, .45);
  k(28, .9, S.cam, { x: .4, y: 2.1, z: 6.2, tx: 0, ty: 1.05, tz: 0, fov: 34 }, 'power2.out'); k(28, .9, S.b, { ry: .3 }, 'power2.out');
  k(28.5, .2, S.b, { cinta: 0 }); k(28.65, .4, S.b, { a: -1.05 }, 'back.out(1.5)'); k(28.75, .4, S.b, { bb: -.95 }, 'back.out(1.5)'); k(28.75, .9, S.berri, { v: 1 }, 'power2.out'); fondo(28.4, .8, '#e9b9c2', '#cf8f9d');
  [[E[1], 30.05, '#bfe0d6', '#93c4b6'], [E[2], 31.45, '#d9dcae', '#b7bd83'], [E[3], 32.85, '#f2c9a0', '#dca06c']].forEach(([x, t, a, b], i) => { k(t, .75, S.cam, { x: x + (i % 2 ? -.6 : .6) - (i === 2 && innerWidth > innerHeight * .9 ? .6 : 0), tx: x - (i === 2 && innerWidth > innerHeight * .9 ? .6 : 0), y: i === 2 ? 3.5 : 2.1, z: i === 2 ? 6.4 : 5.6, ty: i === 2 ? .2 : .7 }, 'power2.inOut'); fondo(t, .75, a, b); });
  k(29.9, .4, S.berri, { v: 1 }); k(30.7, .6, S.c2, { cinta: .55 }); k(32.0, .7, S.c3, { a: -.8 }); k(33.6, .7, S.c4, { f: .34 }, 'power1.inOut');
  // la vida alrededor
  k(34.25, .9, S.cam, { x: 24, tx: 24, y: 2.2, z: 8, ty: 1 }); fondo(34.25, .9, '#e8edf1', '#cdd7df');

  // ---- 7. Lo que sigue: una caja nueva ----
  k(35.75, .95, S.cam, { x: E[4] + .5, y: 3.6, z: 6.6, tx: E[4], ty: .4 }); fondo(35.8, .9, '#ffdf2b', '#fccb04', .5, .5); k(35.8, .9, S.luzC, rgb('#fff2a0')); ya(35.7, S.foco, { x: .5, y: .5 }); k(35.8, 1, S.foco, { i: .1 });
  k(36.1, .9, S.c5, { f: 1 }, 'power2.inOut'); k(36.9, .5, S.c5, { a: -.8 }, 'back.out(1.4)'); k(36.95, .5, S.c5, { bb: -.95 }, 'back.out(1.4)'); k(36.9, .8, S.brillo, { v: 1 });
  k(36.8, 1.3, S.cam, { x: E[4] - .5, y: 1.9, z: 5.2, ty: .75 }); k(38.1, .4, S.cam, { y: 1.8, z: 5 });
  tl.set({}, {}, TOTAL - 1);
  return { S, tl, E };
}
