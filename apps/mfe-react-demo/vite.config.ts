import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // reactRefreshHost keeps the /@react-refresh runtime on this app's own
    // origin. The Angular shell (a non-Vite host) can't run Vite's own
    // preamble injection, so it replicates it manually before loading this
    // remote — see injectReactRefreshPreamble in the shell's
    // foreign-remote-page.ts.
    react({ reactRefreshHost: 'http://localhost:4203' }),
    federation({
      name: 'mfe_react_demo',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        // Bridge-wrapped app (see src/export-app.tsx): the shell mounts it
        // through a generic render/destroy contract, no React import needed
        // on the Angular side.
        './export-app': './src/export-app.tsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
      },
    }),
  ],
  server: {
    port: 4203,
    origin: 'http://localhost:4203',
    cors: true,
  },
  build: {
    target: 'esnext',
  },
});
