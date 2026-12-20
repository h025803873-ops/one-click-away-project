import { Injectable } from '@angular/core';

export type SoundName = 'glitch' | 'alarm' | 'tick' | 'wrong' | 'success' | 'fail';

@Injectable({ providedIn: 'root' })
export class SoundService {
  private readonly sounds = new Map<SoundName, HTMLAudioElement>();

  play(name: SoundName): void {
    const audio = this.getAudio(name);
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  stopAll(): void {
    this.sounds.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  }

  private getAudio(name: SoundName): HTMLAudioElement {
    let audio = this.sounds.get(name);
    if (!audio) {
      audio = new Audio(`sounds/${name}.wav`);
      this.sounds.set(name, audio);
    }
    return audio;
  }
}