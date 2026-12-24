import { useState } from 'react'
import { t } from '../i18n'
import { getOwner } from '../lib/account'
import { hasGuestState, signIn, signOut, syncNow, useSync } from '../lib/sync'

/** Fragt nach, wenn beim Abmelden noch etwas nicht hochgeladen ist. */
function SignOut() {
  const [state, setState] = useState<'idle' | 'busy' | 'unsynced' | 'full'>('idle')
  const leave = async (force: boolean) => {
    setState('busy')
    setState((await signOut(force)) ?? 'busy')
  }
  if (state === 'unsynced') {
    return (
      <div className="notice" role="alert">
        <p>{t('Dein letzter Stand ist noch nicht hochgeladen. Er bleibt auf diesem Gerät und wird abgeglichen, sobald du dich hier wieder anmeldest.')}</p>
        <div className="row">
          <button type="button" onClick={() => void leave(true)}>
            {t('Trotzdem abmelden')}
          </button>
          <button type="button" className="primary" onClick={() => setState('idle')}>
            {t('Angemeldet bleiben')}
          </button>
        </div>
      </div>
    )
  }
  return (
    <>
      <button type="button" disabled={state === 'busy'} onClick={() => void leave(false)}>
        {state === 'busy' ? t('Einen Moment …') : t('Abmelden')}
      </button>
      {state === 'full' && (
        <p className="notice" role="alert">
          {t('Der Speicher des Browsers ist voll. Es wurde nichts verändert.')}
        </p>
      )}
    </>
  )
}

function SignIn({ expired }: { expired: string }) {
  const [email, setEmail] = useState(expired)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [asking, setAsking] = useState(false)

  async function enter(carry: boolean) {
    setBusy(true)
    setError('')
    const problem = await signIn(email.trim(), password, carry)
    setError(problem ?? '')
    setBusy(false)
    if (problem) setAsking(false)
  }

  if (asking) {
    return (
      <div role="group" aria-label={t('Wem gehört dieser Lernstand?')}>
        <h3>{t('Wem gehört dieser Lernstand?')}</h3>
        <p>{t('Auf diesem Gerät wurde schon ohne Anmeldung gelernt. Hast du das gelernt?')}</p>
        <div className="row">
          <button type="button" className="primary" disabled={busy} onClick={() => void enter(true)}>
            {t('Ja, in mein Konto übernehmen')}
          </button>
          <button type="button" disabled={busy} onClick={() => void enter(false)}>
            {t('Nein, getrennt lassen')}
          </button>
        </div>
        <p className="hint">{t('Getrennt heisst: Er bleibt unverändert auf dem Gerät und ist nach dem Abmelden wieder da.')}</p>
      </div>
    )
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (hasGuestState()) setAsking(true)
        else void enter(true)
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
          {busy ? t('Einen Moment …') : t('Anmelden')}
        </button>
      </div>
    </form>
  )
}

export function Account() {
  const status = useSync()
  const owner = getOwner()

  if (status === 'off') return owner && <p className="hint">{t('Angemeldet als {email}', { email: owner.email })}</p>
  if (status === 'signed-out') {
    return (
      <section className="panel">
        <h2>{owner ? t('Bitte neu anmelden') : t('Anmelden')}</h2>
        <p>
          {owner
            ? t('Die Anmeldung von {email} ist abgelaufen. Der Lernstand auf diesem Gerät ist noch da.', { email: owner.email })
            : t('Melde dich auf beiden Geräten an, dann ist dein Lernstand überall gleich.')}
        </p>
        <SignIn expired={owner?.email ?? ''} />
        {owner && <SignOut />}
      </section>
    )
  }
  return (
    <section className="panel">
      <h2>{t('Dein Konto')}</h2>
      <p>
        {t('Angemeldet als')} <strong className="email">{owner?.email}</strong>
      </p>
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
        <SignOut />
      </div>
      <p className="hint">{t('Nach dem Abmelden ist die Seite leer, damit sich jemand anderes anmelden kann. Bei deiner nächsten Anmeldung ist alles wieder da.')}</p>
    </section>
  )
}
