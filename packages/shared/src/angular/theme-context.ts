import { InjectionToken, Signal, signal } from '@angular/core';
import { ThemeMode, createThemeController } from '../isomorphic';

export type { ThemeMode };

/**
 * Angular-flavored view of the isomorphic theme controller: a signal instead
 * of a raw subscribe/get pair. As a federation singleton, toggling in the
 * shell restyles every loaded remote instantly — Angular or not, since the
 * underlying controller flips the same `color-scheme` used by every app's
 * design tokens.
 */
export interface ThemeContext {
  readonly mode: Signal<ThemeMode>;
  set(mode: ThemeMode): void;
  toggle(): void;
}

function createThemeContext(): ThemeContext {
  const controller = createThemeController();
  const mode = signal<ThemeMode>(controller.get());
  controller.subscribe(() => mode.set(controller.get()));

  return {
    mode: mode.asReadonly(),
    set: (next: ThemeMode) => controller.set(next),
    toggle: () => controller.toggle(),
  };
}

export const THEME_CONTEXT = new InjectionToken<ThemeContext>('MFE_THEME_CONTEXT', {
  providedIn: 'root',
  factory: createThemeContext,
});
