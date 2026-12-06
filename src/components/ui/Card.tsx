import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useId } from 'react'
import { screenHref } from '../../hooks/useHashRoute'
import type { ScreenId } from '../../types'

interface CardProps {
  title: string
  subtitle?: string
  /** Link naar het volledige scherm */
  link?: { label: string; to: ScreenId }
  /** Bediening rechts van de titel, bv. een filter */
  controls?: ReactNode
  className?: string
  children: ReactNode
}

export function Card({ title, subtitle, link, controls, className = '', children }: CardProps) {
  const titleId = useId()
  return (
    <section className={`card ${className}`} aria-labelledby={titleId}>
      <div className="card__header">
        <div className="card__titles">
          <h2 id={titleId}>{title}</h2>
          {subtitle && <p className="card__subtitle">{subtitle}</p>}
        </div>
        {link && (
          <a className="card__link" href={screenHref(link.to)}>
            {link.label}
            <ChevronRight aria-hidden="true" />
          </a>
        )}
        {controls}
      </div>
      {children}
    </section>
  )
}
