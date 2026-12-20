import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent implements OnInit {
  private sound = inject(SoundService);

  ngOnInit(): void {
    this.sound.music('control', 0.45);
  }
}