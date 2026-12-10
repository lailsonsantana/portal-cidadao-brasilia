import { useState } from 'react'
import { SERVICES } from '../data/content'
import ServiceCard from './ServiceCard'

const tabs = Object.keys(SERVICES)

export default function Services() {
  const [tab, setTab] = useState('Cidadão')
  const [filter, setFilter] = useState('')
  const list = SERVICES[tab].filter(([, name]) => name.toLowerCase().includes(filter.toLowerCase()))
  const openExternalService = ({ name, url }) =>
    window.dispatchEvent(new CustomEvent('open-external-service', { detail: { name, url } }))

  const onKeyDown = e => {
    const i = tabs.indexOf(tab)
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return

    e.preventDefault()
    setTab(tabs[next])
    document.getElementById('tab-' + tabs[next])?.focus()
  }

  return (
    <section aria-labelledby="servicos" className="lg:col-span-2">
      <h2 id="servicos" className="text-2xl font-semibold mb-4">Serviços mais procurados</h2>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div role="tablist" aria-label="Perfil" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
          {tabs.map(t => (
            <button key={t} role="tab" id={'tab-' + t} aria-selected={t === tab} aria-controls="painel"
                    tabIndex={t === tab ? 0 : -1} onClick={() => setTab(t)}
                    className={'rounded-full px-4 py-2 border ' + (t === tab ? 'bg-brand text-card border-brand' : 'bg-card border-line hover:bg-soft')}>
              {t}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => openExternalService({
          name: 'Catálogo de serviços do Distrito Federal',
          url: 'https://www.df.gov.br/category/servicos-2',
        })} className="ml-auto min-h-11 self-center text-brand underline">
          Ver todos os serviços
        </button>
      </div>
      <div role="tabpanel" id="painel" aria-labelledby={'tab-' + tab} className="grid sm:grid-cols-2 gap-4">
        {list.map(([icon, name, url]) => (
          <ServiceCard key={name} icon={icon} name={name} url={url} onOpen={openExternalService} />
        ))}
        {!list.length && <p className="text-mute">Nenhum serviço com esse nome neste perfil.</p>}
      </div>
      <label htmlFor="filtro" className="sr-only">Filtrar serviços do perfil</label>
      <input id="filtro" value={filter} onChange={e => setFilter(e.target.value)}
             placeholder="Qual serviço você procura?"
             className="mt-4 w-full bg-card border border-mute rounded-xl px-4 py-3" />
    </section>
  )
}
