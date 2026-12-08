/* KOTA KITA - audio.js : tiny procedural sound effects (no audio files needed) */
(function () {
  const KK = (window.KK = window.KK || {});
  const A = (KK.Audio = {
    enabled: true,
    ctx: null,
    unlock() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      } catch (e) { /* audio unavailable */ }
    },
    tone(freq, start, dur, type, vol) {
      const c = this.ctx;
      if (!c) return;
      const t = c.currentTime + start;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.02);
    },
    play(name) {
      if (!this.enabled) return;
      this.unlock();
      if (!this.ctx) return;
      switch (name) {
        case 'click': this.tone(620, 0, 0.06, 'triangle', 0.06); break;
        case 'open': this.tone(440, 0, 0.08, 'triangle', 0.07); this.tone(660, 0.07, 0.1, 'triangle', 0.07); break;
        case 'ok': this.tone(523, 0, 0.1, 'sine', 0.08); this.tone(784, 0.09, 0.14, 'sine', 0.08); break;
        case 'coin': this.tone(988, 0, 0.08, 'square', 0.04); this.tone(1319, 0.07, 0.18, 'square', 0.04); break;
        case 'buy': this.tone(700, 0, 0.07, 'square', 0.035); this.tone(520, 0.06, 0.1, 'square', 0.035); break;
        case 'error': this.tone(180, 0, 0.18, 'sawtooth', 0.05); break;
        case 'promo': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.1, 0.18, 'triangle', 0.08)); break;
        case 'door': this.tone(220, 0, 0.1, 'triangle', 0.06); this.tone(330, 0.08, 0.12, 'triangle', 0.06); break;
        case 'thunder': this.tone(70, 0, 0.9, 'sawtooth', 0.04); break;
        default: break;
      }
    }
  });
})();
