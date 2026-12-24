// Shared audio controller for all chapters. Chapter-specific files stay in each chapter's asset folder.
export class AudioManager {
  constructor() {
    this.masterVolume = 0.75;
    this.activeVoice = null;
  }

  setMasterVolume(value) {
    const parsed = Number(value);
    this.masterVolume = Number.isFinite(parsed) ? Math.max(0, Math.min(1, parsed)) : this.masterVolume;
    if (this.activeVoice) this.activeVoice.volume = this.masterVolume;
  }

  async playVoice(url, { restart = true } = {}) {
    if (this.activeVoice) {
      this.activeVoice.pause();
      if (restart) this.activeVoice.currentTime = 0;
    }
    const audio = new Audio(url);
    audio.preload = "auto";
    audio.volume = this.masterVolume;
    this.activeVoice = audio;
    audio.addEventListener("ended", () => {
      if (this.activeVoice === audio) this.activeVoice = null;
    }, { once: true });
    try {
      await audio.play();
      return true;
    } catch (error) {
      if (this.activeVoice === audio) this.activeVoice = null;
      console.warn("[LAMPIRAN IV] Audio playback unavailable:", error);
      return false;
    }
  }

  stopVoice() {
    if (!this.activeVoice) return;
    this.activeVoice.pause();
    this.activeVoice.currentTime = 0;
    this.activeVoice = null;
  }
}

export const audioManager = new AudioManager();
