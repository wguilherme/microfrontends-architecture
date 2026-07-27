/**
 * Single source of truth for every microfrontend the hub can host.
 *
 * `kind` tells app.routes.ts how to mount it: Angular remotes expose a
 * `Routes` array consumed via loadChildren; foreign remotes expose a
 * bridge-style provider (render/destroy contract) mounted through
 * ForeignMount, whatever framework built them.
 */
export interface RemoteApp {
  remoteName: string;
  displayName: string;
  route: string;
  icon: string;
  description: string;
  kind: 'angular' | 'foreign';
}

export const REMOTE_APPS: RemoteApp[] = [
  {
    remoteName: 'mfe-dashboard',
    displayName: 'Dashboard',
    route: 'dashboard',
    icon: 'insights',
    description: 'Business metrics and analytics (Angular)',
    kind: 'angular',
  },
  {
    remoteName: 'mfe-orders',
    displayName: 'Orders',
    route: 'orders',
    icon: 'shopping_cart',
    description: 'Order management (Angular)',
    kind: 'angular',
  },
  {
    remoteName: 'mfe-react-demo',
    displayName: 'React Demo',
    route: 'react-demo',
    icon: 'extension',
    description: 'Framework interop showcase (React)',
    kind: 'foreign',
  },
];
