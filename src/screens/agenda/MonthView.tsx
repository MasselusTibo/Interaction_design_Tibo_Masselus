import { formatDayNumber, formatLongDate, formatMonth, formatWeekdayShort, pluralize } from '../../utils/format'
import { isSameMonth, isSchoolDay, lessonsOn, monthWeeks, TODAY } from '../../utils/calendar'

interface MonthViewProps {
  day: string
  /** Opent de gekozen dag in de dagweergave */
  onSelect: (day: string) => void
}

function MonthDay({ date, onSelect }: { date: string; onSelect: (day: string) => void }) {
  const lessons = lessonsOn(date)
  const number = <span className="month__number">{formatDayNumber(date)}</span>

  if (!isSchoolDay(date)) return <span className="month__day">{number}</span>

  return (
    <button
      type="button"
      className="month__day"
      aria-current={date === TODAY ? 'date' : undefined}
      aria-label={`${formatLongDate(date)}, ${pluralize(lessons.length, 'activiteit', 'activiteiten')}`}
      onClick={() => onSelect(date)}
    >
      {number}
      <span className="month__events">
        {lessons.map((lesson) => (
          <span key={lesson.id} className={`month__event event--${lesson.type}`}>
            <span className="month__title">{lesson.title}</span>
          </span>
        ))}
      </span>
    </button>
  )
}

export function MonthView({ day, onSelect }: MonthViewProps) {
  const weeks = monthWeeks(day)

  return (
    <section className="card month-card" aria-label="Maandkalender">
      <table className="month">
        <caption className="visually-hidden">{formatMonth(day)}. Kies een dag om de lessen te zien.</caption>
        <thead>
          <tr>
            {weeks[0].map((date) => (
              <th key={date} scope="col">
                {formatWeekdayShort(date)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((date) => (
                <td key={date}>{isSameMonth(date, day) && <MonthDay date={date} onSelect={onSelect} />}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
