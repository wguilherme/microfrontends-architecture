import { InjectionToken, Signal, computed, signal } from '@angular/core';

export interface MfeUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

/**
 * Contract every microfrontend uses to read the authenticated user.
 *
 * The shell owns the session; remotes only consume it. Because this package is
 * shared as a federation singleton, the token resolves to the same instance in
 * the shell and in every remote loaded into it — while still working standalone
 * (each remote gets its own instance when running alone).
 */
export interface UserContext {
  readonly user: Signal<MfeUser>;
  readonly isAdmin: Signal<boolean>;
  setUser(user: MfeUser): void;
}

const DEMO_USER: MfeUser = {
  id: 'u-1',
  name: 'Withney Guilherme',
  email: 'wguilherme@example.com',
  roles: ['admin'],
};

function createUserContext(): UserContext {
  const user = signal<MfeUser>(DEMO_USER);
  return {
    user: user.asReadonly(),
    isAdmin: computed(() => user().roles.includes('admin')),
    setUser: (next: MfeUser) => user.set(next),
  };
}

export const USER_CONTEXT = new InjectionToken<UserContext>('MFE_USER_CONTEXT', {
  providedIn: 'root',
  factory: createUserContext,
});
