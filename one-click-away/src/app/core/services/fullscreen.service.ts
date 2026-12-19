import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FullscreenService {
  enter(): void {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  exit(): void {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }
}