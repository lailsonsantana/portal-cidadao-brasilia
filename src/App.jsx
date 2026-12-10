import { useEffect, useMemo, useRef, useState } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SERVICES } from './data/content'
import useAccessibility from './hooks/useAccessibility'
import SkipLinks from './components/SkipLinks'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import DiarioOficial from './components/DiarioOficial'
import News from './components/News'
import Conheca from './components/Conheca'
import Footer from './components/Footer'
import VLibras from './components/VLibras'
import Layout from './components/Layout'
import NotFound from './components/NotFound'
import GovernmentPage from './pages/GovernmentPage'
import StatePage from './pages/StatePage'
import ExternalServiceDialog from './components/ExternalServiceDialog'
import BackToTopButton from './components/BackToTopButton'
import SiteMapPage from './pages/SiteMapPage'

function RouteEffects() {
  const { pathname, hash } = useLocation()
  const previousLocation = useRef(null)

  useEffect(() => {
    const title = {
      '/': 'Portal do Cidadão Expresso',
      '/sobre-o-governo': 'Sobre o Governo',
      '/sobre-o-estado': 'Sobre o Estado',
      '/mapa-do-site': 'Mapa do site',
    }[pathname] || 'Página não encontrada'
    document.title = `${title}${pathname === '/' ? '' : ' | Portal do Cidadão Expresso'}`

    const previous = previousLocation.current
    previousLocation.current = { pathname, hash }
    const target = hash ? document.getElementById(hash.slice(1)) : null
    const focusTarget = () => {
      if (target && (target.tabIndex >= 0 || target.hasAttribute('tabindex') || target.matches('a,button,input,select,textarea'))) {
        target.focus({ preventScroll: true })
      }
    }

    if (previous && previous.pathname !== pathname) {
      const main = document.querySelector('#conteudo')
      const heading = main?.querySelector('h1')
      if (target) focusTarget()
      else if (heading?.hasAttribute('tabindex')) heading.focus({ preventScroll: true })
      else main?.focus({ preventScroll: true })
      if (target) target.scrollIntoView({ behavior: 'auto' })
      else window.scrollTo({ top: 0, behavior: 'auto' })
    } else if (hash && (!previous || previous.hash !== hash)) {
      focusTarget()
      target?.scrollIntoView({ behavior: 'auto' })
    }
  }, [pathname, hash])

  return null
}

function HomePage({ a11y }) {
  const [query, setQuery] = useState('')
  const results = useMemo(
    () => Object.values(SERVICES).flat().filter(([, n]) => n.toLowerCase().includes(query.toLowerCase())),
    [query]
  )
  return (
    <>
      <SkipLinks />
      <TopBar a11y={a11y} />
      <Header />
      <main id="conteudo" tabIndex="-1">
        <Hero query={query} setQuery={setQuery} results={results} />
        <div className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
          <Services />
          <DiarioOficial />
        </div>
        <News />
        <Conheca />
      </main>
      <Footer />
      <VLibras />
    </>
  )
}

export default function App() {
  const a11y = useAccessibility()

  return (
    <HashRouter>
      <RouteEffects />
      <ExternalServiceDialog />
      <BackToTopButton />
      <Routes>
        <Route path="/" element={<HomePage a11y={a11y} />} />
        <Route element={<Layout a11y={a11y} />}>
          <Route path="/sobre-o-governo" element={<GovernmentPage />} />
          <Route path="/sobre-o-estado" element={<StatePage />} />
          <Route path="/mapa-do-site" element={<SiteMapPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
