import { Injectable } from '@angular/core';

// צלילים קצרים שמתנגנים פעם אחת
export type SoundName = 'glitch' | 'alarm' | 'tick' | 'wrong' | 'success' | 'fail' | 'alert';

// פסקולים ארוכים שמתנגנים בלופ, אחד בכל רגע
export type MusicName = 'inbox' | 'tension' | 'critical' | 'win' | 'lose' | 'control';

@Injectable({ providedIn: 'root' })
export class SoundService {
  private readonly sounds = new Map<SoundName | MusicName, HTMLAudioElement>();
  private currentMusic: MusicName | null = null;
  private musicVolume = 1;

  constructor() {
    // דפדפנים לא מנגנים צליל לפני שהמשתמשת לחצה על משהו.
    // בכל לחיצה או הקשה, אם הפסקול הנוכחי עוד לא מתנגן, מפעילים אותו.
    document.addEventListener('pointerdown', () => this.resumeMusic());
    document.addEventListener('keydown', () => this.resumeMusic());
  }

  play(name: SoundName): void {
    const audio = this.getAudio(name);
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  music(name: MusicName, volume = 0.6): void {
    if (this.currentMusic === name) return;
    if (this.currentMusic) {
      this.stopAudio(this.currentMusic);
    }
    this.currentMusic = name;
    this.musicVolume = volume;
    this.resumeMusic();
  }

  stopAll(): void {
    this.sounds.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
    this.currentMusic = null;
  }

  private resumeMusic(): void {
    if (!this.currentMusic) return;
    const audio = this.getAudio(this.currentMusic);
    audio.loop = true;
    audio.volume = this.musicVolume;
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  }

  private stopAudio(name: SoundName | MusicName): void {
    const audio = this.sounds.get(name);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }

  private getAudio(name: SoundName | MusicName): HTMLAudioElement {
    let audio = this.sounds.get(name);
    if (!audio) {
      audio = new Audio(`sounds/${name}.wav`);
      this.sounds.set(name, audio);
    }
    return audio;
  }
}