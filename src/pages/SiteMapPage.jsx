import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Avaliação',
    links: [
      { label: 'Avaliação', to: '/#conheca' },
      { label: 'Indicadores de avaliações', to: '/#servicos' },
      { label: 'Relatórios de avaliação', to: '/#diario' },
    ],
  },
  {
    title: 'Navegação',
    links: [
      { label: 'Acessibilidade', to: '/#acessibilidade' },
      { label: 'Mapa do site', to: '/mapa-do-site' },
      { label: 'Sobre o Estado', to: '/sobre-o-estado' },
      { label: 'Sobre o Governo', to: '/sobre-o-governo' },
      { label: 'Serviços', to: '/#servicos' },
    ],
  },
  {
    title: 'Outras informações',
    links: [
      { label: 'Perguntas frequentes', to: '/#conheca' },
      { label: 'Fale com o governo', to: '/sobre-o-governo#contato' },
      { label: 'Notícias', to: '/#noticias' },
      { label: 'Diário Oficial', to: '/#diario' },
    ],
  },
]

export default function SiteMapPage() {
  return (
    <div id="inicio-pagina" className="mx-auto max-w-6xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mute">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="inline-flex items-center gap-2 text-brand hover:underline">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 10v10h14V10M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-ink">Mapa do site</li>
        </ol>
      </nav>

      <div className="mb-8 flex items-center gap-4">
        <Link
          to="/"
          aria-label="Voltar para o início"
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-card text-brand hover:bg-soft"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <h1 tabIndex="-1" className="text-3xl font-bold tracking-tight md:text-4xl">Mapa do site</h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {sections.map(section => (
          <section key={section.title} aria-labelledby={`map-${section.title}`}>
            <h2 id={`map-${section.title}`} className="mb-3 text-2xl font-semibold">{section.title}</h2>
            <ul className="space-y-1">
              {section.links.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 items-center rounded px-2 text-brand underline decoration-brand/40 underline-offset-4 hover:bg-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-10">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-full bg-sun px-5 py-2 font-semibold text-black hover:brightness-95"
        >
          Voltar ao início
        </Link>
      </p>
    </div>
  )
}
