import { InjectionToken, Signal, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

/**
 * Contract for the platform-wide theme. Shared as a federation singleton, so
 * toggling in the shell restyles every loaded remote instantly; standalone,
 * each app owns its instance. The choice persists in localStorage.
 */
export interface ThemeContext {
  readonly mode: Signal<ThemeMode>;
  set(mode: ThemeMode): void;
  toggle(): void;
}

const STORAGE_KEY = 'mfe-theme';

function applyToDocument(mode: ThemeMode): void {
  // The shared theme declares `color-scheme: light dark` on <html>; an inline
  // color-scheme wins over it and flips every Material light-dark() token.
  document.documentElement.style.colorScheme = mode;
}

function createThemeContext(): ThemeContext {
  const stored = localStorage.getItem(STORAGE_KEY);
  const initial: ThemeMode =
    stored === 'light' || stored === 'dark'
      ? stored
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';

  const mode = signal<ThemeMode>(initial);
  applyToDocument(initial);

  const set = (next: ThemeMode): void => {
    mode.set(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyToDocument(next);
  };

  return {
    mode: mode.asReadonly(),
    set,
    toggle: () => set(mode() === 'dark' ? 'light' : 'dark'),
  };
}

export const THEME_CONTEXT = new InjectionToken<ThemeContext>('MFE_THEME_CONTEXT', {
  providedIn: 'root',
  factory: createThemeContext,
});
