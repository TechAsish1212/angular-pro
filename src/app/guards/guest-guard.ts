import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../service/auth';

export const guestGuard: CanActivateFn = (route, state) => {
  const authSer=inject(Auth);
  const router=inject(Router);

  if(authSer.isLoggedIn()){
    return router.createUrlTree(['/users']);
  }

  return true;
};
