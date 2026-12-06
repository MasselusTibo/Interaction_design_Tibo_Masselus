import { Bell } from 'lucide-react'
import { student } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { Avatar } from '../ui/Avatar'
import { IconButton } from '../ui/IconButton'
import { Logo } from '../ui/Logo'

/** Bovenbalk op mobiel (vervangt de sidebar). */
export function AppBar() {
  return (
    <header className="app-bar">
      <a className="app-bar__logo" href={screenHref('overzicht')} aria-label="Studiekompas, naar overzicht">
        <Logo size="sm" />
      </a>
      <IconButton icon={Bell} label="Meldingen" />
      <Avatar initials={student.initials} size="l" label={`${student.firstName} ${student.lastName}`} />
    </header>
  )
}
