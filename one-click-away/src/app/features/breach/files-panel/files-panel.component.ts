import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { DecimalPipe, PercentPipe } from '@angular/common';
import { FakeFile } from '../../../core/models/fake-file.model';
import { FileRowComponent } from '../file-row/file-row.component';
import { FileSizePipe } from '../../../shared/pipes/file-size.pipe';
import { WindowsPathPipe } from '../../../shared/pipes/windows-path.pipe';

const GRAPH_POINTS = 30; // כמה שניות אחרונות מוצגות בגרף המהירות

@Component({
  selector: 'app-files-panel',
  imports: [FileRowComponent, DecimalPipe, PercentPipe, FileSizePipe, WindowsPathPipe],
  templateUrl: './files-panel.component.html',
  styleUrl: './files-panel.component.scss',
})
export class FilesPanelComponent implements OnChanges {
  @Input({ required: true }) files!: FakeFile[];
  @Input({ required: true }) deletedCount!: number;

  // כמה בתים נמחקו בכל שנייה – בשביל גרף המהירות
  speedHistory: number[] = [];
  // כמה קבצים נמחקו בשנייה האחרונה – בשביל "זמן שנותר"
  private lastCountStep = 8;
  private lastBytes = 0;
  private lastCount = 0;

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['deletedCount'];
    if (!change) return;

    const bytes = this.deletedBytes;
    if (!change.firstChange) {
      const step = this.deletedCount - this.lastCount;
      if (step > 0) this.lastCountStep = step;
      this.speedHistory = [...this.speedHistory, Math.max(0, bytes - this.lastBytes)].slice(-GRAPH_POINTS);
    }
    this.lastBytes = bytes;
    this.lastCount = this.deletedCount;
  }

  get percent(): number {
    return this.files.length ? this.deletedCount / this.files.length : 0;
  }

  // 14 הקבצים האחרונים שנמחקו, החדש ביותר למעלה
  get recentDeleted(): FakeFile[] {
    return this.files.slice(0, this.deletedCount).slice(-14).reverse();
  }

  // הקובץ שנמחק ממש עכשיו (הבא בתור)
  get deletingNow(): FakeFile | null {
    return this.files[this.deletedCount] ?? null;
  }

  // רק שם הקובץ, בלי התיקייה – כמו בחלון מחיקה אמיתי
  get deletingNowName(): string {
    return this.deletingNow ? this.deletingNow.path.split('/').pop() ?? '' : '—';
  }

  get itemsRemaining(): number {
    return this.files.length - this.deletedCount;
  }

  get deletedBytes(): number {
    return this.files.slice(0, this.deletedCount).reduce((sum, f) => sum + f.sizeBytes, 0);
  }

  get bytesRemaining(): number {
    return this.files.slice(this.deletedCount).reduce((sum, f) => sum + f.sizeBytes, 0);
  }

  get secondsRemaining(): number {
    return Math.ceil(this.itemsRemaining / this.lastCountStep);
  }

  get currentSpeed(): number {
    return this.speedHistory[this.speedHistory.length - 1] ?? 0;
  }

  // נקודות הגרף בתוך ריבוע של 100x40 (x משמאל לימין, y מלמטה למעלה)
  get linePoints(): string {
    const max = Math.max(...this.speedHistory, 1);
    return this.speedHistory
      .map((v, i) => `${(i / (GRAPH_POINTS - 1)) * 100},${40 - (v / max) * 34}`)
      .join(' ');
  }

  // אותו קו, סגור למטה – בשביל המילוי שמתחת לגרף
  get areaPoints(): string {
    if (this.speedHistory.length === 0) return '';
    const lastX = ((this.speedHistory.length - 1) / (GRAPH_POINTS - 1)) * 100;
    return `0,40 ${this.linePoints} ${lastX},40`;
  }

  // השהיה לכל שורה חדשה, כדי שהשורות ייכנסו אחת אחרי השנייה ולא כולן ביחד
  delayFor(index: number): string {
    return index < 8 ? `${(7 - index) * 125}ms` : '0ms';
  }
}