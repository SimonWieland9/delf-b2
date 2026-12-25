import { useState } from 'react'
import { spaced, t } from '../i18n'
import { mistakeTypes, parseSpeechCorrection, speechPrompt, type SpeechCorrection } from '../lib/correction'
import { isMan } from '../lib/forms'
import { addErrors } from '../lib/store'
import { checkText } from '../lib/textcheck'
import { useSaved } from '../lib/use'
import { CorrectionRequest } from './CorrectionPanel'

/** Ein erkannter Abschnitt: worauf sie geantwortet hat und was sie gesagt hat. */
export interface Passage {
  slot: string
  question: string
  text: string
}

/** Sammelt, was in einer Übung gesprochen wurde. Übersteht ein Neuladen und bleibt auf dem Gerät. */
export function usePassages(name: string) {
  const [passages, setPassages, clear] = useSaved<Passage[]>(`gesagt-${name}`, [])
  return {
    passages,
    clear,
    reset: () => setPassages([]),
    /** Verbindung zu einer Aufnahme */
    at: (slot: string, question: string): SpeechSlot => ({
      text: passages.find((entry) => entry.slot === slot)?.text ?? '',
      onText: (text) =>
        setPassages((current) =>
          current.some((entry) => entry.slot === slot)
            ? current.map((entry) => (entry.slot === slot ? { ...entry, text } : entry))
            : [...current, { slot, question, text }],
        ),
    }),
  }
}

export interface SpeechSlot {
  text: string
  onText: (text: string) => void
}

export function TranscriptField({ slot }: { slot: SpeechSlot }) {
  return (
    <label className="transcript-field">
      <strong>{t('Das hat der Browser verstanden')}</strong>
      <textarea rows={5} lang="fr" autoCorrect="off" spellCheck={false} value={slot.text} onChange={(event) => slot.onText(event.target.value)} />
      <span className="hint">{t('Hat er sich verhört? Bessere nur das aus, deine eigenen Fehler lass stehen. Korrigiert wird am Schluss der Übung.')}</span>
    </label>
  )
}

/** Korrektur von allem, was in einer Übung erkannt wurde. `mixed`: Einige Antworten können getippt sein. Zeigt nichts, wenn nichts erkannt wurde. */
export function SpeechReview({ task, passages, mixed }: { task: string; passages: Passage[]; mixed?: boolean }) {
  const [correction, setCorrection] = useState<SpeechCorrection | null>(null)
  const [solved, setSolved] = useState(false)
  const spoken = passages.filter((entry) => entry.text.trim())
  if (spoken.length === 0) return null
  // Fehlende Apostrophe und Doppelungen stammen von der Erkennung oder vom freien Sprechen. Gleiches steht nur einmal da.
  const findings = spoken
    .flatMap((entry) => checkText(entry.text).findings)
    .filter((finding) => !/Apostroph|doppelt/.test(finding.hint))
    .filter((finding, index, all) => all.findIndex((other) => other.text.toLowerCase() === finding.text.toLowerCase()) === index)
  return (
    <section>
      <h2>{mixed ? t('Deine Antworten') : t('Was du gesagt hast')}</h2>
      <p>{mixed ? t('Eine Lernhilfe, keine Note. Hast du gesprochen, kann sich der Browser verhört haben.') : t('Eine Lernhilfe, keine Note: Der Browser verhört sich manchmal oder glättet Fehler. Über deine Aussprache sagt der Text nichts.')}</p>
      <details open={spoken.length < 3}>
        <summary>{t('Dein Text')}</summary>
        {spoken.map((entry) => (
          <div key={entry.slot} className="heard" lang="fr">
            {entry.question && <p className="meta">{entry.question}</p>}
            <p>{spaced(entry.text)}</p>
          </div>
        ))}
      </details>
      {findings.length > 0 && (
        <>
          <h3>{t('Sofort aufgefallen')}</h3>
          <ul className="findings">
            {findings.map((finding, index) => (
              <li key={index}>
                <strong lang="fr">{finding.text}</strong>: {t(finding.hint)}
              </li>
            ))}
          </ul>
        </>
      )}
      {correction ? (
        <>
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
          {correction.mistakes.length === 0 ? (
            <p>{t('Keine Fehler gefunden.')}</p>
          ) : (
            <>
              <h3>{t('Ein Fehler | {n} Fehler', { n: correction.mistakes.length })}</h3>
              <ul className="mistakes">
                {correction.mistakes.map((mistake, index) => (
                  <li key={index}>
                    <span lang="fr">
                      {solved ? (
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
              {solved ? (
                <p className="hint">{t('Die Fehler stehen jetzt in deinem Fehlerheft und kommen als Karten wieder.')}</p>
              ) : (
                <>
                  <p>{t('Sag jeden Satz zuerst selbst laut und richtig, dann schau nach.')}</p>
                  <button className="primary" type="button" onClick={() => setSolved(true)}>
                    {t('Lösungen zeigen')}
                  </button>
                </>
              )}
            </>
          )}
        </>
      ) : (
        <CorrectionRequest
          prompt={speechPrompt(task, spoken, isMan())}
          onAnswer={(answer) => {
            const result = parseSpeechCorrection(answer, spoken.map((entry) => entry.text).join('\n'))
            addErrors(result.mistakes.map(({ wrong, right, rule }) => ({ source: 'speaking' as const, wrong, right, rule })))
            setCorrection(result)
          }}
        />
      )}
    </section>
  )
}
