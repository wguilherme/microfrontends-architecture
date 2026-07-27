import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { Home } from './pages/home/Home';
import { About } from './pages/about/About';

interface AppProps {
  basename?: string;
}

/**
 * Reuses the exact same tree whether this app runs standalone (main.tsx,
 * basename "/") or federated inside the shell (export-app.tsx passes the
 * mount path as basename) — same principle as the Angular remotes.
 */
export function App({ basename }: AppProps) {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
