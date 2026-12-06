const LOCALE = 'nl-BE'
const DAY_MS = 24 * 60 * 60 * 1000

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

/** Aantal kalenderdagen van `from` tot `to` (negatief als `to` in het verleden ligt). */
export const daysBetween = (from: string, to: string) =>
  Math.round((startOfDay(new Date(to)).getTime() - startOfDay(new Date(from)).getTime()) / DAY_MS)

/** Telt dagen op bij een lokale datum; een eventueel tijdstip ("T08:30") blijft behouden. */
export const addDays = (iso: string, days: number) => {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  // Rekenen in UTC, zodat de wissel naar winteruur geen dag verschuift
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10) + iso.slice(10)
}

/** 0 = maandag, 6 = zondag */
export const weekdayIndex = (iso: string) => (new Date(iso).getDay() + 6) % 7

export const minutesBetween = (from: string, to: string) =>
  Math.round((new Date(to).getTime() - new Date(from).getTime()) / 60_000)

export const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' })

export const formatDayNumber = (iso: string) => String(new Date(iso).getDate())

export const formatMonthShort = (iso: string) =>
  new Date(iso).toLocaleDateString(LOCALE, { month: 'short' }).replace('.', '')

/** bv. "maandag 16 november" */
export const formatLongDate = (iso: string) =>
  new Date(iso).toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' })

/** bv. "ma" */
export const formatWeekdayShort = (iso: string) =>
  new Date(iso).toLocaleDateString(LOCALE, { weekday: 'short' }).replace('.', '')

/** bv. "18 nov" */
export const formatShortDate = (iso: string) => `${formatDayNumber(iso)} ${formatMonthShort(iso)}`

/** Kort moment in het verleden: "09:12", "gisteren", "vr" of "8 nov" */
export const formatRelativeDay = (now: string, iso: string) => {
  const days = daysBetween(iso, now)
  if (days === 0) return formatTime(iso)
  if (days === 1) return 'gisteren'
  return days < 6 ? formatWeekdayShort(iso) : formatShortDate(iso)
}

/** bv. "ma 16 nov, 09:12" */
export const formatMoment = (iso: string) => `${formatWeekdayShort(iso)} ${formatShortDate(iso)}, ${formatTime(iso)}`

/** bv. "november 2026" */
export const formatMonth = (iso: string) =>
  new Date(iso).toLocaleDateString(LOCALE, { month: 'long', year: 'numeric' })

/** bv. "16 – 22 november 2026", of kort "16 – 22 nov" */
export const formatRange = (from: string, to: string, style: 'long' | 'short' = 'long') =>
  new Intl.DateTimeFormat(
    LOCALE,
    style === 'long' ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'short' },
  )
    .formatRange(new Date(from), new Date(to))
    .replace(/\s*[–-]\s*/, ' – ')

export const isSameDay = (a: string, b: string) => daysBetween(a, b) === 0

/** Zondag telt als laatste dag van de week. */
export const isSameWeek = (reference: string, iso: string) => {
  const weekday = weekdayIndex(reference)
  const offset = daysBetween(reference, iso)
  return offset >= -weekday && offset <= 6 - weekday
}

export const initialsOf = (...names: string[]) =>
  names
    .map((name) => name.trim().charAt(0))
    .join('')
    .toUpperCase()

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** Decimale komma, bv. 3.5 wordt "3,5" */
export const formatNumber = (value: number) => value.toLocaleString(LOCALE)

export const pluralize = (count: number, singular: string, plural: string) =>
  `${count} ${count === 1 ? singular : plural}`
