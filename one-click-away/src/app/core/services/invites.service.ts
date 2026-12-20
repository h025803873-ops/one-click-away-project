import { Injectable, inject } from '@angular/core';
import { Observable, of, catchError } from 'rxjs';
import { Invite } from '../models/invite.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

// נתונים מדומים, עד שיהיה שרת


@Injectable({ providedIn: 'root' })
export class InvitesService {
  private http = inject(HttpClient);
    private readonly api = environment.apiUrl;
  getPublic(id: string): Observable<Invite | null> {
    return this.http.get<Invite>(`${this.api}/invites/${id}`).pipe(catchError(()=> of(null)));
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