import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { BreachPageComponent } from '../../features/breach/breach-page/breach-page.component';
import { GameStateService } from '../services/game-state.service';
export const exitGuard: CanDeactivateFn<BreachPageComponent> = () => {
  const game = inject(GameStateService);
  const stage = game.stage();
  const gameOver = stage === 'SOLVED' || stage === 'FAILED';
    if (!gameOver) {
    game.showExitBlocked();
  }
    return gameOver;
};
