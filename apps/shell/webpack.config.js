const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    '@mfe/shared/angular': { singleton: true, strictVersion: false, requiredVersion: false },
    '@mfe/shared/isomorphic': { singleton: true, strictVersion: false, requiredVersion: false },
  },
});
