import type { CSSProperties } from 'react'

interface ProgressBarProps {
  /** Percentage van 0 tot 100 */
  value: number
  label: string
  valueText: string
  tone?: 'brand' | 'success'
}

export function ProgressBar({ value, label, valueText, tone = 'brand' }: ProgressBarProps) {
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
    />
  )
}
