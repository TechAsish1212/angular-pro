import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../service/auth';

export const authGuard: CanActivateFn = () => {

  const authSer=inject(Auth);
  const router=inject(Router);

  if(authSer.isLoggedIn()){
    return true;
  }

  return router.createUrlTree(['/users']);
};
