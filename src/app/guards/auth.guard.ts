import { CanActivateFn, Router, UrlTree } from '@angular/router';
import{ AuthService} from '../services/auth.service'
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state):boolean|UrlTree => {
  
  const authService : AuthService = inject(AuthService);
  const router: Router = inject(Router);

  const loggedIn : Boolean = authService.isLoggedIn()
  if(loggedIn){
    return true;
  };

  return router.createUrlTree(['/login']);
};
