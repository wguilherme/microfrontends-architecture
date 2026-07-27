import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

/**
 * Fallback rendered when a remote's entry point cannot be fetched (remote down,
 * bad manifest URL, network failure). Keeps the shell alive: one broken
 * microfrontend must never take the platform down — Angular or foreign.
 */
@Component({
  selector: 'app-remote-unavailable',
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  template: `
    <div class="wrapper">
      <mat-card appearance="outlined">
        <mat-card-content class="content">
          <mat-icon>cloud_off</mat-icon>
          <h2>{{ appName }} is unavailable</h2>
          <p>
            The microfrontend could not be loaded. It may be offline or being
            deployed. The rest of the platform keeps working normally.
          </p>
          <button matButton="filled" routerLink="/">Back to hub</button>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
    .wrapper { display: flex; justify-content: center; padding: 48px 24px; }
    .content { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; }
    mat-icon { font-size: 64px; width: 64px; height: 64px; color: var(--mat-sys-outline); }
  `,
})
export class RemoteUnavailable {
  private readonly route = inject(ActivatedRoute);
  protected readonly appName = this.route.snapshot.data['appName'] ?? 'This application';
}
