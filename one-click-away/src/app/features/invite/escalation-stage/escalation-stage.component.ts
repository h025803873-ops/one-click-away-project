import { Component, EventEmitter, OnDestroy, OnInit, Output, signal } from '@angular/core';

@Component({
  selector: 'app-escalation-stage',
  standalone: true,
  imports: [],
  templateUrl: './escalation-stage.component.html',
  styleUrl: './escalation-stage.component.scss',
})
export class EscalationStageComponent implements OnInit, OnDestroy {
  @Output() done = new EventEmitter<void>();

  readonly encryptPercent = signal(0);

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private doneTimeoutId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.encryptPercent.update((p) => Math.min(100, p + 4));
    }, 120);

    this.doneTimeoutId = setTimeout(() => this.done.emit(), 3200);
  }

  ngOnDestroy(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
    if (this.doneTimeoutId !== null) {
      clearTimeout(this.doneTimeoutId);
    }
  }
}