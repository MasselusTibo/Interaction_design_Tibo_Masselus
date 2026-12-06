import { ChevronRight, FileText, ListChecks, Paperclip, Percent, Users } from 'lucide-react'
import type { CSSProperties } from 'react'
import { CheckItem } from '../../components/ui/CheckItem'
import { CountUp } from '../../components/ui/CountUp'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { courses } from '../../data/mockData'
import type { Deadline } from '../../types'
import { deadlineBadge, deadlineNote, describeDaysEarly } from '../../utils/deadlines'
import {
  formatDayNumber,
  formatMonthShort,
  formatShortDate,
  formatTime,
  formatWeekdayShort,
} from '../../utils/format'

interface DeadlineItemProps {
  deadline: Deadline
  isStepDone: (index: number) => boolean
  onToggleStep: (index: number) => void
}

function Facts({ deadline: { kind, weight, group, submission } }: { deadline: Deadline }) {
  const facts = [
    { icon: FileText, text: kind },
    { icon: Percent, text: `${weight}% van eindcijfer` },
    { icon: Users, text: group },
    { icon: Paperclip, text: submission },
  ]
  return (
    <span className="deadline-facts">
      {facts.map(({ icon: Icon, text }) => (
        <span key={text}>
          <Icon aria-hidden="true" />
          {text}
        </span>
      ))}
    </span>
  )
}

/** Native <details>: de samenvatting staat altijd open, uitleg en stappen klap je uit. */
export function DeadlineItem({ deadline, isStepDone, onToggleStep }: DeadlineItemProps) {
  const { id, title, course, year, due, status, description, steps = [] } = deadline
  const badge = deadlineBadge(deadline)
  const teacher = courses.find((item) => item.name === course)?.teacher
  const doneCount = steps.filter((_, index) => isStepDone(index)).length
  const stepsText = `${doneCount} van ${steps.length} stappen`

  return (
    <li className="filter-item" style={{ '--transition-name': `deadline-${id}` } as CSSProperties}>
      <details className="deadline-item smooth-details">
        <summary>
          <time className={`date-block ${status === 'late' ? 'date-block--danger' : ''}`} dateTime={due}>
            <span className="date-block__day">{formatDayNumber(due)}</span>{' '}
            <span className="date-block__month">{formatMonthShort(due)}</span>
          </time>

          <div className="deadline-item__info">
            <h3>{title}</h3>
            <p className="deadline-item__meta">
              {course}
              <span className="deadline-item__wide">
                {year === 1 && ' · jr 1'} · {teacher}
              </span>
            </p>
            <div className="deadline-item__wide">
              <Facts deadline={deadline} />
            </div>
            {steps.length > 0 && (
              <div className="deadline-item__progress">
                <ListChecks aria-hidden="true" />
                <ProgressBar
                  id={`deadlines-stappen-${id}`}
                  value={(doneCount / steps.length) * 100}
                  label={`Voortgang ${title}`}
                  valueText={stepsText}
                />
                <span aria-hidden="true">
                  <CountUp id={`deadlines-stappen-${id}`}>{stepsText}</CountUp>
                </span>
              </div>
            )}
          </div>

          <div className="deadline-item__due">
            <StatusBadge tone={badge.tone}>{badge.text}</StatusBadge>
            <p className="deadline-item__note" data-late={status === 'late' || undefined}>
              {deadlineNote(deadline)}
            </p>
            <p className="deadline-item__wide">
              {status === 'submitted'
                ? describeDaysEarly(deadline)
                : `${formatWeekdayShort(due)} ${formatShortDate(due)}, ${formatTime(due)}`}
            </p>
          </div>

          <ChevronRight className="deadline-item__chevron" aria-hidden="true" />
        </summary>

        <div className="deadline-item__content">
          <p>{description}</p>
          {/* Op een smalle kaart staan deze gegevens hier in plaats van in de samenvatting */}
          <div className="deadline-item__narrow">
            <Facts deadline={deadline} />
          </div>
          {steps.length > 0 && (
            <fieldset>
              <legend>Stappen</legend>
              {steps.map((step, index) => (
                <CheckItem key={step.label} checked={isStepDone(index)} onChange={() => onToggleStep(index)}>
                  {step.label}
                </CheckItem>
              ))}
            </fieldset>
          )}
        </div>
      </details>
    </li>
  )
}
