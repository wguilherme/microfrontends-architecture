export interface MfeUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

/** Minimal framework-agnostic observable: get a snapshot, subscribe to changes. */
export interface UserController {
  get(): MfeUser;
  set(user: MfeUser): void;
  subscribe(listener: () => void): () => void;
}

const DEMO_USER: MfeUser = {
  id: 'u-1',
  name: 'Withney Guilherme',
  email: 'wguilherme@example.com',
  roles: ['admin'],
};

const STORE_KEY = '__mfe_user_controller__';

/**
 * Creates (or reuses) the platform-wide user controller.
 *
 * Backed by a single instance on `window`, so it behaves as a true singleton
 * even if module federation resolves more than one copy of this package —
 * mirrors the same guarantee the event bus provides. Framework adapters
 * (Angular signals, React's useSyncExternalStore, ...) wrap this directly.
 */
export function createUserController(): UserController {
  const host = window as Window & { [STORE_KEY]?: UserController };
  if (host[STORE_KEY]) {
    return host[STORE_KEY];
  }

  let user = DEMO_USER;
  const listeners = new Set<() => void>();

  const controller: UserController = {
    get: () => user,
    set: (next) => {
      user = next;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };

  host[STORE_KEY] = controller;
  return controller;
}
