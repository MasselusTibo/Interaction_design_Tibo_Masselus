import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { IconButton } from '../../components/ui/IconButton'
import { LessonList } from '../../components/ui/LessonList'
import { todaysLessons } from '../../data/mockData'
import { withViewTransition } from '../../hooks/withViewTransition'
import { addDays, capitalize, formatMonth, formatRange } from '../../utils/format'
import type { CalendarView } from '../../utils/calendar'
import { firstSchoolDayOfMonth, startOfWeek, TODAY } from '../../utils/calendar'
import { DayView } from './DayView'
import { ExamsCard } from './ExamsCard'
import { MonthView } from './MonthView'
import { WeekView } from './WeekView'
import './agenda.css'

const VIEWS: { value: CalendarView; label: string }[] = [
  { value: 'day', label: 'Dag' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Maand' },
]

/** Zoals in het design: op mobiel start de agenda per dag, op desktop per week. */
const initialView = (): CalendarView => (window.matchMedia('(width >= 64rem)').matches ? 'week' : 'day')

export function AgendaScreen() {
  const [view, setView] = useState<CalendarView>(initialView)
  const [day, setDay] = useState(TODAY)
  const [openedFromMonth, setOpenedFromMonth] = useState(false)

  const monday = startOfWeek(day)
  const sunday = addDays(monday, 6)
  const isMonth = view === 'month'
  const unit = isMonth ? 'maand' : 'week'

  const changeView = (next: CalendarView) =>
    withViewTransition(() => {
      setOpenedFromMonth(false)
      setView(next)
    }, 'agenda-view')

  const goTo = (next: string) => {
    if (next === day) return
    withViewTransition(() => setDay(next), next > day ? 'agenda-next' : 'agenda-previous')
  }

  const step = (direction: -1 | 1) =>
    goTo(isMonth ? firstSchoolDayOfMonth(day, direction) : addDays(day, direction * 7))

  const openDay = (next: string) =>
    withViewTransition(() => {
      setOpenedFromMonth(true)
      setDay(next)
      setView('day')
    }, 'agenda-view')

  return (
    <div className="agenda">
      <div className="agenda__toolbar">
        <div className="agenda__period">
          <IconButton icon={ChevronLeft} label={`Vorige ${unit}`} onClick={() => step(-1)} />
          <IconButton icon={ChevronRight} label={`Volgende ${unit}`} onClick={() => step(1)} />
          <p className="agenda__label" aria-live="polite">
            {isMonth ? (
              capitalize(formatMonth(day))
            ) : (
              <>
                <span className="agenda__label-long">{formatRange(monday, sunday)}</span>
                <span className="agenda__label-short">{formatRange(monday, sunday, 'short')}</span>
              </>
            )}
          </p>
          <button type="button" className="button" onClick={() => goTo(TODAY)}>
            Vandaag
          </button>
        </div>
        <ChipGroup legend="Weergave van de agenda" options={VIEWS} value={view} onChange={changeView} />
      </div>

      <div className="agenda__calendar">
        {view === 'day' && <DayView day={day} onSelect={goTo} focusPicker={openedFromMonth} />}
        {view === 'week' && <WeekView day={day} />}
        {view === 'month' && <MonthView day={day} onSelect={openDay} />}
      </div>

      <div className="agenda__aside">
        {/* De dagweergave toont de lessen van vandaag zelf al */}
        {view !== 'day' && (
          <Card title="Vandaag">
            <LessonList items={todaysLessons} />
          </Card>
        )}
        <ExamsCard />
      </div>
    </div>
  )
}
