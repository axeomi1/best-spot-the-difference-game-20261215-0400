// Tiny WebAudio synth: chimes for finds, buzz for misses, fanfare.
export class SoundBank {
  constructor() { this.ctx = null; this.muted = false; }
  ensure() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  tone(freq, dur, type, gain, delay) {
    if (this.muted) return;
    const ctx = this.ensure(); if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || 'sine'; osc.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  found(combo) {
    const base = 660 + Math.min(combo, 8) * 60;
    this.tone(base, 0.16, 'sine', 0.14);
    this.tone(base * 1.5, 0.22, 'sine', 0.12, 0.07);
  }
  miss() { this.tone(150, 0.22, 'sawtooth', 0.07); }
  hint() { this.tone(1180, 0.14, 'triangle', 0.1); this.tone(1560, 0.18, 'triangle', 0.09, 0.09); }
  click() { this.tone(520, 0.06, 'triangle', 0.06); }
  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.34, 'triangle', 0.13, i * 0.13));
  }
  tick() { this.tone(980, 0.05, 'square', 0.04); }
}
