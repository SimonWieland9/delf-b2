import { useEffect, useRef, useState } from 'react'
import { spaced, t } from '../i18n'
import { getAsk } from '../lib/ai'
import { correctionPrompt, criteria, mistakeTypes, parseCorrection, totalPoints, type Correction } from '../lib/correction'

interface RequestProps {
  task: string
  text: string
  onCorrected: (correction: Correction) => void
}

/** Holt die Korrektur direkt oder über Kopieren und Einfügen in der Claude-App. */
export function CorrectionRequest({ task, text, onCorrected }: RequestProps) {
  const ask = getAsk()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [answer, setAnswer] = useState('')
  const [copied, setCopied] = useState(false)
  const controller = useRef<AbortController | null>(null)
  useEffect(() => () => controller.current?.abort(), [])

  function accept(raw: string) {
    try {
      onCorrected(parseCorrection(raw, text))
    } catch (cause) {
      setError(t('{message} Dein Text ist gespeichert, versuche es noch einmal.', { message: (cause as Error).message }))
    }
  }

  async function request() {
    if (!ask) return
    controller.current = new AbortController()
    setBusy(true)
    setError('')
    try {
      accept(await ask(correctionPrompt(task, text), controller.current.signal))
    } catch {
      if (!controller.current.signal.aborted) setError(t('Die Korrektur ist gerade nicht erreichbar. Dein Text ist gespeichert.'))
    } finally {
      setBusy(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(correctionPrompt(task, text))
      setCopied(true)
    } catch {
      setError(t('Kopieren ist in diesem Browser nicht erlaubt.'))
    }
  }

  return (
    <section className="panel">
      {ask ? (
        <button className="primary" type="button" disabled={busy} onClick={() => void request()}>
          {busy ? t('Claude liest deinen Text …') : t('Korrigieren lassen')}
        </button>
      ) : (
        <>
          <h3>{t('Korrektur mit der Claude-App')}</h3>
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
          <button className="primary" type="button" disabled={!answer.trim()} onClick={() => accept(answer)}>
            {t('Korrektur übernehmen')}
          </button>
        </>
      )}
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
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
