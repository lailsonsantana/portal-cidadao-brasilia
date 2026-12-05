import { useEffect, useState } from 'react'

/** Controla tamanho da fonte e alto contraste aplicando no <html>. */
export default function useAccessibility() {
  const [font, setFont] = useState(16)
  const [contrast, setContrast] = useState(false)

  useEffect(() => {
    document.documentElement.style.fontSize = font + 'px'
    if (contrast) document.documentElement.setAttribute('data-contrast', 'on')
    else document.documentElement.removeAttribute('data-contrast')
  }, [font, contrast])

  return {
    font, contrast,
    increase: () => setFont(f => Math.min(24, f + 2)),
    decrease: () => setFont(f => Math.max(14, f - 2)),
    toggleContrast: () => setContrast(c => !c),
  }
}
