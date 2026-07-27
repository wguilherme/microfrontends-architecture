import { Routes } from '@angular/router';
import { DashboardLayout } from './layout/dashboard-layout';
import { Overview } from './pages/overview/overview';
import { Analytics } from './pages/analytics/analytics';

/**
 * Route tree exposed to the shell via Module Federation (`./routes`).
 * The layout carries this app's own sidebar, nested inside whatever chrome the
 * host provides — the remote never assumes it owns the whole viewport.
 */
export const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      { path: 'overview', component: Overview },
      { path: 'analytics', component: Analytics },
    ],
  },
];
