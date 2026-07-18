/**
 * Single source of truth for every microfrontend the hub can host.
 *
 * Adding a new app to the platform means adding one entry here plus one entry
 * in `public/federation.manifest.json` — no other shell code changes.
 */
export interface RemoteApp {
  /** Key used in federation.manifest.json and by loadRemoteModule. */
  remoteName: string;
  displayName: string;
  /** Top-level route path the shell mounts the remote under. */
  route: string;
  /** Material icon shown in the global sidenav. */
  icon: string;
  description: string;
}

export const REMOTE_APPS: RemoteApp[] = [
  {
    remoteName: 'mfe-dashboard',
    displayName: 'Dashboard',
    route: 'dashboard',
    icon: 'insights',
    description: 'Business metrics and analytics',
  },
  {
    remoteName: 'mfe-orders',
    displayName: 'Orders',
    route: 'orders',
    icon: 'shopping_cart',
    description: 'Order management',
  },
];
