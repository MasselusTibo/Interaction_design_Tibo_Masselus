import { ChevronRight, Download } from 'lucide-react'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { downloadCalendar, downloadStoredData, signOut } from './exportData'
import { focusOnOpen } from './focusOnOpen'
import { SettingsDialog } from './SettingsDialog'

const PASSWORD_ID = 'wachtwoord-wijzigen'
const SIGN_OUT_ID = 'afmelden'
const MIN_LENGTH = 8

/** Beide velden moeten gelijk zijn; de browser toont de melding zoals bij elk ander ongeldig veld. */
function checkRepeat(event: FormEvent<HTMLFormElement>) {
  const next = event.currentTarget.elements.namedItem('next') as HTMLInputElement
  const repeat = event.currentTarget.elements.namedItem('repeat') as HTMLInputElement
  repeat.setCustomValidity(repeat.value && repeat.value !== next.value ? 'De wachtwoorden zijn niet gelijk.' : '')
}

function PasswordDialog() {
  const [isDone, setIsDone] = useState(false)

  return (
    <SettingsDialog id={PASSWORD_ID} title="Wachtwoord wijzigen" onClose={() => setIsDone(false)}>
      <form
        className="dialog-form"
        onInput={checkRepeat}
        onSubmit={(event) => {
          event.preventDefault()
          event.currentTarget.reset()
          setIsDone(true)
        }}
      >
        <label className="field">
          Huidig wachtwoord
          <input ref={focusOnOpen} name="current" type="password" required autoComplete="current-password" />
        </label>
        <label className="field">
          Nieuw wachtwoord (minstens {MIN_LENGTH} tekens)
          <input name="next" type="password" required minLength={MIN_LENGTH} autoComplete="new-password" />
        </label>
        <label className="field">
          Herhaal nieuw wachtwoord
          <input name="repeat" type="password" required autoComplete="new-password" />
        </label>
        <div className="dialog-form__actions">
          <button type="submit" className="button button--primary">
            Wijzig
          </button>
          <button type="button" className="button" command="close" commandfor={PASSWORD_ID}>
            {isDone ? 'Sluit' : 'Annuleer'}
          </button>
        </div>
        <p role="status">
          {isDone && 'Alles klopt. Dit is een demo zonder server, dus je wachtwoord is niet echt gewijzigd.'}
        </p>
      </form>
    </SettingsDialog>
  )
}

export function AccountCard() {
  return (
    <Card title="Account">
      <ul role="list" className="account-list">
        <li>
          <button type="button" command="show-modal" commandfor={PASSWORD_ID}>
            Wachtwoord wijzigen
            <ChevronRight aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" onClick={downloadCalendar}>
            Agenda downloaden (iCal)
            <Download aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" onClick={downloadStoredData}>
            Gegevens downloaden
            <Download aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" className="account-list__sign-out" command="show-modal" commandfor={SIGN_OUT_ID}>
            Afmelden
          </button>
        </li>
      </ul>

      <PasswordDialog />
      <SettingsDialog id={SIGN_OUT_ID} title="Afmelden?">
        <p>
          Alles wat in deze browser bewaard is, wordt gewist: je instellingen, weekdoelen, afgevinkte stappen en
          antwoorden. Dit kan je niet ongedaan maken.
        </p>
        <div className="dialog-form__actions">
          <button type="button" className="button button--danger" onClick={signOut}>
            Wis en meld af
          </button>
          <button type="button" className="button" command="close" commandfor={SIGN_OUT_ID}>
            Annuleer
          </button>
        </div>
      </SettingsDialog>
    </Card>
  )
}
