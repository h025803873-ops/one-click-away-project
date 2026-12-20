import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly api = environment.apiUrl;
  readonly token = signal<string | null>(localStorage.getItem('admin_token'));
  readonly isLoggedIn = computed(() => this.token() !== null);
  login(password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.api}/admin/login`, { password }).pipe(
      tap((res) => {
        this.token.set(res.token);
        localStorage.setItem('admin_token', res.token);
      })
    );
  }
  logout(): void {
    this.token.set(null);
    localStorage.removeItem('admin_token');
  }
}
