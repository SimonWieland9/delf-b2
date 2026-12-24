import { useEffect, useRef, useState } from 'react'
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
      setError(`${(cause as Error).message} Dein Text ist gespeichert, versuche es noch einmal.`)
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
      if (!controller.current.signal.aborted) setError('Die Korrektur ist gerade nicht erreichbar. Dein Text ist gespeichert.')
    } finally {
      setBusy(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(correctionPrompt(task, text))
      setCopied(true)
    } catch {
      setError('Kopieren ist in diesem Browser nicht erlaubt.')
    }
  }

  return (
    <section className="panel">
      {ask ? (
        <button className="primary" type="button" disabled={busy} onClick={() => void request()}>
          {busy ? 'Claude liest deinen Text …' : 'Korrigieren lassen'}
        </button>
      ) : (
        <>
          <h3>Korrektur mit der Claude-App</h3>
          <ol>
            <li>
              <button type="button" onClick={() => void copy()}>
                {copied ? 'Kopiert' : 'Text mit Auftrag kopieren'}
              </button>
            </li>
            <li>
              In einem neuen Chat auf{' '}
              <a href="https://claude.ai/new" target="_blank" rel="noreferrer">
                claude.ai
              </a>{' '}
              einfügen und absenden.
            </li>
            <li>
              <label>
                Die ganze Antwort hier einfügen:
                <textarea rows={4} value={answer} onChange={(event) => setAnswer(event.target.value)} />
              </label>
            </li>
          </ol>
          <button className="primary" type="button" disabled={!answer.trim()} onClick={() => accept(answer)}>
            Korrektur übernehmen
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
        {totalPoints(correction)} von 25 Punkten <small>geschätzt</small>
      </h3>
      <ul className="criteria">
        {correction.criteria.map((entry) => (
          <li key={entry.id}>
            <span className="score">{entry.points}</span>
            <div>
              <strong>{criteria.find((criterion) => criterion.id === entry.id)?.title}</strong>
              <p>{entry.reason}</p>
            </div>
          </li>
        ))}
      </ul>
      {correction.strength && (
        <p>
          <strong>Gelungen:</strong> {correction.strength}
        </p>
      )}
      {correction.next && (
        <p>
          <strong>Als Nächstes:</strong> {correction.next}
        </p>
      )}
      {correction.mistakes.length > 0 && (
        <>
          <h3>{correction.mistakes.length === 1 ? 'Ein Fehler' : `${correction.mistakes.length} Fehler`}</h3>
          <ul className="mistakes">
            {correction.mistakes.map((mistake, index) => (
              <li key={index}>
                <span lang="fr">
                  {showSolutions ? (
                    <>
                      <del>{mistake.wrong}</del> <ins>{mistake.right}</ins>
                    </>
                  ) : (
                    <mark>{mistake.wrong}</mark>
                  )}
                </span>
                <p>
                  {mistakeTypes[mistake.type]}. {mistake.rule}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
