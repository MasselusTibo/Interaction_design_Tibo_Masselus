import type { LucideIcon } from 'lucide-react'
import { BookOpen, ChartLine, Clock, Target } from 'lucide-react'
import { average, credits, nextDeadline, NOW, studiedThisWeek, weeklyStudyGoal } from '../../data/mockData'
import { daysBetween, formatNumber, pluralize } from '../../utils/format'

interface Kpi {
  label: string
  value: string
  note: string
  tone: 'warning' | 'brand' | 'info' | 'success'
  noteTone?: 'warning' | 'success'
  icon: LucideIcon
}

const kpis: Kpi[] = [
  {
    label: 'Volgende deadline',
    value: nextDeadline ? `over ${pluralize(daysBetween(NOW, nextDeadline.due), 'dag', 'dagen')}` : 'geen',
    note: nextDeadline ? `${nextDeadline.title.split(':')[0]} · ${nextDeadline.course}` : 'Alles is ingediend',
    tone: 'warning',
    noteTone: 'warning',
    icon: Clock,
  },
  {
    label: 'Studiepunten',
    value: `${credits.earned} / ${credits.total}`,
    note: `${credits.enrolled} SP opgenomen dit jaar`,
    tone: 'brand',
    icon: Target,
  },
  {
    label: 'Gemiddelde',
    value: `${formatNumber(average.score)} / 20`,
    note: `+${formatNumber(average.change)} t.o.v. vorig semester`,
    tone: 'info',
    noteTone: 'success',
    icon: ChartLine,
  },
  {
    label: 'Studietijd deze week',
    value: `${formatNumber(studiedThisWeek)}u / ${weeklyStudyGoal}u`,
    note: `Nog ${formatNumber(weeklyStudyGoal - studiedThisWeek)}u tot je weekdoel`,
    tone: 'success',
    icon: BookOpen,
  },
]

export function KpiList() {
  return (
    <section className="overview__kpis" aria-label="Kerncijfers">
      <dl className="kpi-list">
        {kpis.map(({ label, value, note, tone, noteTone, icon: Icon }) => (
          <div key={label} className="card kpi">
            <dt className="kpi__label">
              <span className={`kpi__icon kpi__icon--${tone}`} aria-hidden="true">
                <Icon />
              </span>
              {label}
            </dt>
            <dd className="kpi__value">{value}</dd>
            <dd className={`kpi__note ${noteTone ? `kpi__note--${noteTone}` : ''}`}>{note}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
