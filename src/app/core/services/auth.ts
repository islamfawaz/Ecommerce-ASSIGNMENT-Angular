import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface LoginCredentials { username: string; password: string; }
export interface RegisterPayload { username: string; email: string; password: string; }
export interface AuthUser { username: string; token: string; }

@Injectable({
  providedIn: 'root'
})
export class Auth {
  readonly user = signal<AuthUser | null>(this.readFromStorage());

  constructor(private http: HttpClient) {}

  login(credentials: LoginCredentials): Observable<AuthUser> {
    const url = '/auth/login';
    const body = { UserName: credentials.username, Password: credentials.password };
    return this.http.post<AuthUser>(url, body).pipe(map((u) => this.persist(u)));
  }

  register(payload: RegisterPayload): Observable<AuthUser> {
    const url = '/auth/register';
    const body = { UserName: payload.username, Email: payload.email, Password: payload.password };
    return this.http.post<AuthUser>(url, body).pipe(map((u) => this.persist(u)));
  }

  logout(): void {
    this.user.set(null);
    localStorage.removeItem('auth_user');
  }

  isAuthenticated(): boolean {
    return !!this.user();
  }

  private persist(u: AuthUser): AuthUser {
    this.user.set(u);
    localStorage.setItem('auth_user', JSON.stringify(u));
    return u;
  }

  private readFromStorage(): AuthUser | null {
    try {
      const raw = localStorage.getItem('auth_user');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}
