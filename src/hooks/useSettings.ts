import { createContext, use } from 'react'
import { initialSettings } from '../data/mockData'
import type { Settings } from '../types'
import { useStoredState } from './useStoredState'

/** Elk veld moet er zijn met het juiste type; anders starten we opnieuw met de beginwaarden. */
const isSettings = (value: unknown): value is Settings =>
  typeof value === 'object' &&
  value !== null &&
  Object.entries(initialSettings).every(([key, initial]) => {
    const stored = (value as Record<string, unknown>)[key]
    return typeof stored === typeof initial && stored !== null && Array.isArray(stored) === Array.isArray(initial)
  })

/** Instellingen, bewaard in localStorage. Wordt één keer gebruikt, in AppShell. */
export function useSettingsState() {
  const [settings, setSettings] = useStoredState('studiekompas-settings', initialSettings, isSettings)
  return {
    ...settings,
    updateSettings: (changes: Partial<Settings>) => setSettings((current) => ({ ...current, ...changes })),
  }
}

export const SettingsContext = createContext<ReturnType<typeof useSettingsState> | null>(null)

export function useSettings() {
  const value = use(SettingsContext)
  if (!value) throw new Error('useSettings hoort binnen SettingsContext')
  return value
}
