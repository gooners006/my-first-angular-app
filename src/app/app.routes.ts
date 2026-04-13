import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'ports', pathMatch: 'full' },
  {
    path: 'ports',
    loadChildren: () =>
      import('./features/ports/ports.routes').then((m) => m.PORTS_ROUTES),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/placeholder/placeholder').then(
        (m) => m.PlaceholderComponent,
      ),
  },
  {
    path: 'customers',
    loadComponent: () =>
      import('./features/placeholder/placeholder').then(
        (m) => m.PlaceholderComponent,
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/placeholder/placeholder').then(
        (m) => m.PlaceholderComponent,
      ),
  },
  { path: '**', redirectTo: 'ports' },
];
