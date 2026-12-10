import { Link } from 'react-router-dom'

export default function SkipLinks() {
  return (
    <nav aria-label="Atalhos de navegação">
      <Link className="skip" to="#conteudo" accessKey="1">Ir para o conteúdo</Link>
      <Link className="skip" to="#menu-principal" accessKey="2">Ir para o menu principal</Link>
      <Link className="skip" to="#rodape" accessKey="3">Ir para o rodapé</Link>
      <Link className="skip" to="/#busca" accessKey="4">Ir para a busca</Link>
    </nav>
  )
}
