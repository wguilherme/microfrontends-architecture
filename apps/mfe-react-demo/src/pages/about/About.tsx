export function About() {
  return (
    <div className="card">
      <h1>How this app gets here</h1>
      <p>
        This is a Vite + React app, built independently and exposed via{' '}
        <code>@module-federation/vite</code>. It has nothing to do with
        webpack or Angular's build pipeline.
      </p>
      <p>
        The Angular shell mounts it through{' '}
        <code>@module-federation/bridge-react</code>: this app wraps its root
        component with <code>createBridgeComponent</code> (see{' '}
        <code>src/export-app.tsx</code>), which produces a DOM-based{' '}
        <code>render()</code>/<code>destroy()</code> contract. The shell's{' '}
        <code>ForeignMount</code> component only knows that contract — not a
        single line of React.
      </p>
    </div>
  );
}
