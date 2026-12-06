import { Calendar, ChevronRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { CountUp } from '../../components/ui/CountUp'
import { ProgressBar } from '../../components/ui/ProgressBar'
import type { Course } from '../../types'
import { CourseDialog } from './CourseDialog'
import { CourseScore, CourseTags } from './CourseParts'
import { describeNext } from './nextMoment'

export function CourseCard({ course }: { course: Course }) {
  const { id, name, teacher, progress } = course
  const dialogId = `vak-${id}`

  return (
    <li className="course-card filter-item" style={{ '--transition-name': `course-${id}` } as CSSProperties}>
      <CourseTags course={course} />
      <div>
        <h2>{name}</h2>
        <p className="course-card__teacher">{teacher}</p>
      </div>
      <p className="course-card__next">
        <Calendar aria-hidden="true" />
        {describeNext(course)}
      </p>
      <div className="course-card__progress">
        <ProgressBar
          id={`vakken-voortgang-${id}`}
          value={progress}
          label={`Voortgang ${name}`}
          valueText={`${progress}% afgewerkt`}
        />
        <span aria-hidden="true">
          <CountUp id={`vakken-voortgang-${id}`}>{`${progress}%`}</CountUp>
        </span>
      </div>
      <div className="course-card__footer">
        <CourseScore id={`vakken-score-${id}`} score={course.score} />
        {/* command + commandfor: de browser opent de dialog, zonder onClick of ref */}
        <button type="button" className="course-card__open" command="show-modal" commandfor={dialogId}>
          Open vak <span className="visually-hidden">{name}</span>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <CourseDialog id={dialogId} course={course} />
    </li>
  )
}
