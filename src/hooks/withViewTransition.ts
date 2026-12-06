import { flushSync } from 'react-dom'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Voert een React state-update uit binnen een view transition (als de browser dat ondersteunt
 * en de gebruiker geen reduced motion vraagt). flushSync zorgt dat React de DOM meteen bijwerkt,
 * zodat de browser de "na"-snapshot correct kan nemen.
 */
export function withViewTransition(update: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }
  const transition = document.startViewTransition(() => {
    flushSync(update)
  })
  // Een overgang kan afgebroken worden (bv. tabblad verborgen); de update gebeurt dan toch.
  transition.ready.catch(() => {})
}
