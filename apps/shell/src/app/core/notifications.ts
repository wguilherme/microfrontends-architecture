import { Injectable, computed, signal } from '@angular/core';
import { eventBus, MfeNotification } from '@mfe/shared/isomorphic';

/**
 * Collects notifications emitted by any microfrontend through the shared
 * event bus and exposes them to the shell toolbar. Root-scoped singleton, so
 * subscriptions live for the whole session and are never torn down.
 */
@Injectable({ providedIn: 'root' })
export class ShellNotifications {
  private readonly items = signal<MfeNotification[]>([]);

  readonly all = this.items.asReadonly();
  readonly count = computed(() => this.items().length);

  constructor() {
    eventBus.on('mfe:notification', (notification) =>
      this.items.update((list) => [notification, ...list]),
    );
    eventBus.on('mfe:order-created', (order) =>
      this.items.update((list) => [
        {
          message: `Order ${order.id} created for ${order.customerName} ($${order.total.toFixed(2)})`,
          severity: 'success',
          source: 'mfe-orders',
        },
        ...list,
      ]),
    );
  }

  clear(): void {
    this.items.set([]);
  }
}
