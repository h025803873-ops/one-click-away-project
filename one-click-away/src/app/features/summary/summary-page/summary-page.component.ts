import { Component, Input, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Score } from '../../../core/models/score.model';
import { GameStateService, MOCK_CREDENTIALS, MOCK_FILES } from '../../../core/services/game-state.service';
import { ScoresService } from '../../../core/services/scores.service';
import { ResultCardComponent } from '../result-card/result-card.component';
import { NameFormComponent } from '../name-form/name-form.component';
import { LeaderboardComponent } from '../leaderboard/leaderboard.component';
import { FullscreenService } from '../../../core/services/fullscreen.service';
import { SoundService } from '../../../core/services/sound.service';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';

const CLIMB_MS = 3600; // זמן מילוי טבעת השחזור (מהיר)
const HOLD_MS = 1400; // כמה זמן נשארים על "שוחזר" לפני חשיפת העמודה השמאלית
const TICK_MS = 40;

@Component({
  selector: 'app-summary-page',
  imports: [ResultCardComponent, NameFormComponent, LeaderboardComponent, PercentPipe, CountdownPipe],
  templateUrl: './summary-page.component.html',
  styleUrl: './summary-page.component.scss',
})
export class SummaryPageComponent implements OnInit, OnDestroy {
  @Input() sessionId = '';
  game = inject(GameStateService);
  private router = inject(Router);
  private fullscreen = inject(FullscreenService);
  private scoresService = inject(ScoresService);
  private sound = inject(SoundService);
  scores = signal<Score[]>([]);
  savedScoreId = signal<string | null>(null);

  // בהצלחה: חושפים את טופס השם, לוח השיאים והלקחים רק אחרי שהשחזור מסתיים
  showRest = signal(false);

  // ===== אנימציית השחזור (צד ימין) =====
  readonly pct = signal(0);
  readonly pctShown = computed(() => Math.round(this.pct()));
  readonly complete = computed(() => this.pct() >= 100);

  readonly files = MOCK_FILES.slice(0, 6).map((f) => f.path.split('/').pop() ?? f.path);
  readonly accounts = MOCK_CREDENTIALS.map((c) => c.service);
  readonly filesRestored = computed(() => Math.round((this.pct() / 100) * this.files.length));
  readonly accountsSecured = computed(() => Math.round((this.pct() / 100) * this.accounts.length));

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private doneTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.fullscreen.exit();
    this.sound.music(this.game.result().success ? 'win' : 'lose', 0.5);
    this.loadScores();

    if (this.game.result().success) {
      this.startRestore();
    } else {
      this.showRest.set(true);
    }
  }

  private startRestore(): void {
    const step = 100 / (CLIMB_MS / TICK_MS);
    this.intervalId = setInterval(() => {
      this.pct.update((p) => Math.min(100, p + step));
      if (this.pct() >= 100) {
        this.stopInterval();
        this.doneTimer = setTimeout(() => this.showRest.set(true), HOLD_MS);
      }
    }, TICK_MS);
  }

  onNameSaved(name: string): void {
    this.scoresService.saveScore(name, this.game.result()).subscribe((score) => {
      this.savedScoreId.set(score.id);
      this.loadScores();
    });
  }

  private loadScores(): void {
    this.scoresService.getTop(10).subscribe((list) => this.scores.set(list));
  }

  playAgain(): void {
    this.fullscreen.enter();
    this.router.navigate(['/breach', this.sessionId]);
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