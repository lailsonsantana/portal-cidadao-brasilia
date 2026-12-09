import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section id="inicio-pagina" className="mx-auto max-w-3xl px-4 py-16">
      <h1 tabIndex="-1" className="text-3xl font-bold text-ink">Não encontramos esta página</h1>
      <p className="mt-4 max-w-prose text-mute">
        O endereço pode estar incorreto ou a página pode ter sido movida. Confira o endereço ou volte ao portal.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-lg bg-brand px-5 py-2 font-semibold text-card underline underline-offset-2">Ir para o início</Link>
        <Link to="/#busca" className="inline-flex min-h-11 items-center rounded-lg border border-line px-5 py-2 font-semibold text-brand underline underline-offset-2">Ir para a busca</Link>
      </div>
    </section>
  )
}
