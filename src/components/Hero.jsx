export default function Hero({ query, setQuery, results }) {
  const startVoice = () => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!R) return
    const rec = new R()
    rec.lang = 'pt-BR'
    rec.onresult = e => setQuery(e.results[0][0].transcript)
    rec.start()
  }
  return (
    <section aria-labelledby="titulo" className="relative overflow-hidden bg-gradient-to-br from-soft via-bg to-bg">
      <div className="relative max-w-6xl mx-auto px-4 py-14 text-center">
        <span aria-hidden="true" className="absolute left-4 top-10 text-4xl -rotate-12">💚</span>
        <span aria-hidden="true" className="absolute right-6 top-8 text-4xl rotate-12">💼</span>
        <h1 id="titulo" className="text-3xl md:text-5xl font-bold tracking-tight">Seus serviços públicos, em um só lugar.</h1>
        <p className="mt-4 text-mute max-w-2xl mx-auto">
          Busque pelo que você precisa, escolha seu perfil e resolva tudo sem filas. Funciona com leitor de tela, teclado e voz.
        </p>
        <form role="search" onSubmit={e => e.preventDefault()}
              className="glow mt-8 max-w-3xl mx-auto rounded-full flex items-center gap-3 px-5 py-3">
          <span aria-hidden="true">🔍</span>
          <label htmlFor="busca" className="sr-only">Buscar serviços</label>
          <input id="busca" value={query} onChange={e => setQuery(e.target.value)}
                 placeholder="O que você procura hoje?"
                 className="flex-1 min-w-0 bg-transparent text-lg placeholder:text-mute" />
          <button type="button" aria-label="Buscar por voz" className="grid h-11 w-11 shrink-0 place-items-center" onClick={startVoice}>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a1 1 0 1 1 2 0 7 7 0 0 1-6 6.93V21h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-3.07A7 7 0 0 1 5 11a1 1 0 1 1 2 0 5 5 0 0 0 10 0Z" />
            </svg>
          </button>
        </form>
        <div aria-live="polite" className="mt-4 max-w-3xl mx-auto text-left">
          {query && (results.length ? (
            <ul className="bg-card border border-line rounded-2xl divide-y divide-line">
              {results.map(([icon, name, url]) => (
                <li key={name}>
                  <button type="button" className="flex w-full gap-3 px-4 py-3 text-left hover:bg-soft"
                    onClick={() => window.dispatchEvent(new CustomEvent('open-external-service', { detail: { name, url } }))}>
                    <span aria-hidden="true">{icon}</span>{name}<span className="ml-auto text-mute" aria-hidden="true">↗</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-mute">Nenhum serviço encontrado para “{query}”. Tente outra palavra, como “IPVA” ou “identidade”.</p>
          ))}
        </div>
      </div>
    </section>
  )
}
