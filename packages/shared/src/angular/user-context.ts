import { InjectionToken, Signal, computed, signal } from '@angular/core';
import { MfeUser, createUserController } from '../isomorphic';

export type { MfeUser };

/**
 * Angular-flavored view of the isomorphic user controller: a signal instead
 * of a raw subscribe/get pair. The underlying controller is a singleton, so
 * the shell and every Angular remote resolve the same user state; standalone,
 * each app gets its own. Non-Angular remotes consume the same controller
 * through @mfe/shared/isomorphic directly (e.g. via useSyncExternalStore).
 */
export interface UserContext {
  readonly user: Signal<MfeUser>;
  readonly isAdmin: Signal<boolean>;
  setUser(user: MfeUser): void;
}

function createUserContext(): UserContext {
  const controller = createUserController();
  const user = signal<MfeUser>(controller.get());
  controller.subscribe(() => user.set(controller.get()));

  return {
    user: user.asReadonly(),
    isAdmin: computed(() => user().roles.includes('admin')),
    setUser: (next: MfeUser) => controller.set(next),
  };
}

export const USER_CONTEXT = new InjectionToken<UserContext>('MFE_USER_CONTEXT', {
  providedIn: 'root',
  factory: createUserContext,
});
