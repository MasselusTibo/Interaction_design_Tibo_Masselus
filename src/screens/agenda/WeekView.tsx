import { Clock, MapPin, X } from 'lucide-react'
import type { CSSProperties } from 'react'
import { IconButton } from '../../components/ui/IconButton'
import { NOW } from '../../data/mockData'
import type { Lesson, LessonType } from '../../types'
import {
  capitalize,
  formatDayNumber,
  formatLongDate,
  formatTime,
  formatWeekdayShort,
  minutesBetween,
} from '../../utils/format'
import { lessonsOn, schoolWeek, TODAY } from '../../utils/calendar'

const FIRST_HOUR = 8
const HOURS = Array.from({ length: 10 }, (_, index) => `${String(FIRST_HOUR + index).padStart(2, '0')}:00`)
const TYPES: LessonType[] = ['les', 'labo', 'examen', 'online']

/** Aantal kwartieren sinds 08:00. Eén kwartier is één rij in het raster. */
const quarters = (iso: string) => minutesBetween(`${iso.slice(0, 10)}T${HOURS[0]}`, iso) / 15

function CalendarEvent({ lesson }: { lesson: Lesson }) {
  const { id, title, room, type, start, end } = lesson
  const popoverId = `les-${id}`
  const row = quarters(start) + 1
  const span = quarters(end) - quarters(start)

  return (
    <li className="event-slot" style={{ gridRow: `${row} / span ${span}` }}>
      {/* popoverTarget opent en sluit de details zonder eigen JavaScript */}
      <button
        type="button"
        className={`event event--${type}`}
        data-short={span <= 4 || undefined}
        popoverTarget={popoverId}
      >
        <span className="event__type">{type}</span>
        <span className="event__title">{title}</span>
        <span className="event__meta">
          {formatTime(start)} · {room.replace('GKG ', '')}
        </span>
      </button>

      <div id={popoverId} popover="auto" role="dialog" aria-label={title} className="event-details">
        <div className="event-details__header">
          <span className={`tag tag--${type}`}>{type}</span>
          <IconButton icon={X} label="Sluiten" popoverTarget={popoverId} popoverTargetAction="hide" />
        </div>
        <p className="event-details__title">{title}</p>
        <p className="event-details__meta">
          <Clock aria-hidden="true" />
          {capitalize(formatLongDate(start))}, {formatTime(start)} tot {formatTime(end)}
        </p>
        <p className="event-details__meta">
          <MapPin aria-hidden="true" />
          {room}
        </p>
      </div>
    </li>
  )
}

export function WeekView({ day }: { day: string }) {
  const days = schoolWeek(day).map((date) => ({ date, lessons: lessonsOn(date) }))
  const isEmpty = days.every(({ lessons }) => lessons.length === 0)

  return (
    <section className="card" aria-label="Weekkalender">
      {isEmpty && <p className="agenda__empty">Geen lessen of examens in deze week.</p>}

      <div className="week">
        <div className="week__hours" aria-hidden="true">
          {HOURS.map((hour) => (
            <span key={hour}>{hour}</span>
          ))}
        </div>

        {days.map(({ date, lessons }) => {
          const isToday = date === TODAY
          return (
            <div key={date} className="week__day" data-today={isToday || undefined}>
              <h2 className="week__heading">
                <span className="visually-hidden">
                  {formatLongDate(date)}
                  {isToday && ', vandaag'}
                </span>
                <span className="week__weekday" aria-hidden="true">
                  {formatWeekdayShort(date)}
                </span>
                <span className="week__number" aria-hidden="true">
                  {formatDayNumber(date)}
                </span>
              </h2>
              <div className="week__body">
                {isToday && <div className="week__now" style={{ '--now': quarters(NOW) } as CSSProperties} />}
                <ol role="list" className="week__events">
                  {lessons.map((lesson) => (
                    <CalendarEvent key={lesson.id} lesson={lesson} />
                  ))}
                </ol>
              </div>
            </div>
          )
        })}
      </div>

      {/* Enkel visueel: het type staat ook als tekst in elke les */}
      <ul role="list" className="legend" aria-hidden="true">
        {TYPES.map((type) => (
          <li key={type} className={`legend__item legend__item--event event--${type}`}>
            {capitalize(type)}
          </li>
        ))}
        <li className="legend__item legend__item--now">Nu</li>
      </ul>
    </section>
  )
}
