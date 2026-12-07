import { useEffect } from 'react'

let widgetInitialized = false

export default function VLibras() {
  useEffect(() => {
    const initializeWidget = () => {
      if (widgetInitialized || !window.VLibras) return
      new window.VLibras.Widget('https://vlibras.gov.br/app')
      widgetInitialized = true
    }

    let script = document.getElementById('vlibras-plugin')

    if (!script) {
      script = document.createElement('script')
      script.id = 'vlibras-plugin'
      script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js'
      script.async = true
      script.addEventListener('load', initializeWidget, { once: true })
      script.addEventListener('error', () => {
        console.error('Não foi possível carregar o widget do VLibras.')
      }, { once: true })
      document.body.appendChild(script)
    } else if (window.VLibras) {
      initializeWidget()
    } else {
      script.addEventListener('load', initializeWidget, { once: true })
    }
  }, [])

  return (
    <div vw="true" className="vlibras-widget enabled">
      <div vw-access-button="true" className="active" />
      <div vw-plugin-wrapper="true">
        <div className="vw-plugin-top-wrapper" />
      </div>
    </div>
  )
}
