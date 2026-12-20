import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, inject, signal } from '@angular/core';
import { SystemAlert } from '../../../core/models/system-alert.model';
import { SoundService } from '../../../core/services/sound.service';

const VISIBLE_MS = 4000; // כמה זמן ההתראה נשארת על המסך
const LEAVE_MS = 450;    // כמה זמן לוקחת היציאה (כמו ב-SCSS)

@Component({
  selector: 'app-system-alert',
  imports: [],
  templateUrl: './system-alert.component.html',
  styleUrl: './system-alert.component.scss'
})
export class SystemAlertComponent implements OnInit, OnDestroy {
  @Input({ required: true }) alert!: SystemAlert;
  @Output() showInLog = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  readonly leaving = signal(false);

  private sound = inject(SoundService);
  private hideTimeoutId?: ReturnType<typeof setTimeout>;
  private leaveTimeoutId?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.sound.play('alert');
    // אחרי כמה שניות ההתראה יוצאת לבד, כמו התראה של מייל במחשב
    this.hideTimeoutId = setTimeout(() => this.leave(), VISIBLE_MS);
  }

  ngOnDestroy(): void {
    clearTimeout(this.hideTimeoutId);
    clearTimeout(this.leaveTimeoutId);
  }

  onShowInLog(): void {
    this.showInLog.emit();
    this.leave();
  }

  onClose(): void {
    this.leave();
  }

  // מפעילה את אנימציית היציאה, ורק בסופה מודיעה לאב שההתראה נסגרה
  private leave(): void {
    if (this.leaving()) return;
    clearTimeout(this.hideTimeoutId);
    this.leaving.set(true);
    this.leaveTimeoutId = setTimeout(() => this.closed.emit(), LEAVE_MS);
  }
}