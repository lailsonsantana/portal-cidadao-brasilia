export default function ServiceCard({ icon, name, url, onOpen }) {
  const open = () => onOpen?.({ name, url })

  return (
    <button type="button" onClick={open}
      className="bg-card border border-line rounded-2xl p-5 min-h-[140px] flex flex-col items-center justify-center gap-3 text-center hover:border-brand">
      <span className="text-4xl" aria-hidden="true">{icon}</span>
      <span className="font-medium">{name}</span>
      <span className="text-sm text-mute">Serviço externo ↗</span>
    </button>
  )
}
