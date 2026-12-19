import { Component, Input } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { Score } from '../../../core/models/score.model';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';

@Component({
  selector: 'app-leaderboard',
  imports: [PercentPipe, CountdownPipe],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.scss',
})

export class LeaderboardComponent {
  @Input({ required: true }) scores: Score[] = [];
    @Input() highlightId: string | null = null;
}