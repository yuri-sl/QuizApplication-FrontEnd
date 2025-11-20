// src/app/services/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { type User } from '../interface/user.model';
import { environment } from '../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/user';

  private getAuthHeaders(): HttpHeaders {
    const credentials = btoa(`${environment.authUser}:${environment.authPass}`);
    return new HttpHeaders({
      Authorization: `Basic ${credentials}`,
    });
  }

  constructor(private http: HttpClient) {}

  createUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/createUser`, user, {
      headers: this.getAuthHeaders(),
    });
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/listUsers`, {
      headers: this.getAuthHeaders(),
    });
  }
}
