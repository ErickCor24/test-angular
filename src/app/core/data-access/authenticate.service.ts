import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthenticateService {

  isAuthenticated(): boolean {
    return localStorage.getItem('token') !== null; //is null FALSE, if contain any thing TRUE
  }

  isAdmin(): boolean {
    return this.decodeToken().admin;
  }

  getToken(): string {
    return localStorage.getItem('token')!;
  }

  private decodeToken(): Jwt {
    const token = localStorage.getItem('token')!;
    return JSON.parse(atob(token.split('.')[1]));
  }

  

}
