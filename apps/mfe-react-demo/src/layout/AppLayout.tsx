import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/use-theme';
import './app-layout.css';

/**
 * This remote's own internal sidebar, same anatomy as the Angular remotes:
 * a two-pane layout nested inside whatever chrome the host provides. This
 * app never assumes it owns the whole viewport.
 */
export function AppLayout() {
  const { mode, toggle } = useTheme();

  return (
    <div className="app-layout">
      <aside className="sidenav">
        <div className="app-label">React Demo</div>
        <nav className="nav-list">
          <NavLink to="" end className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Home
          </NavLink>
          <NavLink to="about" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            About the bridge
          </NavLink>
        </nav>
        <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme">
          {mode === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
