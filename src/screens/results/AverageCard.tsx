import type { CSSProperties } from 'react'
import { Card } from '../../components/ui/Card'
import { averageHistory, PASS_SCORE } from '../../data/mockData'
import { useReveal } from '../../hooks/useReveal'
import { formatNumber } from '../../utils/format'

const AXIS = { min: 8, max: 18, step: 2 }
const ticks = Array.from({ length: (AXIS.max - AXIS.min) / AXIS.step + 1 }, (_, index) => AXIS.min + index * AXIS.step)

// Alle posities in procent: de svg rekt mee met de kaart, terwijl de tekst haar rem-grootte houdt.
const PLOT = { left: 7, top: 6, bottom: 84 }
const slot = (100 - PLOT.left) / averageHistory.length

const yFor = (score: number) =>
  `${PLOT.bottom - ((score - AXIS.min) / (AXIS.max - AXIS.min)) * (PLOT.bottom - PLOT.top)}%`

const points = averageHistory.map((point, index) => ({
  ...point,
  x: `${PLOT.left + slot * (index + 0.5)}%`,
  y: yFor(point.score),
  style: { '--index': index } as CSSProperties,
}))

function LineChart() {
  const reveal = useReveal('resultaten-gemiddelde')
  return (
    <svg className="line-chart" aria-hidden="true" {...reveal}>
      {ticks.map((tick) => (
        <g key={tick}>
          <line className="line-chart__grid" x1={`${PLOT.left}%`} x2="100%" y1={yFor(tick)} y2={yFor(tick)} />
          <text x="0" y={yFor(tick)} dominantBaseline="central">
            {tick}
          </text>
        </g>
      ))}

      <line
        className="line-chart__pass"
        x1={`${PLOT.left}%`}
        x2="100%"
        y1={yFor(PASS_SCORE)}
        y2={yFor(PASS_SCORE)}
      />
      <text className="line-chart__pass-label" x="100%" y={yFor(PASS_SCORE)} dy="1.5em">
        slaaggrens {PASS_SCORE}
      </text>

      {/* Losse lijnstukken (een <path> kent geen procenten); pathLength 1 laat elk stuk zichzelf tekenen */}
      {points.slice(1).map((point, index) => (
        <line
          key={point.label}
          className="line-chart__line"
          style={points[index].style}
          x1={points[index].x}
          y1={points[index].y}
          x2={point.x}
          y2={point.y}
          pathLength="1"
        />
      ))}

      {points.map(({ label, shortLabel, score, isProvisional, x, y, style }) => (
        <g key={label} data-provisional={isProvisional || undefined}>
          <g className="line-chart__point" style={style}>
            <circle cx={x} cy={y} r="5" />
            <text className="line-chart__value" x={x} y={y} dy="-1em">
              {formatNumber(score)}
            </text>
          </g>
          <text className="line-chart__label" x={x} y="97%">
            <tspan className="line-chart__long">{label}</tspan>
            <tspan className="line-chart__short">{shortLabel}</tspan>
          </text>
        </g>
      ))}
    </svg>
  )
}

export function AverageCard() {
  return (
    <Card
      title="Gemiddelde doorheen je opleiding"
      subtitle="Per examenperiode, op 20. Jaar 2 is nog tussentijds."
      className="results__average"
    >
      <LineChart />

      {/* Zelfde cijfers als de grafiek, voor schermlezers */}
      <div className="visually-hidden">
        <table>
          <caption>Gemiddelde op 20 per examenperiode. De slaaggrens is {PASS_SCORE}.</caption>
          <thead>
            <tr>
              <th scope="col">Periode</th>
              <th scope="col">Gemiddelde</th>
            </tr>
          </thead>
          <tbody>
            {averageHistory.map(({ label, score }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{formatNumber(score)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
