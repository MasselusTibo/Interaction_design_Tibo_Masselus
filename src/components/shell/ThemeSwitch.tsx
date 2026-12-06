import type { LucideIcon } from 'lucide-react'
import { Monitor, Moon, Sun } from 'lucide-react'
import type { ThemePreference } from '../../types'

const OPTIONS: { value: ThemePreference; label: string; icon: LucideIcon }[] = [
  { value: 'light', label: 'Licht', icon: Sun },
  { value: 'dark', label: 'Donker', icon: Moon },
  { value: 'system', label: 'Systeem', icon: Monitor },
]

interface ThemeSwitchProps {
  value: ThemePreference
  onChange: (value: ThemePreference) => void
  name?: string
}

/**
 * Native radio buttons in een fieldset: toetsenbord (pijltjes) en schermlezers werken
 * zonder extra JavaScript. De geselecteerde stijl komt uit CSS (:has(:checked)).
 */
export function ThemeSwitch({ value, onChange, name = 'theme' }: ThemeSwitchProps) {
  return (
    <fieldset className="theme-switch">
      <legend className="visually-hidden">Thema</legend>
      {OPTIONS.map(({ value: optionValue, label, icon: Icon }) => (
        <label key={optionValue} className="theme-switch__option">
          <input
            type="radio"
            name={name}
            value={optionValue}
            checked={value === optionValue}
            onChange={() => onChange(optionValue)}
            className="visually-hidden"
          />
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  )
}
