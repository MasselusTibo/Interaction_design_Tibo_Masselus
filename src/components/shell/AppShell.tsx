import { useEffect, useRef } from 'react'
import { screens } from '../../data/mockData'
import { MessagesContext, useMessagesState } from '../../hooks/useMessages'
import { useHashRoute } from '../../hooks/useHashRoute'
import { useTheme } from '../../hooks/useTheme'
import { AgendaScreen } from '../../screens/agenda/AgendaScreen'
import { CoursesScreen } from '../../screens/courses/CoursesScreen'
import { DeadlinesScreen } from '../../screens/deadlines/DeadlinesScreen'
import { MessagesScreen } from '../../screens/messages/MessagesScreen'
import { OverviewScreen } from '../../screens/overview/OverviewScreen'
import { ResultsScreen } from '../../screens/results/ResultsScreen'
import { ScreenPlaceholder } from '../../screens/ScreenPlaceholder'
import type { ScreenMeta } from '../../types'
import { AppBar } from './AppBar'
import { BottomNav, MORE_MENU_ID } from './BottomNav'
import { PageHeader } from './PageHeader'
import { Sidebar } from './Sidebar'
import './shell.css'

function Screen({ meta, item }: { meta: ScreenMeta; item?: string }) {
  switch (meta.id) {
    case 'overzicht':
      return <OverviewScreen />
    case 'agenda':
      return <AgendaScreen />
    case 'vakken':
      return <CoursesScreen />
    case 'deadlines':
      return <DeadlinesScreen />
    case 'resultaten':
      return <ResultsScreen />
    case 'berichten':
      return <MessagesScreen openId={item} />
    default:
      return <ScreenPlaceholder meta={meta} />
  }
}

export function AppShell() {
  const { screen, item } = useHashRoute()
  const messages = useMessagesState()
  const [theme, setTheme] = useTheme()
  // Het aantal ongelezen berichten verandert terwijl je de app gebruikt
  const meta =
    screen === 'berichten'
      ? { ...screens.berichten, eyebrow: messages.unread.length > 0 ? `${messages.unread.length} ongelezen` : 'Alles gelezen' }
      : screens[screen]
  const titleRef = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    document.title = `${meta.label} · Studiekompas`

    // Focus naar de titel van het nieuwe scherm (niet bij de eerste keer laden)
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    titleRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [screen, meta.label])

  // "Meer"-menu sluiten na navigatie
  useEffect(() => {
    const more = document.getElementById(MORE_MENU_ID)
    if (more?.matches(':popover-open')) more.hidePopover()
  }, [screen, item])

  return (
    <MessagesContext value={messages}>
      <div className="app">
        <a className="skip-link" href="#main">
          Naar de inhoud
        </a>

        <Sidebar current={screen} theme={theme} onThemeChange={setTheme} />
        <AppBar />

        <main id="main" className="app__main" tabIndex={-1}>
          <PageHeader meta={meta} titleRef={titleRef} />
          <div className="app__screen" key={screen}>
            <Screen meta={meta} item={item} />
          </div>
        </main>

        <BottomNav current={screen} />
      </div>
    </MessagesContext>
  )
}
