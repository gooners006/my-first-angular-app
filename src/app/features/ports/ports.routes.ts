import { Routes } from '@angular/router';

export const PORTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./port-list/port-list').then((m) => m.PortListComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./port-detail/port-detail').then((m) => m.PortDetailComponent),
  },
];
