import { useCallback, useEffect, useState } from 'react'

/** waiting: nog niet in beeld · playing: de animatie loopt · done: gewone stand, zonder animatie */
type RevealState = 'waiting' | 'playing' | 'done'

/** Ruim langer dan de langste animatie (de lijngrafiek) */
const PLAY_MS = 2000

/** Wat al in beeld kwam. Staat buiten React, dus het blijft bewaard tot de pagina herladen wordt. */
const seen = new Set<string>()

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Laat een animatie pas starten als het element voor de helft in beeld is, en maar één keer.
 * Deze hook zet enkel data-reveal op het element; de animatie zelf staat in CSS (reveal.css).
 */
export function useReveal(id: string) {
  const [state, setState] = useState<RevealState>(() => (seen.has(id) || prefersReducedMotion() ? 'done' : 'waiting'))

  const ref = useCallback(
    (element: Element | null) => {
      if (!element) return
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return
          observer.disconnect()
          seen.add(id)
          setState((current) => (current === 'waiting' ? 'playing' : current))
        },
        { threshold: 0.5 },
      )
      observer.observe(element)
      return () => observer.disconnect()
    },
    [id],
  )

  // Na de animatie naar 'done': anders speelt ze opnieuw als een venster sluit en weer opent
  useEffect(() => {
    if (state !== 'playing') return
    const timer = setTimeout(() => setState('done'), PLAY_MS)
    return () => clearTimeout(timer)
  }, [state])

  return { ref, 'data-reveal': state }
}
