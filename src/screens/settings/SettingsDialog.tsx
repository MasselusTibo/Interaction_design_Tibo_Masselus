import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton } from '../../components/ui/IconButton'

interface SettingsDialogProps {
  id: string
  title: string
  onClose?: () => void
  children: ReactNode
}

/** Native <dialog>, geopend met command/commandfor. Bij het sluiten worden de velden terug op hun beginwaarde gezet. */
export function SettingsDialog({ id, title, onClose, children }: SettingsDialogProps) {
  const titleId = `${id}-titel`
  return (
    <dialog
      id={id}
      className="dialog"
      aria-labelledby={titleId}
      closedby="any"
      onClose={(event) => {
        event.currentTarget.querySelector('form')?.reset()
        onClose?.()
      }}
    >
      <div className="dialog__header">
        <h2 id={titleId}>{title}</h2>
        <IconButton icon={X} label="Sluiten" command="close" commandfor={id} />
      </div>
      {children}
    </dialog>
  )
}
