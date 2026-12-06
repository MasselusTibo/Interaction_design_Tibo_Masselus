import { ChevronRight } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { CountUp } from '../../components/ui/CountUp'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { featuredCourses } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { useSettings } from '../../hooks/useSettings'

/** Native <details>: openklappen, toetsenbord en de open/dicht-status werken zonder JavaScript. */
export function CoursesCard() {
  const visible = featuredCourses(useSettings().years)
  return (
    <Card title="Mijn vakken" link={{ label: 'Alle vakken', to: 'vakken' }} className="overview__courses">
      <ul role="list" className="course-list">
        {visible.map(({ id, name, credits, year, isResit, score, progress, results }) => (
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
                <span className="course__score">
                  <CountUp id={`overzicht-score-${id}`}>{`${score}/20`}</CountUp>
                </span>
                <ChevronRight className="course__chevron" aria-hidden="true" />
              </summary>
              <dl className="value-list course__results">
                {results.map((result) => (
                  <div key={result.label}>
                    <dt>{result.label}</dt>
                    <dd>
                      <CountUp id={`overzicht-${id}-${result.label}`}>
                        {result.score === null ? 'nog geen punten' : `${result.score}/20`}
                      </CountUp>
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
            <div className="course__progress">
              <ProgressBar
                id={`overzicht-voortgang-${id}`}
                value={progress}
                label={`Voortgang ${name}`}
                valueText={`${progress}% afgewerkt`}
              />
              <span aria-hidden="true">
                <CountUp id={`overzicht-voortgang-${id}`}>{`${progress}% afgewerkt`}</CountUp>
              </span>
            </div>
          </li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p>
          Geen vakken voor de jaren die je koos. <a href={screenHref('instellingen')}>Pas je keuze aan</a>
        </p>
      )}
    </Card>
  )
}
