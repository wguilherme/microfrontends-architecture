import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { REMOTE_APPS, RemoteApp } from './core/remote-registry';
import { Home } from './pages/home/home';
import { RemoteUnavailable } from './pages/remote-unavailable/remote-unavailable';
import { ForeignRemotePage } from './pages/foreign-remote/foreign-remote-page';

/** Where non-Angular remotes are served from in dev. In production this would
 * come from an environment-specific remote registry, same as mf.manifest.json
 * does for Angular remotes. */
const FOREIGN_REMOTE_ENTRIES: Record<string, string> = {
  'mfe-react-demo': 'http://localhost:4203/remoteEntry.js',
};

/**
 * Angular remotes expose a `./routes` module (a lazy Routes array) declared
 * in mf.manifest.json, so the shell mounts whole route trees instead of
 * individual components. If the remote cannot be loaded, the route falls
 * back to an in-shell error page.
 */
function angularRemoteRoute(app: RemoteApp) {
  return {
    path: app.route,
    loadChildren: () =>
      loadRemoteModule({ remoteName: app.remoteName, exposedModule: './routes' })
        .then((m) => m.routes as Routes)
        .catch((err): Routes => {
          console.error(`[shell] Failed to load remote "${app.remoteName}"`, err);
          return [
            {
              path: '**',
              component: RemoteUnavailable,
              data: { appName: app.displayName },
            },
          ];
        }),
  };
}

/**
 * Foreign (non-Angular) remotes are mounted through ForeignRemotePage, which
 * loads the remote's bridge provider and hosts it in ForeignMount.
 */
function foreignRemoteRoute(app: RemoteApp) {
  return {
    path: `${app.route}/**`,
    component: ForeignRemotePage,
    data: {
      appName: app.displayName,
      remoteName: app.remoteName,
      remoteEntry: FOREIGN_REMOTE_ENTRIES[app.remoteName],
      routeSegment: app.route,
    },
  };
}

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  ...REMOTE_APPS.map((app) => (app.kind === 'angular' ? angularRemoteRoute(app) : foreignRemoteRoute(app))),
  { path: '**', redirectTo: '' },
];
