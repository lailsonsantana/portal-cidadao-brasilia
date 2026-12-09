import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { regions, stateDisclaimer, stateFacts } from '../data/state'
import { BackToTop, Breadcrumb, PageIndex, RelatedLinks } from '../components/PageNavigation'

const sections = [
  ['historia', 'História'],
  ['geografia', 'Geografia'],
  ['populacao-simbolos', 'População e símbolos'],
  ['regioes', 'Regiões e cidades'],
  ['dados', 'Dados do Distrito Federal'],
  ['turismo', 'Pontos turísticos e curiosidades'],
]

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim()
}

export default function StatePage() {
  const [query, setQuery] = useState('')
  const filteredRegions = useMemo(() => {
    const term = normalize(query)
    if (!term) return regions
    return regions.filter(region => normalize(`${region.name} ${region.description}`).includes(term))
  }, [query])

  return (
    <div id="inicio-pagina" className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumb current="Sobre o Estado" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0">
          <header className="mb-8">
            <h1 tabIndex="-1" className="text-3xl font-bold tracking-tight text-ink md:text-4xl">Sobre o Estado</h1>
            <p className="mt-3 max-w-prose text-lg text-mute">Descubra a história, a geografia, as regiões e os símbolos do Distrito Federal.</p>
          </header>

          <PageIndex items={sections} mobileOnly />
          <div className="max-w-prose space-y-10">
            <section id="historia" className="scroll-mt-24" aria-labelledby="heading-historia">
              <h2 id="heading-historia" className="text-2xl font-semibold">História</h2>
              <p className="mt-2 text-mute">Brasília foi inaugurada em 21 de abril de 1960 e passou a ser a capital do Brasil. A mudança para o Planalto Central foi planejada para integrar diferentes regiões do país e impulsionar o desenvolvimento do interior.</p>
            </section>

            <section id="geografia" className="scroll-mt-24" aria-labelledby="heading-geografia">
              <h2 id="heading-geografia" className="text-2xl font-semibold">Geografia</h2>
              <p className="mt-2 text-mute">O Distrito Federal fica na região Centro-Oeste, no Planalto Central. O território reúne áreas urbanas, campos, cerrados e nascentes que alimentam importantes bacias hidrográficas.</p>
              <p className="mt-3 text-sm text-mute">{stateDisclaimer}</p>
            </section>

            <section id="populacao-simbolos" className="scroll-mt-24" aria-labelledby="heading-populacao">
              <h2 id="heading-populacao" className="text-2xl font-semibold">População e símbolos</h2>
              <p className="mt-2 text-mute">A população do Distrito Federal reúne pessoas de todas as regiões do Brasil. A bandeira, o brasão e o hino são símbolos oficiais que representam a história e a identidade local.</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ['Bandeira', 'Símbolo cívico que identifica o Distrito Federal.'],
                  ['Brasão', 'Representa a organização e a identidade pública local.'],
                  ['Hino', 'Expressa a história e o sentimento de pertencimento.'],
                ].map(([label, description]) => (
                  <li key={label} className="rounded-xl border border-line bg-card p-4">
                    <h3 className="font-semibold">{label}</h3>
                    <p className="mt-2 text-sm text-mute">{description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="regioes" className="scroll-mt-24" aria-labelledby="heading-regioes">
              <h2 id="heading-regioes" className="text-2xl font-semibold">Regiões e cidades</h2>
              <p className="mt-2 text-mute">Explore algumas regiões administrativas e suas características.</p>
              <label htmlFor="busca" className="mt-4 block font-medium">Buscar uma região</label>
              <input id="busca" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ex.: Planaltina ou cultura" className="mt-2 min-h-11 w-full rounded-lg border border-line bg-card px-4 text-ink placeholder:text-mute" />
              <div className="mt-4" aria-live="polite" aria-atomic="true">
                {filteredRegions.length ? (
                  <>
                    <p className="mb-3 text-sm text-mute">{filteredRegions.length} {filteredRegions.length === 1 ? 'região encontrada' : 'regiões encontradas'}.</p>
                    <ul className="space-y-3">
                      {filteredRegions.map(region => (
                        <li key={region.name} className="rounded-xl border border-line bg-card p-4">
                          <h3 className="font-semibold">{region.name}</h3>
                          <p className="mt-1 text-sm text-mute">{region.description}</p>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <div className="rounded-xl border border-line bg-soft p-4">
                    <p className="font-semibold">Nenhuma região encontrada para “{query}”.</p>
                    <p className="mt-1 text-sm">Tente outra grafia ou busque por parte do nome.</p>
                    <button type="button" className="mt-2 min-h-11 font-semibold text-brand underline underline-offset-2" onClick={() => setQuery('')}>Limpar busca</button>
                  </div>
                )}
              </div>
            </section>

            <section id="dados" className="scroll-mt-24" aria-labelledby="heading-dados">
              <h2 id="heading-dados" className="text-2xl font-semibold">Dados do Distrito Federal</h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[22rem] border-collapse text-left">
                  <caption className="bg-soft px-4 py-3 text-left font-semibold">Informações gerais — valores ilustrativos</caption>
                  <thead>
                    <tr className="border-t border-line bg-card">
                      <th scope="col" className="px-4 py-3 font-semibold">Tema</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Informação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stateFacts.map(({ topic, value }) => (
                      <tr key={topic} className="border-t border-line">
                        <th scope="row" className="px-4 py-3 font-medium">{topic}</th>
                        <td className="px-4 py-3">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-mute">{stateDisclaimer}</p>
            </section>

            <section id="turismo" className="scroll-mt-24" aria-labelledby="heading-turismo">
              <h2 id="heading-turismo" className="text-2xl font-semibold">Pontos turísticos e curiosidades</h2>
              <p className="mt-2 text-mute">A cidade reúne espaços cívicos, obras de arquitetura moderna, áreas verdes e equipamentos culturais.</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>A Praça dos Três Poderes concentra edifícios que representam os poderes da República.</li>
                <li>O Parque da Cidade é uma das principais áreas de lazer ao ar livre.</li>
                <li>O conjunto urbanístico de Brasília é reconhecido como patrimônio cultural mundial.</li>
              </ul>
              <p className="mt-3 text-sm text-mute">Consulte <abbr title="Instituto do Patrimônio Histórico e Artístico Nacional">Iphan</abbr> para informações oficiais sobre patrimônio cultural.</p>
            </section>
          </div>

          <p className="mt-8 max-w-prose text-mute">Para saber mais sobre a gestão local, visite <Link to="/sobre-o-governo" className="text-brand underline underline-offset-2">Sobre o Governo</Link>.</p>
          <BackToTop />
          <RelatedLinks links={[
            { label: 'Sobre o Governo', to: '/sobre-o-governo' },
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
