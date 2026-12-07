import { useEffect, useState } from 'react'
import type { ScreenId } from '../types'
import { withViewTransition } from './withViewTransition'

const LOADING_MS = 1000

export function useScreenLoading(screen: ScreenId) {
  const [loadedScreen, setLoadedScreen] = useState<ScreenId | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => withViewTransition(() => setLoadedScreen(screen), 'loaded'), LOADING_MS)
    return () => {
      clearTimeout(timer)
      setLoadedScreen(null)
    }
  }, [screen])

  return loadedScreen !== screen
}
