import { Link } from 'react-router-dom'

export default function TopBar({ a11y }) {
  const btn = 'inline-flex min-h-11 items-center gap-1 rounded px-3 py-1 text-brand hover:bg-soft'
  return (
    <aside aria-label="Informações oficiais e controles de acessibilidade" className="bg-card border-b border-line text-sm">
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="flex items-center gap-2 text-ink">
          <span aria-hidden="true">🏛️</span>
          Este é um redesign acadêmico, não é o site oficial do Governo do Distrito Federal.
        </p>
        <div id="acessibilidade" tabIndex="-1" className="flex flex-wrap items-center gap-1" role="group" aria-label="Acessibilidade">
          <button className={btn} aria-label="A−, diminuir fonte" onClick={a11y.decrease}>A−</button>
          <button className={btn} aria-label="A+, aumentar fonte" onClick={a11y.increase}>A+</button>
          <button className={btn} aria-pressed={a11y.contrast} onClick={a11y.toggleContrast}>
            <span aria-hidden="true">◐</span> Alto contraste
          </button>
          <Link to="/mapa-do-site" className={btn}>Mapa do site</Link>
        </div>
      </div>
    </aside>
  )
}
