import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { getStudyTime } from '../../data/mockData'
import { useReveal } from '../../hooks/useReveal'
import { useSettings } from '../../hooks/useSettings'
import type { StudyPeriod, StudySeries } from '../../types'
import { formatNumber } from '../../utils/format'

const PERIODS: { value: StudyPeriod; label: string }[] = [
  { value: 'week', label: 'Week' },
  { value: 'semester', label: 'Semester' },
]

// Alle posities in procent: de svg rekt mee met de kaart, terwijl de tekst haar rem-grootte houdt.
const PLOT = { left: 9, top: 12, bottom: 86 }
const BAR_RATIO = 0.55

const percent = (value: number) => `${value}%`

interface BarChartProps {
  series: StudySeries
  /** Zonder reveal groeien de balken meteen */
  reveal?: ReturnType<typeof useReveal>
}

function BarChart({ series, reveal }: BarChartProps) {
  const { points, goal, axisMax, axisStep } = series
  const yFor = (hours: number) => PLOT.bottom - (hours / axisMax) * (PLOT.bottom - PLOT.top)
  const slot = (100 - PLOT.left) / points.length
  const ticks = Array.from({ length: axisMax / axisStep + 1 }, (_, index) => index * axisStep)
  const bars = points.map((point, index) => ({
    point,
    x: PLOT.left + slot * (index + 0.5),
    top: yFor(point.hours),
    style: { '--index': index } as CSSProperties,
  }))

  return (
    <svg className="bar-chart" aria-hidden="true" {...reveal}>
      {ticks.map((tick) => {
        const y = percent(yFor(tick))
        return (
          <g key={tick}>
            <line className="bar-chart__grid" x1={percent(PLOT.left)} x2="100%" y1={y} y2={y} />
            <text className="bar-chart__axis" x="0" y={y} dominantBaseline="middle">
              {tick}u
            </text>
          </g>
        )
      })}

      {bars.map(({ point, x, top, style }) => (
        <rect
          key={point.label}
          className="bar-chart__bar"
          data-current={point.isCurrent || undefined}
          style={style}
          x={percent(x - (slot * BAR_RATIO) / 2)}
          y={percent(top)}
          width={percent(slot * BAR_RATIO)}
          height={percent(PLOT.bottom - top)}
          rx="6"
        />
      ))}

      <line
        className="bar-chart__goal"
        x1={percent(PLOT.left)}
        x2="100%"
        y1={percent(yFor(goal))}
        y2={percent(yFor(goal))}
      />

      {/* Na de doellijn, zodat die nooit door een cijfer loopt */}
      {bars.map(({ point, x, top, style }) => {
        const value = `${formatNumber(point.hours)}u`
        const [prefix, number] = point.label.split(' ')
        return (
          <g key={point.label} data-current={point.isCurrent || undefined} style={style}>
            {['bar-chart__value bar-chart__value--halo', 'bar-chart__value'].map((className) => (
              <text key={className} className={className} x={percent(x)} y={percent(top)} dy="-0.5em">
                {value}
              </text>
            ))}
            <text className="bar-chart__label" x={percent(x)} y="97%">
              <tspan className="bar-chart__prefix">{prefix} </tspan>
              {number}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function StudyTimeCard() {
  const [period, setPeriod] = useState<StudyPeriod>('week')
  const [hasSwitched, setHasSwitched] = useState(false)
  const reveal = useReveal('overzicht-studietijd')
  const series = getStudyTime(useSettings().weeklyGoal)[period]

  const switchPeriod = (next: StudyPeriod) => {
    setPeriod(next)
    setHasSwitched(true)
  }

  return (
    <Card
      title="Studietijd"
      subtitle={series.summary}
      className="overview__study"
      controls={<ChipGroup legend="Periode van de grafiek" options={PERIODS} value={period} onChange={switchPeriod} />}
    >
      {/* De eerste keer groeien de balken als ze in beeld komen. Bij een wissel maakt de key ze opnieuw aan
          en groeien ze altijd. */}
      <BarChart key={period} series={series} reveal={hasSwitched ? undefined : reveal} />

      {/* Grafiek en legende zijn visueel; schermlezers krijgen dezelfde cijfers als tabel */}
      <ul role="list" className="legend" aria-hidden="true">
        <li className="legend__item legend__item--1">{series.pastLabel}</li>
        <li className="legend__item legend__item--2">{series.currentLabel}</li>
        <li className="legend__item legend__item--line">{series.goalLabel}</li>
      </ul>
      <div className="visually-hidden">
        <table>
          <caption>Studietijd in uren. {series.goalLabel}.</caption>
          <thead>
            <tr>
              <th scope="col">{series.columnLabel}</th>
              <th scope="col">Uren</th>
            </tr>
          </thead>
          <tbody>
            {series.points.map((point) => (
              <tr key={point.label}>
                <th scope="row">{point.label}</th>
                <td>{formatNumber(point.hours)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
