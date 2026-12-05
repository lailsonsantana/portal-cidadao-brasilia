export default function ServiceCard({ icon, name }) {
  return (
    <a href="#" className="bg-card border border-line rounded-2xl p-5 min-h-[140px] flex flex-col items-center justify-center gap-3 text-center hover:border-brand">
      <span className="text-4xl" aria-hidden="true">{icon}</span>
      <span className="font-medium">{name}</span>
    </a>
  )
}
