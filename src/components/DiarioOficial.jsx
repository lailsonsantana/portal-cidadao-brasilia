import { useState } from 'react'
import Calendar from './Calendar'

export default function DiarioOficial() {
  const [date, setDate] = useState(new Date())
  const openOfficialGazette = () => {
    window.dispatchEvent(new CustomEvent('open-external-service', {
      detail: {
        name: 'Diário Oficial do Distrito Federal',
        url: 'https://www.dodf.df.gov.br/',
      },
    }))
  }

  return (
    <section aria-labelledby="diario" className="bg-card border border-line rounded-2xl p-5">
      <h2 id="diario" className="text-2xl font-semibold mb-3">Diário Oficial</h2>
      <label htmlFor="busca-diario" className="sr-only">Buscar no Diário Oficial</label>
      <input id="busca-diario" placeholder="Faça sua busca" className="w-full bg-bg border border-mute rounded-xl px-4 py-2 mb-4" />
      <Calendar onSelect={setDate} />
      <button type="button" onClick={openOfficialGazette}
              className="mt-4 block min-h-11 w-full rounded-full border border-brand text-brand py-2 hover:bg-soft">
        Ver edição de {date.toLocaleDateString('pt-BR')}
      </button>
    </section>
  )
}
