import { screens } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { useMessages } from '../../hooks/useMessages'
import type { ScreenId, ThemePreference } from '../../types'
import { Logo } from '../ui/Logo'
import type { NavItem } from './navItems'
import { primaryNav, settingsNav } from './navItems'
import { ThemeSwitch } from './ThemeSwitch'

interface SidebarProps {
  current: ScreenId
  theme: ThemePreference
  onThemeChange: (theme: ThemePreference) => void
}

function NavLink({ item, current }: { item: NavItem; current: ScreenId }) {
  const { id, icon: Icon } = item
  const isCurrent = id === current
  const { unread } = useMessages()
  const count = id === 'berichten' ? unread.length : 0
  return (
    <a className="nav-link" href={screenHref(id)} aria-current={isCurrent ? 'page' : undefined}>
      <Icon aria-hidden="true" />
      <span className="nav-link__label">{screens[id].label}</span>
      {count > 0 && (
        <span className="nav-link__count">
          {count}
          <span className="visually-hidden"> ongelezen</span>
        </span>
      )}
    </a>
  )
}

export function Sidebar({ current, theme, onThemeChange }: SidebarProps) {
  return (
    <aside className="sidebar">
      <a className="sidebar__logo" href={screenHref('overzicht')} aria-label="Studiekompas, naar overzicht">
        <Logo />
      </a>

      <nav className="sidebar__nav" aria-label="Hoofdnavigatie">
        <ul role="list">
          {primaryNav.map((item) => (
            <li key={item.id}>
              <NavLink item={item} current={current} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <NavLink item={settingsNav} current={current} />
        <ThemeSwitch value={theme} onChange={onThemeChange} name="theme-sidebar" />
      </div>
    </aside>
  )
}
