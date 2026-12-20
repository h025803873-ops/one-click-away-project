import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Score } from '../models/score.model';
import { GameResult } from '../models/game-result.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ScoresService {
  private http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  getTop(limit = 10): Observable<Score[]> {
    return this.http.get<Score[]>(`${this.api}/scores`);
  }

  saveScore(playerName: string, result: GameResult): Observable<Score> {
    return this.http.post<Score>(`${this.api}/scores`, {
      playerName,
      success: result.success,
      solveSeconds: result.solveSeconds,
      filesLostPercent: result.filesLostPercent,
      wrongAttempts: result.wrongAttempts,
    });
  }
}