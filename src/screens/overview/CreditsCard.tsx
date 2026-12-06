import type { CSSProperties } from 'react'
import { Card } from '../../components/ui/Card'
import { CountUp } from '../../components/ui/CountUp'
import { credits } from '../../data/mockData'
import { useReveal } from '../../hooks/useReveal'

const RADIUS = 43

const legend = [
  { label: 'Behaald (jaar 1)', value: credits.earned, tone: '1' },
  { label: 'Opgenomen dit jaar', value: credits.enrolled, tone: '2' },
  { label: 'Nog te plannen', value: credits.total - credits.earned - credits.enrolled, tone: 'track' },
]

// "Nog te plannen" is de grijze ring eronder en heeft dus geen eigen segment.
const segments = [
  { tone: '1', start: 0, length: credits.earned },
  { tone: '2', start: credits.earned, length: credits.enrolled },
]

export function CreditsCard() {
  const reveal = useReveal('overzicht-donut')
  return (
    <Card title="Studiepunten" link={{ label: 'Resultaten', to: 'resultaten' }} className="overview__credits">
      <div className="donut">
        <svg viewBox="0 0 100 100" aria-hidden="true" {...reveal}>
          <circle className="donut__track" cx="50" cy="50" r={RADIUS} />
          {segments.map(({ tone, start, length }) => (
            // pathLength = totaal aantal SP, dus 1 eenheid op de cirkel is 1 studiepunt
            <circle
              key={tone}
              className={`donut__segment donut__segment--${tone}`}
              cx="50"
              cy="50"
              r={RADIUS}
              pathLength={credits.total}
              style={{ '--start': start, '--length': length, '--total': credits.total } as CSSProperties}
            />
          ))}
        </svg>
        <p className="donut__label">
          <strong>
            <CountUp id="overzicht-donut">{String(credits.earned)}</CountUp>
          </strong>{' '}
          van {credits.total} SP
        </p>
      </div>
      <dl className="value-list">
        {legend.map(({ label, value, tone }) => (
          <div key={label}>
            <dt className={`legend__item legend__item--${tone}`}>{label}</dt>
            <dd>
              <CountUp id={`overzicht-sp-${label}`}>{`${value} SP`}</CountUp>
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
