import { Injectable, signal } from '@angular/core';
import { OrderCreatedEvent, eventBus } from '@mfe/shared/isomorphic';

export interface Order {
  id: string;
  customerName: string;
  total: number;
  createdAt: Date;
}

const SEED_ORDERS: Order[] = [
  { id: 'ORD-1001', customerName: 'Acme Corp', total: 1250.0, createdAt: new Date('2026-07-15T10:24:00') },
  { id: 'ORD-1002', customerName: 'Globex', total: 340.5, createdAt: new Date('2026-07-16T14:02:00') },
  { id: 'ORD-1003', customerName: 'Initech', total: 87.9, createdAt: new Date('2026-07-17T09:45:00') },
];

/**
 * Local state of this microfrontend. Other apps never reach into this store;
 * they only see what is published on the shared, framework-agnostic event bus.
 */
@Injectable({ providedIn: 'root' })
export class OrdersStore {
  private readonly ordersState = signal<Order[]>(SEED_ORDERS);
  private nextId = 1004;

  readonly orders = this.ordersState.asReadonly();

  create(customerName: string, total: number): Order {
    const order: Order = {
      id: `ORD-${this.nextId++}`,
      customerName,
      total,
      createdAt: new Date(),
    };
    this.ordersState.update((orders) => [order, ...orders]);

    const event: OrderCreatedEvent = {
      id: order.id,
      customerName: order.customerName,
      total: order.total,
    };
    eventBus.emit('mfe:order-created', event);

    return order;
  }
}
