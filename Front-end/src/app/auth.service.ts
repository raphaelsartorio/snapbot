import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8000/api/login';

  login(usuario: string, senha: string): Observable<any> {
    return this.http.post<any>(this.apiUrl, { usuario, senha });
  }


  isLoggedIn(): boolean {
    return !!localStorage.getItem('usuario');
  }

  setUsuario(usuario: string): void {
    localStorage.setItem('usuario', usuario);
  }

  clearUsuario(): void {
    localStorage.removeItem('usuario');
  }

  constructor(private http: HttpClient) {}
}
