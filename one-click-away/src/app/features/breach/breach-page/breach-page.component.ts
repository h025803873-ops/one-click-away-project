import { Component, OnDestroy, OnInit, computed, inject, Input, signal } from '@angular/core';
import { LongPressDirective } from '../../../shared/directives/long-press.directive';
import { GameStateService } from '../../../core/services/game-state.service';
import { CountdownService } from '../../../core/services/countdown.service';
import { FilesPanelComponent } from '../files-panel/files-panel.component';
import { AttackerTerminalComponent } from '../attacker-terminal/attacker-terminal.component';
import { SystemAlertComponent } from '../system-alert/system-alert.component';
import { RecoveryDialogComponent } from '../recovery-dialog/recovery-dialog.component';
import { Router } from '@angular/router';
import { PercentPipe } from '@angular/common';
import { CountdownBoxComponent } from '../countdown-box/countdown-box.component';
import { SoundService } from '../../../core/services/sound.service';
import { HazardStripesComponent } from '../../../shared/components/hazard-stripes/hazard-stripes.component';

@Component({
  selector: 'app-breach-page',
  imports: [CountdownBoxComponent, HazardStripesComponent, PercentPipe, FilesPanelComponent, AttackerTerminalComponent, SystemAlertComponent, RecoveryDialogComponent, LongPressDirective],
  templateUrl: './breach-page.component.html',
  styleUrl: './breach-page.component.scss'
})
export class BreachPageComponent implements OnInit, OnDestroy {
  @Input() sessionId = '';
  game = inject(GameStateService);
  timer = inject(CountdownService);
  private sound = inject(SoundService);

  private router = inject(Router);
  private finishTimeoutId?: ReturnType<typeof setTimeout>;
  readonly shaking = signal(false);

  // הרמז ל-Shift: מופיע אחרי 20 שניות, ונעשה בולט אחרי 35
  readonly showHint = computed(() => this.game.elapsedSeconds() >= 20);
  readonly strongHint = computed(() => this.game.elapsedSeconds() >= 35);

  // מחרוזת ארוכה של ספרות הקסדצימליות אקראיות לרקע
  readonly dataRain = Array.from({ length: 6000 }, () =>
    '0123456789ABCDEF'[Math.floor(Math.random() * 16)]
  ).join('');


  ngOnInit(): void {
    this.game.loadMockSession();
    this.sound.play('alarm');
    this.sound.music('tension', 0.8);
    this.timer.start(this.game.durationSeconds(), (timeLeft) => {
      this.game.tick(timeLeft);
      if (this.timer.isCritical()) {
        this.sound.music('critical', 1);
        this.sound.play('tick');
      }
      if (this.game.stage() === 'FAILED') {
        this.sound.stopAll();
        this.sound.play('fail');
        this.goToSummary();
      }
    });
  }


  ngOnDestroy(): void {
    this.sound.stopAll();
    this.timer.stop();
    clearTimeout(this.finishTimeoutId);

  }
  onCodeSubmitted(code: string): void {
    this.game.submitCode(code).subscribe((ok) => {
      if (ok) {
        this.timer.stop();
        this.sound.stopAll();
        this.sound.play('success');
        this.goToSummary();
      } else {
        this.timer.penalty(5);
        this.sound.play('wrong');
        this.shakeScreen();
      }
    });
  }
  private shakeScreen(): void {
    this.shaking.set(true);
    setTimeout(() => this.shaking.set(false), 450);
  }

  private goToSummary(): void {
    if (this.finishTimeoutId) return;
    this.finishTimeoutId = setTimeout(() => {
      this.router.navigate(['/summary', this.sessionId]);
    }, 2500);
  }
}

