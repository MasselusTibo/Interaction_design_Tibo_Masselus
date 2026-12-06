import { useEffect, useState } from 'react'
import type { ScreenId } from '../types'
import { withViewTransition } from './withViewTransition'

/** Zelfde volgorde als in de navigatie: bepaalt naar welke kant een scherm schuift. */
const SCREEN_IDS: ScreenId[] = [
  'overzicht',
  'agenda',
  'vakken',
  'deadlines',
  'resultaten',
  'berichten',
  'instellingen',
]

/** Verder in de navigatie schuift naar links, terug naar rechts (zie shell.css). */
const screenTransition = (from: ScreenId, to: ScreenId) =>
  SCREEN_IDS.indexOf(to) > SCREEN_IDS.indexOf(from) ? 'screen-next' : 'screen-previous'

interface Route {
  screen: ScreenId
  /** Onderdeel van een scherm, bv. het bericht in #/berichten/feedback */
  item?: string
}

function parseHash(hash: string, startScreen: ScreenId): Route {
  const [id, item] = hash.replace(/^#\/?/, '').split('/')
  return (SCREEN_IDS as string[]).includes(id) ? { screen: id as ScreenId, item } : { screen: startScreen }
}

export const screenHref = (id: ScreenId, item?: string) => (item ? `#/${id}/${item}` : `#/${id}`)

/**
 * Eenvoudige routing via de URL-hash (#/agenda). Links zijn gewone <a href>,
 * dus terugknop, bladwijzers en "open in nieuw tabblad" werken zonder router-library.
 * Elke wissel van scherm loopt via een view transition. Zonder hash opent de gekozen startpagina.
 */
export function useHashRoute(startScreen: ScreenId) {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash, startScreen))

  useEffect(() => {
    const onHashChange = () => {
      // Enkel routes (#/...) wisselen van scherm; ankers zoals #main (skip-link) niet.
      if (window.location.hash && !window.location.hash.startsWith('#/')) return
      const next = parseHash(window.location.hash, startScreen)
      const messageTransition = next.item ? 'message-open' : 'message-close'
      const kind = next.screen === route.screen ? messageTransition : screenTransition(route.screen, next.screen)
      withViewTransition(() => setRoute(next), kind)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [route.screen, startScreen])

  return route
}
