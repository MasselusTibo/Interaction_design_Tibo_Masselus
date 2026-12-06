import { Card } from '../../components/ui/Card'
import { ChipGroup } from '../../components/ui/ChipGroup'
import { Select } from '../../components/ui/Select'
import { courses, screens } from '../../data/mockData'
import { screenHref } from '../../hooks/useHashRoute'
import { useSettings } from '../../hooks/useSettings'
import { withViewTransition } from '../../hooks/withViewTransition'
import type { NotificationId, ThemePreference } from '../../types'
import { pluralize } from '../../utils/format'
import { AccountCard } from './AccountCard'
import { ProfileCard } from './ProfileCard'
import { Setting, SwitchSetting } from './Setting'
import { YearChips } from './YearChips'
import './settings.css'

const THEMES: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Licht' },
  { value: 'dark', label: 'Donker' },
  { value: 'system', label: 'Systeem' },
]

const LANGUAGES = [
  { value: 'nl', label: 'Nederlands' },
  { value: 'en', label: 'English (nog niet)', disabled: true },
]

const START_SCREENS = Object.values(screens)
  .filter((screen) => screen.id !== 'instellingen')
  .map((screen) => ({ value: screen.id, label: screen.label }))

const WEEKLY_GOALS = [10, 12, 15, 20, 25].map((hours) => ({ value: String(hours), label: `${hours} uur per week` }))

const NOTIFICATIONS: { id: NotificationId; label: string; description: string }[] = [
  { id: 'deadlines', label: 'Herinnering voor deadlines', description: '24 uur en 2 uur op voorhand.' },
  { id: 'messages', label: 'Nieuwe berichten', description: 'Van docenten en de administratie.' },
  { id: 'schedule', label: 'Wijzigingen in het lesrooster', description: 'Verplaatste of geannuleerde lessen.' },
  { id: 'weekly', label: 'Weekoverzicht op maandag', description: 'Een samenvatting van je week per e-mail.' },
]

const resits = courses.filter((course) => course.isResit).length

interface SettingsScreenProps {
  theme: ThemePreference
  onThemeChange: (theme: ThemePreference) => void
}

/** Elke wijziging geldt meteen en wordt bewaard, dus er is geen knop "Opslaan". */
export function SettingsScreen({ theme, onThemeChange }: SettingsScreenProps) {
  const { isCompact, startScreen, notifications, weeklyGoal, years, updateSettings } = useSettings()

  return (
    <div className="settings">
      <div className="settings__column">
        <ProfileCard />

        <Card title="Weergave" className="settings__card">
          <Setting label="Thema" description="Volgt standaard de instelling van je toestel.">
            {() => <ChipGroup legend="Thema" options={THEMES} value={theme} onChange={onThemeChange} />}
          </Setting>
          <SwitchSetting
            label="Compacte weergave"
            description="Minder witruimte, meer rijen per scherm."
            checked={isCompact}
            onChange={(next) => withViewTransition(() => updateSettings({ isCompact: next }), 'theme')}
          />
          <Setting label="Taal" description="Taal van de app en de datums.">
            {(describedBy) => (
              <Select label="Taal" hideLabel options={LANGUAGES} value="nl" onChange={() => {}} describedBy={describedBy} />
            )}
          </Setting>
          <Setting label="Startpagina" description="Wat je ziet als je de app opent.">
            {(describedBy) => (
              <Select
                label="Startpagina"
                hideLabel
                options={START_SCREENS}
                value={startScreen}
                onChange={(next) => updateSettings({ startScreen: next })}
                describedBy={describedBy}
              />
            )}
          </Setting>
        </Card>

        <Card title="Meldingen" className="settings__card">
          {NOTIFICATIONS.map(({ id, label, description }) => (
            <SwitchSetting
              key={id}
              label={label}
              description={description}
              checked={notifications.includes(id)}
              onChange={(next) =>
                updateSettings({
                  notifications: next ? [...notifications, id] : notifications.filter((item) => item !== id),
                })
              }
            />
          ))}
        </Card>

        <Card title="Studie" className="settings__card">
          <Setting label="Weekdoel studietijd" description="Wordt gebruikt in de grafiek Studietijd.">
            {(describedBy) => (
              <Select
                label="Weekdoel studietijd"
                hideLabel
                options={WEEKLY_GOALS}
                value={String(weeklyGoal)}
                onChange={(next) => updateSettings({ weeklyGoal: Number(next) })}
                describedBy={describedBy}
              />
            )}
          </Setting>
          <Setting label="Vakken tonen uit" description="Kies welke jaren je in je overzicht ziet.">
            {() => <YearChips value={years} onChange={(next) => updateSettings({ years: next })} />}
          </Setting>
        </Card>
      </div>

      <div className="settings__column">
        <Card title="Jouw traject" className="track-card">
          <p>
            Je volgt {pluralize(courses.length - resits, 'vak', 'vakken')} uit jaar 2 en{' '}
            {pluralize(resits, 'herkansing', 'herkansingen')} uit jaar 1. Het overzicht toont standaard vakken uit beide
            jaren.
          </p>
          <a className="button" href={screenHref('vakken')}>
            Traject bekijken
          </a>
        </Card>
        <AccountCard />
      </div>
    </div>
  )
}
