import { Routes } from '@angular/router';

/**
 * Routes used when this microfrontend runs standalone (ng serve on :4202).
 * They reuse the exact same route tree the shell consumes, so the app behaves
 * identically inside and outside the hub.
 */
export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./orders.routes').then((m) => m.routes),
  },
];
