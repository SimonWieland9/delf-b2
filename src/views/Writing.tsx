import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { allWriting } from '../content'
import { writingRubric } from '../content/rubric'
import { modelTexts } from '../content/writing'
import { countWords, criteria, totalPoints, type Correction } from '../lib/correction'
import { addErrors, logResult, setDraft, update, useStore, type Writing } from '../lib/store'
import { checkSpelling, checkText, type Finding } from '../lib/textcheck'
import type { WritingPrompt } from '../lib/types'
import { go } from '../lib/route'
import { useSaved } from '../lib/use'
import { CorrectionRequest, CorrectionView } from './CorrectionPanel'
import { AccentKeys, insertAt } from './Exercises'
import { PhraseHelp } from './Speaking'
import { Back, Countdown } from './ui'

export const typeLabels: Record<WritingPrompt['type'], string> = { 'lettre formelle': 'Formeller Brief', article: 'Artikel', contribution: 'Beitrag im Forum' }

export function Editor({ prompt, onSubmit, withHelp }: { prompt: WritingPrompt; onSubmit: (text: string) => void; withHelp: boolean }) {
  const { drafts } = useStore()
  const field = useRef<HTMLTextAreaElement>(null)
  const text = drafts[prompt.id] ?? ''
  const words = countWords(text)
  const target = prompt.id === 'w-placement' ? 200 : 250
  const change = (value: string) => setDraft(prompt.id, value)
  return (
    <section>
      <p className="task" lang="fr">
        {prompt.task}
      </p>
      {withHelp && (
        <>
          <details>
            <summary>Ideen für den Plan</summary>
            <p lang="fr">{prompt.ideas.join(' · ')}</p>
            <p>Plane zuerst zehn Minuten: Standpunkt, zwei bis drei Argumente mit Beispiel, ein Gegenargument, Schluss.</p>
          </details>
          <PhraseHelp use="writing" />
        </>
      )}
      <textarea
        ref={field}
        className="essay"
        rows={16}
        lang="fr"
        aria-label="Dein Text"
        autoCorrect="off"
        spellCheck={false}
        value={text}
        onChange={(event) => change(event.target.value)}
      />
      <AccentKeys onInsert={(letter) => insertAt(field.current, text, letter, change)} />
      <div className="submit">
        <span className={words >= target ? 'count ok' : 'count'}>
          {words} von {target} Wörtern
        </span>
        <button className="primary" type="button" disabled={words < 20} onClick={() => onSubmit(text)}>
          Text abgeben
        </button>
      </div>
    </section>
  )
}

export function saveWriting(promptId: string, text: string): string {
  const writing: Writing = { id: crypto.randomUUID(), promptId, at: new Date().toISOString(), text }
  update((current) => ({ ...current, writings: [writing, ...current.writings] }))
  setDraft(promptId, '')
  logResult('writing', 1, 1, { kind: 'text', ref: promptId })
  return writing.id
}

const patch = (id: string, change: Partial<Writing>) =>
  update((current) => ({ ...current, writings: current.writings.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)) }))

const mistakesOf = (correction: Correction) => correction.mistakes.map(({ wrong, right, rule }) => ({ source: 'writing' as const, wrong, right, rule }))

// Sofort-Check ---------------------------------------------------------------

function Annotated({ text, findings }: { text: string; findings: Finding[] }) {
  const parts = []
  let position = 0
  findings.forEach((finding, index) => {
    if (finding.start < position) return
    parts.push(
      <Fragment key={index}>
        {text.slice(position, finding.start)}
        <mark>
          {text.slice(finding.start, finding.end)}
          <sup>{index + 1}</sup>
        </mark>
      </Fragment>,
    )
    position = finding.end
  })
  parts.push(text.slice(position))
  return (
    <p className="essay-text" lang="fr">
      {parts}
    </p>
  )
}

/** Findet ohne KI, was sich sicher erkennen lässt: Umfang, Aufbau, Schreibweise und typische Fehler. */
export function QuickCheck({ text }: { text: string }) {
  const result = useMemo(() => checkText(text), [text])
  const [spelling, setSpelling] = useState<Finding[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let current = true
    setFailed(false)
    checkSpelling(text).then(
      (found) => current && setSpelling(found),
      () => current && setFailed(true),
    )
    return () => {
      current = false
    }
  }, [text])
  const findings = [...result.findings, ...(spelling ?? [])]
    .sort((a, b) => a.start - b.start)
    .filter((finding, index, all) => index === 0 || finding.start >= all[index - 1].end)
  return (
    <section>
      <h2>Sofort-Check</h2>
      <Annotated text={text} findings={findings} />
      {findings.length > 0 ? (
        <ol className="findings">
          {findings.map((finding) => (
            <li key={finding.start}>
              <strong lang="fr">{finding.text}</strong>: {finding.hint}
              {finding.suggestion && (
                <>
                  {' '}
                  Vorschlag: <span lang="fr">{finding.suggestion}</span>
                </>
              )}
            </li>
          ))}
        </ol>
      ) : (
        spelling && <p>Keine Schreibfehler und keine der typischen Fallen gefunden. Angleichungen und Zeiten prüft der Sofort-Check nur zum Teil.</p>
      )}
      {failed && <p className="notice">Das Wörterbuch ist gerade nicht erreichbar, die Rechtschreibung wurde nicht geprüft.</p>}
      <ul className="checks">
        <li className={result.words >= 250 ? 'ok' : ''}>
          {result.words} Wörter{result.words < 250 && ', in der Prüfung brauchst du 250'}
        </li>
        <li className={result.paragraphs >= 4 ? 'ok' : ''}>
          {result.paragraphs} {result.paragraphs === 1 ? 'Absatz' : 'Absätze'}
          {result.paragraphs < 4 && ', vier bis fünf machen den Aufbau sichtbar'}
        </li>
        <li className={result.connectors.length >= 6 ? 'ok' : ''}>
          {result.connectors.length} verschiedene Verbindungswörter{result.connectors.length > 0 && ': '}
          <span lang="fr">{result.connectors.join(', ')}</span>
        </li>
        {result.missing.length > 0 && <li>Noch kein Verbindungswort für: {result.missing.join(', ')}</li>}
        {result.repeated.length > 0 && (
          <li>
            Oft wiederholt: <span lang="fr">{result.repeated.map(({ word, count }) => `${word} (${count})`).join(', ')}</span>. Finde für eines davon ein Synonym.
          </li>
        )}
      </ul>
    </section>
  )
}

// Bewertung ------------------------------------------------------------------

function SelfRating({ writing }: { writing: Writing }) {
  const [points, setPoints] = useState<Record<string, number>>(writing.self ?? {})
  const values = [0, 1, 3, 5]
  const complete = criteria.every(({ id }) => id in points)
  const sum = Object.values(points).reduce((total, value) => total + value, 0)
  return (
    <details open={!writing.self && !writing.correction}>
      <summary>{writing.self ? `Einschätzung nach Kriterien: ${sum} von 25` : 'Nach den Prüfungskriterien einschätzen'}</summary>
      <p>Lies deinen Text einmal pro Kriterium. Sei streng: Im Zweifel gilt die tiefere Stufe. Noch besser schätzt ihn jemand ein, der gut Französisch kann.</p>
      {criteria.map((criterion) => (
        <fieldset key={criterion.id}>
          <legend>{criterion.title}</legend>
          {writingRubric[criterion.id].map((description, index) => (
            <label key={description}>
              <input
                type="radio"
                name={criterion.id}
                checked={points[criterion.id] === values[index]}
                onChange={() => setPoints({ ...points, [criterion.id]: values[index] })}
              />
              {description}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="primary" type="button" disabled={!complete} onClick={() => patch(writing.id, { self: points })}>
        {complete ? `${sum} von 25 Punkten speichern` : 'Punkte speichern'}
      </button>
    </details>
  )
}

export function WritingDetail({ writing, prompt }: { writing: Writing; prompt: WritingPrompt }) {
  const [revision, setRevision] = useState(writing.revision ?? writing.text)
  const field = useRef<HTMLTextAreaElement>(null)
  const { correction } = writing
  const revised = writing.revision !== undefined
  return (
    <>
      <QuickCheck text={writing.revision ?? writing.text} />
      {correction ? (
        <CorrectionView correction={correction} showSolutions={revised} />
      ) : (
        <>
          <h2>Genaue Korrektur</h2>
          <CorrectionRequest
            task={prompt.task}
            text={writing.text}
            onCorrected={(result) => {
              patch(writing.id, { correction: result })
              if (revised) addErrors(mistakesOf(result))
            }}
          />
        </>
      )}
      {!correction && <SelfRating writing={writing} />}
      {revised ? (
        <details>
          <summary>Deine erste Fassung</summary>
          <p className="essay-text" lang="fr">
            {writing.text}
          </p>
        </details>
      ) : (
        <section>
          <h2>Verbessere deinen Text selbst</h2>
          <p>Hier lernst du am meisten. Korrigiere die markierten Stellen{correction ? ', danach siehst du die Lösungen' : ' und ergänze, was fehlt'}.</p>
          <textarea
            ref={field}
            className="essay"
            rows={16}
            lang="fr"
            aria-label="Verbesserter Text"
            autoCorrect="off"
            spellCheck={false}
            value={revision}
            onChange={(event) => setRevision(event.target.value)}
          />
          <AccentKeys onInsert={(letter) => insertAt(field.current, revision, letter, setRevision)} />
          <button
            className="primary"
            type="button"
            disabled={!correction && revision.trim() === writing.text.trim()}
            onClick={() => {
              patch(writing.id, { revision })
              if (revision.trim() !== writing.text.trim()) logResult('writing', 1, 1, { kind: 'revision', ref: writing.promptId })
              if (correction) addErrors(mistakesOf(correction))
              scrollTo(0, 0)
            }}
          >
            {correction ? 'Lösungen zeigen' : 'Zweite Fassung speichern'}
          </button>
        </section>
      )}
    </>
  )
}

export function WritingRun({ id }: { id: string }) {
  const prompt = allWriting.find((entry) => entry.id === id)
  const [since, setSince, clear] = useSaved(`text-${id}`, 0)
  if (!prompt) return <p>Dieses Thema gibt es nicht.</p>
  return (
    <>
      <Back to="ueben/schreiben">Schreiben</Back>
      <p className="meta">{typeLabels[prompt.type]}</p>
      <h1>{prompt.title}</h1>
      {since ? (
        <>
          <Countdown since={since} minutes={60} />
          <button className="quiet" type="button" onClick={() => setSince(0)}>
            Uhr ausschalten, mit Hilfen weiterschreiben
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setSince(Date.now())}>
          Mit Prüfungszeit schreiben: 60 Minuten
        </button>
      )}
      <Editor
        prompt={prompt}
        withHelp={!since}
        onSubmit={(text) => {
          clear()
          go(`ueben/text/${saveWriting(prompt.id, text)}`)
        }}
      />
    </>
  )
}

export function WritingPage({ id }: { id: string }) {
  const { writings } = useStore()
  const writing = writings.find((entry) => entry.id === id)
  const prompt = allWriting.find((entry) => entry.id === writing?.promptId)
  if (!writing || !prompt) return <p>Diesen Text gibt es auf diesem Gerät nicht.</p>
  return (
    <>
      <Back to={prompt.mock ? `pruefung/${prompt.mock}` : 'ueben/schreiben'}>{prompt.mock ? `Probeprüfung ${prompt.mock}` : 'Schreiben'}</Back>
      <h1>{prompt.title}</h1>
      <details>
        <summary>Aufgabe</summary>
        <p className="task" lang="fr">
          {prompt.task}
        </p>
      </details>
      <WritingDetail key={writing.id} writing={writing} prompt={prompt} />
    </>
  )
}

export const writingStatus = (writing: Writing) =>
  writing.correction
    ? `${totalPoints(writing.correction)} von 25`
    : writing.self
      ? `${Object.values(writing.self).reduce((sum, value) => sum + value, 0)} von 25, eigene Einschätzung`
      : 'Noch nicht bewertet'

// Mustertexte ----------------------------------------------------------------

export function ModelPage({ id }: { id: string }) {
  const model = modelTexts.find((entry) => entry.id === id)
  const [notes, setNotes] = useState(false)
  if (!model) return <p>Diesen Text gibt es nicht.</p>
  return (
    <>
      <Back to="ueben/schreiben">Schreiben</Back>
      <p className="meta">Mustertext, {typeLabels[model.type]}</p>
      <h1>{model.title}</h1>
      <p className="task" lang="fr">
        {model.task}
      </p>
      <p>Lies zuerst nur den Text. Überlege bei jedem Absatz: Welche Aufgabe hat er? Blende dann die Notizen ein.</p>
      <button type="button" aria-pressed={notes} onClick={() => setNotes(!notes)}>
        {notes ? 'Notizen ausblenden' : 'Notizen einblenden'}
      </button>
      <div className="model-text">
        {model.paragraphs.map((paragraph) => (
          <div key={paragraph.text}>
            <p lang="fr">{paragraph.text}</p>
            {notes && <p className="note">{paragraph.note}</p>}
          </div>
        ))}
      </div>
    </>
  )
}
