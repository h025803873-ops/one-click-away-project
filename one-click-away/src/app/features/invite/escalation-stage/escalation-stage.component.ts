import { Component, EventEmitter, OnDestroy, OnInit, Output, computed, inject, signal } from '@angular/core';
import { FakeFile } from '../../../core/models/fake-file.model';
import { LeakedCredential } from '../../../core/models/leaked-credential.model';
import { MOCK_CREDENTIALS, MOCK_FILES } from '../../../core/services/game-state.service';
import { PasswordsPanelComponent } from '../passwords-panel/passwords-panel.component';
import { EncryptPanelComponent } from '../encrypt-panel/encrypt-panel.component';
import { SoundService } from '../../../core/services/sound.service';

const DURATION_MS = 8000; // משך שלב ההסלמה
const TICK_MS = 100; // כל כמה זמן מתעדכן המסך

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

  // שלבי הפתיחה: שגיאת מערכת → גליץ' "המתקפה החלה" → הפאנלים
  readonly phase = signal<'error' | 'glitch' | 'panels'>('error');
  private phaseTimers: ReturnType<typeof setTimeout>[] = [];

  // כמה זמן עבר מתחילת ההסלמה. כל השאר מחושב ממנו.
  readonly elapsedMs = signal(0);

  readonly progress = computed(() =>
    Math.min(100, Math.round((this.elapsedMs() / DURATION_MS) * 100))
  );

  // (א) סיסמאות: מ-1.5 שניות, סיסמה אחת נחשפת בכל שנייה
  readonly credentials = computed<LeakedCredential[]>(() => {
    const exposedCount = Math.floor((this.elapsedMs() - 1500) / 1000);
    return MOCK_CREDENTIALS.map((c, i) => ({ ...c, exposed: i < exposedCount }));
  });

  // (ב) קבצים: מחצי שנייה, קובץ אחד מוצפן בכל 1.1 שניות
  readonly files = computed<FakeFile[]>(() => {
    const encryptedCount = Math.floor((this.elapsedMs() - 500) / 1100);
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

  ngOnInit(): void {
    // שלב 1: מסך השגיאה מוצג. אחרי 3 שניות עוברים לגליץ'
    this.phaseTimers.push(
      setTimeout(() => {
        this.phase.set('glitch');
        this.sound.play('glitch');
      }, 3000),
    );
    // שלב 2: אחרי עוד 2 שניות עוברים לפאנלים, ורק אז מתחיל המונה
    this.phaseTimers.push(
      setTimeout(() => {
        this.phase.set('panels');
        this.startPanels();
      }, 5000),
    );
  }

  private startPanels(): void {
    this.sound.play('alarm');
    this.sound.music('tension', 0.8);
    this.intervalId = setInterval(() => {
      this.elapsedMs.update((ms) => ms + TICK_MS);
      if (this.elapsedMs() >= DURATION_MS) {
        this.stop();
        this.done.emit();
      }
    }, TICK_MS);
  }

  ngOnDestroy(): void {
    this.phaseTimers.forEach(clearTimeout);
    this.stop();
  }

  private stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}