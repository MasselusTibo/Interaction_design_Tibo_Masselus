import { Bell } from 'lucide-react'
import { screenHref } from '../../hooks/useHashRoute'
import { useSettings } from '../../hooks/useSettings'
import { initialsOf } from '../../utils/format'
import { Avatar } from '../ui/Avatar'
import { IconButton } from '../ui/IconButton'
import { Logo } from '../ui/Logo'

/** Bovenbalk op mobiel (vervangt de sidebar). */
export function AppBar() {
  const { firstName, lastName } = useSettings().profile
  return (
    <header className="app-bar">
      <a className="app-bar__logo" href={screenHref('overzicht')} aria-label="Studiekompas, naar overzicht">
        <Logo size="sm" />
      </a>
      <IconButton icon={Bell} label="Meldingen" />
      <Avatar initials={initialsOf(firstName, lastName)} size="l" label={`${firstName} ${lastName}`} />
    </header>
  )
}
