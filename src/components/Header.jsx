import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Button from './Button'
import { GOV_LINKS, MAIN_NAV } from '../data/content'

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef(null)
  const location = useLocation()
  const hoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

  // Fecha o menu com Esc e devolve o foco ao botão
  useEffect(() => {
    if (!open) return
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="bg-card border-b border-line">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            ref={menuBtn}
            type="button"
            aria-label={open ? 'Fechar menu de opções' : 'Abrir menu de opções'}
            aria-expanded={open}
            aria-controls="menu-opcoes"
            onClick={() => setOpen(o => !o)}
            className="grid place-items-center w-11 h-11 rounded-full bg-soft border border-line text-brand text-xl leading-none"
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              {open ? <path d="m6.7 5.3 12 12-1.4 1.4-12-12 1.4-1.4Zm12 1.4-12 12-1.4-1.4 12-12 1.4 1.4Z" /> : <path d="M12 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm0 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm0 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />}
            </svg>
          </button>
          <span className="h-10 w-px bg-line" aria-hidden="true" />
          <NavLink
            to="/"
            end
            className={({ isActive }) => `flex items-center gap-3 rounded-lg ${isActive ? 'ring-2 ring-brand ring-offset-2 ring-offset-card' : ''}`}
            aria-label="Portal do Cidadão Expresso – início"
          >
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-card text-xl font-bold" aria-hidden="true">e</span>
            <span className="leading-tight">
              <span className="block text-xl font-bold text-brand">Brasília</span>
              <span className="block text-xs text-mute">Governo do Distrito Federal</span>
            </span>
          </NavLink>
        </div>
        <div className="flex items-center gap-4">
          <p className="hidden md:block text-sm text-mute capitalize">{hoje}</p>
          <Button className="bg-brand text-card">Entrar ➜</Button>
        </div>
      </div>

      <nav id="menu-opcoes" aria-label="Mais opções" hidden={!open} className="bg-bg border-t border-line">
        <ul className="max-w-6xl mx-auto px-4 py-4 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {GOV_LINKS.map(link => {
            const target = new URL(link.to, window.location.href)
            const matchesLocation = location.pathname === target.pathname && location.hash === target.hash
            const current = location.pathname === target.pathname && (!target.hash || matchesLocation)
            return (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  aria-current={current ? (target.hash ? 'location' : 'page') : 'false'}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center rounded-lg px-3 py-2 text-brand hover:bg-soft hover:underline ${isActive && (target.hash ? matchesLocation : current) ? 'bg-soft font-semibold underline' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <nav id="menu-principal" aria-label="Principal" tabIndex="-1" className="bg-sun">
        <ul className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto whitespace-nowrap text-black font-medium">
          {MAIN_NAV.map(item => {
            const target = new URL(item.to, window.location.href)
            const matchesLocation = location.pathname === target.pathname && location.hash === target.hash
            const current = location.pathname === target.pathname && (!target.hash || matchesLocation)
            return (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  end={item.to === '/sobre-o-estado' || item.to === '/sobre-o-governo'}
                  aria-current={current ? (target.hash ? 'location' : 'page') : 'false'}
                  className={({ isActive }) => {
                    const active = isActive && (target.hash ? matchesLocation : current)
                    return `flex min-h-11 items-center px-4 py-3 hover:bg-black/10 ${active ? 'bg-black/15 font-bold underline underline-offset-4' : ''}`
                  }}
                >
                  {item.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
