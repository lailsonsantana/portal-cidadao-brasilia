import { Link } from 'react-router-dom'

export function Breadcrumb({ current }) {
  return (
    <nav aria-label="Você está aqui" className="mb-6 text-sm text-mute">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="underline underline-offset-2 hover:text-brand" to="/">Início</Link></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="font-semibold text-ink">{current}</li>
      </ol>
    </nav>
  )
}

export function PageIndex({ items, mobileOnly = false, desktopOnly = false }) {
  const links = items.map(([id, label]) => (
    <li key={id}><Link className="flex min-h-11 items-center rounded px-2 py-2 text-brand underline underline-offset-2 hover:bg-soft" to={`#${id}`}>{label}</Link></li>
  ))

  return (
    <>
      {!desktopOnly && <details className="mb-6 rounded-xl border border-line bg-card p-4 lg:hidden">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold text-ink">Nesta página</summary>
        <ul className="mt-2">{links}</ul>
      </details>}
      {!mobileOnly && <nav aria-label="Nesta página" className="hidden rounded-xl border border-line bg-card p-4 lg:block">
        <h2 className="mb-2 font-semibold">Nesta página</h2>
        <ul>{links}</ul>
      </nav>}
    </>
  )
}

export function RelatedLinks({ links }) {
  return (
    <section aria-labelledby="veja-tambem" className="mt-10 border-t border-line pt-6">
      <h2 id="veja-tambem" className="text-xl font-semibold">Veja também</h2>
      <ul className="mt-3 flex flex-wrap gap-3">
        {links.map(({ label, to }) => (
          <li key={to}>
            <Link className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 py-2 text-brand underline underline-offset-2 hover:bg-soft" to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function BackToTop() {
  return (
    <p className="mt-8">
      <Link className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 py-2 text-brand underline underline-offset-2 hover:bg-soft" to="#inicio-pagina">
        Voltar ao topo
      </Link>
    </p>
  )
}
