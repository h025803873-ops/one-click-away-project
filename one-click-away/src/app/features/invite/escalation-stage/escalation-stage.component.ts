import { Component, EventEmitter, OnDestroy, OnInit, Output, computed, inject, signal } from '@angular/core';
import { FakeFile } from '../../../core/models/fake-file.model';
import { LeakedCredential } from '../../../core/models/leaked-credential.model';
import { MOCK_CREDENTIALS, MOCK_FILES } from '../../../core/services/game-state.service';
import { PasswordsPanelComponent } from '../passwords-panel/passwords-panel.component';
import { EncryptPanelComponent } from '../encrypt-panel/encrypt-panel.component';
import { SoundService } from '../../../core/services/sound.service';

const CLIMB_MS = 4500; // זמן הטיפוס מ-0% ל-100% (מהיר)
const HOLD_MS = 1800; // כמה זמן נשארים על "המתקפה החלה" לפני המעבר
const TICK_MS = 50;

@Component({
  selector: 'app-escalation-stage',
  standalone: true,
  imports: [PasswordsPanelComponent, EncryptPanelComponent],
  templateUrl: './escalation-stage.component.html',
  styleUrl: './escalation-stage.component.scss',
})
export class EscalationStageComponent implements OnInit, OnDestroy {
  @Output() done = new EventEmitter<void>();
  private sound = inject(SoundService);

  // אחוז ההשתלטות: מניע את כל המסך
  readonly pct = signal(0);
  readonly pctShown = computed(() => Math.round(this.pct()));

  // הפאנלים נכנסים ב-50%, והכותרת מתחלפת ל"המתקפה החלה" ב-100%
  readonly showPanels = computed(() => this.pct() >= 50);
  readonly attackStarted = computed(() => this.pct() >= 100);

  // סיסמאות נחשפות בין 50% ל-100%
  readonly credentials = computed<LeakedCredential[]>(() => {
    const exposedCount = Math.floor((this.pct() - 50) / 7);
    return MOCK_CREDENTIALS.map((c, i) => ({ ...c, exposed: i < exposedCount }));
  });

  // קבצים מוצפנים בין 50% ל-100%
  readonly files = computed<FakeFile[]>(() => {
    const encryptedCount = Math.floor((this.pct() - 50) / 7);
    return MOCK_FILES.slice(0, 6).map((f, i): FakeFile => ({
      ...f,
      status: i < encryptedCount ? 'encrypted' : 'ok',
    }));
  });

  readonly encryptedPercent = computed(() => {
    const list = this.files();
    return list.filter((f) => f.status === 'encrypted').length / list.length;
  });

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private doneTimer?: ReturnType<typeof setTimeout>;
  private crossed50 = false;
  private reached100 = false;

  ngOnInit(): void {
    this.sound.play('alarm');
    this.sound.music('tension', 0.8);

    const step = 100 / (CLIMB_MS / TICK_MS);
    this.intervalId = setInterval(() => {
      this.pct.update((p) => Math.min(100, p + step));

      // ב-50% הפאנלים מופיעים — צליל גליץ' קצר
      if (!this.crossed50 && this.pct() >= 50) {
        this.crossed50 = true;
        this.sound.play('glitch');
      }

      // ב-100% עוצרים את הטיפוס, מחליפים ל"המתקפה החלה", וממתינים רגע
      if (!this.reached100 && this.pct() >= 100) {
        this.reached100 = true;
        this.stopInterval();
        this.sound.play('glitch');
        this.doneTimer = setTimeout(() => this.done.emit(), HOLD_MS);
      }
    }, TICK_MS);
  }

  ngOnDestroy(): void {
    this.stopInterval();
    clearTimeout(this.doneTimer);
  }

  private stopInterval(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}