import { GOV_LINKS } from '../data/content'

export default function TopBar({ a11y }) {
  const btn = 'px-2 rounded border border-white/40'
  return (
    <div className="bg-brand2 text-white text-sm">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-4">
        <nav aria-label="Links institucionais" className="flex gap-5 overflow-x-auto whitespace-nowrap flex-1">
          {GOV_LINKS.map(l => <a key={l} href="#" className="py-1 hover:underline">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2 shrink-0" role="group" aria-label="Acessibilidade">
          <button className={btn} aria-label="Diminuir fonte" onClick={a11y.decrease}>A−</button>
          <button className={btn} aria-label="Aumentar fonte" onClick={a11y.increase}>A+</button>
          <button className={btn} aria-pressed={a11y.contrast} onClick={a11y.toggleContrast}>◐ Alto contraste</button>
          <a href="#" className={btn + ' hidden sm:inline'}>🤟 Libras</a>
        </div>
      </div>
    </div>
  )
}
