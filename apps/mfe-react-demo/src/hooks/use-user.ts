import { useSyncExternalStore } from 'react';
import { createUserController, type MfeUser } from '@mfe/shared/isomorphic';

const controller = createUserController();

/**
 * React-flavored view of the isomorphic user controller — the same
 * singleton the Angular shell's USER_CONTEXT wraps in a signal. Whichever
 * app runs inside the hub first "wins" the singleton; standalone, each app
 * gets its own instance.
 */
export function useUser(): MfeUser {
  return useSyncExternalStore(controller.subscribe, controller.get);
}
