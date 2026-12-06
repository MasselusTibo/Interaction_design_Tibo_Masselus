import type { LucideIcon } from 'lucide-react'
import { Check, CircleAlert, Clock } from 'lucide-react'
import type { ReactNode } from 'react'

export type BadgeTone = 'info' | 'success' | 'warning' | 'danger'

const ICONS: Record<BadgeTone, LucideIcon> = {
  info: Clock,
  success: Check,
  warning: CircleAlert,
  danger: CircleAlert,
}

/** Status met icoon én tekst, zodat de betekenis niet enkel aan kleur hangt. */
export function StatusBadge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  const Icon = ICONS[tone]
  return (
    <span className={`badge badge--${tone}`}>
      <Icon aria-hidden="true" />
      {children}
    </span>
  )
}
