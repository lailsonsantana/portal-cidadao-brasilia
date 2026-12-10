import { Link } from 'react-router-dom'

export default function Conheca() {
  return (
    <section aria-labelledby="conheca" className="max-w-6xl mx-auto px-4 pb-10">
      <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden bg-sun text-[#2b1250]">
        <div className="p-8 md:p-12 flex flex-col justify-center gap-4">
          <h2 id="conheca" className="text-3xl md:text-4xl font-bold">Conheça Brasília</h2>
          <p className="max-w-md">Veja os principais pontos turísticos, culturais, arquitetônicos e históricos do Distrito Federal.</p>
          <Link to="/sobre-o-estado" className="self-start min-h-11 rounded-full bg-[#2b1250] text-white px-5 py-2 font-medium inline-flex items-center">
            Saiba mais sobre Brasília
          </Link>
        </div>
        <figure className="min-h-[220px]">
          <img
            src="/brasilia-eixo-monumental.jpg"
            alt="Vista do eixo monumental de Brasília com o Congresso Nacional e os ministérios"
            className="h-full min-h-[220px] w-full object-cover"
            loading="lazy"
          />
          <figcaption className="sr-only">
            Foto real do eixo monumental de Brasília. Wikimedia Commons.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
