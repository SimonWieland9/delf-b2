import { useEffect, useRef, useState } from 'react'
import { spaced, t } from '../i18n'
import { CorrectionError, useAsk, type Submission } from '../lib/ai'
import { criteria, mistakeTypes, totalPoints, type Correction } from '../lib/correction'
import { setSettings, useStore } from '../lib/store'
import { useSync } from '../lib/sync'

interface RequestProps {
  prompt: string
  /** Übernimmt die Antwort. Wirft, wenn sie nicht zu lesen ist. */
  onAnswer: (answer: string) => void
  /** Text, den die Seite selbst korrigieren lassen kann */
  direct?: Submission
}

/** Holt die Korrektur direkt oder über Kopieren und Einfügen in der Claude-App. */
export function CorrectionRequest({ prompt, onAnswer, direct }: RequestProps) {
  const ask = useAsk()
  const sync = useSync()
  const { settings } = useStore()
  const allowed = !!settings?.aiConsent
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [failed, setFailed] = useState(false)
  const [answer, setAnswer] = useState('')
  const [copied, setCopied] = useState(false)
  const controller = useRef<AbortController | null>(null)
  useEffect(() => () => controller.current?.abort(), [])

  function accept(raw: string) {
    try {
      onAnswer(raw)
    } catch (cause) {
      setError(t('{message} Dein Text ist gespeichert, versuche es noch einmal.', { message: (cause as Error).message }))
    }
  }

  async function request() {
    if (!ask || !direct) return
    const { signal } = (controller.current = new AbortController())
    setBusy(true)
    setError('')
    try {
      const raw = await ask(direct, signal)
      if (!signal.aborted) accept(raw)
    } catch (cause) {
      if (signal.aborted) return
      setError(`${cause instanceof CorrectionError ? cause.message : t('Die Korrektur ist gerade nicht erreichbar.')} ${t('Dein Text ist gespeichert.')}`)
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
    } catch {
      setError(t('Kopieren ist in diesem Browser nicht erlaubt.'))
    }
  }

  const steps = (
    <>
      <ol>
        <li>
          <button type="button" onClick={() => void copy()}>
            {copied ? t('Kopiert') : t('Text mit Auftrag kopieren')}
          </button>
        </li>
        <li>
          {t('In einem neuen Chat auf')}{' '}
          <a href="https://claude.ai/new" target="_blank" rel="noreferrer">
            claude.ai
          </a>{' '}
          {t('einfügen und absenden.')}
        </li>
        <li>
          <label>
            {t('Die ganze Antwort hier einfügen:')}
            <textarea rows={4} value={answer} onChange={(event) => setAnswer(event.target.value)} />
          </label>
        </li>
      </ol>
      <button className={direct && ask ? '' : 'primary'} type="button" disabled={!answer.trim()} onClick={() => accept(answer)}>
        {t('Korrektur übernehmen')}
      </button>
    </>
  )

  return (
    <section className="panel">
      {direct && ask ? (
        <>
          {!allowed && (
            <>
              <h3>{t('Darf eine KI deinen Text korrigieren?')}</h3>
              <p>
                {t(
                  'Dafür gehen dein Text und die Aufgabe an den Dienst Groq in den USA, ohne dein Konto und deine E-Mail-Adresse. Groq darf sie nicht zum Trainieren verwenden. Schreib nichts Vertrauliches und unterschreibe mit einem erfundenen Namen.',
                )}
              </p>
              <p>
                {t('Das ist freiwillig. Du kannst es jederzeit unter «Datenschutz» ausschalten.')} <a href="#/datenschutz">{t('Mehr dazu')}</a>
              </p>
            </>
          )}
          <button
            className="primary"
            type="button"
            disabled={busy}
            onClick={() => {
              if (!allowed) setSettings({ aiConsent: new Date().toISOString() })
              void request()
            }}
          >
            {busy ? t('Dein Text wird korrigiert …') : allowed ? t('Korrigieren lassen') : t('Einverstanden, korrigieren lassen')}
          </button>
          <p className="hint" aria-live="polite">
            {busy
              ? t('Das dauert bis zu einer Minute.')
              : t(
                  'Die KI kann Fehler übersehen oder sich irren. Unterschreibe besser nicht mit deinem echten Namen.',
                )}
          </p>
        </>
      ) : (
        <>
          <h3>{t('Korrektur mit der Claude-App')}</h3>
          {direct && sync === 'signed-out' && (
            <p className="hint">
              {t('Mit einem Konto korrigiert die Seite deinen Text direkt.')} <a href="#/profil">{t('Anmelden')}</a>
            </p>
          )}
          {steps}
        </>
      )}
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      {direct && ask && (
        <details open={failed}>
          <summary>{t('Lieber mit der Claude-App korrigieren')}</summary>
          {steps}
        </details>
      )}
    </section>
  )
}

export function CorrectionView({ correction, showSolutions }: { correction: Correction; showSolutions: boolean }) {
  return (
    <section className="correction">
      <h3>
        {t('{points} von 25 Punkten', { points: totalPoints(correction) })} <small>{t('geschätzt')}</small>
      </h3>
      <ul className="criteria">
        {correction.criteria.map((entry) => (
          <li key={entry.id}>
            <span className="score">{entry.points}</span>
            <div>
              <strong>{t(criteria.find((criterion) => criterion.id === entry.id)!.title)}</strong>
              <p>{spaced(entry.reason)}</p>
            </div>
          </li>
        ))}
      </ul>
      {correction.strength && (
        <p>
          <strong>{t('Gelungen:')}</strong> {spaced(correction.strength)}
        </p>
      )}
      {correction.next && (
        <p>
          <strong>{t('Als Nächstes:')}</strong> {spaced(correction.next)}
        </p>
      )}
      {correction.mistakes.length > 0 && (
        <>
          <h3>{t('Ein Fehler | {n} Fehler', { n: correction.mistakes.length })}</h3>
          <ul className="mistakes">
            {correction.mistakes.map((mistake, index) => (
              <li key={index}>
                <span lang="fr">
                  {showSolutions ? (
                    <>
                      <del>{spaced(mistake.wrong)}</del> <ins>{spaced(mistake.right)}</ins>
                    </>
                  ) : (
                    <mark>{spaced(mistake.wrong)}</mark>
                  )}
                </span>
                <p>
                  {t(mistakeTypes[mistake.type])}. {spaced(mistake.rule)}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
