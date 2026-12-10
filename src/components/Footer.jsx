import { FOOTER_SERVICES, FOOTER_CONTACT } from '../data/content'
import { BrasiliaBanner } from './BrasiliaBanner'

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
  const pill = 'flex min-h-11 items-center justify-center rounded-full border border-white/50 px-2 py-1 text-center'
  return (
    <footer id="rodape" tabIndex="-1" className="bg-brand2 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col gap-6 border-b border-white/20 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            
  
            <BrasiliaBanner topText="Governo do" bottomText="DISTRITO FEDERAL" className=" w-full"/>
            
          </div>
          <p className="max-w-sm text-sm text-white/80 sm:text-right">
            Palácio do Buriti, Praça do Buriti<br />
            Brasília – DF · CEP 70075-900
          </p>
        </div>

        <div className="grid gap-8 border-b border-white/20 py-7 sm:grid-cols-2 lg:grid-cols-4">
          <a href="#" className={pill}>Elogio / sugestão</a>
          <a href="#" className={pill}>Reclamação / denúncia</a>
          <a href="#" className={pill}>Pedido de informação pública</a>
          <a href="#" className={pill}>Pedido de informação LGPD</a>
        </div>

        <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-3">
          <LinkColumn title="Serviços" links={FOOTER_SERVICES} />
          <LinkColumn title="Transparência e atendimento" links={FOOTER_CONTACT} />
          <LinkColumn title="Privacidade e segurança" links={['Termos e condições de uso']} />
        </div>
      </div>
      <p className="border-t border-white/20 px-4 py-4 text-center text-sm">
        Este não é o site oficial do Governo do Distrito Federal, apenas um redesign para fins acadêmicos.
      </p>
    </footer>
  )
}
