import { useState } from 'react'
import { NEWS } from '../data/content'

export default function News() {
  const [i, setI] = useState(0)
  const n = NEWS[i]
  const arrow = 'absolute top-1/3 w-11 h-11 rounded-full bg-black/60 text-white'
  return (
    <section aria-labelledby="noticias" className="max-w-6xl mx-auto px-4 py-8">
      <h2 id="noticias" className="text-2xl font-semibold mb-4">Notícias</h2>
      <div className="grid lg:grid-cols-3 gap-6">
        <div role="group" aria-label="Notícias em destaque" aria-roledescription="carrossel" className="lg:col-span-2 relative rounded-2xl overflow-hidden">
          <div className={'h-64 md:h-80 flex items-end bg-gradient-to-br ' + n.gradient}>
            <div className="w-full bg-black/55 text-white p-5">
              <p className="text-sm opacity-80">{n.date}</p>
              <p className="text-xl md:text-2xl font-semibold" aria-live="polite">{n.title}</p>
            </div>
          </div>
          <button type="button" aria-label="Notícia anterior" className={arrow + ' left-3'} onClick={() => setI((i + NEWS.length - 1) % NEWS.length)}>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="mx-auto h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" aria-label="Próxima notícia" className={arrow + ' right-3'} onClick={() => setI((i + 1) % NEWS.length)}>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="mx-auto h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
        <ul className="bg-card border border-line rounded-2xl divide-y divide-line">
          {NEWS.map(x => (
            <li key={x.title} className="p-4">
              <p className="text-xs text-mute">{x.date}</p>
              <a href="#" className="text-brand hover:underline">{x.title}</a>
            </li>
          ))}
          <li className="p-4"><a href="#" className="font-medium text-brand">+ Veja todas as notícias</a></li>
        </ul>
      </div>
    </section>
  )
}
