import { Check } from 'lucide-react'

const YEARS = [1, 2, 3]

interface YearChipsProps {
  value: number[]
  onChange: (years: number[]) => void
}

/** Zelfde chips als ChipGroup, maar met checkboxes: je kan meerdere jaren kiezen. */
export function YearChips({ value, onChange }: YearChipsProps) {
  return (
    <fieldset className="chip-group">
      <legend className="visually-hidden">Vakken tonen uit</legend>
      {YEARS.map((year) => (
        <label key={year} className="chip">
          <input
            type="checkbox"
            className="visually-hidden"
            checked={value.includes(year)}
            onChange={(event) =>
              onChange(event.target.checked ? [...value, year] : value.filter((item) => item !== year))
            }
          />
          <Check className="chip__check" aria-hidden="true" />
          Jaar {year}
        </label>
      ))}
    </fieldset>
  )
}
