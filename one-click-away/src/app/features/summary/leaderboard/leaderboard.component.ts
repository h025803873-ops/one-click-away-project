import { Component, Input, computed, signal } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Score } from '../../../core/models/score.model';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';

@Component({
  selector: 'app-leaderboard',
  imports: [PercentPipe, CountdownPipe, FormsModule],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.scss',
})
export class LeaderboardComponent {
  private readonly allScores = signal<Score[]>([]);

  @Input({ required: true }) set scores(value: Score[]) {
    this.allScores.set(value);
  }
  @Input() highlightId: string | null = null;

  readonly search = signal('');

  readonly filteredScores = computed(() => {
    const text = this.search().trim();
    if (!text) return this.allScores();
    return this.allScores().filter((s) => s.playerName.includes(text));
  });

  rankOf(score: Score): number {
    return this.allScores().indexOf(score) + 1;
  }
}