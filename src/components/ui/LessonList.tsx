import { Clock, MapPin } from 'lucide-react'
import { NOW } from '../../data/mockData'
import type { Lesson } from '../../types'
import { formatTime, minutesBetween } from '../../utils/format'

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

export function LessonList({ items }: { items: Lesson[] }) {
  return (
    <ol role="list" className="lesson-list">
      {items.map((lesson) => (
        <LessonItem key={lesson.id} lesson={lesson} />
      ))}
    </ol>
  )
}
