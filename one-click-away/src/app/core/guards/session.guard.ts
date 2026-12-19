import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GameStateService } from '../services/game-state.service';


export const sessionGuard: CanActivateFn = (route, state) => {
  const game = inject(GameStateService);
  const router = inject(Router);

  const sessionId = route.paramMap.get('sessionId') ?? '';
  if (state.url.startsWith('/summary')) {
    const stage = game.stage();
    if (stage === 'SOLVED' || stage === 'FAILED') {
      return true;
    }
    return router.createUrlTree(['/breach', sessionId]);
  }

  if (state.url.startsWith('/breach')) {
    return true;
  }

  return false;
};
