import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { CountUp } from '../../components/ui/CountUp'
import { LessonList } from '../../components/ui/LessonList'
import { firstExam, lessons, NOW, todaysLessons } from '../../data/mockData'
import { capitalize, daysBetween, formatLongDate, formatTime, isSameDay } from '../../utils/format'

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
          <strong>
            <CountUp id="overzicht-examen">{String(daysBetween(NOW, firstExam.start))}</CountUp>
          </strong>{' '}
          dagen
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
