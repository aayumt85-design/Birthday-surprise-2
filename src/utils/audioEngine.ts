// Pure Web Audio API synthesizer for gentle music-box BGM and magical sound effects

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = false;
  private musicTimer: number | null = null;
  private noteIndex = 0;

  // Soft twilight music-box melody loosely echoing a tender birthday lullaby
  private readonly melody: Array<{ freq: number; dur: number }> = [
    { freq: 392.0, dur: 0.42 }, // G4
    { freq: 392.0, dur: 0.24 }, // G4
    { freq: 440.0, dur: 0.62 }, // A4
    { freq: 392.0, dur: 0.62 }, // G4
    { freq: 523.25, dur: 0.62 }, // C5
    { freq: 493.88, dur: 1.05 }, // B4
    { freq: 392.0, dur: 0.42 }, // G4
    { freq: 392.0, dur: 0.24 }, // G4
    { freq: 440.0, dur: 0.62 }, // A4
    { freq: 392.0, dur: 0.62 }, // G4
    { freq: 587.33, dur: 0.62 }, // D5
    { freq: 523.25, dur: 1.05 }, // C5
    { freq: 392.0, dur: 0.42 }, // G4
    { freq: 392.0, dur: 0.24 }, // G4
    { freq: 783.99, dur: 0.62 }, // G5
    { freq: 659.25, dur: 0.62 }, // E5
    { freq: 523.25, dur: 0.62 }, // C5
    { freq: 493.88, dur: 0.62 }, // B4
    { freq: 440.0, dur: 0.92 }, // A4
    { freq: 698.46, dur: 0.42 }, // F5
    { freq: 698.46, dur: 0.24 }, // F5
    { freq: 659.25, dur: 0.62 }, // E5
    { freq: 523.25, dur: 0.62 }, // C5
    { freq: 587.33, dur: 0.62 }, // D5
    { freq: 523.25, dur: 1.3 }, // C5
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainLevel = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private startMusicLoop() {
    if (this.musicTimer !== null) return;
    const scheduleNext = () => {
      if (!this.musicEnabled) {
        this.musicTimer = null;
        return;
      }
      const note = this.melody[this.noteIndex % this.melody.length];
      // Music box bell tone (fundamental + soft harmonic)
      this.playTone(note.freq, note.dur * 1.4, 'sine', 0.032, 0);
      this.playTone(note.freq * 2, note.dur * 0.9, 'triangle', 0.011, 0.01);
      // Warm bass pad on phrase starts
      if (this.noteIndex % 6 === 0) {
        this.playTone(note.freq / 2, 1.8, 'sine', 0.014, 0);
      }
      this.noteIndex += 1;
      this.musicTimer = window.setTimeout(scheduleNext, note.dur * 1000);
    };
    scheduleNext();
  }

  private stopMusicLoop() {
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playSparkle() {
    if (!this.sfxEnabled) return;
    const notes = [880, 1174.66, 1318.5];
    notes.forEach((n, i) => this.playTone(n, 0.25, 'sine', 0.035, i * 0.045));
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    this.playTone(620, 0.12, 'triangle', 0.04, 0, 820);
  }

  public playDoorOpen() {
    if (!this.sfxEnabled) return;
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    chord.forEach((n, i) => this.playTone(n, 1.25, 'sine', 0.04, i * 0.11));
  }

  public playGiftOpen() {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.42, 'triangle', 0.045, i * 0.06));
  }

  public playButterfly() {
    if (!this.sfxEnabled) return;
    const notes = [783.99, 987.77, 1174.66, 1567.98];
    notes.forEach((n, i) => this.playTone(n, 0.3, 'sine', 0.035, i * 0.04));
  }

  public playPop() {
    if (!this.sfxEnabled) return;
    this.playTone(460, 0.11, 'sine', 0.075, 0, 140);
    this.playTone(920, 0.18, 'triangle', 0.03, 0.04, 1280);
  }

  public playStarCollect(index: number) {
    if (!this.sfxEnabled) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 1046.5];
    const base = scale[index % scale.length];
    this.playTone(base, 0.85, 'sine', 0.055, 0);
    this.playTone(base * 1.5, 0.65, 'triangle', 0.025, 0.06);
  }

  public playCandleLight(count: number) {
    if (!this.sfxEnabled) return;
    const pitch = 440 + Math.min(count, 16) * 26;
    this.playTone(pitch, 0.32, 'sine', 0.042, 0, pitch * 1.08);
    this.playTone(pitch * 2, 0.18, 'triangle', 0.018, 0.03);
  }

  public playFanfare() {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => this.playTone(n, 0.72, 'triangle', 0.05, i * 0.085));
  }

  public playFirework() {
    if (!this.sfxEnabled) return;
    this.playTone(220, 0.18, 'sine', 0.035, 0, 90);
    this.playTone(1046 + Math.random() * 480, 0.38, 'sine', 0.022, 0.05, 520);
  }

  public playBadge() {
    if (!this.sfxEnabled) return;
    [659.25, 880, 1174.66].forEach((n, i) =>
      this.playTone(n, 0.45, 'triangle', 0.045, i * 0.08)
    );
  }
}

export const soundEngine = new SoundEngine();
