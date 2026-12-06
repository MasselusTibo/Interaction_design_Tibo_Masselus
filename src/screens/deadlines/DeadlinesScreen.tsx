import { useState } from 'react'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { Select } from '../../components/ui/Select'
import { countDeadlines, deadlines, olderDeadlines } from '../../data/mockData'
import { useStoredState } from '../../hooks/useStoredState'
import { withViewTransition } from '../../hooks/withViewTransition'
import type { Deadline, DeadlineStatus } from '../../types'
import { daysEarly } from '../../utils/deadlines'
import { formatNumber, pluralize } from '../../utils/format'
import { DeadlineItem } from './DeadlineItem'
import type { SortKey } from './groupDeadlines'
import { groupDeadlines } from './groupDeadlines'
import { MonthCard } from './MonthCard'
import { PerCourseCard } from './PerCourseCard'
import './deadlines.css'

type Filter = 'all' | DeadlineStatus

const FILTERS: { value: Filter; label: string; count: number }[] = [
  { value: 'all', label: 'Alles', count: deadlines.length },
  { value: 'todo', label: 'Te doen', count: countDeadlines('todo') },
  { value: 'late', label: 'Te laat', count: countDeadlines('late') },
  { value: 'submitted', label: 'Ingediend', count: countDeadlines('submitted') },
]

const ALL_COURSES = 'all'
const COURSES = [
  { value: ALL_COURSES, label: 'Alle vakken' },
  ...[...new Set([...deadlines, ...olderDeadlines].map((deadline) => deadline.course))]
    .sort()
    .map((course) => ({ value: course, label: course })),
]

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'date', label: 'Sorteer: datum' },
  { value: 'course', label: 'Sorteer: vak' },
  { value: 'weight', label: 'Sorteer: gewicht' },
]

/** Elke afgewerkte stap wordt bewaard als "id-van-de-deadline/index". */
const stepKey = (id: string, index: number) => `${id}/${index}`
const initialSteps = deadlines.flatMap(({ id, steps = [] }) =>
  steps.flatMap((step, index) => (step.done ? [stepKey(id, index)] : [])),
)
const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

export function DeadlinesScreen() {
  const [filter, setFilter] = useState<Filter>('all')
  const [course, setCourse] = useState(ALL_COURSES)
  const [sort, setSort] = useState<SortKey>('date')
  const [showOlder, setShowOlder] = useState(false)
  const [doneSteps, setDoneSteps] = useStoredState('studiekompas-steps', initialSteps, isStringList)

  const matches = (deadline: Deadline) =>
    (filter === 'all' || deadline.status === filter) && (course === ALL_COURSES || deadline.course === course)
  const visible = deadlines.filter(matches)
  const older = olderDeadlines.filter(matches)
  const averageEarly = older.reduce((sum, deadline) => sum + daysEarly(deadline), 0) / older.length

  const toggleStep = (id: string, index: number) => {
    const key = stepKey(id, index)
    setDoneSteps((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]))
  }

  const renderItem = (deadline: Deadline) => (
    <DeadlineItem
      key={deadline.id}
      deadline={deadline}
      isStepDone={(index) => doneSteps.includes(stepKey(deadline.id, index))}
      onToggleStep={(index) => toggleStep(deadline.id, index)}
    />
  )

  return (
    <div className="deadlines">
      <div className="deadlines__toolbar">
        <ChipGroup
          legend="Filter deadlines op status"
          options={FILTERS}
          value={filter}
          onChange={(next) => withViewTransition(() => setFilter(next), 'filter')}
        />
        <div className="deadlines__selects">
          <Select
            label="Vak"
            hideLabel
            options={COURSES}
            value={course}
            onChange={(next) => withViewTransition(() => setCourse(next), 'filter')}
          />
          <Select
            label="Volgorde"
            hideLabel
            options={SORTS}
            value={sort}
            onChange={(next) => withViewTransition(() => setSort(next), 'filter')}
          />
        </div>
      </div>

      <p className="visually-hidden" aria-live="polite">
        {pluralize(visible.length, 'deadline', 'deadlines')} getoond
      </p>

      <div className="card deadlines__list">
        {groupDeadlines(visible, sort).map((group) => (
          <section key={group.label} className="deadline-group" data-late={group.isLate || undefined}>
            <h2>
              {group.label} <span>{group.items.length}</span>
            </h2>
            <ul role="list">{group.items.map(renderItem)}</ul>
          </section>
        ))}

        {visible.length === 0 && <p className="deadlines__empty">Geen deadlines in november voor deze keuze.</p>}

        {older.length > 0 && (
          <section className="deadlines__older" aria-labelledby="oudere-titel">
            <div className="older-summary">
              <p className="date-block" aria-hidden="true">
                <span className="date-block__day">OKT</span>
                <span className="date-block__month">2026</span>
              </p>
              <div className="older-summary__text">
                <h2 id="oudere-titel">
                  Oktober: {older.length === 1 ? '1 deadline, ingediend' : `${older.length} deadlines, allemaal ingediend`}
                </h2>
                <p>Gemiddeld {formatNumber(Math.round(averageEarly * 10) / 10)} dagen voor de deadline ingediend.</p>
              </div>
              <button
                type="button"
                className="button"
                aria-expanded={showOlder}
                onClick={() => withViewTransition(() => setShowOlder(!showOlder), 'filter')}
              >
                {showOlder ? 'Verberg oudere' : 'Toon oudere'}
              </button>
            </div>
            {showOlder && <ul role="list">{older.map(renderItem)}</ul>}
          </section>
        )}
      </div>

      <div className="deadlines__aside">
        <MonthCard />
        <PerCourseCard />
      </div>
    </div>
  )
}
