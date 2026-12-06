// Tijdelijke startpagina om de setup (tokens, font, light/dark) te controleren.
// Wordt in de volgende stap vervangen door de app-shell met sidebar en schermen.
function App() {
  return (
    <main className="setup-check">
      <h1>Studiekompas</h1>
      <p>Project opgezet met React, TypeScript en Vite. Design tokens komen uit Figma.</p>
      <ul role="list" className="setup-check__swatches">
        <li style={{ background: 'var(--color-bg-surface)' }}>surface</li>
        <li style={{ background: 'var(--color-bg-brand)', color: 'var(--color-text-on-brand)' }}>brand</li>
        <li style={{ background: 'var(--color-bg-brand-subtle)', color: 'var(--color-text-brand)' }}>
          brand-subtle
        </li>
        <li style={{ background: 'var(--color-bg-success-subtle)', color: 'var(--color-text-success)' }}>
          success
        </li>
        <li style={{ background: 'var(--color-bg-danger-subtle)', color: 'var(--color-text-danger)' }}>
          danger
        </li>
      </ul>
    </main>
  )
}

export default App
