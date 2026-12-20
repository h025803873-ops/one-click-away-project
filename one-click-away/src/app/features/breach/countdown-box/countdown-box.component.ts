import { Component, Input } from '@angular/core';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';

@Component({
  selector: 'app-countdown-box',
  imports: [CountdownPipe],
  templateUrl: './countdown-box.component.html',
  styleUrl: './countdown-box.component.scss',
})
export class CountdownBoxComponent {
  @Input({ required: true }) seconds = 0;
  @Input() critical = false;
}
