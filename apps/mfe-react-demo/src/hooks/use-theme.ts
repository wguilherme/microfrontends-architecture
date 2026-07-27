import { useSyncExternalStore } from 'react';
import { createThemeController, type ThemeMode } from '@mfe/shared/isomorphic';

const controller = createThemeController();

/**
 * React-flavored view of the isomorphic theme controller — the same
 * singleton the Angular shell's THEME_CONTEXT wraps in a signal. Toggling
 * here (or in the shell) restyles every microfrontend at once.
 */
export function useTheme(): { mode: ThemeMode; toggle: () => void } {
  const mode = useSyncExternalStore(controller.subscribe, controller.get);
  return { mode, toggle: controller.toggle };
}
