import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';

import { AuthUser } from '../models/auth.model';
import { AuthService } from '../services/auth.service';

export function roleGuard(expectedRole: AuthUser['rol']): CanActivateFn {
  return (): boolean | UrlTree => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.getCurrentUser();

    if (!user) {
      return router.createUrlTree(['/iniciar-sesion']);
    }

    return user.rol === expectedRole
      ? true
      : router.createUrlTree(['/']);
  };
}
