class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  playDiceRoll() {
    this.playTone(220, 0.06, 'triangle', 0.08);
    setTimeout(() => this.playTone(300, 0.06, 'triangle', 0.08), 70);
    setTimeout(() => this.playTone(260, 0.08, 'triangle', 0.08), 140);
  }

  playBuild() {
    this.playTone(440, 0.1, 'sine', 0.1);
    setTimeout(() => this.playTone(587, 0.14, 'sine', 0.1), 80);
  }

  playCashIn() {
    this.playTone(660, 0.08, 'sine', 0.08);
    setTimeout(() => this.playTone(880, 0.15, 'sine', 0.08), 70);
  }

  playCashOut() {
    this.playTone(240, 0.15, 'sawtooth', 0.05);
  }

  playVictory() {
    const notes = [523, 659, 784, 1046];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.22, 'triangle', 0.1), idx * 110);
    });
  }
}

export const sound = new SoundEngine();
