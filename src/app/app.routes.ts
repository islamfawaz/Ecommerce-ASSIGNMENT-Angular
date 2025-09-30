import { Routes } from '@angular/router';
import { authGuard } from './core/services/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'signup', loadComponent: () => import('./features/auth/signup/signup.component').then(m => m.SignUpComponent) },
  { path: 'products', canActivate: [authGuard], loadComponent: () => import('./features/products/products-list/products-list.component').then(m => m.ProductsListComponent) },
  { path: '**', redirectTo: 'products' }
];
