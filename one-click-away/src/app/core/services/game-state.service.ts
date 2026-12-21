import { Injectable, computed, inject, signal } from '@angular/core';
import { GameStage } from '../models/game-stage.model';
import { FakeFile } from '../models/fake-file.model';
import { SystemAlert } from '../models/system-alert.model';
import { TerminalLine } from '../models/terminal-line.model';
import { Observable, tap } from 'rxjs';
import { GameResult } from '../models/game-result.model';
import { LeakedCredential } from '../models/leaked-credential.model';
import { SessionApiService } from './session-api.service';
export const MOCK_FILES: FakeFile[] = [
  { id: 'f1', path: 'מסמכים/סיכום_שיעור.docx', type: 'doc', sizeBytes: 245000, status: 'ok' },
  { id: 'f2', path: 'מסמכים/מערכת_שעות.xlsx', type: 'sheet', sizeBytes: 88000, status: 'ok' },
  { id: 'f3', path: 'תמונות/טיול_שנתי.jpg', type: 'image', sizeBytes: 3200000, status: 'ok' },
  { id: 'f4', path: 'פרויקטים/one-click-away.zip', type: 'zip', sizeBytes: 12500000, status: 'ok' },
  { id: 'f5', path: 'מסמכים/עבודה_סמינריונית.pdf', type: 'pdf', sizeBytes: 1400000, status: 'ok' },
  { id: 'f6', path: 'תמונות/מסיבת_סיום.jpg', type: 'image', sizeBytes: 2800000, status: 'ok' },
  { id: 'f7', path: 'מסמכים/קורות_חיים.docx', type: 'doc', sizeBytes: 64000, status: 'ok' },
  { id: 'f8', path: 'גיבויים/גיבוי_טלפון.bak', type: 'backup', sizeBytes: 54000000, status: 'ok' },
];
export const MOCK_CREDENTIALS: LeakedCredential[] = [
    { service: 'דואר אלקטרוני', domain: 'mail.webmail.co.il', fakePassword: 'Aa123456', exposed: false },
  { service: 'אחסון בענן', domain: 'drive.cloudbox.io', fakePassword: 'Kv93!lmq', exposed: false },
  { service: 'פורטל הלימודים', domain: 'portal.campus.ac.il', fakePassword: 'student_04!', exposed: false },
  { service: 'רשת חברתית', domain: 'social.connecto.net', fakePassword: 'Pa$$w0rd77', exposed: false },
  { service: 'חנות מקוונת', domain: 'shop.shopzone.co.il', fakePassword: 'qwerty2025', exposed: false },
];
// קבצים מדומים רבים למסך המחיקה – נוצרים לפי משך המשחק
const FOLDERS = ['מסמכים', 'תמונות', 'לימודים', 'פרויקטים', 'הורדות', 'גיבויים', 'שולחן_עבודה'];
const NAMES = ['סיכום', 'עבודה', 'מצגת', 'טיול', 'אירוע', 'משימה', 'טיוטה', 'מבחן', 'תרגיל', 'רשימה', 'קבלה', 'תעודה'];
const TYPES = [
  { ext: 'docx', type: 'doc', min: 20000, max: 900000 },
  { ext: 'jpg', type: 'image', min: 800000, max: 6000000 },
  { ext: 'xlsx', type: 'sheet', min: 15000, max: 400000 },
  { ext: 'pdf', type: 'pdf', min: 100000, max: 3000000 },
  { ext: 'zip', type: 'zip', min: 2000000, max: 40000000 },
  { ext: 'bak', type: 'backup', min: 5000000, max: 90000000 },
];

function buildFakeFiles(count: number): FakeFile[] {
  return Array.from({ length: count }, (_, i): FakeFile => {
    const t = TYPES[i % TYPES.length];
    const folder = FOLDERS[(i * 3) % FOLDERS.length];
    const name = NAMES[(i * 5) % NAMES.length];
    return {
      id: `f${i}`,
      path: `${folder}/${name}_${i + 1}.${t.ext}`,
      type: t.type,
      sizeBytes: t.min + ((i * 7919) % (t.max - t.min)),
      status: 'ok',
    };
  });
}

const MOCK_TERMINAL: TerminalLine[] = [
  { id: 'l1', atSecond: 1, kind: 'normal', text: 'session hijacked · user: student_04' },
  { id: 'l2', atSecond: 2, kind: 'normal', text: 'copying saved passwords from browser ... 37 found' },
  { id: 'l3', atSecond: 4, kind: 'normal', text: 'connecting to relay node ZERO ...' },
  { id: 'l4', atSecond: 5, kind: 'normal', text: 'scanning local network ...' },
  { id: 'l5', atSecond: 7, kind: 'normal', text: 'encrypting /documents ... 61%' },
  { id: 'l6', atSecond: 8, kind: 'warn', text: '!! warning: kill switch armed' },
  { id: 'l7', atSecond: 10, kind: 'normal', text: 'retry TWO of 3 ...' },
  { id: 'l8', atSecond: 11, kind: 'normal', text: 'wiping /pictures ...' },
  { id: 'l9', atSecond: 13, kind: 'normal', text: 'uploading password vault to server FIVE ...' },
  { id: 'l10', atSecond: 15, kind: 'normal', text: 'disabling antivirus ... done' },
  { id: 'l11', atSecond: 17, kind: 'normal', text: 'deleting backups · pass SEVEN ...' },
  { id: 'l12', atSecond: 19, kind: 'normal', text: 'disk wipe: 34%' },
  { id: 'l13', atSecond: 24, kind: 'normal', text: 'disk wipe: 47%' },
  { id: 'l14', atSecond: 30, kind: 'normal', text: 'clearing system restore points ...' },
  { id: 'l15', atSecond: 36, kind: 'normal', text: 'disk wipe: 68%' },
  { id: 'l16', atSecond: 44, kind: 'warn', text: '!! final stage: wiping boot sector' },
  { id: 'l17', atSecond: 50, kind: 'normal', text: 'disk wipe: 91%' },
];

const MOCK_ALERTS: SystemAlert[] = [
  {
    id: 'a1',
    atSecond: 9,
    title: 'התראה קריטית',
    text: 'זוהה תהליך זדוני פעיל: ransom_core.exe. ניתוח יומן הפעולות החל.',
  },
  {
    id: 'a2',
    atSecond: 19,
    title: 'מסוף שחזור חירום זמין',
    text: 'להפעלה: החזיקו Shift.',
  },
  {
    id: 'a3',
    atSecond: 29,
    title: 'ניתוח הושלם חלקית',
    text: 'התוכנה הזדונית מכילה מתג ביטול. מפתח הביטול מופיע ביומן הפעולות.',
  },
  {
    id: 'a4',
    atSecond: 39,
    title: 'זוהה ערך חריג ביומן',
    text: 'בדקו את השורה המסומנת.',
    highlightLineId: 'l3',
  },
  {
    id: 'a5',
    atSecond: 49,
    title: 'זמן קריטי',
    text: 'מפתח הביטול כולל 4 ערכים.',
  },
];

@Injectable({
  providedIn: 'root'
})
export class GameStateService {
  private sessionApi = inject(SessionApiService);
  readonly stage = signal<GameStage>('INVITE');
  readonly durationSeconds = signal(0);
  readonly elapsedSeconds = signal(0);
  readonly files = signal<FakeFile[]>([]);
  readonly wrongAttempts = signal(0);
  readonly recoveryUnlocked = signal(false);
  readonly numbersRevealed = signal(false);

  readonly terminalLines = signal<TerminalLine[]>([]);
  readonly currentAlert = signal<SystemAlert | null>(null);
  readonly highlightedLineId = signal<string | null>(null);

  private terminalScript: TerminalLine[] = [];
  private alertScript: SystemAlert[] = [];
  private shownAlertIds = new Set<string>();

  readonly deletedCount = computed(
    () => this.files().filter((f) => f.status === 'deleted').length
  );

  readonly deletedPercent = computed(() => {
    const total = this.files().length;
    return total === 0 ? 0 : this.deletedCount() / total;
  });
  readonly showRecovery = computed(
    () => this.stage() === 'RECOVERY' || this.stage() === 'SOLVED'
  );
  readonly result = computed<GameResult>(() => ({
    success: this.stage() === 'SOLVED',
    solveSeconds: this.elapsedSeconds(),
    filesLostPercent: this.deletedPercent(),
    wrongAttempts: this.wrongAttempts(),
  }));
  setDuration(seconds: number): void {
    this.durationSeconds.set(seconds);
  }
  loadMockSession(): void {
    this.stage.set('LOCKED');
    this.durationSeconds.set(this.durationSeconds() || 59);
    this.elapsedSeconds.set(0);
    this.files.set(buildFakeFiles(this.durationSeconds() * 8));
    this.wrongAttempts.set(0);
    this.recoveryUnlocked.set(true);
    this.numbersRevealed.set(false);

    this.terminalScript = MOCK_TERMINAL;
    this.alertScript = MOCK_ALERTS;
    this.terminalLines.set([]);
    this.currentAlert.set(null);
    this.highlightedLineId.set(null);
    this.shownAlertIds.clear();
  }
  tick(timeLeft: number): void {
    const elapsed = this.durationSeconds() - timeLeft;
    this.elapsedSeconds.set(elapsed);
    this.updateDeletedFiles(elapsed);
    this.addDueTerminalLines(elapsed);
    this.showDueAlert(elapsed);
    if (timeLeft === 0)
      this.failGame();
  }
  dismissAlert(): void {
    this.currentAlert.set(null);
  }

  openRecovery(): void {
    if (this.stage() === 'LOCKED' && this.recoveryUnlocked()) {
      this.stage.set('RECOVERY');
      this.numbersRevealed.set(true);
    }
  }

  closeRecovery(): void {
    if (this.stage() === 'RECOVERY') {
      this.stage.set('LOCKED');
    }
  }
  failGame(): void {
    if (this.stage() === 'LOCKED' || this.stage() === 'RECOVERY')
      this.stage.set('FAILED');
    this.currentAlert.set(null);
  }
  showExitBlocked(): void {
    this.currentAlert.set({
      id: 'exit-blocked',
      atSecond: 0,
      title: 'פעולה נחסמה',
      text: 'לא ניתן לצאת בזמן שהמתקפה פעילה.',
    });
  }
  submitCode(code: string): Observable<boolean> {
    return this.sessionApi.verifyCode(code).pipe(
      tap((ok) => this.applyCodeResult(ok)),
    );
  }
  private applyCodeResult(ok: boolean): void {
    if (this.stage() !== 'RECOVERY') return;
    if (ok) {
      this.stage.set('SOLVED');
    } else {
      this.wrongAttempts.update((n) => n + 1);
    }
  }
  setStage(stage: GameStage): void {
    this.stage.set(stage);
  }
  private updateDeletedFiles(elapsed: number): void {
    const total = this.files().length;
    const shouldBeDeleted = Math.min(total, Math.floor((elapsed / this.durationSeconds()) * total));
    this.files.update((list) =>
      list.map((f, i): FakeFile =>
        i < shouldBeDeleted && f.status !== 'deleted' ? { ...f, status: 'deleted' } : f
      )
    );
  }

  private addDueTerminalLines(elapsed: number): void {
    const shownIds = new Set(this.terminalLines().map((l) => l.id));
    const newLines = this.terminalScript.filter(
      (l) => l.atSecond <= elapsed && !shownIds.has(l.id)
    );
    if (newLines.length === 0) return;

    const time = new Date().toLocaleTimeString('en-GB');
    this.terminalLines.update((lines) => [
      ...lines,
      ...newLines.map((l) => ({ ...l, time })),
    ]);
  }
  private showDueAlert(elapsed: number): void {
    const dueAlerts = this.alertScript.filter(
      (a) => a.atSecond <= elapsed && !this.shownAlertIds.has(a.id)
    );
    if (dueAlerts.length === 0) return;

    dueAlerts.forEach((a) => this.shownAlertIds.add(a.id));
    const latest = dueAlerts[dueAlerts.length - 1];
    this.currentAlert.set(latest);
    if (latest.highlightLineId) {
      this.highlightedLineId.set(latest.highlightLineId);
    }
  }
}



