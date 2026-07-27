export type ThemeMode = 'light' | 'dark';

/** Minimal framework-agnostic observable: get a snapshot, subscribe to changes. */
export interface ThemeController {
  get(): ThemeMode;
  set(mode: ThemeMode): void;
  toggle(): void;
  subscribe(listener: () => void): () => void;
}

const STORAGE_KEY = 'mfe-theme';
const STORE_KEY = '__mfe_theme_controller__';

function resolveInitialMode(): ThemeMode {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyToDocument(mode: ThemeMode): void {
  // The shared theme declares `color-scheme: light dark` on <html>; an inline
  // color-scheme wins over it and flips every design-system light-dark() token.
  document.documentElement.style.colorScheme = mode;
}

/**
 * Creates (or reuses) the platform-wide theme controller.
 *
 * Singleton on `window`, same rationale as the event bus and user controller:
 * every microfrontend — regardless of framework — must observe one truth.
 * Persists the choice in localStorage.
 */
export function createThemeController(): ThemeController {
  const host = window as Window & { [STORE_KEY]?: ThemeController };
  if (host[STORE_KEY]) {
    return host[STORE_KEY];
  }

  let mode = resolveInitialMode();
  applyToDocument(mode);
  const listeners = new Set<() => void>();

  const set = (next: ThemeMode): void => {
    mode = next;
    localStorage.setItem(STORAGE_KEY, next);
    applyToDocument(next);
    listeners.forEach((listener) => listener());
  };

  const controller: ThemeController = {
    get: () => mode,
    set,
    toggle: () => set(mode === 'dark' ? 'light' : 'dark'),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };

  host[STORE_KEY] = controller;
  return controller;
}
