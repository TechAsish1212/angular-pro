
import { Routes } from '@angular/router';

import { Users } from './components/users/users';
import { EditCard } from './components/edit-card/edit-card';
import { Login } from './components/login/login';
import { Tourist } from './components/tourist/tourist';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { Sass } from './sass/sass';

import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full'
  },

//   {
//     path: 'home',
//     component: Home
//   },

  {
    path: 'users',
    component: Users
  },

  {
    path: 'users/edit/:id',
    component: EditCard
  },

  {
    path: 'tourist',
    component: Tourist
  },

  {
    path: 'sass',
    component: Sass
  },

  {
    path: 'login',
    canActivate: [guestGuard],
    component: Login
  },

  {
    path: '**',
    component: PageNotFound
  }

];
