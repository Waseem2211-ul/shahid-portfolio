class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private active = false;

  start() {
    if (this.active || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 1.4);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, ctx.currentTime);

      filter.connect(master);
      master.connect(ctx.destination);

      // Subtle harmonic chrome drone: A1 (55Hz), E2 (82.4Hz), A2 (110Hz)
      const freqs = [55, 82.41, 110];
      const types: OscillatorType[] = ['sine', 'triangle', 'sine'];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = types[idx];
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.55 : idx === 1 ? 0.25 : 0.15, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      this.ctx = ctx;
      this.masterGain = master;
      this.oscillators = oscs;
      this.active = true;
    } catch {
      this.active = false;
    }
  }

  stop() {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const master = this.masterGain;
    const oscs = this.oscillators;
    this.active = false;
    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];

    try {
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      window.setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // ignore
          }
        });
        ctx.close().catch(() => {});
      }, 400);
    } catch {
      // ignore
    }
  }
}

export const ambientSound = new AmbientSoundEngine();
