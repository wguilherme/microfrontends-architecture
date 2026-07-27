import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { ForeignMount } from '../../core/foreign-mount/foreign-mount';
import { ForeignProviderFactory, ForeignRemoteModule } from '../../core/foreign-mount/foreign-provider';
import { RemoteUnavailable } from '../remote-unavailable/remote-unavailable';

/**
 * Loads a non-Angular remote's exposed bridge module at runtime and mounts it
 * through ForeignMount. Unlike the Angular remotes (declared once in
 * mf.manifest.json), this remote is loaded dynamically via an explicit
 * remoteEntry — it doesn't need to speak webpack Module Federation's
 * container protocol the same way an Angular remote does.
 */

/**
 * Vite's React plugin injects a Fast Refresh preamble into its own
 * index.html before any component module loads. A non-Vite host importing
 * the remote directly never gets that injection, so React throws "can't
 * detect preamble" the moment it renders. This runs the same preamble the
 * remote's own dev server would have run, targeting its `/@react-refresh`
 * endpoint (see reactRefreshHost in the remote's vite.config.ts). Dev-only —
 * a production build has no Fast Refresh runtime to preamble.
 */
async function injectReactRefreshPreamble(remoteOrigin: string): Promise<void> {
  const isDev = remoteOrigin.includes('localhost') || remoteOrigin.includes('127.0.0.1');
  if (!isDev) {
    return;
  }
  try {
    const runtime = await import(/* webpackIgnore: true */ `${remoteOrigin}/@react-refresh`);
    runtime.injectIntoGlobalHook(window);
    (window as unknown as { $RefreshReg$: () => void }).$RefreshReg$ = () => {};
    (window as unknown as { $RefreshSig$: () => (type: unknown) => unknown }).$RefreshSig$ =
      () => (type: unknown) => type;
  } catch {
    // Remote isn't a Vite dev server (production build, or another
    // framework entirely) — nothing to preamble.
  }
}
@Component({
  selector: 'app-foreign-remote-page',
  imports: [ForeignMount, RemoteUnavailable],
  template: `
    @if (provider(); as providerFactory) {
      <app-foreign-mount [provider]="providerFactory" [basename]="basename" />
    } @else if (failed()) {
      <app-remote-unavailable />
    }
  `,
  styles: `
    :host { display: block; height: 100%; }
  `,
})
export class ForeignRemotePage implements OnInit {
  private readonly route = inject(ActivatedRoute);

  protected readonly provider = signal<ForeignProviderFactory | undefined>(undefined);
  protected readonly failed = signal(false);
  protected basename = '';

  ngOnInit(): void {
    const remoteName: string = this.route.snapshot.data['remoteName'];
    const remoteEntry: string = this.route.snapshot.data['remoteEntry'];
    this.basename = `/${this.route.snapshot.data['routeSegment']}`;

    const remoteOrigin = new URL(remoteEntry).origin;

    injectReactRefreshPreamble(remoteOrigin)
      .then(() =>
        loadRemoteModule<ForeignRemoteModule>({
          type: 'module',
          remoteEntry,
          exposedModule: './export-app',
        }),
      )
      .then((module) => this.provider.set(module.default))
      .catch((err) => {
        console.error(`[shell] Failed to load foreign remote "${remoteName}"`, err);
        this.failed.set(true);
      });
  }
}
