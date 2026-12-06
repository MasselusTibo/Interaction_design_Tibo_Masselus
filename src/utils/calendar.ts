import { calendarLessons, NOW } from '../data/mockData'
import { addDays, daysBetween, weekdayIndex } from './format'

export type CalendarView = 'day' | 'week' | 'month'

/** Dagen zijn strings zoals "2026-11-16": die kan je gewoon met < en > vergelijken. */
export const TODAY = NOW.slice(0, 10)

const SCHOOL_DAYS = 5

export const lessonsOn = (day: string) => calendarLessons.filter((lesson) => lesson.start.startsWith(day))

export const startOfWeek = (day: string) => addDays(day, -weekdayIndex(day))

/** Maandag tot vrijdag van de week waarin `day` valt. */
export const schoolWeek = (day: string) =>
  Array.from({ length: SCHOOL_DAYS }, (_, index) => addDays(startOfWeek(day), index))

export const isSchoolDay = (day: string) => weekdayIndex(day) < SCHOOL_DAYS

export const isSameMonth = (a: string, b: string) => a.slice(0, 7) === b.slice(0, 7)

const firstOfMonth = (day: string) => `${day.slice(0, 7)}-01`

/** Alle weken (telkens 7 dagen) die een stuk van de maand bevatten. */
export function monthWeeks(day: string) {
  const weeks: string[][] = []
  let monday = startOfWeek(firstOfMonth(day))
  do {
    const start = monday
    weeks.push(Array.from({ length: 7 }, (_, index) => addDays(start, index)))
    monday = addDays(monday, 7)
  } while (isSameMonth(monday, day))
  return weeks
}

/** Eerste lesdag van de vorige (-1) of volgende (1) maand. */
export function firstSchoolDayOfMonth(day: string, step: -1 | 1) {
  // 31 dagen na de eerste valt altijd in de volgende maand, 1 dag ervoor in de vorige
  let result = firstOfMonth(addDays(firstOfMonth(day), step === 1 ? 31 : -1))
  while (!isSchoolDay(result)) result = addDays(result, 1)
  return result
}

/** ISO-weeknummer van een maandag: week 1 is de week met de eerste donderdag van het jaar. */
export function isoWeek(monday: string) {
  const thursday = addDays(monday, 3)
  return Math.floor(daysBetween(`${thursday.slice(0, 4)}-01-01`, thursday) / 7) + 1
}
