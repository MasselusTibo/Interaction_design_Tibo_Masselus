interface AvatarProps {
  initials: string
  /** S 32 · M 40 · L 48 · XL 56 (zelfde maten als in Figma) */
  size?: 's' | 'm' | 'l' | 'xl'
  /** Tekst voor schermlezers; laat leeg als de naam al naast de avatar staat. */
  label?: string
}

export function Avatar({ initials, size = 'm', label }: AvatarProps) {
  return (
    <span className={`avatar avatar--${size}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {initials}
    </span>
  )
}
