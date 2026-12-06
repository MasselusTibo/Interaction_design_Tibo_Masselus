import { Clock, MapPin } from 'lucide-react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { firstExam, lessons, NOW, todaysLessons } from '../../data/mockData'
import type { Lesson } from '../../types'
import { capitalize, daysBetween, formatLongDate, formatTime, isSameDay, minutesBetween } from '../../utils/format'

type View = 'today' | 'week'

const VIEWS: { value: View; label: string }[] = [
  { value: 'today', label: 'Vandaag' },
  { value: 'week', label: 'Deze week' },
]

const weekDays = lessons
  .filter((lesson, index) => index === 0 || !isSameDay(lesson.start, lessons[index - 1].start))
  .map((first) => ({
    label: capitalize(formatLongDate(first.start)),
    lessons: lessons.filter((lesson) => isSameDay(lesson.start, first.start)),
  }))

function LessonItem({ lesson }: { lesson: Lesson }) {
  const { title, room, type, start, end } = lesson
  const isNow = start <= NOW && NOW < end
  return (
    <li className="lesson" data-now={isNow || undefined}>
      <p className="lesson__time">
        <time dateTime={start}>{formatTime(start)}</time>
        <span className="visually-hidden"> tot </span>
        <time dateTime={end}>{formatTime(end)}</time>
      </p>
      <div className="lesson__info">
        <p className="lesson__title">
          {title} <span className={`tag tag--${type}`}>{type}</span>
        </p>
        <p className="lesson__meta">
          <MapPin aria-hidden="true" />
          {room}
        </p>
        {isNow && (
          <p className="lesson__meta lesson__meta--now">
            <Clock aria-hidden="true" />
            Nu bezig · nog {minutesBetween(NOW, end)} min
          </p>
        )}
      </div>
    </li>
  )
}

function LessonList({ items }: { items: Lesson[] }) {
  return (
    <ol role="list" className="lesson-list">
      {items.map((lesson) => (
        <LessonItem key={lesson.id} lesson={lesson} />
      ))}
    </ol>
  )
}

export function TodayCard() {
  const [view, setView] = useState<View>('today')

  return (
    <Card title="Lesrooster" link={{ label: 'Volledige agenda', to: 'agenda' }} className="overview__today">
      <ChipGroup legend="Periode van het lesrooster" options={VIEWS} value={view} onChange={setView} />

      {/* De key laat de intro-animatie opnieuw lopen bij het wisselen */}
      <div key={view} className="lesson-view">
        {view === 'today' ? (
          <LessonList items={todaysLessons} />
        ) : (
          weekDays.map((day) => (
            <section key={day.label} className="lesson-day">
              <h3>{day.label}</h3>
              <LessonList items={day.lessons} />
            </section>
          ))
        )}
      </div>

      <div className="exam">
        <p className="exam__count">
          <strong>{daysBetween(NOW, firstExam.start)}</strong> dagen
        </p>
        <div>
          <p className="exam__label">Eerste examen</p>
          <p className="exam__title">
            {firstExam.course} ·{' '}
            <time dateTime={firstExam.start}>
              {formatLongDate(firstExam.start)}, {formatTime(firstExam.start)}
            </time>
          </p>
        </div>
      </div>
    </Card>
  )
}
