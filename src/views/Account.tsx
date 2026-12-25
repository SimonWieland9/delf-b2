import { useState } from 'react'
import { t } from '../i18n'
import { getOwner } from '../lib/account'
import {
  changePassword,
  deleteAccount,
  endMailLink,
  hasGuestState,
  minPassword,
  requestPassword,
  signIn,
  signOut,
  signUp,
  syncNow,
  useMailLink,
  useSync,
} from '../lib/sync'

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

/** Schickt den Link für ein neues Passwort. */
function Forgotten({ known, onBack }: { known: string; onBack: () => void }) {
  const [email, setEmail] = useState(known)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)

  async function send() {
    setBusy(true)
    const problem = await requestPassword(email.trim())
    setBusy(false)
    setError(problem ?? '')
    setSent(!problem)
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void send()
      }}
    >
      <h3>{t('Passwort vergessen')}</h3>
      {sent ? (
        <p role="status">
          {t('Gibt es ein Konto mit {email}, bekommst du gleich eine Mail. Über den Link darin setzt du ein neues Passwort. Schau auch im Spam nach.', {
            email: email.trim(),
          })}
        </p>
      ) : (
        <>
          <p>{t('Wir schicken dir einen Link, mit dem du ein neues Passwort setzt.')}</p>
          <label>
            {t('E-Mail')}
            <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
        </>
      )}
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <div className="row">
        {!sent && (
          <button className="primary" disabled={busy}>
            {busy ? t('Einen Moment …') : t('Link schicken')}
          </button>
        )}
        <button type="button" className="quiet" onClick={onBack}>
          {t('Zurück zur Anmeldung')}
        </button>
      </div>
    </form>
  )
}

function NewPassword({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function save() {
    setBusy(true)
    const problem = await changePassword(password)
    setBusy(false)
    setError(problem ?? '')
    if (!problem) onDone()
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      {/* Damit der Passwortspeicher weiss, zu welchem Konto das neue Passwort gehört. */}
      <input className="hidden" type="email" autoComplete="username" readOnly tabIndex={-1} aria-hidden="true" value={getOwner()?.email ?? ''} />
      <label>
        {t('Neues Passwort')}
        <input
          type={visible ? 'text' : 'password'}
          autoComplete="new-password"
          autoCapitalize="none"
          spellCheck={false}
          minLength={minPassword}
          aria-describedby="new-password-hint"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      <p className="hint" id="new-password-hint">
        {t('Mindestens {n} Zeichen.', { n: minPassword })}
      </p>
      <label className="switch">
        <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} /> {t('Passwort anzeigen')}
      </label>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <button className="primary" disabled={busy}>
        {busy ? t('Einen Moment …') : t('Passwort speichern')}
      </button>
    </form>
  )
}

function DeleteAccount() {
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function remove() {
    setBusy(true)
    setError((await deleteAccount()) ?? '')
    setBusy(false)
  }

  return (
    <>
      <h3>{t('Konto löschen')}</h3>
      <p>{t('Löscht dein Konto, deinen Lernstand und deine Texte, auf dem Server und auf diesem Gerät. Das lässt sich nicht rückgängig machen.')}</p>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      {asking ? (
        <div className="row" role="group" aria-label={t('Wirklich alles löschen?')}>
          <strong>{t('Wirklich alles löschen?')}</strong>
          <button type="button" disabled={busy} onClick={() => void remove()}>
            {busy ? t('Einen Moment …') : t('Ja, endgültig löschen')}
          </button>
          <button type="button" className="primary" disabled={busy} onClick={() => setAsking(false)}>
            {t('Konto behalten')}
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setAsking(true)}>
          {t('Konto löschen …')}
        </button>
      )}
    </>
  )
}

/** Anmelden oder, mit `create`, ein neues Konto erstellen. */
function SignIn({ expired, create, onSwitch }: { expired: string; create: boolean; onSwitch?: () => void }) {
  const [email, setEmail] = useState(expired)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [asking, setAsking] = useState(false)
  const [visible, setVisible] = useState(false)
  const [sent, setSent] = useState(false)
  const [forgotten, setForgotten] = useState(false)

  async function enter(carry: boolean) {
    setBusy(true)
    setError('')
    const result = create ? await signUp(email.trim(), password, carry) : { problem: await signIn(email.trim(), password, carry) }
    setBusy(false)
    if ('confirm' in result) return setSent(true)
    setError(result.problem ?? '')
    if (result.problem) setAsking(false)
  }

  if (sent) {
    return (
      <div role="status">
        <h3>{t('Fast geschafft')}</h3>
        <p>{t('Wir haben eine Mail an {email} geschickt. Öffne den Link darin auf diesem Gerät, dann bist du angemeldet. Schau auch im Spam nach.', { email: email.trim() })}</p>
      </div>
    )
  }

  if (forgotten) return <Forgotten known={email} onBack={() => setForgotten(false)} />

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
        <input
          type={visible ? 'text' : 'password'}
          autoComplete={create ? 'new-password' : 'current-password'}
          autoCapitalize="none"
          spellCheck={false}
          minLength={create ? minPassword : undefined}
          aria-describedby={create ? 'password-hint' : undefined}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      {create && (
        <p className="hint" id="password-hint">
          {t('Mindestens {n} Zeichen.', { n: minPassword })}
        </p>
      )}
      <label className="switch">
        <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} /> {t('Passwort anzeigen')}
      </label>
      {create && (
        <p className="hint">
          {t('Dein Lernstand und deine Texte werden dann beim Dienst Supabase gespeichert.')} <a href="#/datenschutz">{t('Datenschutz')}</a>
        </p>
      )}
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <div className="row">
        <button className="primary" disabled={busy}>
          {busy ? t('Einen Moment …') : create ? t('Konto erstellen') : t('Anmelden')}
        </button>
        {onSwitch && (
          <button
            type="button"
            className="quiet"
            disabled={busy}
            onClick={() => {
              setError('')
              onSwitch()
            }}
          >
            {create ? t('Ich habe schon ein Konto') : t('Neu hier? Konto erstellen')}
          </button>
        )}
        {!create && (
          <button type="button" className="quiet" disabled={busy} onClick={() => setForgotten(true)}>
            {t('Passwort vergessen?')}
          </button>
        )}
      </div>
    </form>
  )
}

/** `newcomer`: beim ersten Besuch steht das Erstellen eines Kontos zuerst. */
export function Account({ newcomer = false }: { newcomer?: boolean }) {
  const status = useSync()
  const owner = getOwner()
  const link = useMailLink()
  const [create, setCreate] = useState(newcomer)
  const [changed, setChanged] = useState(false)

  if (status === 'off') return owner && <p className="hint">{t('Angemeldet als {email}', { email: owner.email })}</p>
  if (status === 'signed-out') {
    return (
      <section className="panel">
        <h2>{owner ? t('Bitte neu anmelden') : create ? t('Konto erstellen') : t('Anmelden')}</h2>
        <p>
          {owner
            ? t('Die Anmeldung von {email} ist abgelaufen. Der Lernstand auf diesem Gerät ist noch da.', { email: owner.email })
            : create
              ? t('Mit einem eigenen Konto ist dein Lernstand gesichert und auf Handy und Laptop gleich.')
              : t('Melde dich auf beiden Geräten an, dann ist dein Lernstand überall gleich.')}
        </p>
        {link === 'expired' && (
          <p className="notice" role="alert">
            {t('Der Link aus der Mail ist abgelaufen oder wurde schon benutzt. Melde dich an oder lass dir unter «Passwort vergessen?» einen neuen schicken.')}
          </p>
        )}
        <SignIn expired={owner?.email ?? ''} create={create && !owner} onSwitch={owner ? undefined : () => setCreate(!create)} />
        {owner && <SignOut />}
      </section>
    )
  }
  if (link === 'new-password') {
    return (
      <section className="panel">
        <h2>{t('Neues Passwort setzen')}</h2>
        <p>{t('Für das Konto {email}. Danach lernst du weiter, wo du aufgehört hast.', { email: owner?.email ?? '' })}</p>
        <NewPassword onDone={() => setChanged(true)} />
        <button type="button" className="quiet" onClick={endMailLink}>
          {t('Altes Passwort behalten')}
        </button>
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
      {changed && <p role="status">{t('Dein neues Passwort gilt ab sofort.')}</p>}
      <details>
        <summary>{t('Passwort ändern oder Konto löschen')}</summary>
        {!changed && <NewPassword onDone={() => setChanged(true)} />}
        <DeleteAccount />
      </details>
    </section>
  )
}
