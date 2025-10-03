import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { UserAuthService } from '../../user/data-access/user.auth.service';
import { AuthenticateService } from '../data-access/authenticate.service';

export const jwtInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);
  const authService = inject(AuthenticateService);
  const token: string = authService.getToken();

  if (token){
    req = req.clone({
      setHeaders:{
        Authorization: 'Bearer ' + token
      }
    })
  }

  return next(req).pipe(
    catchError(ex => {
      return throwError(() => ex);
    })
  );
};
