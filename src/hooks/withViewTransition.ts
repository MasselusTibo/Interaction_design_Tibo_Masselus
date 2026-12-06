import { flushSync } from 'react-dom'

/** Bepaalt in CSS (:root[data-transition]) welke elementen apart animeren. */
type TransitionKind =
  | 'screen-next'
  | 'screen-previous'
  | 'loaded'
  | 'filter'
  | 'theme'
  | 'agenda-next'
  | 'agenda-previous'
  | 'agenda-view'
  | 'message-open'
  | 'message-close'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let latest: ViewTransition | null = null

/**
 * Voert een React state-update uit binnen een view transition (als de browser dat ondersteunt
 * en de gebruiker geen reduced motion vraagt). flushSync zorgt dat React de DOM meteen bijwerkt,
 * zodat de browser de "na"-snapshot correct kan nemen.
 */
export function withViewTransition(update: () => void, kind: TransitionKind) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }

  const root = document.documentElement
  root.dataset.transition = kind
  // Een nieuw scherm begint bovenaan; hiermee blijft het oude scherm in de overgang staan waar je was
  root.style.setProperty('--scroll-before', `${window.scrollY}px`)

  const transition = document.startViewTransition(() => {
    flushSync(update)
  })
  latest = transition

  // Een overgang kan afgebroken worden (bv. tabblad verborgen); de update gebeurt dan toch.
  transition.ready.catch(() => {})
  transition.finished.finally(() => {
    if (latest === transition) delete root.dataset.transition
  })
}
