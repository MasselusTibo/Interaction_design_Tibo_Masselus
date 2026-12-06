import { useState } from 'react'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { Select } from '../../components/ui/Select'
import { courses } from '../../data/mockData'
import { withViewTransition } from '../../hooks/withViewTransition'
import type { Course } from '../../types'
import { pluralize } from '../../utils/format'
import { CourseCard } from './CourseCard'
import { nextMoment } from './nextMoment'
import './courses.css'

type Filter = 'all' | 'year-2' | 'year-1' | 'semester-1' | 'semester-2'
type Sort = 'next' | 'name' | 'score' | 'progress' | 'credits'

const MATCHES: Record<Filter, (course: Course) => boolean> = {
  all: () => true,
  'year-2': (course) => course.year === 2,
  'year-1': (course) => course.year === 1,
  'semester-1': (course) => course.semester === 1,
  'semester-2': (course) => course.semester === 2,
}

const FILTERS = (
  [
    { value: 'all', label: 'Alle' },
    { value: 'year-2', label: 'Jaar 2' },
    { value: 'year-1', label: 'Jaar 1' },
    { value: 'semester-1', label: 'Lopend' },
    { value: 'semester-2', label: 'Semester 2' },
  ] satisfies { value: Filter; label: string }[]
).map((option) => ({ ...option, count: courses.filter(MATCHES[option.value]).length }))

const SORTS: { value: Sort; label: string }[] = [
  { value: 'next', label: 'Volgende les' },
  { value: 'name', label: 'Naam' },
  { value: 'score', label: 'Hoogste score' },
  { value: 'progress', label: 'Voortgang' },
  { value: 'credits', label: 'Studiepunten' },
]

// Vakken zonder volgende les of zonder score staan achteraan
const LAST = '9999'
const COMPARE: Record<Sort, (a: Course, b: Course) => number> = {
  next: (a, b) => (nextMoment(a)?.start ?? LAST).localeCompare(nextMoment(b)?.start ?? LAST),
  name: (a, b) => a.name.localeCompare(b.name),
  score: (a, b) => (b.score ?? -1) - (a.score ?? -1),
  progress: (a, b) => b.progress - a.progress,
  credits: (a, b) => b.credits - a.credits,
}

export function CoursesScreen() {
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>('next')
  const visible = courses.filter(MATCHES[filter]).sort(COMPARE[sort])
  const sortLabel = SORTS.find((option) => option.value === sort)?.label.toLowerCase()

  return (
    <div className="courses">
      <div className="courses__toolbar">
        <ChipGroup
          legend="Filter vakken"
          options={FILTERS}
          value={filter}
          onChange={(next) => withViewTransition(() => setFilter(next), 'filter')}
        />
        <Select
          label="Sorteer op"
          options={SORTS}
          value={sort}
          onChange={(next) => withViewTransition(() => setSort(next), 'filter')}
        />
      </div>

      <p className="visually-hidden" aria-live="polite">
        {pluralize(visible.length, 'vak', 'vakken')} getoond, gesorteerd op {sortLabel}
      </p>

      <ul role="list" className="courses__grid">
        {visible.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </ul>
    </div>
  )
}
