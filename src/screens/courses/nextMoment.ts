import { upcomingLessons } from '../../data/mockData'
import type { Course, Lesson } from '../../types'
import { formatTime, formatWeekdayShort } from '../../utils/format'

/** bv. "labo B.3.012", of gewoon "online" */
export const describePlace = ({ type, room }: Lesson) =>
  type === 'online' ? 'online' : `${type} ${room.replace('GKG ', '').replace(' · jr 1', '')}`

/** Eerstvolgende les of zelfstudie van een vak; undefined als het vak nog niet gestart is. */
export function nextMoment(course: Course): { start: string; place: string } | undefined {
  if (course.selfStudy) return { start: course.selfStudy, place: 'zelfstudie' }
  const [lesson] = upcomingLessons(course)
  return lesson && { start: lesson.start, place: describePlace(lesson) }
}

export function describeNext(course: Course) {
  const next = nextMoment(course)
  if (!next) return 'Start in semester 2 (februari)'
  return `Volgende: ${formatWeekdayShort(next.start)} ${formatTime(next.start)} · ${next.place}`
}
