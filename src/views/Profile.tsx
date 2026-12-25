import { useEffect, useState } from 'react'
import { locale, t } from '../i18n'
import { getOwner } from '../lib/account'
import { lastBackup } from '../lib/backup'
import { dayKey } from '../lib/journey'
import { mergeStates } from '../lib/merge'
import { getState, parseState, update, useStore } from '../lib/store'
import { useSync } from '../lib/sync'
import { Avatar } from '../scenes/Avatar'
import { Account } from './Account'
import { Offline } from './Offline'
import { GoalPanel } from './Goal'
import { CardSettings, Reminders } from './Reminders'
import { download } from './ui'
import { UserRound } from 'lucide-react'

/** Knopf zum Profil, auf jeder Seite sichtbar. Der Punkt zeigt, ob der Lernstand im Konto gesichert ist. */
export function ProfileLink({ current }: { current: boolean }) {
  const { avatar } = useStore()
  const status = useSync()
  const signedIn = status === 'syncing' || status === 'synced' || status === 'failed'
  const name = avatar?.name || getOwner()?.email.split('@')[0]
  const state = signedIn ? t('Angemeldet') : t('Anmelden')
  return (
    <a
      className="profile-link"
      href="#/profil"
      aria-label={name ? `${name} ${state}, ${t('Profil')}` : `${t('Profil')} ${state}`}
      aria-current={current ? 'page' : undefined}
    >
      <span className={`face ${status}`}>{avatar ? <Avatar view="face" className="still" /> : <UserRound aria-hidden="true" />}</span>
      <span className="profile-name">
        <strong>{name || t('Profil')}</strong>
        <small>{state}</small>
      </span>
    </a>
  )
}

function Backup() {
  const [message, setMessage] = useState('')
  const [backup, setBackup] = useState('')
  useEffect(() => void lastBackup().then((found) => found && setBackup(found.day)), [])

  const exportState = () => download(`delf-b2-${dayKey(new Date())}.json`, 'application/json', JSON.stringify(getState()))

  async function importState(file: File | undefined) {
    if (!file) return
    try {
      const loaded = parseState(await file.text())
      update((current) => mergeStates(current, loaded))
      setMessage(t('Lernstand geladen.'))
    } catch {
      setMessage(t('Diese Datei enthält keinen lesbaren Lernstand.'))
    }
  }

  return (
    <section className="panel">
      <h2>{t('Lernstand sichern')}</h2>
      <p>{t('Speichere ab und zu eine Datei als Sicherung. Beim Laden kommt ihr Inhalt zum Lernstand auf diesem Gerät dazu.')}</p>
      <div className="row">
        <button type="button" onClick={exportState}>
          {t('Datei speichern')}
        </button>
        <label className="button">
          {t('Datei laden')}
          <input
            className="hidden"
            type="file"
            accept="application/json"
            onChange={(event) => {
              void importState(event.target.files?.[0])
              event.target.value = ''
            }}
          />
        </label>
      </div>
      {message && <p role="status">{message}</p>}
      {backup && (
        <p className="hint">
          {t('Zusätzlich legt die Seite jeden Lerntag eine Kopie auf diesem Gerät ab, zuletzt am {date}.', {
            date: new Date(`${backup}T12:00`).toLocaleDateString(locale(), { day: 'numeric', month: 'long' }),
          })}
        </p>
      )}
    </section>
  )
}

export function Profile() {
  return (
    <>
      <h1>{t('Profil')}</h1>
      <div className="board even">
        <div>
          <Account />
          <GoalPanel />
          <Reminders />
        </div>
        <div>
          <section className="panel">
            <h2>{t('So funktioniert die Seite')}</h2>
            <p>{t('Der Rundgang zeigt dir in wenigen Minuten, was du wo findest und wie du damit lernst.')}</p>
            <a className="button" href="#/rundgang">
              {t('Rundgang ansehen')}
            </a>
          </section>
          <CardSettings />
          <Offline />
          <Backup />
        </div>
      </div>
      <p className="hint credits">
        <a href="#/datenschutz">{t('Datenschutz: was gespeichert wird und wer es sieht')}</a>
      </p>
      <p className="hint">
        {t('Stimmen:')} <a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro</a> {t('(Apache 2.0) und')}{' '}
        <a href="https://huggingface.co/rhasspy/piper-voices">{t('Piper, Stimme UPMC')}</a> (
        <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de">CC BY-SA 4.0</a>
        {t('), Wörter und Debattenfragen:')} <a href="https://huggingface.co/Supertone/supertonic-3">Supertonic</a> {t('(OpenRAIL-M). Wortliste:')}{' '}
        <a href="https://grammalecte.net">Grammalecte</a> {t('(MPL 2.0). Alle Aufgaben sind eigens geschrieben und keine offiziellen Prüfungsaufgaben.')}
      </p>
    </>
  )
}
