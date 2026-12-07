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
  while (cells.length % 7 !== 0) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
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
        <button type="button" aria-label="Mês anterior" onClick={() => move(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-brand text-card">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <p className="font-semibold" aria-live="polite">{MONTHS[month]} de {year}</p>
        <button type="button" aria-label="Próximo mês" onClick={() => move(1)} className="grid h-11 w-11 place-items-center rounded-full bg-brand text-card">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <table className="w-full table-fixed text-center text-sm">
        <caption className="sr-only">Calendário: {MONTHS[month]} de {year}</caption>
        <thead>
          <tr>{WEEKDAYS.map(d => <th key={d} scope="col" className="py-1 font-semibold text-brand">{d}</th>)}</tr>
        </thead>
        <tbody>
          {weeks.map((week, row) => (
            <tr key={row}>
              {week.map((d, column) => (
                <td key={column} className="py-1">
                  {d ? (
                    <button type="button" onClick={() => pick(d)}
                            aria-label={`${d} de ${MONTHS[month]} de ${year}`}
                            aria-current={isToday(d) ? 'date' : undefined}
                            aria-pressed={d === selected}
                            className={'mx-auto w-11 h-11 rounded-full ' + (d === selected ? 'bg-brand text-card font-bold' : isToday(d) ? 'border-2 border-brand' : 'hover:bg-soft')}>
                      {d}
                    </button>
                  ) : <span aria-hidden="true">&nbsp;</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
