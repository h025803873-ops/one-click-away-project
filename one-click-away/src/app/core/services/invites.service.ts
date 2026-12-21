import { Injectable, inject } from '@angular/core';
import { Observable, of, catchError, retry, timer, throwError } from 'rxjs';
import { Invite, CreatedInvite } from '../models/invite.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class InvitesService {
  private http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  getPublic(id: string): Observable<Invite | null> {
    return this.http.get<Invite>(`${this.api}/invites/${id}`).pipe(
      // אם השרת ישן/לא זמין — מנסים שוב כל 5 שניות, עד דקה (12 פעמים)
      retry({
        count: 12,
        delay: (err) => {
          if (err.status === 0 || err.status >= 500) {
            return timer(5000);
          }
          return throwError(() => err); // 404 וכו' — לא מנסים שוב
        },
      }),
      catchError(() => of(null)),
    );
  }
    // כל ההזמנות שנוצרו (למנהלת) – נטען מהשרת כך שלא ייעלמו ברענון
  getAll(): Observable<CreatedInvite[]> {
    return this.http.get<CreatedInvite[]>(`${this.api}/invites`).pipe(
      catchError(() => of([])),
    );
  }

  createInvite(
    recipientLabel: string,
    durationSeconds: number,
  ): Observable<{ id: string; recipientLabel: string; durationSeconds: number }> {
    return this.http.post<{ id: string; recipientLabel: string; durationSeconds: number }>(
      `${this.api}/invites`,
      { recipientLabel, durationSeconds },
    );
  }
}