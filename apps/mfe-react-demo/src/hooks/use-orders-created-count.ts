import { useEffect, useState } from 'react';
import { eventBus } from '@mfe/shared/isomorphic';

/**
 * Listens to `mfe:order-created` on the shared event bus — proof that
 * cross-framework communication works: mfe-orders (Angular) emits, this
 * React remote reacts, with neither importing the other.
 */
export function useOrdersCreatedCount(): number {
  const [count, setCount] = useState(0);

  useEffect(() => eventBus.on('mfe:order-created', () => setCount((c) => c + 1)), []);

  return count;
}
