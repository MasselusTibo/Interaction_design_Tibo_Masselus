import { Target } from 'lucide-react'

interface LogoProps {
  size?: 'md' | 'sm'
}

export function Logo({ size = 'md' }: LogoProps) {
  return (
    <span className={`logo logo--${size}`}>
      <span className="logo__mark" aria-hidden="true">
        <Target />
      </span>
      <span className="logo__name">Studiekompas</span>
    </span>
  )
}
