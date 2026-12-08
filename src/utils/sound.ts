// Romantic audio engine powered by the couple's uploaded soundtrack + soft UI chimes.

const SOUNDTRACK_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Aga_-_Tonight_5fd2e151.mp3`;

class RomanticSoundEngine {
  private ctx: AudioContext | null = null;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<(playing: boolean) => void>();

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(SOUNDTRACK_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.65;
      el.addEventListener('play', () => this.notify(true));
      el.addEventListener('pause', () => this.notify(false));
      el.addEventListener('ended', () => this.notify(false));
      this.audio = el;
    }
    return this.audio;
  }

  private notify(playing: boolean) {
    this.listeners.forEach((cb) => cb(playing));
  }

  public isMusicPlaying(): boolean {
    return Boolean(this.audio && !this.audio.paused);
  }

  public subscribe(cb: (playing: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.isMusicPlaying());
    return () => {
      this.listeners.delete(cb);
    };
  }

  private startPromise: Promise<boolean> | null = null;

  public async startMusic(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;
    if (!audio.paused) return true;
    if (this.startPromise) return this.startPromise;
    this.startPromise = audio
      .play()
      .then(() => {
        this.notify(true);
        return true;
      })
      .catch(() => {
        this.notify(false);
        return false;
      })
      .finally(() => {
        this.startPromise = null;
      });
    return this.startPromise;
  }

  public stopMusic() {
    if (!this.audio) return;
    if (!this.audio.paused) {
      this.audio.pause();
    }
    this.notify(false);
  }

  public async toggleMusic(): Promise<boolean> {
    if (this.isMusicPlaying()) {
      this.stopMusic();
      return false;
    }
    return this.startMusic();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playTone(freq: number, duration = 1.2, volume = 0.02) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playSparkleChime() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => this.playTone(n, 0.75, 0.018), idx * 70);
    });
  }
}

export const soundEngine = new RomanticSoundEngine();
