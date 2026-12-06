import { Card } from '../../components/ui/Card'
import { CountUp } from '../../components/ui/CountUp'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { creditsPerYear } from '../../data/mockData'

const [first, second] = creditsPerYear

export function YearCreditsCard() {
  return (
    <Card title="Studiepunten per jaar" className="results__credits">
      <ul role="list" className="year-credits">
        {creditsPerYear.map(({ year, total, earned, running }) => (
          <li key={year}>
            <h3>Jaar {year}</h3>
            <p>
              <CountUp id={`resultaten-jaar-${year}`}>
                {`${earned} / ${total} SP${running > 0 ? ` · ${running} lopend` : ''}`}
              </CountUp>
            </p>
            <ProgressBar
              id={`resultaten-jaar-${year}`}
              value={(earned / total) * 100}
              label={`Studiepunten jaar ${year}`}
              valueText={`${earned} van ${total} studiepunten behaald`}
            />
          </li>
        ))}
      </ul>
      <p className="year-credits__note">
        Jaar 1: nog {first.total - first.earned} SP open (herkansingen in januari). Jaar 2: {second.running} SP lopend,
        examens in januari en juni.
      </p>
    </Card>
  )
}
