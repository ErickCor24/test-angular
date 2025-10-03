import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserAuth } from '../../models/userAuth';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class UserAuthService {

  private API_URL = "https://localhost:7084/api/UserAuth/login";

  private http = inject(HttpClient);
  
  login = (email: string, password: string): Observable<String> => {
    const user : UserAuth = {
      email,
      password
    }
    console.log(user);
    return this.http.post<String>(this.API_URL, user);
  }

  saveOnLocalStorage(token: string) {
    localStorage.setItem('token', token);
  }

}
