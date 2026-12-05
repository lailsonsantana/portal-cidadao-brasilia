import Button from './Button'
import { MAIN_NAV } from '../data/content'

export default function Header() {
  const hoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
  return (
    <header className="bg-card border-b border-line">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3" aria-label="Portal do Cidadão Expresso – início">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-card text-xl font-bold" aria-hidden="true">e</span>
          <span className="leading-tight">
            <span className="block text-xl font-bold text-brand">expresso</span>
            <span className="block text-xs text-mute">Governo do Distrito Federal</span>
          </span>
        </a>
        <div className="flex items-center gap-4">
          <p className="hidden md:block text-sm text-mute capitalize">{hoje}</p>
          <Button className="bg-brand text-card">Entrar ➜</Button>
        </div>
      </div>
      <nav aria-label="Principal" className="bg-sun">
        <ul className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto whitespace-nowrap text-black font-medium">
          {MAIN_NAV.map(n => <li key={n}><a href="#" className="block px-4 py-3 hover:bg-black/10">{n}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}
