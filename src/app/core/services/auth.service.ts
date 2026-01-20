import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { BehaviorSubject } from 'rxjs';
import { User } from '../../features/users/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  // Objeto usuário observável
  private userSubject = new BehaviorSubject<User | null>(null);

  // Observable para o usuário
  user$ = this.userSubject.asObservable();

  // Função para definir o usuário
  setUser(user: User) {
    this.userSubject.next(user);
  }

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
    this.loadUserFromToken();
  }

  private loadUserFromToken() {
    const token = this.getToken();
    if (!token) return;

    const payload = JSON.parse(atob(token.split('.')[1]));
    this.userSubject.next({
      id: payload.sub,
      name: payload.name,
      email: payload.email
    });
  }

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  login(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, {
      email: email,
      password: password,
    });
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  logout() {
    localStorage.removeItem('token');
    this.userSubject.next(null); // Avisa todo mundo que deslogou
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }
}
