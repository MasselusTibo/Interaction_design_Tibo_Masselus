import type { ReactNode } from 'react'
import { useId } from 'react'

interface SettingProps {
  label: string
  description: string
}

/** Rij met uitleg links en bediening rechts. De bediening krijgt het id van de uitleg voor aria-describedby. */
export function Setting({ label, description, children }: SettingProps & { children: (describedBy: string) => ReactNode }) {
  const descriptionId = useId()
  return (
    <div className="setting">
      <div className="setting__text">
        <h3>{label}</h3>
        <p id={descriptionId}>{description}</p>
      </div>
      {children(descriptionId)}
    </div>
  )
}

interface SwitchSettingProps extends SettingProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

/** Native checkbox met role="switch". De tekst is het label, dus je kan op de hele rij klikken. */
export function SwitchSetting({ label, description, checked, onChange }: SwitchSettingProps) {
  const id = useId()
  return (
    <label className="setting setting--switch">
      <span className="setting__text">
        <span id={`${id}-label`} className="setting__label">
          {label}
        </span>
        <span id={`${id}-uitleg`}>{description}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        className="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-uitleg`}
      />
    </label>
  )
}
