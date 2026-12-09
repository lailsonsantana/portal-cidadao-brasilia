import { Outlet } from 'react-router-dom'
import SkipLinks from './SkipLinks'
import TopBar from './TopBar'
import Header from './Header'
import Footer from './Footer'
import VLibras from './VLibras'

export default function Layout({ a11y }) {
  return (
    <>
      <SkipLinks />
      <TopBar a11y={a11y} />
      <Header />
      <main id="conteudo" tabIndex="-1" className="min-h-[50vh]">
        <Outlet />
      </main>
      <Footer />
      <VLibras />
    </>
  )
}
