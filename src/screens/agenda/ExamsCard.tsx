import { Card } from '../../components/ui/Card'
import { exams, NOW } from '../../data/mockData'
import {
  daysBetween,
  formatDayNumber,
  formatMonthShort,
  formatTime,
  formatWeekdayShort,
  pluralize,
} from '../../utils/format'

export function ExamsCard() {
  return (
    <Card title="Examens januari">
      <ol role="list">
        {exams.map(({ id, course, details, start }) => (
          <li key={id} className="exam-item">
            <time className="date-block date-block--danger" dateTime={start}>
              <span className="date-block__day">{formatDayNumber(start)}</span>{' '}
              <span className="date-block__month">{formatMonthShort(start)}</span>
            </time>
            <div>
              <h3>{course}</h3>
              <p className="exam-item__meta">
                {formatWeekdayShort(start)} {formatTime(start)} · {details} · nog{' '}
                {pluralize(daysBetween(NOW, start), 'dag', 'dagen')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}
