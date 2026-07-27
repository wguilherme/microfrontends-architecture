import { useUser } from '../../hooks/use-user';
import { useOrdersCreatedCount } from '../../hooks/use-orders-created-count';

export function Home() {
  const user = useUser();
  const ordersCreated = useOrdersCreatedCount();

  return (
    <div>
      <h1>React microfrontend</h1>
      <p>
        Hello, <strong>{user.name}</strong> — user context read from the same
        isomorphic controller the Angular shell wraps in a signal.
      </p>
      <div className="kpi-row">
        <div className="kpi">
          <span className="value">{ordersCreated}</span>
          <span className="label">Orders created this session (live via event bus)</span>
        </div>
      </div>
      <p className="hint">
        Create an order in the <strong>Orders</strong> app (Angular) and watch
        the counter above update — this React app and that Angular remote
        never import each other; the event crosses through{' '}
        <code>@mfe/shared/isomorphic</code>.
      </p>
    </div>
  );
}
