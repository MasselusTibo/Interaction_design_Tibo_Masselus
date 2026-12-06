import { useEffect, useState } from 'react'
import type { ScreenId } from '../types'
import { withViewTransition } from './withViewTransition'

const SCREEN_IDS: ScreenId[] = [
  'overzicht',
  'agenda',
  'vakken',
  'deadlines',
  'resultaten',
  'berichten',
  'instellingen',
]

function parseHash(hash: string): ScreenId {
  const id = hash.replace(/^#\/?/, '')
  return (SCREEN_IDS as string[]).includes(id) ? (id as ScreenId) : 'overzicht'
}

export const screenHref = (id: ScreenId) => `#/${id}`

/**
 * Eenvoudige routing via de URL-hash (#/agenda). Links zijn gewone <a href>,
 * dus terugknop, bladwijzers en "open in nieuw tabblad" werken zonder router-library.
 * Elke wissel van scherm loopt via een view transition.
 */
export function useHashRoute() {
  const [screen, setScreen] = useState<ScreenId>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onHashChange = () => {
      // Enkel routes (#/...) wisselen van scherm; ankers zoals #main (skip-link) niet.
      if (window.location.hash && !window.location.hash.startsWith('#/')) return
      const next = parseHash(window.location.hash)
      withViewTransition(() => setScreen(next), 'screen')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return screen
}
