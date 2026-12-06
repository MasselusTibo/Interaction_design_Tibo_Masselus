import { useEffect, useRef } from 'react'
import { screens } from '../../data/mockData'
import { MessagesContext, useMessagesState } from '../../hooks/useMessages'
import { useHashRoute } from '../../hooks/useHashRoute'
import { useScreenLoading } from '../../hooks/useScreenLoading'
import { SettingsContext, useSettingsState } from '../../hooks/useSettings'
import { useTheme } from '../../hooks/useTheme'
import { AgendaScreen } from '../../screens/agenda/AgendaScreen'
import { CoursesScreen } from '../../screens/courses/CoursesScreen'
import { DeadlinesScreen } from '../../screens/deadlines/DeadlinesScreen'
import { MessagesScreen } from '../../screens/messages/MessagesScreen'
import { OverviewScreen } from '../../screens/overview/OverviewScreen'
import { ResultsScreen } from '../../screens/results/ResultsScreen'
import { SettingsScreen } from '../../screens/settings/SettingsScreen'
import type { ScreenId, ThemePreference } from '../../types'
import { ScreenSkeleton } from '../skeleton/ScreenSkeleton'
import { AppBar } from './AppBar'
import { BottomNav, MORE_MENU_ID } from './BottomNav'
import { PageHeader } from './PageHeader'
import { Sidebar } from './Sidebar'
import './shell.css'

interface ScreenProps {
  id: ScreenId
  item?: string
  theme: ThemePreference
  onThemeChange: (theme: ThemePreference) => void
}

function Screen({ id, item, theme, onThemeChange }: ScreenProps) {
  switch (id) {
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
    case 'instellingen':
      return <SettingsScreen theme={theme} onThemeChange={onThemeChange} />
  }
}

export function AppShell() {
  const settings = useSettingsState()
  const { screen, item } = useHashRoute(settings.startScreen)
  const isLoading = useScreenLoading(screen)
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
    <SettingsContext value={settings}>
      <MessagesContext value={messages}>
        <div className="app" data-compact={settings.isCompact || undefined}>
          <a className="skip-link" href="#main">
            Naar de inhoud
          </a>

          <Sidebar current={screen} theme={theme} onThemeChange={setTheme} />
          <AppBar />

          <main id="main" className="app__main" tabIndex={-1}>
            <PageHeader meta={meta} titleRef={titleRef} isLoading={isLoading} />
            <p className="visually-hidden" role="status">
              {meta.label} {isLoading ? 'wordt geladen…' : 'is geladen'}
            </p>
            <div className="app__screen" key={screen} aria-busy={isLoading}>
              {isLoading ? (
                <ScreenSkeleton id={screen} item={item} />
              ) : (
                <Screen id={screen} item={item} theme={theme} onThemeChange={setTheme} />
              )}
            </div>
          </main>

          <BottomNav current={screen} />
        </div>
      </MessagesContext>
    </SettingsContext>
  )
}
