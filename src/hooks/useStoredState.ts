import { useEffect, useState } from 'react'

/** useState die zijn waarde bewaart in localStorage, zodat ze een herlaad overleeft. */
export function useStoredState<T>(key: string, initialValue: T, isValid: (value: unknown) => value is T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      if (isValid(stored)) return stored
    } catch {
      // Geen of ongeldige opslag: start met de beginwaarde.
    }
    return initialValue
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Opslag geblokkeerd: de app werkt verder zonder te bewaren.
    }
  }, [key, value])

  return [value, setValue] as const
}
