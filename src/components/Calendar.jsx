import { useState } from 'react'
import { MONTHS, WEEKDAYS } from '../data/content'

export default function Calendar({ onSelect }) {
  const today = new Date()
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())
  const [selected, setSelected] = useState(today.getDate())

  const offset = new Date(year, month, 1).getDay()
  const total = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
  const isToday = d => d === today.getDate() && month === today.getMonth() && year === today.getFullYear()

  const move = delta => {
    let m = month + delta, y = year
    if (m < 0) { m = 11; y-- }
    if (m > 11) { m = 0; y++ }
    setMonth(m); setYear(y); setSelected(1); onSelect?.(new Date(y, m, 1))
  }
  const pick = d => { setSelected(d); onSelect?.(new Date(year, month, d)) }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <button aria-label="Mês anterior" onClick={() => move(-1)} className="w-9 h-9 rounded-full bg-brand text-card">‹</button>
        <p className="font-semibold" aria-live="polite">{MONTHS[month]} de {year}</p>
        <button aria-label="Próximo mês" onClick={() => move(1)} className="w-9 h-9 rounded-full bg-brand text-card">›</button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-sm" role="grid" aria-label="Calendário">
        {WEEKDAYS.map(d => <span key={d} role="columnheader" className="py-1 font-semibold text-brand">{d}</span>)}
        {cells.map((d, i) => d ? (
          <button key={i} onClick={() => pick(d)} aria-label={`${d} de ${MONTHS[month]}`}
                  aria-current={isToday(d) ? 'date' : undefined}
                  className={'mx-auto w-9 h-9 rounded-full ' + (d === selected ? 'bg-brand text-card font-bold' : isToday(d) ? 'border-2 border-brand' : 'hover:bg-soft')}>
            {d}
          </button>
        ) : <span key={i} />)}
      </div>
    </div>
  )
}
