import { ChevronDown } from 'lucide-react'

interface SelectProps<T extends string> {
  label: string
  /** Label enkel voor schermlezers */
  hideLabel?: boolean
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

/** Native <select>; waar mogelijk is ook de keuzelijst gestyled (appearance: base-select). */
export function Select<T extends string>({ label, hideLabel, options, value, onChange }: SelectProps<T>) {
  return (
    <label className="select">
      <span className={hideLabel ? 'visually-hidden' : undefined}>{label}</span>
      <span className="select__field">
        <select value={value} onChange={(event) => onChange(event.target.value as T)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="select__icon" aria-hidden="true" />
      </span>
    </label>
  )
}
