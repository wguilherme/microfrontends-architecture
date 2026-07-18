import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

/** Internal two-pane layout: this microfrontend's own sidebar + content. */
@Component({
  selector: 'dash-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, MatSidenavModule, MatListModule, MatIconModule],
  template: `
    <mat-sidenav-container class="container">
      <mat-sidenav mode="side" opened class="sidenav">
        <div class="app-label">
          <mat-icon>insights</mat-icon>
          Dashboard
        </div>
        <mat-nav-list>
          <a mat-list-item routerLink="overview" routerLinkActive="active-link">
            <mat-icon matListItemIcon>speed</mat-icon>
            <span matListItemTitle>Overview</span>
          </a>
          <a mat-list-item routerLink="analytics" routerLinkActive="active-link">
            <mat-icon matListItemIcon>query_stats</mat-icon>
            <span matListItemTitle>Analytics</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content class="content">
        <router-outlet />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .container { height: 100%; }
    .sidenav {
      width: 240px;
      padding: 0 16px;
      background-color: var(--mat-sys-surface-container-low);
      border-right: 1px solid var(--mat-sys-outline-variant);
      border-radius: 0;
    }
    .app-label {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 16px 4px;
      font-weight: 500;
      color: var(--mat-sys-primary);
    }
    .active-link { background-color: var(--mat-sys-secondary-container); }
    .content { padding: 24px; }
  `,
})
export class DashboardLayout {}
