import { FOOTER_SERVICES, FOOTER_CONTACT } from '../data/content'

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-semibold mb-3">{title}</h2>
      <ul className="space-y-2 text-sm">
        {links.map(l => <li key={l}><a href="#" className="hover:underline">{l}</a></li>)}
      </ul>
    </nav>
  )
}

export default function Footer() {
  const pill = 'block rounded-full border border-white/50 px-4 py-2 text-center'
  return (
    <footer className="bg-brand2 text-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <LinkColumn title="Serviços" links={FOOTER_SERVICES} />
        <LinkColumn title="Atendimento" links={FOOTER_CONTACT} />
        <div>
          <h2 className="font-semibold mb-3">Fale conosco</h2>
          <div className="space-y-2 text-sm">
            <a href="#" className={pill}>Elogio / sugestão</a>
            <a href="#" className={pill}>Reclamação / denúncia</a>
            <a href="#" className={pill}>Pedido de informação LGPD</a>
          </div>
        </div>
        <div className="text-sm">
          <h2 className="font-semibold mb-3">Governo do Distrito Federal</h2>
          <p>Palácio do Buriti, Praça do Buriti<br />Brasília – DF · CEP 70075-900</p>
        </div>
      </div>
      <p className="text-center text-sm border-t border-white/20 py-4">© 2026 Governo do Distrito Federal · Projeto acadêmico</p>
    </footer>
  )
}
