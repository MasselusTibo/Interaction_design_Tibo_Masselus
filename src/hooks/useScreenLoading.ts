import { useEffect, useState } from 'react'
import type { ScreenId } from '../types'
import { withViewTransition } from './withViewTransition'

/** Nagebootste wachttijd. De mock data is er meteen; met een echte API zou hier een fetch() staan. */
const LOADING_MS = 2000

/**
 * Doet alsof de data van een scherm eerst opgehaald moet worden, telkens als je het scherm opent.
 * Binnen een scherm (bv. een ander bericht openen) wordt er niet opnieuw geladen.
 */
export function useScreenLoading(screen: ScreenId) {
  const [loadedScreen, setLoadedScreen] = useState<ScreenId | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => withViewTransition(() => setLoadedScreen(screen), 'loaded'), LOADING_MS)
    // Weg van het scherm: stop met laden (zoals je een fetch() zou afbreken) en vergeet de data
    return () => {
      clearTimeout(timer)
      setLoadedScreen(null)
    }
  }, [screen])

  return loadedScreen !== screen
}
