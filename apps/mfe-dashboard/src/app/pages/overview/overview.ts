import { Component, OnDestroy, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { USER_CONTEXT } from '@mfe/shared/angular';
import { eventBus } from '@mfe/shared/isomorphic';

@Component({
  selector: 'dash-overview',
  imports: [MatCardModule, MatIconModule],
  template: `
    <h1>Overview</h1>
    <p class="greeting">
      Hello, <strong>{{ userContext.user().name }}</strong> — user context provided
      by the shell through the shared <code>USER_CONTEXT</code> token.
    </p>
    <div class="cards">
      <mat-card appearance="outlined">
        <mat-card-content class="kpi">
          <mat-icon>payments</mat-icon>
          <span class="value">$ 128.4k</span>
          <span class="label">Revenue (30d)</span>
        </mat-card-content>
      </mat-card>
      <mat-card appearance="outlined">
        <mat-card-content class="kpi">
          <mat-icon>group</mat-icon>
          <span class="value">2 341</span>
          <span class="label">Active customers</span>
        </mat-card-content>
      </mat-card>
      <mat-card appearance="outlined">
        <mat-card-content class="kpi">
          <mat-icon>shopping_cart</mat-icon>
          <span class="value">{{ ordersThisSession() }}</span>
          <span class="label">Orders this session (live via event bus)</span>
        </mat-card-content>
      </mat-card>
    </div>
    <p class="hint">
      Create an order in the <strong>Orders</strong> app (or the React demo)
      and watch the last card update — microfrontends never import each other;
      the count arrives through the shared, framework-agnostic event bus.
    </p>
  `,
  styles: `
    .greeting { color: var(--mat-sys-on-surface-variant); }
    .cards { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 16px; }
    mat-card { width: 240px; }
    .kpi {
      display: flex;
      flex-direction: column;
      gap: 4px;
      mat-icon { color: var(--mat-sys-primary); }
      .value { font-size: 28px; font-weight: 600; }
      .label { font-size: 13px; color: var(--mat-sys-on-surface-variant); }
    }
    .hint { margin-top: 24px; font-size: 13px; color: var(--mat-sys-on-surface-variant); }
  `,
})
export class Overview implements OnDestroy {
  protected readonly userContext = inject(USER_CONTEXT);
  protected readonly ordersThisSession = signal(0);

  private readonly unsubscribe = eventBus.on('mfe:order-created', () =>
    this.ordersThisSession.update((count) => count + 1),
  );

  ngOnDestroy(): void {
    this.unsubscribe();
  }
}
