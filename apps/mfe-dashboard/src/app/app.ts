import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { THEME_CONTEXT } from '@mfe/shared/angular';

/** Root used only in standalone mode; inside the hub the shell provides the chrome. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule],
  template: `
    <mat-toolbar class="standalone-bar">
      Dashboard — standalone mode
      <span class="spacer"></span>
      <button matIconButton aria-label="Toggle theme" (click)="themeContext.toggle()">
        <mat-icon>{{ themeContext.mode() === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
      </button>
    </mat-toolbar>
    <div class="outlet">
      <router-outlet />
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; height: 100%; }
    .standalone-bar {
      background-color: var(--mat-sys-tertiary-container);
      color: var(--mat-sys-on-tertiary-container);
      font-size: 14px;
      min-height: 40px;
      height: 40px;
    }
    .spacer { flex: 1; }
    .outlet { flex: 1; min-height: 0; }
  `,
})
export class App {
  protected readonly themeContext = inject(THEME_CONTEXT);
}
