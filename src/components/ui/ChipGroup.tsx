import { Check } from 'lucide-react'
import { useId } from 'react'

interface ChipOption<T extends string> {
  value: T
  label: string
  count?: number
}

interface ChipGroupProps<T extends string> {
  /** Naam van de groep voor schermlezers */
  legend: string
  options: ChipOption<T>[]
  value: T
  onChange: (value: T) => void
}

/** Keuze uit enkele opties: native radio buttons, dus pijltjestoetsen werken vanzelf. */
export function ChipGroup<T extends string>({ legend, options, value, onChange }: ChipGroupProps<T>) {
  const name = useId()
  return (
    <fieldset className="chip-group">
      <legend className="visually-hidden">{legend}</legend>
      {options.map((option) => (
        <label key={option.value} className="chip">
          <input
            type="radio"
            className="visually-hidden"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          <Check className="chip__check" aria-hidden="true" />
          {option.label}
          {option.count !== undefined && <span className="chip__count">{option.count}</span>}
        </label>
      ))}
    </fieldset>
  )
}
