import type { ScreenMeta } from '../types'

/** Tijdelijke inhoud tot het scherm zelf gebouwd is. */
export function ScreenPlaceholder({ meta }: { meta: ScreenMeta }) {
  return (
    <section className="card placeholder" aria-labelledby={`${meta.id}-placeholder`}>
      <h2 id={`${meta.id}-placeholder`}>{meta.label}</h2>
      <p>De inhoud van dit scherm wordt in een volgende stap gebouwd.</p>
    </section>
  )
}
