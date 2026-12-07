import { useMemo, useState } from 'react'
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

export default function App() {
  const a11y = useAccessibility()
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
