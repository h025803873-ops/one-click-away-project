import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { DecimalPipe, PercentPipe } from '@angular/common';
import { FakeFile } from '../../../core/models/fake-file.model';
import { FileRowComponent } from '../file-row/file-row.component';
import { FileSizePipe } from '../../../shared/pipes/file-size.pipe';
import { WindowsPathPipe } from '../../../shared/pipes/windows-path.pipe';

const GRAPH_POINTS = 56; // כמה נקודות מוצגות בגרף
const TICK_MS = 120; // כל כמה זמן נוספת נקודה (תנועה חלקה)
const SCALE = 52_000_000; // תקרת הסקאלה בבתים/שנייה (קבועה – כדי שהגרף לא יקפוץ)

@Component({
  selector: 'app-files-panel',
  imports: [FileRowComponent, DecimalPipe, PercentPipe, FileSizePipe, WindowsPathPipe],
  templateUrl: './files-panel.component.html',
  styleUrl: './files-panel.component.scss',
})
export class FilesPanelComponent implements OnChanges, OnInit, OnDestroy {
  @Input({ required: true }) files!: FakeFile[];
  @Input({ required: true }) deletedCount!: number;

  // מהירות המחיקה (בתים/שנייה) לאורך זמן – בשביל הגרף
  speedHistory: number[] = [];
  private base = 36_000_000; // מהירות בסיס ~36MB/s, נודדת לאט
  private lastCountStep = 8;
  private lastCount = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    // ממלאים היסטוריה התחלתית כדי שהגרף לא יתחיל ריק
    for (let i = 0; i < GRAPH_POINTS; i++) this.speedHistory.push(this.nextSpeed());
    // כל טיק מוסיפים נקודה חדשה וגוללים – תנועה חלקה ורציפה
    this.timerId = setInterval(() => {
      this.speedHistory = [...this.speedHistory, this.nextSpeed()].slice(-GRAPH_POINTS);
    }, TICK_MS);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) clearInterval(this.timerId);
  }

  // מהירות הבאה: גלים איטיים (בסיס נודד) + רעש עדין + נפילות/קפיצות מדי פעם
  // נותן קו חלק אבל עם אופי אמיתי – גבעות ועמקים בגדלים שונים, שממלאים את הגובה
  private nextSpeed(): number {
    if (this.itemsRemaining <= 0) return 0; // נגמרה המחיקה – המהירות יורדת לאפס
    this.base += (Math.random() - 0.5) * 4_500_000; // נדידה רחבה – יוצרת את הגבעות והעמקים
    this.base = Math.min(36_000_000, Math.max(16_000_000, this.base));
    let v = this.base + (Math.random() - 0.5) * 5_000_000; // רעש קטן סביב הבסיס
    const r = Math.random(); // מדי פעם נפילה או קפיצה בולטת (נשארת חלקה בזכות הבזייה)
    if (r < 0.08) v *= 0.5;
    else if (r > 0.93) v *= 1.3;
    return Math.min(47_000_000, Math.max(7_000_000, v));
  }

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['deletedCount'];
    if (!change || change.firstChange) {
      this.lastCount = this.deletedCount;
      return;
    }
    const step = this.deletedCount - this.lastCount;
    if (step > 0) this.lastCountStep = step;
    this.lastCount = this.deletedCount;
  }

  get percent(): number {
    return this.files.length ? this.deletedCount / this.files.length : 0;
  }

  // 14 הקבצים האחרונים שנמחקו – הישן למעלה, החדש למטה (כמו יומן קונסול אמיתי)
  get recentDeleted(): FakeFile[] {
    return this.files.slice(0, this.deletedCount).slice(-14);
  }

  get deletingNow(): FakeFile | null {
    return this.files[this.deletedCount] ?? null;
  }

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

  private get points(): { x: number; y: number }[] {
    return this.speedHistory.map((v, i) => ({
      x: (i / (GRAPH_POINTS - 1)) * 100,
      y: 40 - (Math.min(v, SCALE) / SCALE) * 34 - 2,
    }));
  }

  // קו חלק: עקומת בזייה דרך הנקודות (Catmull-Rom)
  get linePath(): string {
    const p = this.points;
    if (p.length < 2) return '';
    let d = `M ${p[0].x.toFixed(2)} ${p[0].y.toFixed(2)}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] ?? p[i];
      const p1 = p[i];
      const p2 = p[i + 1];
      const p3 = p[i + 2] ?? p2;
      const c1x = p1.x + (p2.x - p0.x) / 6;
      const c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6;
      const c2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return d;
  }

  get areaPath(): string {
    const line = this.linePath;
    if (!line) return '';
    return `${line} L 100 40 L 0 40 Z`;
  }
}