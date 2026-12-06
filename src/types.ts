export type ScreenId =
  | 'overzicht'
  | 'agenda'
  | 'vakken'
  | 'deadlines'
  | 'resultaten'
  | 'berichten'
  | 'instellingen'

export type ThemePreference = 'light' | 'dark' | 'system'

export interface Student {
  firstName: string
  lastName: string
  initials: string
  program: string
}

export interface ScreenMeta {
  id: ScreenId
  label: string
  /** Paginatitel (h1). */
  title: string
  /** Tekst boven de paginatitel (context van het scherm). */
  eyebrow: string
}
