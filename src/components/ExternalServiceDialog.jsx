import { useEffect, useRef, useState } from 'react'

export default function ExternalServiceDialog() {
  const dialog = useRef(null)
  const lastTrigger = useRef(null)
  const [service, setService] = useState(null)

  useEffect(() => {
    const open = event => {
      lastTrigger.current = document.activeElement
      setService(event.detail)
    }
    window.addEventListener('open-external-service', open)
    return () => window.removeEventListener('open-external-service', open)
  }, [])

  useEffect(() => {
    if (!service) return
    const element = dialog.current
    if (element && !element.open) element.showModal()
  }, [service])

  const close = () => {
    dialog.current?.close()
    setService(null)
    window.setTimeout(() => lastTrigger.current?.focus(), 0)
  }

  const continueExternally = () => {
    if (!service?.url) return
    const opened = window.open(service.url, '_blank', 'noopener,noreferrer')
    if (opened) opened.opener = null
    close()
  }

  return (
    <dialog
      ref={dialog}
      data-external-service
      aria-labelledby="external-service-title"
      aria-describedby="external-service-description"
      onCancel={event => { event.preventDefault(); close() }}
      className="w-[calc(100%-2rem)] max-w-md rounded-3xl border-0 bg-card p-0 text-ink shadow-2xl"
    >
      {service && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#b7791f] bg-sun text-xl text-black" aria-hidden="true">i</span>
            <button type="button" onClick={close} aria-label="Fechar aviso"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-2xl leading-none hover:bg-soft">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <h2 id="external-service-title" className="mt-5 text-2xl font-semibold">Serviço disponível externamente</h2>
          <p id="external-service-description" className="mt-3 max-w-prose text-mute">
            Ao continuar, você será direcionado para <strong>{service.name}</strong> em outra plataforma. Você sairá deste ambiente.
          </p>
          <p className="mt-3 break-all text-sm text-mute">{new URL(service.url).hostname}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={close}
              className="min-h-11 rounded-full border border-line px-5 py-2 font-semibold hover:bg-soft">
              Cancelar
            </button>
            <button type="button" onClick={continueExternally}
              className="min-h-11 rounded-full bg-sun px-5 py-2 font-semibold text-black hover:brightness-95">
              Continuar <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
