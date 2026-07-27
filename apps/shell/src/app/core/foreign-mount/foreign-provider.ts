/**
 * DOM-based mount contract every non-Angular remote must implement to be
 * hosted by the shell. This is the shape `@module-federation/bridge-react`
 * generates via `createBridgeComponent` (see apps/mfe-react-demo/src/export-app.tsx),
 * but it isn't React-specific: any framework's own MF2 bridge (Vue, Svelte, ...)
 * that follows the same render/destroy convention plugs into ForeignMount
 * without the shell importing a single line of that framework.
 */
export interface ForeignMountHandle {
  render(options: { dom: HTMLElement; basename?: string }): void | Promise<void>;
  destroy(options: { dom: HTMLElement }): void | Promise<void>;
}

export type ForeignProviderFactory = () => ForeignMountHandle;

export interface ForeignRemoteModule {
  default: ForeignProviderFactory;
}
