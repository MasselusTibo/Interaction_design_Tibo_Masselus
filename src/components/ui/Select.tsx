import { ChevronDown } from 'lucide-react'

interface SelectProps<T extends string> {
  label: string
  /** Label enkel voor schermlezers */
  hideLabel?: boolean
  options: { value: T; label: string; disabled?: boolean }[]
  value: T
  onChange: (value: T) => void
  /** Id van de uitleg bij het veld */
  describedBy?: string
}

/** Native <select>; waar mogelijk is ook de keuzelijst gestyled (appearance: base-select). */
export function Select<T extends string>({ label, hideLabel, options, value, onChange, describedBy }: SelectProps<T>) {
  return (
    <label className="select">
      <span className={hideLabel ? 'visually-hidden' : undefined}>{label}</span>
      <span className="select__field">
        <select
          value={value}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value as T)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="select__icon" aria-hidden="true" />
      </span>
    </label>
  )
}
