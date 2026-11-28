import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { STORAGE_KEYS } from '../constants/app.constants';

const isAuthenticated = (): boolean =>
  typeof localStorage !== 'undefined' &&
  Boolean(localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN));

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  return isAuthenticated() || router.createUrlTree(['/employees']);
};

export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  return !isAuthenticated() || router.createUrlTree(['/employees']);
};
