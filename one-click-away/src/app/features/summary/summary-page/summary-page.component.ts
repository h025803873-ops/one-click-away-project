import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Score } from '../../../core/models/score.model';
import { GameStateService } from '../../../core/services/game-state.service';
import { ScoresService } from '../../../core/services/scores.service';
import { ResultCardComponent } from '../result-card/result-card.component';
import { NameFormComponent } from '../name-form/name-form.component';
import { LeaderboardComponent } from '../leaderboard/leaderboard.component';
import { FullscreenService } from '../../../core/services/fullscreen.service';
import { SoundService } from '../../../core/services/sound.service';
@Component({
  selector: 'app-summary-page',
  imports: [ResultCardComponent, NameFormComponent, LeaderboardComponent],
  templateUrl: './summary-page.component.html',
  styleUrl: './summary-page.component.scss',
})
export class SummaryPageComponent implements OnInit {
  @Input() sessionId = '';
  game = inject(GameStateService);
  private router = inject(Router);
  private fullscreen = inject(FullscreenService);
  private scoresService = inject(ScoresService);
  private sound = inject(SoundService);
  scores = signal<Score[]>([]);
  savedScoreId = signal<string | null>(null);


  ngOnInit(): void {
    this.fullscreen.exit();
    this.sound.music(this.game.result().success ? 'win' : 'lose', 0.5);
    this.loadScores();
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
}
