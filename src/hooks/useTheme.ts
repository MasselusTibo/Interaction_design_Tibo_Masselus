import { useLayoutEffect, useState } from 'react'
import type { ThemePreference } from '../types'
import { withViewTransition } from './withViewTransition'

const STORAGE_KEY = 'studiekompas-theme'

function readStoredTheme(): ThemePreference {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (value === 'light' || value === 'dark' || value === 'system') return value
  } catch {
    // localStorage kan geblokkeerd zijn (private mode): val terug op systeem.
  }
  return 'system'
}

/**
 * Thema-voorkeur van de gebruiker. 'system' verwijdert data-theme, zodat
 * `color-scheme: light dark` de instelling van het besturingssysteem volgt.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<ThemePreference>(readStoredTheme)

  // Layout effect: data-theme moet gezet zijn vóór de view transition de "na"-snapshot neemt.
  useLayoutEffect(() => {
    const root = document.documentElement
    if (theme === 'system') delete root.dataset.theme
    else root.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // niet kritisch
    }
  }, [theme])

  const setTheme = (next: ThemePreference) => withViewTransition(() => setThemeState(next), 'theme')

  return [theme, setTheme] as const
}
