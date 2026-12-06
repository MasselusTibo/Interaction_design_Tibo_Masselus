import type { LucideIcon } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon
  /** Verplicht: de knop heeft geen zichtbare tekst. */
  label: string
  /** Optioneel aantal (bv. ongelezen meldingen). */
  count?: number
}

export function IconButton({ icon: Icon, label, count, className = '', ...rest }: IconButtonProps) {
  const fullLabel = count ? `${label}, ${count} nieuw` : label
  return (
    <button type="button" className={`icon-button ${className}`} aria-label={fullLabel} {...rest}>
      <Icon aria-hidden="true" />
      {count ? (
        <span className="icon-button__dot" aria-hidden="true">
          {count}
        </span>
      ) : null}
    </button>
  )
}
