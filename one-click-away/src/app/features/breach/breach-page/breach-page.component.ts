import { Component, OnDestroy, OnInit, inject, Input } from '@angular/core';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';
import { PercentPipe } from '@angular/common';
import { LongPressDirective } from '../../../shared/directives/long-press.directive';
import { GameStateService } from '../../../core/services/game-state.service';
import { CountdownService } from '../../../core/services/countdown.service';
import { FilesPanelComponent } from '../files-panel/files-panel.component';
import { AttackerTerminalComponent } from '../attacker-terminal/attacker-terminal.component';
import { SystemAlertComponent } from '../system-alert/system-alert.component';
import { RecoveryDialogComponent } from '../recovery-dialog/recovery-dialog.component';
import { Router } from '@angular/router';
@Component({
  selector: 'app-breach-page',
  imports: [CountdownPipe, PercentPipe, FilesPanelComponent, AttackerTerminalComponent, SystemAlertComponent, RecoveryDialogComponent, LongPressDirective],
  templateUrl: './breach-page.component.html',
  styleUrl: './breach-page.component.scss'
})
export class BreachPageComponent implements OnInit, OnDestroy {
  @Input() sessionId = '';
  game = inject(GameStateService);
  timer = inject(CountdownService);

  private router = inject(Router);
  private finishTimeoutId?: ReturnType<typeof setTimeout>;


  ngOnInit(): void {
    this.game.loadMockSession();
    this.timer.start(this.game.durationSeconds(), (timeLeft) => {
      this.game.tick(timeLeft);
      if (this.game.stage() === 'FAILED') {
        this.goToSummary();
      }
    });
  }


  ngOnDestroy(): void {
    this.timer.stop();
    clearTimeout(this.finishTimeoutId);

  }
  onCodeSubmitted(code: string): void {
    this.game.submitCode(code).subscribe((ok) => {
      if (ok){
        this.timer.stop();
      this.goToSummary();}
      else
        this.timer.penalty(5);
    });
  }
    private goToSummary(): void {
    if (this.finishTimeoutId) return;
        this.finishTimeoutId = setTimeout(() => {
      this.router.navigate(['/summary', this.sessionId]);
    }, 2500);
  }
}

