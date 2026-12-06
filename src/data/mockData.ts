import type { ScreenId, ScreenMeta, Student } from '../types'

// Alle mock data van het dashboard zit in dit bestand en wordt via React-componenten gerenderd.

export const student: Student = {
  firstName: 'Noor',
  lastName: 'Peeters',
  initials: 'NP',
  program: 'MCT jr 2 · + 2 vakken jr 1',
}

export const today = {
  label: 'Maandag 16 november',
  lessonWeek: 9,
  lessonsLeftToday: 2,
  deadlinesThisWeek: 3,
}

export const unreadMessages = 3

export const screens: Record<ScreenId, ScreenMeta> = {
  overzicht: {
    id: 'overzicht',
    label: 'Overzicht',
    title: today.label,
    eyebrow: `Lesweek ${today.lessonWeek} · nog ${today.lessonsLeftToday} lessen vandaag · ${today.deadlinesThisWeek} deadlines deze week`,
  },
  agenda: {
    id: 'agenda',
    label: 'Agenda',
    title: 'Agenda',
    eyebrow: `Lesweek ${today.lessonWeek} · 16 tot 22 november`,
  },
  vakken: {
    id: 'vakken',
    label: 'Vakken',
    title: 'Vakken',
    eyebrow: '9 vakken · 44 SP dit academiejaar · 2 uit jaar 1',
  },
  deadlines: {
    id: 'deadlines',
    label: 'Deadlines',
    title: 'Deadlines',
    eyebrow: '4 te doen · 1 te laat · 3 ingediend',
  },
  resultaten: {
    id: 'resultaten',
    label: 'Resultaten',
    title: 'Resultaten',
    eyebrow: '50 van 180 SP behaald · gemiddelde 14,2',
  },
  berichten: {
    id: 'berichten',
    label: 'Berichten',
    title: 'Berichten',
    eyebrow: `${unreadMessages} ongelezen`,
  },
  instellingen: {
    id: 'instellingen',
    label: 'Instellingen',
    title: 'Instellingen',
    eyebrow: 'Profiel, weergave en meldingen',
  },
}
