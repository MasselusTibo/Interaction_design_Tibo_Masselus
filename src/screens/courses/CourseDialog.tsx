import { X } from 'lucide-react'
import { CountUp } from '../../components/ui/CountUp'
import { IconButton } from '../../components/ui/IconButton'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { deadlines, exams, upcomingLessons } from '../../data/mockData'
import type { Course } from '../../types'
import { capitalize, formatLongDate, formatTime } from '../../utils/format'
import { describePlace } from './nextMoment'
import { CourseScore, CourseTags } from './CourseParts'

const MAX_LESSONS = 3

interface PlannedItem {
  label: string
  date: string
}

/** Wat er nog aankomt voor dit vak: lessen, deadlines en het examen. */
function plannedItems(course: Course): PlannedItem[] {
  const lessons = upcomingLessons(course)
    .slice(0, MAX_LESSONS)
    .map((lesson) => ({
      label: lesson.type === 'online' ? 'Online les' : capitalize(describePlace(lesson)),
      date: lesson.start,
    }))
  const open = deadlines
    .filter((deadline) => deadline.course === course.name && deadline.status !== 'submitted')
    .map(({ title, status, due }) => ({
      label: `${status === 'late' ? 'Te laat' : 'Deadline'} · ${title}`,
      date: due,
    }))
  const exam = exams.filter((item) => item.course === course.name).map(({ start }) => ({ label: 'Examen', date: start }))
  const selfStudy = course.selfStudy ? [{ label: 'Zelfstudie', date: course.selfStudy }] : []

  return [...lessons, ...selfStudy, ...open, ...exam].sort((a, b) => a.date.localeCompare(b.date))
}

export function CourseDialog({ id, course }: { id: string; course: Course }) {
  const { name, teacher, progress, results } = course
  const titleId = `${id}-titel`
  const planned = plannedItems(course)

  return (
    // closedby="any": ook sluiten met een klik naast het venster. Escape en de focus regelt de browser.
    <dialog id={id} className="dialog course-dialog" aria-labelledby={titleId} closedby="any">
      <div className="dialog__header">
        <CourseTags course={course} />
        <IconButton icon={X} label="Sluiten" command="close" commandfor={id} />
      </div>

      <div>
        <h2 id={titleId}>{name}</h2>
        <p className="course-card__teacher">{teacher}</p>
      </div>

      <CourseScore id={`${id}-score`} score={course.score} />
      <div className="course-card__progress">
        <ProgressBar id={`${id}-voortgang`} value={progress} label="Voortgang" valueText={`${progress}% afgewerkt`} />
        <span aria-hidden="true">
          <CountUp id={`${id}-voortgang`}>{`${progress}% afgewerkt`}</CountUp>
        </span>
      </div>

      <section className="course-dialog__section">
        <h3>Punten</h3>
        {results.length > 0 ? (
          <dl className="value-list">
            {results.map((result) => (
              <div key={result.label}>
                <dt>{result.label}</dt>
                <dd>
                  <CountUp id={`${id}-${result.label}`}>
                    {result.score === null ? 'nog geen punten' : `${result.score}/20`}
                  </CountUp>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="course-dialog__empty">Dit vak start in semester 2.</p>
        )}
      </section>

      <section className="course-dialog__section">
        <h3>Planning</h3>
        {planned.length > 0 ? (
          <ul role="list" className="planning">
            {planned.map(({ label, date }) => (
              <li key={label + date}>
                <span>{label}</span>
                <time dateTime={date}>
                  {capitalize(formatLongDate(date))}, {formatTime(date)}
                </time>
              </li>
            ))}
          </ul>
        ) : (
          <p className="course-dialog__empty">Nog niets gepland.</p>
        )}
      </section>
    </dialog>
  )
}
