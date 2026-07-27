/**
 * Typed cross-microfrontend event bus.
 *
 * Framework-agnostic on purpose: microfrontends must never import each other,
 * so all cross-app communication flows through this contract. The bus is backed
 * by a single EventTarget stored on `window`, which keeps it a true singleton
 * even if module federation resolves more than one copy of this package —
 * which is exactly what can happen across independent Angular/React builds.
 */

export interface OrderCreatedEvent {
  id: string;
  customerName: string;
  total: number;
}

export interface MfeNotification {
  message: string;
  severity: 'info' | 'success' | 'warning';
  /** Name of the microfrontend that emitted the notification. */
  source: string;
}

/** Every event that can cross a microfrontend boundary, keyed by event name. */
export interface MfeEventMap {
  'mfe:order-created': OrderCreatedEvent;
  'mfe:notification': MfeNotification;
}

const BUS_KEY = '__mfe_event_bus__';

type BusHost = Window & { [BUS_KEY]?: EventTarget };

class MfeEventBus {
  private readonly target: EventTarget;

  constructor() {
    const host = window as BusHost;
    this.target = host[BUS_KEY] ?? (host[BUS_KEY] = new EventTarget());
  }

  emit<K extends keyof MfeEventMap>(type: K, payload: MfeEventMap[K]): void {
    this.target.dispatchEvent(new CustomEvent(type, { detail: payload }));
  }

  /** Subscribes to an event. Returns an unsubscribe function. */
  on<K extends keyof MfeEventMap>(
    type: K,
    handler: (payload: MfeEventMap[K]) => void,
  ): () => void {
    const listener = (event: Event) =>
      handler((event as CustomEvent<MfeEventMap[K]>).detail);
    this.target.addEventListener(type, listener);
    return () => this.target.removeEventListener(type, listener);
  }
}

export const eventBus = new MfeEventBus();
