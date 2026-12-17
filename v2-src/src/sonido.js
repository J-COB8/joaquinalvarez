// Sonido sintetizado aquí mismo: cero archivos. Apagado hasta que alguien lo prende.
import { clamp } from './base.js';
const ESC = [[180, .05], [520, .16], [900, .07], [90, .10], [240, .09], [320, .13], [200, .05], [260, .06]];
export class Sonido {
  constructor() { this.on = false; this.ult = 0; }
  alternar() {
    if (!this.c) { const c = this.c = new (window.AudioContext || window.webkitAudioContext)(); this.out = c.createGain(); this.out.gain.value = 0; this.out.connect(c.destination);
      const b = this.ruido = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.2; }
      const s = c.createBufferSource(); s.buffer = b; s.loop = true; this.f = c.createBiquadFilter(); this.f.type = 'lowpass'; this.g = c.createGain(); this.g.gain.value = 0; s.connect(this.f).connect(this.g).connect(this.out); s.start(); }
    this.on = !this.on; this.c.resume(); this.out.gain.setTargetAtTime(this.on ? .9 : 0, this.c.currentTime, .15); return this.on;
  }
  golpe(f = 95, v = .5) { const c = this.c, o = c.createOscillator(), g = c.createGain(), n = c.currentTime; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f * .4, n + .16); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + .22); o.connect(g).connect(this.out); o.start(); o.stop(n + .25); this.roce(700, .06, v * .5); }
  roce(f = 2600, d = .22, v = .25) { const c = this.c, s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(), n = c.currentTime; s.buffer = this.ruido; s.playbackRate.value = 3; q.type = 'bandpass'; q.frequency.setValueAtTime(f, n); q.frequency.linearRampToValueAtTime(f * 1.7, n + d); q.Q.value = .8; g.gain.setValueAtTime(v * 4, n); g.gain.exponentialRampToValueAtTime(.001, n + d); s.connect(q).connect(g).connect(this.out); s.start(n, Math.random() * 3, d + .05); }
  mover(T, cap, vel) {
    if (this.c && this.on) {
      const [f, v] = ESC[cap], n = this.c.currentTime; this.f.frequency.setTargetAtTime(f + Math.abs(vel) * 500, n, .3); this.g.gain.setTargetAtTime(v + clamp(Math.abs(vel)) * .06, n, .4);
      const cruza = (x) => (this.ult < x && T >= x);
      if (Math.abs(T - this.ult) < .6) { for (const x of [7.75, 28.55]) if (cruza(x)) this.roce(); for (const x of [14.07, 14.39, 22.7]) if (cruza(x)) this.golpe(70, .6); for (const x of [23.58, 25.07, 26.17, 27.27]) if (cruza(x)) this.golpe(130, .7); if (T > 8.1 && T < 9.7 && T > this.ult && Math.random() < .5) this.roce(1800 + Math.random() * 1800, .05, .10); }
    }
    this.ult = T;
  }
}
