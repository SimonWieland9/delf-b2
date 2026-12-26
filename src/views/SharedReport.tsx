import { useEffect, useState } from 'react'
import { locale, t, type Text } from '../i18n'
import { loadSharing, setReportShared, useSharing, useSync } from '../lib/sync'

const shared: Text[] = [
  'Lerntage, Übungen, gemessene Zeit und gesprochene Minuten je Woche',
  'Zahl deiner Karten in Wortschatz und Grammatik und wie viele davon sitzen',
  'Punkte und Prognose je Prüfungsteil, Probeprüfungen, Niveau je Bereich',
  'Dein Ziel und dein Prüfungstermin',
]

const day = (value: string) => new Date(value).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' })

/** Freiwilliger Wochenbericht, siehe report.ts. Braucht ein Konto, weil die Zahlen auf dem Server liegen. */
export function SharedReport() {
  const status = useSync()
  const sharing = useSharing()
  const signedIn = status === 'syncing' || status === 'synced' || status === 'failed'
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (signedIn) void loadSharing()
  }, [signedIn])

  if (!signedIn || sharing === 'loading') return null
  const entry = sharing === 'failed' ? null : sharing

  async function change(on: boolean) {
    setBusy(true)
    setCopied(false)
    setFailed(!(await setReportShared(on)))
    setBusy(false)
  }

  return (
    <section className="panel">
      <h2>{t('Jede Woche einen Bericht für Simon')}</h2>
      <p>
        {t(
          'Simon bekommt einmal pro Woche eine kurze Einschätzung, wie du vorankommst. Claude schreibt sie, eine KI von Anthropic in den USA. Das ist freiwillig, und du kannst es jederzeit ausschalten.',
        )}
      </p>
      <h3>{t('Was geteilt wird')}</h3>
      <ul>
        {shared.map((line) => (
          <li key={line}>{t(line)}</li>
        ))}
      </ul>
      <p>{t('Nicht dabei sind deine Texte, deine Fehler, deine eigenen Wörter, dein Name und deine E-Mail-Adresse.')}</p>
      <label className="switch">
        <input type="checkbox" checked={!!entry} disabled={busy || sharing === 'failed'} onChange={(event) => void change(event.target.checked)} />{' '}
        {t('Meine Zahlen für den Wochenbericht teilen')}
      </label>
      {entry && (
        <>
          <p>{t('Schick diesen Code nur an Simon. Erst damit kann der Bericht beginnen.')}</p>
          <div className="row">
            <code>{entry.code}</code>
            <button
              type="button"
              onClick={() =>
                navigator.clipboard.writeText(entry.code).then(
                  () => setCopied(true),
                  () => setCopied(false),
                )
              }
            >
              {t('Code kopieren')}
            </button>
            {copied && <span role="status">{t('Kopiert.')}</span>}
          </div>
          <p className="hint">
            {entry.gelesen
              ? t('Eingeschaltet seit {date}. Zuletzt abgerufen am {read}.', { date: day(entry.seit), read: day(entry.gelesen) })
              : t('Eingeschaltet seit {date}. Noch nie abgerufen.', { date: day(entry.seit) })}
          </p>
        </>
      )}
      {(failed || sharing === 'failed') && (
        <p className="notice" role="alert">
          {t('Das ist gerade nicht möglich. Es wurde nichts verändert.')}
        </p>
      )}
    </section>
  )
}
