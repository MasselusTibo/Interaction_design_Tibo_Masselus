import { Card } from '../../components/ui/Card'
import { courses, deadlines } from '../../data/mockData'
import { useReveal } from '../../hooks/useReveal'
import type { Deadline, DeadlineStatus } from '../../types'

/** Volgorde van de segmenten in de balk */
const SEGMENTS: DeadlineStatus[] = ['submitted', 'todo', 'late']

/** Volgorde en woorden in de tekst ernaast */
const COUNT_LABELS: [DeadlineStatus, string][] = [
  ['todo', 'te doen'],
  ['submitted', 'ingediend'],
  ['late', 'te laat'],
]

const count = (items: Deadline[], status: DeadlineStatus) => items.filter((item) => item.status === status).length

const rows = courses
  .map(({ name, year }) => ({
    label: year === 1 ? `${name} · jr 1` : name,
    items: deadlines.filter((deadline) => deadline.course === name),
  }))
  .filter((row) => row.items.length > 0)

// Alle balken delen dezelfde schaal: het vak met de meeste deadlines vult de volle breedte
const maxPerCourse = Math.max(...rows.map((row) => row.items.length))

/** De svg is decoratief: dezelfde aantallen staan als tekst boven elke balk. */
function StackedBar({ id, items, max }: { id: string; items: Deadline[]; max: number }) {
  const reveal = useReveal(`deadlines-balk-${id}`)
  const segments = SEGMENTS.map((status, index) => ({
    status,
    start: SEGMENTS.slice(0, index).reduce((sum, previous) => sum + count(items, previous), 0),
    length: count(items, status),
  }))
  return (
    <svg className="stacked-bar" aria-hidden="true" {...reveal}>
      <g className="stacked-bar__segments">
        {segments.map(({ status, start, length }) => (
          <rect
            key={status}
            className={`stacked-bar__segment stacked-bar__segment--${status}`}
            x={`${(start / max) * 100}%`}
            width={`${(length / max) * 100}%`}
            height="100%"
          />
        ))}
      </g>
    </svg>
  )
}

function Counts({ items }: { items: Deadline[] }) {
  return (
    <span className="per-course__counts">
      {COUNT_LABELS.filter(([status]) => count(items, status) > 0)
        .map(([status, label]) => `${count(items, status)} ${label}`)
        .join(' · ')}
    </span>
  )
}

export function PerCourseCard() {
  return (
    <Card title="Per vak">
      <div className="per-course per-course--total">
        <h3>Alle vakken · {deadlines.length} deadlines</h3>
        <Counts items={deadlines} />
        <StackedBar id="totaal" items={deadlines} max={deadlines.length} />
      </div>

      <ul role="list" className="per-course-list">
        {rows.map(({ label, items }) => (
          <li key={label} className="per-course" data-late={count(items, 'late') > 0 || undefined}>
            <h3>{label}</h3>
            <Counts items={items} />
            <StackedBar id={label} items={items} max={maxPerCourse} />
          </li>
        ))}
      </ul>

      <ul role="list" className="legend" aria-hidden="true">
        <li className="legend__item legend__item--submitted">Ingediend</li>
        <li className="legend__item legend__item--todo">Te doen</li>
        <li className="legend__item legend__item--late">Te laat</li>
      </ul>
    </Card>
  )
}
