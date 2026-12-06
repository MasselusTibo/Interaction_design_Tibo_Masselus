import { Card } from '../../components/ui/Card'
import { LessonList } from '../../components/ui/LessonList'
import { capitalize, formatDayNumber, formatLongDate, formatWeekdayShort } from '../../utils/format'
import { lessonsOn, schoolWeek, TODAY } from '../../utils/calendar'

interface DayViewProps {
  day: string
  onSelect: (day: string) => void
  /** Na een klik in de maandweergave verdwijnt die knop: de focus gaat dan naar de gekozen dag */
  focusPicker: boolean
}

export function DayView({ day, onSelect, focusPicker }: DayViewProps) {
  const lessons = lessonsOn(day)

  return (
    <div className="day-view">
      {/* Native radio buttons: pijltjestoetsen werken vanzelf */}
      <fieldset className="day-picker">
        <legend className="visually-hidden">Kies een dag</legend>
        {schoolWeek(day).map((option, index) => (
          // Key per weekdag: bij een andere week blijft de focus op dezelfde radio button
          <label key={index} className="day-picker__day" data-today={option === TODAY || undefined}>
            <input
              type="radio"
              className="visually-hidden"
              name="agenda-dag"
              aria-label={formatLongDate(option) + (option === TODAY ? ', vandaag' : '')}
              checked={option === day}
              autoFocus={focusPicker && option === day}
              onChange={() => onSelect(option)}
            />
            <span className="day-picker__weekday">{formatWeekdayShort(option)}</span>
            <span className="day-picker__number">{formatDayNumber(option)}</span>
          </label>
        ))}
      </fieldset>

      <Card title={day === TODAY ? 'Vandaag' : capitalize(formatLongDate(day))}>
        {lessons.length > 0 ? (
          <LessonList items={lessons} />
        ) : (
          <p className="agenda__empty">Geen lessen of examens op deze dag.</p>
        )}
      </Card>
    </div>
  )
}
