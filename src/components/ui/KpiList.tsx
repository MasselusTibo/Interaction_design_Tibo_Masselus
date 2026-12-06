import type { LucideIcon } from 'lucide-react'
import { CountUp } from './CountUp'

export interface Kpi {
  label: string
  value: string
  note: string
  tone: 'warning' | 'brand' | 'info' | 'success'
  noteTone?: 'warning' | 'success'
  icon: LucideIcon
}

interface KpiListProps {
  /** Scherm waar de lijst staat */
  id: string
  items: Kpi[]
  className?: string
}

export function KpiList({ id, items, className }: KpiListProps) {
  return (
    <section className={className} aria-label="Kerncijfers">
      <dl className="kpi-list">
        {items.map(({ label, value, note, tone, noteTone, icon: Icon }) => (
          <div key={label} className="card kpi">
            <dt className="kpi__label">
              <span className={`kpi__icon kpi__icon--${tone}`} aria-hidden="true">
                <Icon />
              </span>
              {label}
            </dt>
            <dd className="kpi__value">
              <CountUp id={`${id}-kpi-${label}`}>{value}</CountUp>
            </dd>
            <dd className={`kpi__note ${noteTone ? `kpi__note--${noteTone}` : ''}`}>{note}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
