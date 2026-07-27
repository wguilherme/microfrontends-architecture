const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mfe-orders',

  // Expose the whole route tree, not a single component: the shell mounts it
  // with loadChildren and this app keeps full control over its own routing.
  exposes: {
    './routes': './src/app/orders.routes.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    '@mfe/shared/angular': { singleton: true, strictVersion: false, requiredVersion: false },
    '@mfe/shared/isomorphic': { singleton: true, strictVersion: false, requiredVersion: false },
  },
});
