import { useState } from 'react'
import { t } from '../i18n'
import { signIn, signOut, syncNow, useSync } from '../lib/sync'

export function Account() {
  const status = useSync()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (status === 'off') return null
  if (status !== 'signed-out') {
    return (
      <section className="panel">
        <h2>{t('Abgleich zwischen Handy und Laptop')}</h2>
        <p role="status">
          {status === 'syncing' && t('Wird abgeglichen …')}
          {status === 'synced' && t('Alles ist gespeichert.')}
          {status === 'failed' && t('Der Abgleich hat nicht geklappt. Dein Lernstand ist auf diesem Gerät gespeichert.')}
        </p>
        <div className="row">
          {status === 'failed' && (
            <button type="button" onClick={() => void syncNow()}>
              {t('Noch einmal versuchen')}
            </button>
          )}
          <button type="button" onClick={() => void signOut()}>
            {t('Abmelden')}
          </button>
        </div>
      </section>
    )
  }
  return (
    <section className="panel">
      <h2>{t('Auf Handy und Laptop lernen')}</h2>
      <p>{t('Melde dich auf beiden Geräten an, dann ist dein Lernstand überall gleich.')}</p>
      <form
        onSubmit={async (event) => {
          event.preventDefault()
          setBusy(true)
          setError('')
          setError((await signIn(email.trim(), password)) ?? '')
          setBusy(false)
        }}
      >
        <label>
          {t('E-Mail')}
          <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          {t('Passwort')}
          <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
        <div className="row">
          <button className="primary" disabled={busy}>
            {t('Anmelden')}
          </button>
        </div>
      </form>
    </section>
  )
}
