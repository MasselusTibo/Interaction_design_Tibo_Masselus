import type { Course } from '../../types'

/** Jaar en studiepunten; gebruikt op de kaart en in de dialog. */
export function CourseTags({ course: { year, isResit, credits } }: { course: Course }) {
  return (
    <p className="course-tags">
      <span className={`badge badge--${isResit ? 'warning' : 'brand'}`}>
        Jaar {year}
        {isResit && ' · herkansing'}
      </span>{' '}
      <span className="badge badge--neutral">{credits} SP</span>
    </p>
  )
}

export function CourseScore({ score }: { score: Course['score'] }) {
  return (
    <p className="course-score">
      {score === null ? (
        <>
          <strong aria-hidden="true">—</strong> nog geen punten
        </>
      ) : (
        <>
          <strong>{score}/20</strong> tussentijds
        </>
      )}
    </p>
  )
}
