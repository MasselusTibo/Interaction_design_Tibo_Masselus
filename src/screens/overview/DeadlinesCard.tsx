import { ChevronRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { ChipGroup } from '../../components/ui/ChipGroup'
import type { BadgeTone } from '../../components/ui/StatusBadge'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { countDeadlines, deadlines, NOW } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { withViewTransition } from '../../hooks/withViewTransition'
import type { Deadline, DeadlineStatus } from '../../types'
import { daysBetween, formatDayNumber, formatMonthShort, formatTime, pluralize } from '../../utils/format'

type Filter = 'all' | DeadlineStatus

const MAX_VISIBLE = 5
const SOON_DAYS = 2

const FILTERS: { value: Filter; label: string; count: number }[] = [
  { value: 'all', label: 'Alles', count: deadlines.length },
  { value: 'todo', label: 'Te doen', count: countDeadlines('todo') },
  { value: 'submitted', label: 'Ingediend', count: countDeadlines('submitted') },
  { value: 'late', label: 'Te laat', count: countDeadlines('late') },
]

function getBadge({ status, due }: Deadline): { tone: BadgeTone; text: string } {
  if (status === 'submitted') return { tone: 'success', text: 'Ingediend' }
  const days = daysBetween(NOW, due)
  if (status === 'late') return { tone: 'danger', text: `${pluralize(-days, 'dag', 'dagen')} te laat` }
  if (days === 0) return { tone: 'warning', text: 'Vandaag' }
  if (days <= SOON_DAYS) return { tone: 'warning', text: `Nog ${pluralize(days, 'dag', 'dagen')}` }
  return { tone: 'info', text: 'Te doen' }
}

function DeadlineRow({ deadline }: { deadline: Deadline }) {
  const { id, title, course, year, due } = deadline
  const badge = getBadge(deadline)
  return (
    <li className="deadline filter-item" style={{ '--transition-name': `deadline-${id}` } as CSSProperties}>
      <a className="deadline__link" href={screenHref('deadlines')}>
        <time className="date-block" dateTime={due}>
          <span className="date-block__day">{formatDayNumber(due)}</span>{' '}
          <span className="date-block__month">{formatMonthShort(due)}</span>
        </time>
        <span className="deadline__info">
          <span className="deadline__title">{title}</span>
          <span className="deadline__meta">
            {course} · jr {year} · {formatTime(due)}
          </span>
        </span>
        <StatusBadge tone={badge.tone}>{badge.text}</StatusBadge>
        <ChevronRight className="deadline__chevron" aria-hidden="true" />
      </a>
    </li>
  )
}

export function DeadlinesCard() {
  const [filter, setFilter] = useState<Filter>('all')
  const matching = deadlines.filter((deadline) => filter === 'all' || deadline.status === filter)
  const visible = matching.slice(0, MAX_VISIBLE)

  return (
    <Card title="Deadlines" link={{ label: 'Alle deadlines', to: 'deadlines' }} className="overview__deadlines">
      <ChipGroup
        legend="Filter deadlines op status"
        options={FILTERS}
        value={filter}
        onChange={(next) => withViewTransition(() => setFilter(next), 'filter')}
      />
      <ul role="list" className="deadline-list">
        {visible.map((deadline) => (
          <DeadlineRow key={deadline.id} deadline={deadline} />
        ))}
      </ul>
      <p className="visually-hidden" aria-live="polite">
        {visible.length} van {pluralize(matching.length, 'deadline', 'deadlines')} getoond
      </p>
    </Card>
  )
}
