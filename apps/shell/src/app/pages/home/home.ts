import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { REMOTE_APPS } from '../../core/remote-registry';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  template: `
    <div class="home">
      <h1>Multi-framework Microfrontends Hub</h1>
      <p>
        Each application below is an independently built and deployed app,
        loaded at runtime via Module Federation 2.0 — regardless of the
        framework it was built with.
      </p>
      <div class="cards">
        @for (app of apps; track app.remoteName) {
          <mat-card appearance="outlined">
            <mat-card-header>
              <mat-icon mat-card-avatar>{{ app.icon }}</mat-icon>
              <mat-card-title>{{ app.displayName }}</mat-card-title>
              <mat-card-subtitle>{{ app.remoteName }} · {{ app.kind }}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>{{ app.description }}</p>
            </mat-card-content>
            <mat-card-actions>
              <button matButton [routerLink]="['/', app.route]">Open</button>
            </mat-card-actions>
          </mat-card>
        }
      </div>
    </div>
  `,
  styles: `
    .home { padding: 24px; }
    .cards { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 16px; }
    mat-card { width: 300px; }
    mat-icon[mat-card-avatar] { font-size: 40px; width: 40px; height: 40px; }
  `,
})
export class Home {
  protected readonly apps = REMOTE_APPS;
}
