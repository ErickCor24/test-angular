import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticateService } from '../data-access/authenticate.service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthenticateService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/user/list']);
    return false;
  }

  return true;
};
