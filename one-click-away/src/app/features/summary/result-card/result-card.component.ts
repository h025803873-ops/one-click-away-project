import { Component, Input } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { GameResult } from '../../../core/models/game-result.model';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';


@Component({
  selector: 'app-result-card',
  imports: [PercentPipe, CountdownPipe],
  templateUrl: './result-card.component.html',
  styleUrl: './result-card.component.scss'
})
export class ResultCardComponent {
@Input({ required: true }) result!: GameResult;
}
