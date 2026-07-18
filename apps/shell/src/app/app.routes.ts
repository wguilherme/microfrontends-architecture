import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { REMOTE_APPS, RemoteApp } from './core/remote-registry';
import { Home } from './pages/home/home';
import { RemoteUnavailable } from './pages/remote-unavailable/remote-unavailable';

/**
 * Every remote exposes a `./routes` module (a lazy Routes array), so the shell
 * mounts whole route trees instead of individual components. If the remote
 * cannot be loaded, the route falls back to an in-shell error page.
 */
function remoteRoute(app: RemoteApp) {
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

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  ...REMOTE_APPS.map(remoteRoute),
  { path: '**', redirectTo: '' },
];
