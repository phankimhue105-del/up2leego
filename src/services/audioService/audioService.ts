/**
 * Centralized Audio Service for Everybody Up 2.
 * Supports local MP3 assets (when present) with automatic Web Speech API TTS fallback,
 * prevents overlapping playback, and handles mobile/iOS Safari restrictions safely.
 */

const AVAILABLE_AUDIO_ASSETS = new Set<string>();

class AudioService {
  private currentAudio: HTMLAudioElement | null = null;
  private isSpeaking = false;
  private unlocked = false;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private activePlaybackId = 0;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.refreshVoices();
      });
    }
  }

  private refreshVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        this.cachedVoices = voices;
      }
    } catch {
      // Ignore voice enumeration errors
    }
  }

  public unlock(): void {
    if (this.unlocked || typeof window === 'undefined') return;
    this.unlocked = true;
    try {
      if ('speechSynthesis' in window) {
        this.refreshVoices();
        window.speechSynthesis.resume();
        const silent = new SpeechSynthesisUtterance('');
        silent.volume = 0;
        window.speechSynthesis.speak(silent);
      }
    } catch {
      // Ignore browser unlock restriction errors silently
    }
  }

  public stopAll(): void {
    this.activePlaybackId += 1;

    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // Ignore cleanup errors
      }
      this.currentAudio = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancellation errors
      }
    }

    this.isSpeaking = false;
  }

  public async play(options: {
    text: string;
    audioSrc?: string;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }): Promise<void> {
    this.unlock();
    this.stopAll();

    const playbackId = this.activePlaybackId;
    const { text, audioSrc, rate = 0.92, onStart, onEnd } = options;

    if (audioSrc && AVAILABLE_AUDIO_ASSETS.has(audioSrc)) {
      const playedFile = await this.tryPlayFile(
        audioSrc,
        playbackId,
        onStart,
        onEnd
      );
      if (playedFile) return;
    }

    if (playbackId !== this.activePlaybackId) return;
    this.speakText(text, rate, playbackId, onStart, onEnd);
  }

  private tryPlayFile(
    src: string,
    playbackId: number,
    onStart?: () => void,
    onEnd?: () => void
  ): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        const audio = new Audio(src);
        this.currentAudio = audio;

        audio.onplay = () => {
          if (playbackId === this.activePlaybackId) {
            onStart?.();
          }
        };

        audio.onended = () => {
          if (this.currentAudio === audio) {
            this.currentAudio = null;
          }
          if (playbackId === this.activePlaybackId) {
            onEnd?.();
          }
        };

        audio.onerror = () => {
          if (this.currentAudio === audio) {
            this.currentAudio = null;
          }
          resolve(false);
        };

        audio
          .play()
          .then(() => resolve(true))
          .catch(() => {
            if (this.currentAudio === audio) {
              this.currentAudio = null;
            }
            resolve(false);
          });
      } catch {
        resolve(false);
      }
    });
  }

  private speakText(
    text: string,
    rate: number,
    playbackId: number,
    onStart?: () => void,
    onEnd?: () => void
  ): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.04;

      if (this.cachedVoices.length === 0) {
        this.refreshVoices();
      }
      const voices =
        this.cachedVoices.length > 0
          ? this.cachedVoices
          : window.speechSynthesis.getVoices();

      const preferredVoice =
        voices.find(
          (v) =>
            v.lang.startsWith('en-US') &&
            (v.name.includes('Google') ||
              v.name.includes('Samantha') ||
              v.name.includes('Natural'))
        ) || voices.find((v) => v.lang.startsWith('en'));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        if (playbackId !== this.activePlaybackId) return;
        this.isSpeaking = true;
        onStart?.();
      };

      utterance.onend = () => {
        if (playbackId !== this.activePlaybackId) return;
        this.isSpeaking = false;
        onEnd?.();
      };

      utterance.onerror = () => {
        if (playbackId !== this.activePlaybackId) return;
        this.isSpeaking = false;
        onEnd?.();
      };

      window.speechSynthesis.resume();
      window.speechSynthesis.speak(utterance);
    } catch {
      if (playbackId === this.activePlaybackId) {
        this.isSpeaking = false;
        onEnd?.();
      }
    }
  }

  public getIsPlaying(): boolean {
    return this.isSpeaking || this.currentAudio !== null;
  }
}

export const audioService = new AudioService();
