import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class SessionApiService {
  private http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  verifyCode(code: string): Observable<boolean> {
    return this.http
      .post<{ success: boolean }>(`${this.api}/verify`, { code })
      .pipe(map((res) => res.success));
  }
}
