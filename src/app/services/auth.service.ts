import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable ,catchError, of, tap,throwError} from 'rxjs';
import { AuthResponse } from '../model/auth-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl : string = "http://localhost:8080/api/v1/auth";
  private TOKEN_KEY : string = "token";
  constructor(private http:HttpClient) { }

  login(username: string, password: string):Observable<AuthResponse> {
    const credentials = {user: username, password: password};

    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response:AuthResponse) => {
        if(response.success && response.token) {
          this.setToken(response.token);
        }
      }),
      catchError((error) => {
        console.error('Login error:', error);
        return throwError(() => new Error('Login failed. Please check your credentials and try again.'));
      })
    );
  }

  private setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem((this.TOKEN_KEY));
  }

  logout():void {
    localStorage.removeItem(this.TOKEN_KEY);
    //localStorage.removeItem('user_id');
  }

}
