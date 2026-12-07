export default function Conheca() {
  return (
    <section aria-labelledby="conheca" className="max-w-6xl mx-auto px-4 pb-10">
      <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden bg-sun text-[#2b1250]">
        <div className="p-8 md:p-12 flex flex-col justify-center gap-4">
          <h2 id="conheca" className="text-3xl md:text-4xl font-bold">Conheça Brasília</h2>
          <p className="max-w-md">Veja os principais pontos turísticos, culturais, arquitetônicos e históricos do Distrito Federal.</p>
          <a href="#" className="self-start rounded-full bg-[#2b1250] text-white px-5 py-2 font-medium">Saiba mais sobre Brasília</a>
        </div>
        <div role="img" aria-label="Ilustração da arquitetura de Brasília"
             className="min-h-[220px] grid place-items-center text-7xl bg-gradient-to-tr from-[#2b1250] via-[#5b2a86] to-[#e0559f]">🏛️</div>
      </div>
    </section>
  )
}
