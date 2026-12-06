import type { CSSProperties } from 'react'
import { Card } from '../../components/ui/Card'
import { deadlines, nextDeadline, NOW } from '../../data/mockData'
import { useReveal } from '../../hooks/useReveal'
import { isoWeek, isSameMonth, monthWeeks, TODAY } from '../../utils/calendar'
import { deadlineBadge } from '../../utils/deadlines'
import {
  capitalize,
  formatDayNumber,
  formatLongDate,
  formatMonth,
  formatShortDate,
  formatTime,
  formatWeekdayShort,
  pluralize,
} from '../../utils/format'

const deadlineOn = (day: string) => deadlines.find((deadline) => deadline.due.startsWith(day))

const weeks = monthWeeks(TODAY).map((days) => ({
  number: isoWeek(days[0]),
  days,
  total: days.filter((day) => isSameMonth(day, TODAY) && deadlineOn(day)).length,
}))

const busiestWeek = weeks.reduce((busiest, week) => (week.total > busiest.total ? week : busiest))

// Horizontaal in procent (rekt mee met de kaart), verticaal in rem (groeit mee met de tekst)
const COLUMNS = 9
const COLUMN = 100 / COLUMNS
const CELL = COLUMN - 2
const HEADER = 2
const ROW = 2.5
const CELL_HEIGHT = 2

const centerOf = (column: number) => `${(column + 0.5) * COLUMN}%`

function Heatmap() {
  const reveal = useReveal('deadlines-kalender')
  const headings = ['wk', ...weeks[0].days.map(formatWeekdayShort), 'tot.']

  return (
    <svg
      className="heatmap"
      aria-hidden="true"
      style={{ '--height': `${HEADER + weeks.length * ROW}rem` } as CSSProperties}
      {...reveal}
    >
      {headings.map((heading, column) => (
        <text key={heading} x={centerOf(column)} y={`${HEADER / 2}rem`}>
          {heading}
        </text>
      ))}

      {weeks.map(({ number, days, total }, row) => {
        const top = HEADER + row * ROW
        const middle = `${top + CELL_HEIGHT / 2}rem`
        return (
          <g key={number}>
            <text x={centerOf(0)} y={middle}>
              {number}
            </text>
            {days.map((day, index) => {
              if (!isSameMonth(day, TODAY)) return null
              return (
                <g
                  key={day}
                  className="heatmap__day"
                  data-status={deadlineOn(day)?.status}
                  data-today={day === TODAY || undefined}
                  style={{ '--index': row + index } as CSSProperties}
                >
                  <rect
                    x={`${(index + 1) * COLUMN + (COLUMN - CELL) / 2}%`}
                    y={`${top}rem`}
                    width={`${CELL}%`}
                    height={`${CELL_HEIGHT}rem`}
                    rx="4"
                  />
                  <text x={centerOf(index + 1)} y={middle}>
                    {formatDayNumber(day)}
                  </text>
                </g>
              )
            })}
            <text className="heatmap__total" x={centerOf(COLUMNS - 1)} y={middle}>
              {total || '–'}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function MonthCard() {
  return (
    <Card title={capitalize(formatMonth(NOW).split(' ')[0])}>
      <Heatmap />

      {/* Zelfde informatie als de kalender, voor schermlezers */}
      <ul className="visually-hidden" aria-label="Deadlines per dag">
        {deadlines
          .toSorted((a, b) => a.due.localeCompare(b.due))
          .map((deadline) => (
            <li key={deadline.id}>
              {formatLongDate(deadline.due)}: {deadline.title}, {deadlineBadge(deadline).text}
            </li>
          ))}
      </ul>

      <ul role="list" className="legend" aria-hidden="true">
        <li className="legend__item legend__item--submitted-day">Ingediend</li>
        <li className="legend__item legend__item--todo-day">Te doen</li>
        <li className="legend__item legend__item--late-day">Te laat</li>
        <li className="legend__item legend__item--today">Vandaag</li>
      </ul>

      <dl className="key-figures">
        <div>
          <dt>Drukste week</dt>
          <dd>
            <strong>Week {busiestWeek.number}</strong>
            {pluralize(busiestWeek.total, 'deadline', 'deadlines')}
          </dd>
        </div>
        {nextDeadline && (
          <div>
            <dt>Volgende deadline</dt>
            <dd>
              <strong>
                {formatWeekdayShort(nextDeadline.due)} {formatShortDate(nextDeadline.due)}
              </strong>
              {nextDeadline.title.split(':')[0]} · {formatTime(nextDeadline.due)}
            </dd>
          </div>
        )}
      </dl>
    </Card>
  )
}
