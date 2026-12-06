import type { CSSProperties } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface ProgressBarProps {
  /** Uniek in de hele app: onthoudt of deze balk al volgelopen is */
  id: string
  /** Percentage van 0 tot 100 */
  value: number
  label: string
  valueText: string
  tone?: 'brand' | 'success'
}

export function ProgressBar({ id, value, label, valueText, tone = 'brand' }: ProgressBarProps) {
  const reveal = useReveal(id)
  return (
    <div
      className={`progress progress--${tone}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      aria-valuetext={valueText}
      style={{ '--progress': `${value}%` } as CSSProperties}
      {...reveal}
    />
  )
}
