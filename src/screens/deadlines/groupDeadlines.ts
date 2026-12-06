import { NOW } from '../../data/mockData'
import type { Deadline } from '../../types'
import { addDays, isSameWeek } from '../../utils/format'

export type SortKey = 'date' | 'course' | 'weight'

interface DeadlineGroup {
  label: string
  items: Deadline[]
  isLate?: boolean
}

function periodOf({ status, due }: Deadline) {
  if (status === 'late') return 'Te laat'
  if (status === 'submitted') return 'Ingediend'
  if (isSameWeek(NOW, due)) return 'Deze week'
  if (isSameWeek(addDays(NOW, 7), due)) return 'Volgende week'
  return 'Later'
}

const PERIODS = ['Te laat', 'Deze week', 'Volgende week', 'Later', 'Ingediend']

/** Verdeelt de deadlines in groepen met een titel; lege groepen vallen weg. */
export function groupDeadlines(items: Deadline[], sort: SortKey): DeadlineGroup[] {
  if (items.length === 0) return []
  if (sort === 'weight') return [{ label: 'Zwaarste eerst', items: items.toSorted((a, b) => b.weight - a.weight) }]

  const labelOf = sort === 'course' ? (deadline: Deadline) => deadline.course : periodOf
  const labels = sort === 'course' ? [...new Set(items.map((item) => item.course))].sort() : PERIODS

  return labels
    .map((label) => ({
      label,
      items: items.filter((item) => labelOf(item) === label),
      isLate: label === 'Te laat',
    }))
    .filter((group) => group.items.length > 0)
}
