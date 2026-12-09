import { useEffect, useState } from 'react'

/** Controla tamanho da fonte e alto contraste aplicando no <html>. */
export default function useAccessibility() {
  const [font, setFont] = useState(100)
  const [contrast, setContrast] = useState(false)

  useEffect(() => {
    document.documentElement.style.fontSize = font + '%'
    if (contrast) document.documentElement.setAttribute('data-contrast', 'on')
    else document.documentElement.removeAttribute('data-contrast')
  }, [font, contrast])

  return {
    font, contrast,
    increase: () => setFont(f => Math.min(200, f + 12.5)),
    decrease: () => setFont(f => Math.max(87.5, f - 12.5)),
    toggleContrast: () => setContrast(c => !c),
  }
}
