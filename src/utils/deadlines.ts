import type { BadgeTone } from '../components/ui/StatusBadge'
import { NOW } from '../data/mockData'
import type { Deadline } from '../types'
import { daysBetween, formatShortDate, minutesBetween, pluralize } from './format'

const SOON_DAYS = 2
const MINUTES_PER_DAY = 24 * 60

export function deadlineBadge({ status, due }: Deadline): { tone: BadgeTone; text: string } {
  if (status === 'submitted') return { tone: 'success', text: 'Ingediend' }
  const days = daysBetween(NOW, due)
  if (status === 'late') return { tone: 'danger', text: `${pluralize(-days, 'dag', 'dagen')} te laat` }
  if (days === 0) return { tone: 'warning', text: 'Vandaag' }
  if (days <= SOON_DAYS) return { tone: 'warning', text: `Nog ${pluralize(days, 'dag', 'dagen')}` }
  return { tone: 'info', text: 'Te doen' }
}

/** Extra uitleg naast de badge, bv. "nog 2d 14u" of "ingediend 11 nov" */
export function deadlineNote({ status, due, resubmitUntil, submittedOn }: Deadline) {
  if (status === 'submitted') return submittedOn && `ingediend ${formatShortDate(submittedOn)}`
  if (status === 'late') return resubmitUntil && `Herindienen tot ${formatShortDate(resubmitUntil)}`

  const days = daysBetween(NOW, due)
  if (days > SOON_DAYS) return `nog ${days} dagen`
  const minutes = minutesBetween(NOW, due)
  return `nog ${Math.floor(minutes / MINUTES_PER_DAY)}d ${Math.floor((minutes % MINUTES_PER_DAY) / 60)}u`
}

/** Aantal dagen dat er voor de deadline ingediend is */
export const daysEarly = ({ due, submittedOn }: Deadline) => (submittedOn ? daysBetween(submittedOn, due) : 0)

export function describeDaysEarly(deadline: Deadline) {
  const days = daysEarly(deadline)
  return days > 0 ? `${pluralize(days, 'dag', 'dagen')} op voorhand` : 'op de dag zelf'
}
