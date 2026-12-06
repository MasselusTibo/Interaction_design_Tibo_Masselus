import { calendarLessons, NOW } from '../../data/mockData'

const STORAGE_PREFIX = 'studiekompas-'

const storedKeys = () => Object.keys(localStorage).filter((key) => key.startsWith(STORAGE_PREFIX))

function downloadFile(name: string, type: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  // Pas opruimen als de browser de download gestart heeft
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** "2026-11-16T08:30" wordt "20261116T083000" */
const icsDate = (iso: string) => `${iso.replace(/[-:]/g, '')}00`

const icsText = (text: string) => text.replace(/[\\,;]/g, '\\$&')

/** Alle lessen en examens als iCal-bestand, voor Google Agenda, Outlook of Apple Agenda. */
export function downloadCalendar() {
  const events = calendarLessons.flatMap(({ id, title, room, type, start, end }) => [
    'BEGIN:VEVENT',
    `UID:${id}@studiekompas.example`,
    `DTSTAMP:${icsDate(NOW)}Z`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsText(`${title} (${type})`)}`,
    `LOCATION:${icsText(room)}`,
    'END:VEVENT',
  ])
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Studiekompas//NL', ...events, 'END:VCALENDAR', '']
  downloadFile('studiekompas.ics', 'text/calendar', lines.join('\r\n'))
}

/** Alles wat de app in deze browser bewaart, als leesbare JSON. */
export function downloadStoredData() {
  const entries = storedKeys().map((key) => {
    const value = localStorage.getItem(key) ?? ''
    try {
      return [key.slice(STORAGE_PREFIX.length), JSON.parse(value)]
    } catch {
      // Het thema is gewone tekst, geen JSON
      return [key.slice(STORAGE_PREFIX.length), value]
    }
  })
  downloadFile('studiekompas-gegevens.json', 'application/json', JSON.stringify(Object.fromEntries(entries), null, 2))
}

/** Wist alles wat bewaard is en start de app opnieuw. */
export function signOut() {
  storedKeys().forEach((key) => localStorage.removeItem(key))
  history.replaceState(null, '', location.pathname)
  location.reload()
}
