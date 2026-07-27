import { createBridgeComponent } from '@module-federation/bridge-react/v19';
import { App } from './App';
import '@mfe/shared/isomorphic/theme/tokens.css';

/**
 * Wraps App as a Module Federation bridge module. This produces the
 * render({dom, basename}) / destroy({dom}) provider contract the Angular
 * shell's ForeignMount consumes — the shell never imports React, only this
 * DOM-based contract.
 */
export default createBridgeComponent({
  rootComponent: App,
});
