import { Injectable, computed, signal } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class CountdownService {
  readonly timeLeft = signal(0);
  readonly isCritical = computed(() => this.timeLeft() > 0 && this.timeLeft() <= 10);
  readonly isOver = computed(() => this.timeLeft() === 0);
  private intervalId?: ReturnType<typeof setInterval>;
  start(seconds: number, onTick: (timeLeft: number) => void): void {
    this.stop();
    this.timeLeft.set(seconds);
    this.intervalId = setInterval(() => {
      this.timeLeft.update((t) => t > 0 ? t - 1 : 0);
      onTick(this.timeLeft());
      if (this.timeLeft() === 0) {
        this.stop();
      }
    }, 1000);
  }
  stop(): void {
    clearInterval(this.intervalId);
    this.intervalId = undefined;
  }
  penalty(seconds: number): void {
    this.timeLeft.update((t) => Math.max(t - seconds, 0));
  }
}
