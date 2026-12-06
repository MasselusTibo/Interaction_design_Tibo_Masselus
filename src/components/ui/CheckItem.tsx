import type { ReactNode } from 'react'

interface CheckItemProps {
  checked: boolean
  onChange: () => void
  children: ReactNode
}

/** Native checkbox met een vinkje dat zichzelf tekent en tekst die doorstreept wordt. */
export function CheckItem({ checked, onChange, children }: CheckItemProps) {
  return (
    <label className="task">
      <input type="checkbox" className="visually-hidden" checked={checked} onChange={onChange} />
      <svg className="task__box" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="1" width="22" height="22" rx="4" />
        <path d="m6 12.5 4 4 8-9" pathLength="1" />
      </svg>
      <span>
        <span className="task__label">{children}</span>
      </span>
    </label>
  )
}
