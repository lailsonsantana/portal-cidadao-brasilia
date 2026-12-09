import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { agencies, authorities, governmentDisclaimer } from '../data/government'
import { BackToTop, Breadcrumb, PageIndex, RelatedLinks } from '../components/PageNavigation'

const sections = [
  ['quem-governa', 'Quem governa'],
  ['organograma', 'Como o governo se organiza'],
  ['secretarias', 'Secretarias e órgãos'],
  ['agenda', 'Agenda pública'],
  ['contato', 'Canais de atendimento'],
  ['etica', 'Ética e transparência'],
  ['transparencia', 'Transparência'],
  ['acesso-informacao', 'Como pedir informações'],
  ['privacidade', 'Proteção de dados pessoais'],
]

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim()
}

function AuthorityCard({ person }) {
  const initials = person.name.split(' ').map(part => part[0]).slice(0, 2).join('')

  return (
    <article className="rounded-xl border border-line bg-card p-5">
      <div className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand to-brand2 text-2xl font-bold text-white" role="img" aria-label={`Retrato ilustrativo de ${person.name}`}>
        {initials}
      </div>
      <h3 className="text-lg font-semibold">{person.name}</h3>
      <p className="mt-1 font-medium text-brand">{person.role}</p>
      <p className="mt-2 text-sm text-mute">{person.detail}</p>
    </article>
  )
}

export default function GovernmentPage() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const filteredAgencies = useMemo(() => {
    const term = normalize(query)
    if (!term) return agencies
    return agencies.filter(({ name, area, description }) =>
      normalize(`${name} ${area} ${description}`).includes(term)
    )
  }, [query])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div id="inicio-pagina" className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumb current="Sobre o governo" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0">
          <header className="mb-8">
            <h1 tabIndex="-1" className="text-3xl font-bold tracking-tight text-ink md:text-4xl">Sobre o Governo</h1>
            <p className="mt-3 max-w-prose text-lg text-mute">
              Conheça quem administra o Distrito Federal, como os órgãos trabalham e onde buscar atendimento.
            </p>
          </header>

          <PageIndex items={sections} mobileOnly />

          <div className="max-w-prose space-y-10">
            <section id="quem-governa" className="scroll-mt-24" aria-labelledby="heading-quem-governa">
              <h2 id="heading-quem-governa" className="text-2xl font-semibold">Quem governa</h2>
              <p className="mt-2 text-mute">O Poder Executivo local é conduzido pela governadora, com apoio do vice-governador e das equipes das áreas de governo.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {authorities.map(person => <AuthorityCard key={person.name} person={person} />)}
              </div>
              <p className="mt-3 text-sm text-mute">{governmentDisclaimer}</p>
            </section>

            <section id="organograma" className="scroll-mt-24" aria-labelledby="heading-organograma">
              <h2 id="heading-organograma" className="text-2xl font-semibold">Como o governo se organiza</h2>
              <p className="mt-2 text-mute">Esta estrutura em texto apresenta as relações principais sem depender de um diagrama visual.</p>
              <ol className="mt-4 space-y-3 rounded-xl border border-line bg-card p-5">
                <li><strong>Governadora:</strong> coordena o Poder Executivo do Distrito Federal.</li>
                <li className="sm:ml-6"><strong>Vice-governador:</strong> apoia a governadora na condução das políticas públicas.</li>
                <li className="sm:ml-6"><strong>Secretarias:</strong> planejam e executam ações em áreas como saúde, educação e mobilidade.</li>
                <li className="sm:ml-6"><strong>Órgãos e entidades:</strong> prestam serviços e realizam atividades especializadas.</li>
                <li className="sm:ml-6"><strong>Administrações regionais:</strong> aproximam os serviços públicos das comunidades locais.</li>
              </ol>
            </section>

            <section id="secretarias" className="scroll-mt-24" aria-labelledby="heading-secretarias">
              <h2 id="heading-secretarias" className="text-2xl font-semibold">Secretarias e órgãos</h2>
              <p className="mt-2 text-mute">Pesquise por nome, área ou atividade para encontrar o órgão responsável.</p>
              <label htmlFor="busca" className="mt-4 block font-medium">Buscar secretarias e órgãos</label>
              <input
                id="busca"
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Ex.: saúde, educação ou transporte"
                className="mt-2 min-h-11 w-full rounded-lg border border-line bg-card px-4 text-ink placeholder:text-mute"
              />
              <div className="mt-4" aria-live="polite" aria-atomic="true">
                {loading ? (
                  <div className="space-y-3" role="status" aria-label="Carregando secretarias e órgãos">
                    <span className="block h-20 animate-pulse rounded-xl bg-soft" />
                    <span className="block h-20 animate-pulse rounded-xl bg-soft" />
                    <span className="sr-only">Carregando secretarias e órgãos…</span>
                  </div>
                ) : filteredAgencies.length ? (
                  <>
                    <p className="mb-3 text-sm text-mute">{filteredAgencies.length} {filteredAgencies.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}.</p>
                    <ul className="space-y-3">
                      {filteredAgencies.map(agency => (
                        <li key={agency.name} className="rounded-xl border border-line bg-card p-4">
                          <h3 className="font-semibold">{agency.name}</h3>
                          <p className="mt-1 text-sm text-brand">{agency.area}</p>
                          <p className="mt-2 text-sm text-mute">{agency.description}</p>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <div className="rounded-xl border border-line bg-soft p-4">
                    <p className="font-semibold">Nenhum órgão encontrado para “{query}”.</p>
                    <p className="mt-1 text-sm">Tente outro termo, confira a grafia ou pesquise por uma área, como saúde ou cultura.</p>
                    <button type="button" className="mt-2 min-h-11 font-semibold text-brand underline underline-offset-2" onClick={() => setQuery('')}>Limpar busca</button>
                  </div>
                )}
              </div>
              <p className="mt-3 text-sm text-mute">{governmentDisclaimer}</p>
            </section>

            <section id="agenda" className="scroll-mt-24" aria-labelledby="heading-agenda">
              <h2 id="heading-agenda" className="text-2xl font-semibold">Agenda pública</h2>
              <p className="mt-2 text-mute">A agenda institucional informa compromissos oficiais e pode ser consultada nos canais de comunicação do governo.</p>
              <p className="mt-3 rounded-xl border border-line bg-card p-4"><strong>Exemplo:</strong> atendimento à comunidade, reunião de políticas públicas e visita a equipamento público. Os compromissos desta página são ilustrativos.</p>
            </section>

            <section id="contato" className="scroll-mt-24" aria-labelledby="heading-contato">
              <h2 id="heading-contato" className="text-2xl font-semibold">Canais de atendimento</h2>
              <p className="mt-2 text-mute">Para pedir informações, registrar uma manifestação ou solicitar atendimento, use os canais oficiais.</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li><Link className="text-brand underline underline-offset-2" to="/#conheca">Fale com o governo</Link> — encaminhe dúvidas, elogios ou reclamações.</li>
                <li><Link className="text-brand underline underline-offset-2" to="#acessibilidade">Acessibilidade</Link> — ajuste o tamanho do texto e o contraste do portal.</li>
                <li><abbr title="Lei Geral de Proteção de Dados Pessoais">LGPD</abbr> — saiba como seus dados pessoais são tratados.</li>
                <li><Link className="text-brand underline underline-offset-2" to="#etica">Código de ética</Link> — consulte princípios de conduta no serviço público.</li>
              </ul>
            </section>
          </div>

          <section id="etica" className="scroll-mt-24 mt-10 max-w-prose" aria-labelledby="heading-etica">
            <h2 id="heading-etica" className="text-2xl font-semibold">Ética e transparência</h2>
            <p className="mt-2 text-mute">A atuação pública deve seguir princípios de legalidade, impessoalidade, transparência e respeito às pessoas. Informações detalhadas e documentos oficiais devem ser consultados nos canais institucionais.</p>
          </section>
          <section id="transparencia" className="scroll-mt-24 mt-8 max-w-prose" aria-labelledby="heading-transparencia">
            <h2 id="heading-transparencia" className="text-2xl font-semibold">Transparência</h2>
            <p className="mt-2 text-mute">O acesso à informação permite acompanhar ações, serviços e gastos públicos. Os dados apresentados nesta demonstração são fictícios.</p>
          </section>
          <section id="acesso-informacao" className="scroll-mt-24 mt-8 max-w-prose" aria-labelledby="heading-acesso-informacao">
            <h2 id="heading-acesso-informacao" className="text-2xl font-semibold">Como pedir informações</h2>
            <p className="mt-2 text-mute">Qualquer pessoa pode solicitar informações públicas pelos canais oficiais. Descreva o que procura e informe como prefere receber a resposta.</p>
          </section>
          <section id="privacidade" className="scroll-mt-24 mt-8 max-w-prose" aria-labelledby="heading-privacidade">
            <h2 id="heading-privacidade" className="text-2xl font-semibold">Proteção de dados pessoais</h2>
            <p className="mt-2 text-mute">A <abbr title="Lei Geral de Proteção de Dados Pessoais">LGPD</abbr> estabelece regras para o tratamento de dados pessoais. Consulte os canais institucionais para saber como exercer seus direitos.</p>
          </section>

          <BackToTop />
          <RelatedLinks links={[
            { label: 'Sobre o Estado', to: '/sobre-o-estado' },
            { label: 'Serviços para o cidadão', to: '/#servicos' },
            { label: 'Fale com o governo', to: '/#conheca' },
          ]} />
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-6">
            <PageIndex items={sections} desktopOnly />
          </div>
        </aside>
      </div>
    </div>
  )
}
