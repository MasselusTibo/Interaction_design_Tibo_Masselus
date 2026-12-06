import type { CSSProperties } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface CountUpProps {
  /** Uniek in de hele app: onthoudt of dit cijfer al opgeteld is */
  id: string
  /** Tekst die met een getal begint, bv. "14,2 / 20". Enkel dat eerste getal telt op. */
  children: string
}

/** Een getal dat vanaf 0 optelt zodra het in beeld komt. Het tellen zelf gebeurt in CSS (reveal.css). */
export function CountUp({ id, children }: CountUpProps) {
  const reveal = useReveal(id)
  const match = /^(\d+)(?:,(\d))?(.*)$/.exec(children)
  if (!match) return children

  const [, whole, decimal, rest] = match
  return (
    <>
      <span
        className="count-up"
        data-decimal={decimal ? true : undefined}
        // CSS telt enkel gehele getallen: 14,2 wordt 142 tienden
        style={{ '--count-to': Number(whole + (decimal ?? '')) } as CSSProperties}
        {...reveal}
      >
        {decimal ? `${whole},${decimal}` : whole}
      </span>
      {rest}
    </>
  )
}
