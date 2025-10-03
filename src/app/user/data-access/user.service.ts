import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserDTO } from '../../models/userDTO';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  private API_URL = 'https://jsonplaceholder.typicode.com';

  getAll = (): Observable<UserDTO[]> => this.http.get<UserDTO[]>(`${this.API_URL}/todos`);

  getById = (id: number): Observable<UserDTO> => this.http.get<UserDTO>(`${this.API_URL}/todos/${id}`);
  
}
