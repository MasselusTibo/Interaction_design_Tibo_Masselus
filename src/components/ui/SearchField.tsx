import { Search } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

interface SearchFieldProps {
  placeholder?: string
  className?: string
}

/**
 * Zoekveld met sneltoets "/" (zoals GitHub en Gmail). De sneltoets werkt niet
 * terwijl je in een ander veld typt.
 */
export function SearchField({ placeholder = 'Zoek vak, taak of bericht…', className = '' }: SearchFieldProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      const typing = target.closest('input, textarea, select, [contenteditable="true"]')
      if (event.key === '/' && !typing) {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div role="search" className={`search-field ${className}`}>
      <label htmlFor={id} className="visually-hidden">
        Zoeken
      </label>
      <Search className="search-field__icon" aria-hidden="true" />
      <input ref={inputRef} id={id} type="search" placeholder={placeholder} autoComplete="off" />
      <kbd className="search-field__key" aria-hidden="true">
        /
      </kbd>
    </div>
  )
}
