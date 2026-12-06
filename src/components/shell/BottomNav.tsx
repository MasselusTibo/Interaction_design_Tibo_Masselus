import { Menu } from 'lucide-react'
import { screens } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { useMessages } from '../../hooks/useMessages'
import type { ScreenId } from '../../types'
import { bottomNav, moreNav } from './navItems'

export const MORE_MENU_ID = 'more-menu'

interface BottomNavProps {
  current: ScreenId
}

/**
 * Navigatie op mobiel. "Meer" opent een native popover (popovertarget): openen, sluiten met
 * Escape en klikken buiten het menu werken zonder JavaScript.
 */
export function BottomNav({ current }: BottomNavProps) {
  const { unread } = useMessages()
  const moreIsCurrent = moreNav.some((item) => item.id === current)

  return (
    <nav className="bottom-nav" aria-label="Hoofdnavigatie">
      <ul role="list">
        {bottomNav.map(({ id, icon: Icon }) => (
          <li key={id}>
            <a className="bottom-nav__item" href={screenHref(id)} aria-current={id === current ? 'page' : undefined}>
              <span className="bottom-nav__pill" aria-hidden="true">
                <Icon />
              </span>
              <span>{screens[id].label}</span>
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            className="bottom-nav__item"
            popoverTarget={MORE_MENU_ID}
            data-active={moreIsCurrent || undefined}
          >
            <span className="bottom-nav__pill" aria-hidden="true">
              <Menu />
            </span>
            <span>Meer</span>
          </button>
        </li>
      </ul>

      <div id={MORE_MENU_ID} popover="auto" className="more-menu">
        <ul role="list">
          {moreNav.map(({ id, icon: Icon }) => (
            <li key={id}>
              <a className="more-menu__link" href={screenHref(id)} aria-current={id === current ? 'page' : undefined}>
                <Icon aria-hidden="true" />
                <span>{screens[id].label}</span>
                {id === 'berichten' && unread.length > 0 && (
                  <span className="nav-link__count">
                    {unread.length}
                    <span className="visually-hidden"> ongelezen</span>
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
