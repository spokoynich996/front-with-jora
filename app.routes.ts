import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent)
  },

  // Временно отключаем register и cabinet, чтобы ошибки исчезли
  {
    path: 'register',
    redirectTo: '/login'
  },

  {
    path: 'cabinet',
    redirectTo: '/login'
  },

  // Если захочешь позже добавить — раскомментируешь
  // { path: 'register', loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent) },
  // { path: 'cabinet', loadComponent: () => import('./pages/cabinet/cabinet.component').then(m => m.CabinetComponent) }
];
