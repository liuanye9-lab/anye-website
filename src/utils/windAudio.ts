// Pure Web Audio API gentle prairie breeze synthesizer (zero external audio files)
class PrairieWindSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lfo: OscillatorNode | null = null;
  private source: AudioBufferSourceNode | null = null;
  private running = false;

  private ensureContext(): AudioContext | null {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public start(): boolean {
    if (this.running) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    try {
      // Generate 4 seconds of soft pink-ish noise buffer
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      // Soft meadow bandpass filter swept slowly by LFO
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 340;
      filter.Q.value = 0.85;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 880;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14; // Gentle 7-second prairie swell
      lfoGain.gain.value = 160;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 1.2);

      source.connect(filter);
      filter.connect(lowpass);
      lowpass.connect(master);
      master.connect(ctx.destination);

      source.start();
      lfo.start();

      this.source = source;
      this.lfo = lfo;
      this.masterGain = master;
      this.running = true;
      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    if (!this.running || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      const src = this.source;
      const lfo = this.lfo;
      window.setTimeout(() => {
        try {
          src?.stop();
          lfo?.stop();
        } catch {
          // ignore
        }
      }, 620);
    } catch {
      // ignore
    }
    this.running = false;
    this.source = null;
    this.lfo = null;
    this.masterGain = null;
  }

  // Brief 2-second soft wind whoosh for the 'W' wind-gust easter egg
  public playGustOnce(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const dur = 2.1;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.04 * w) / 1.04;
        ch[i] = last * 1.8;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(220, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(620, ctx.currentTime + 0.75);
      filter.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + dur);
      filter.Q.value = 1.1;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {
      // ignore
    }
  }
}

export const prairieWind = new PrairieWindSynth();
