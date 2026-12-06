export type ScreenId =
  | 'overzicht'
  | 'agenda'
  | 'vakken'
  | 'deadlines'
  | 'resultaten'
  | 'berichten'
  | 'instellingen'

export type ThemePreference = 'light' | 'dark' | 'system'

/** Wat de student zelf kan aanpassen */
export interface Profile {
  firstName: string
  lastName: string
  email: string
}

export interface Student extends Profile {
  program: string
  track: string
}

export type NotificationId = 'deadlines' | 'messages' | 'schedule' | 'weekly'

export interface Settings {
  profile: Profile
  isCompact: boolean
  startScreen: ScreenId
  notifications: NotificationId[]
  /** Uren per week */
  weeklyGoal: number
  /** Jaren waarvan de vakken op het Overzicht staan */
  years: number[]
}

export interface ScreenMeta {
  id: ScreenId
  label: string
  /** Paginatitel (h1). */
  title: string
  /** Tekst boven de paginatitel (context van het scherm). */
  eyebrow: string
}

export type StudyYear = 1 | 2

export type DeadlineStatus = 'todo' | 'late' | 'submitted'

export interface Deadline {
  id: string
  title: string
  course: string
  year: StudyYear
  /** Lokale datum en tijd, bv. 2026-11-18T23:59 */
  due: string
  status: DeadlineStatus
  /** Soort opdracht, bv. "Quiz" */
  kind: string
  /** Percentage van het eindcijfer */
  weight: number
  /** "Individueel" of "Groep van 3" */
  group: string
  /** Hoe je indient, of de feedback als dat al gebeurd is */
  submission: string
  description: string
  steps?: DeadlineStep[]
  submittedOn?: string
  resubmitUntil?: string
}

export interface DeadlineStep {
  label: string
  done: boolean
}

export type LessonType = 'les' | 'labo' | 'online' | 'examen'

export interface Lesson {
  id: string
  title: string
  room: string
  type: LessonType
  start: string
  end: string
}

export interface Exam {
  id: string
  course: string
  room: string
  /** bv. "schriftelijk" */
  details: string
  start: string
  end: string
}

export type StudyPeriod = 'week' | 'semester'

export interface StudyPoint {
  label: string
  hours: number
  isCurrent?: boolean
}

export interface StudySeries {
  points: StudyPoint[]
  /** Doel per balk, in uren */
  goal: number
  goalLabel: string
  axisMax: number
  axisStep: number
  summary: string
  pastLabel: string
  currentLabel: string
  columnLabel: string
}

export interface CourseResult {
  label: string
  /** Score op 20, of null als er nog geen punten zijn */
  score: number | null
}

export interface Course {
  id: string
  name: string
  credits: number
  year: StudyYear
  semester: 1 | 2
  teacher: string
  isResit?: boolean
  /** Vak zonder lessen: vast moment voor zelfstudie */
  selfStudy?: string
  /** Tussentijdse score op 20, of null als er nog geen punten zijn */
  score: number | null
  progress: number
  results: CourseResult[]
}

export interface Task {
  id: string
  label: string
  done: boolean
}

export interface Attachment {
  name: string
  size: string
  /** Pad binnen de map public */
  path: string
}

export interface Message {
  id: string
  /** Naam in de lijst, eventueel met het vak */
  sender: string
  /** Volledige naam boven het bericht */
  name: string
  role: string
  initials: string
  category: 'teacher' | 'administration'
  subject: string
  sentAt: string
  unread: boolean
  /** Alinea's; een array is een genummerde lijst */
  body: (string | string[])[]
  attachment?: Attachment
}

export interface Reply {
  id: string
  messageId: string
  text: string
  sentAt: string
}

/** Eindresultaat van een vak uit een vorig jaar */
export interface FinalResult {
  course: string
  credits: number
  firstAttempt: number
  secondAttempt?: number
  /** Maand van de herkansing, als het vak nog niet geslaagd is */
  resitIn?: string
}

export interface AveragePoint {
  label: string
  /** Kort label voor een smalle grafiek */
  shortLabel: string
  score: number
  /** Tussentijds: telt nog niet als eindcijfer */
  isProvisional?: boolean
}

export interface YearCredits {
  year: number
  total: number
  earned: number
  running: number
}
