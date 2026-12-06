import { ChevronRight } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { featuredCourses } from '../../data/mockData'

/** Native <details>: openklappen, toetsenbord en de open/dicht-status werken zonder JavaScript. */
export function CoursesCard() {
  return (
    <Card title="Mijn vakken" link={{ label: 'Alle vakken', to: 'vakken' }} className="overview__courses">
      <ul role="list" className="course-list">
        {featuredCourses.map(({ id, name, credits, year, isResit, score, progress, results }) => (
          <li key={id} className="course">
            {/* Dezelfde name: er staat altijd maximaal één vak open */}
            <details name="overview-course" className="smooth-details">
              <summary>
                <span className="course__info">
                  <span className="course__name">{name}</span>
                  <span className="course__meta">
                    {credits} SP · jr {year}
                    {isResit && ' · herkansing'}
                  </span>
                </span>
                <span className="course__score">{score}/20</span>
                <ChevronRight className="course__chevron" aria-hidden="true" />
              </summary>
              <dl className="value-list course__results">
                {results.map((result) => (
                  <div key={result.label}>
                    <dt>{result.label}</dt>
                    <dd>{result.score === null ? 'nog geen punten' : `${result.score}/20`}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <div className="course__progress">
              <ProgressBar value={progress} label={`Voortgang ${name}`} valueText={`${progress}% afgewerkt`} />
              <span aria-hidden="true">{progress}% afgewerkt</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
