import type { FormEvent } from 'react'
import { useState } from 'react'
import { Avatar } from '../../components/ui/Avatar'
import { Card } from '../../components/ui/Card'
import { student } from '../../data/mockData'
import { useSettings } from '../../hooks/useSettings'
import { initialsOf } from '../../utils/format'
import { focusOnOpen } from './focusOnOpen'
import { SettingsDialog } from './SettingsDialog'

const DIALOG_ID = 'profiel-bewerken'

/** Minstens één teken dat geen spatie is */
const NOT_BLANK = '.*\\S.*'

export function ProfileCard() {
  const { profile, updateSettings } = useSettings()
  const { firstName, lastName, email } = profile
  const [isSaved, setIsSaved] = useState(false)

  // method="dialog" sluit het venster zelf, en enkel als alle velden geldig zijn
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.currentTarget)
    const read = (name: string) => String(data.get(name)).trim()
    updateSettings({ profile: { firstName: read('firstName'), lastName: read('lastName'), email: read('email') } })
    setIsSaved(true)
  }

  return (
    <Card title="Profiel">
      <div className="profile-card">
        <Avatar initials={initialsOf(firstName, lastName)} size="l" />
        <div className="profile-card__text">
          <p className="profile-card__name">
            {firstName} {lastName}
          </p>
          <p>{email}</p>
          <p className="profile-card__track">{student.track}</p>
        </div>
        <button
          type="button"
          className="button"
          command="show-modal"
          commandfor={DIALOG_ID}
          onClick={() => setIsSaved(false)}
        >
          Profiel bewerken
        </button>
      </div>
      <p className="visually-hidden" role="status">
        {isSaved && 'Profiel bewaard'}
      </p>

      <SettingsDialog id={DIALOG_ID} title="Profiel bewerken">
        <form method="dialog" className="dialog-form" onSubmit={handleSubmit}>
          <label className="field">
            Voornaam
            <input
              ref={focusOnOpen}
              name="firstName"
              defaultValue={firstName}
              required
              pattern={NOT_BLANK}
              autoComplete="given-name"
            />
          </label>
          <label className="field">
            Achternaam
            <input name="lastName" defaultValue={lastName} required pattern={NOT_BLANK} autoComplete="family-name" />
          </label>
          <label className="field">
            E-mailadres
            <input name="email" type="email" defaultValue={email} required autoComplete="email" />
          </label>
          <div className="dialog-form__actions">
            <button type="submit" className="button button--primary">
              Bewaar
            </button>
            <button type="button" className="button" command="close" commandfor={DIALOG_ID}>
              Annuleer
            </button>
          </div>
        </form>
      </SettingsDialog>
    </Card>
  )
}
