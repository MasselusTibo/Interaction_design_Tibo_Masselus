import { useEffect, useRef } from 'react'
import { screens } from '../../data/mockData'
import { useHashRoute } from '../../hooks/useHashRoute'
import { useTheme } from '../../hooks/useTheme'
import { AgendaScreen } from '../../screens/agenda/AgendaScreen'
import { CoursesScreen } from '../../screens/courses/CoursesScreen'
import { DeadlinesScreen } from '../../screens/deadlines/DeadlinesScreen'
import { OverviewScreen } from '../../screens/overview/OverviewScreen'
import { ScreenPlaceholder } from '../../screens/ScreenPlaceholder'
import type { ScreenMeta } from '../../types'
import { AppBar } from './AppBar'
import { BottomNav, MORE_MENU_ID } from './BottomNav'
import { PageHeader } from './PageHeader'
import { Sidebar } from './Sidebar'
import './shell.css'

function Screen({ meta }: { meta: ScreenMeta }) {
  switch (meta.id) {
    case 'overzicht':
      return <OverviewScreen />
    case 'agenda':
      return <AgendaScreen />
    case 'vakken':
      return <CoursesScreen />
    case 'deadlines':
      return <DeadlinesScreen />
    default:
      return <ScreenPlaceholder meta={meta} />
  }
}

export function AppShell() {
  const screen = useHashRoute()
  const [theme, setTheme] = useTheme()
  const meta = screens[screen]
  const titleRef = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    document.title = `${meta.label} · Studiekompas`

    // "Meer"-menu sluiten na navigatie
    const more = document.getElementById(MORE_MENU_ID)
    if (more?.matches(':popover-open')) more.hidePopover()

    // Focus naar de titel van het nieuwe scherm (niet bij de eerste keer laden)
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    titleRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [screen, meta.label])

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Naar de inhoud
      </a>

      <Sidebar current={screen} theme={theme} onThemeChange={setTheme} />
      <AppBar />

      <main id="main" className="app__main" tabIndex={-1}>
        <PageHeader meta={meta} titleRef={titleRef} />
        <div className="app__screen" key={screen}>
          <Screen meta={meta} />
        </div>
      </main>

      <BottomNav current={screen} />
    </div>
  )
}
