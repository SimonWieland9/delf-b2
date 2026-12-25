import { RotateCcw } from 'lucide-react'
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { language, spaced, t, tc, type Text } from '../i18n'
import { allWriting } from '../content'
import { writingPlans } from '../content/atelier/plans'
import { writingRubric } from '../content/rubric'
import { modelTexts } from '../content/writing'
import { correctionPrompt, parseCorrection, countWords, criteria, totalPoints, type Correction } from '../lib/correction'
import { fit } from '../lib/forms'
import { dayKey } from '../lib/journey'
import { payFor } from '../lib/pay'
import { cherriesFor } from '../lib/purse'
import { addErrors, getState, logResult, setDraft, update, useStore, type Writing } from '../lib/store'
import { checkSpelling, checkText, type Finding } from '../lib/textcheck'
import type { WritingPrompt } from '../lib/types'
import { go } from '../lib/route'
import { useSaved } from '../lib/use'
import { Cherries } from '../scenes/Friends'
import { CorrectionRequest, CorrectionView } from './CorrectionPanel'
import { AccentKeys, insertAt } from './Exercises'
import { PlanHelp } from './atelier/PlanHelp'
import { PhraseHelp } from './Speaking'
import { Back, Countdown } from './ui'

export const typeLabels: Record<WritingPrompt['type'], Text> = { 'lettre formelle': 'Formeller Brief', article: 'Artikel', contribution: 'Beitrag im Forum' }

export function Editor({ prompt, onSubmit, withHelp }: { prompt: WritingPrompt; onSubmit: (text: string) => void; withHelp: boolean }) {
  const { drafts } = useStore()
  const field = useRef<HTMLTextAreaElement>(null)
  const text = drafts[prompt.id] ?? ''
  const words = countWords(text)
  const target = wordGoal(prompt.id)
  const change = (value: string) => setDraft(prompt.id, value)
  return (
    <section>
      <p className="task" lang="fr">
        {prompt.task}
      </p>
      {withHelp && (
        <>
          <details>
            <summary>{t('Ideen für den Plan')}</summary>
            <p lang="fr">{prompt.ideas.join(' · ')}</p>
            <p>{t('Plane zuerst zehn Minuten: Standpunkt, zwei bis drei Argumente mit Beispiel, ein Gegenargument, Schluss.')}</p>
          </details>
          <PlanHelp id={prompt.id} />
          <PhraseHelp use="writing" />
        </>
      )}
      <textarea
        ref={field}
        className="essay"
        rows={16}
        lang="fr"
        aria-label={t('Dein Text')}
        autoCorrect="off"
        spellCheck={false}
        value={text}
        onChange={(event) => change(event.target.value)}
      />
      <AccentKeys onInsert={(letter) => insertAt(field.current, text, letter, change)} />
      <div className="submit">
        <span className={words >= target ? 'count ok' : 'count'}>{t('{words} von {target} Wörtern', { words, target })}</span>
        <button className="primary" type="button" disabled={words < 20} onClick={() => onSubmit(text)}>
          {t('Text abgeben')}
        </button>
      </div>
    </section>
  )
}

/** Verlangte Länge. In der Einstufung genügt weniger als in der Prüfung. */
const wordGoal = (promptId: string) => (promptId === 'w-placement' ? 200 : 250)

export function saveWriting(promptId: string, text: string): string {
  const writing: Writing = { id: crypto.randomUUID(), promptId, at: new Date().toISOString(), text }
  update((current) => ({ ...current, writings: [writing, ...current.writings] }))
  setDraft(promptId, '')
  logResult('writing', Math.min(1, countWords(text) / wordGoal(promptId)), 1, { kind: 'text', ref: promptId })
  return writing.id
}

const patch = (id: string, change: Partial<Writing>) =>
  update((current) => ({ ...current, writings: current.writings.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)) }))

const mistakesOf = (correction: Correction) => correction.mistakes.map(({ wrong, right, rule }) => ({ source: 'writing' as const, wrong, right, rule }))

// Sofort-Check ---------------------------------------------------------------

function Annotated({ text, findings }: { text: string; findings: Finding[] }) {
  const shown = spaced(text)
  const parts = []
  let position = 0
  findings.forEach((finding, index) => {
    if (finding.start < position) return
    parts.push(
      <Fragment key={index}>
        {shown.slice(position, finding.start)}
        <mark>
          {shown.slice(finding.start, finding.end)}
          <sup>{index + 1}</sup>
        </mark>
      </Fragment>,
    )
    position = finding.end
  })
  parts.push(shown.slice(position))
  return (
    <p className="essay-text" lang="fr">
      {parts}
    </p>
  )
}

export const FindingList = ({ findings }: { findings: Finding[] }) => (
  <ol className="findings">
    {findings.map((finding) => (
      <li key={finding.start}>
        <strong lang="fr">{finding.text}</strong>: {t(finding.hint)}
        {finding.suggestion && (
          <>
            {' '}
            {t('Vorschlag:')} <span lang="fr">{finding.suggestion}</span>
          </>
        )}
      </li>
    ))}
  </ol>
)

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
      <h2>{t('Sofort-Check')}</h2>
      <Annotated text={text} findings={findings} />
      {findings.length > 0 ? (
        <FindingList findings={findings} />
      ) : (
        spelling && <p>{t('Keine Schreibfehler und keine der typischen Fallen gefunden. Angleichungen und Zeiten prüft der Sofort-Check nur zum Teil.')}</p>
      )}
      {failed && <p className="notice">{t('Das Wörterbuch ist gerade nicht erreichbar, die Rechtschreibung wurde nicht geprüft.')}</p>}
      <ul className="checks">
        <li className={result.words >= 250 ? 'ok' : ''}>
          {t('{words} Wörter', { words: result.words })}
          {result.words < 250 && t(', in der Prüfung brauchst du 250')}
        </li>
        <li className={result.paragraphs >= 4 ? 'ok' : ''}>
          {t('{n} Absatz | {n} Absätze', { n: result.paragraphs })}
          {result.paragraphs < 4 && t(', vier bis fünf machen den Aufbau sichtbar')}
        </li>
        <li className={result.connectors.length >= 6 ? 'ok' : ''}>
          {t('{total} verschiedene Verbindungswörter', { total: result.connectors.length })}
          {result.connectors.length > 0 && ': '}
          <span lang="fr">{result.connectors.join(', ')}</span>
        </li>
        {result.missing.length > 0 && <li>{t('Noch kein Verbindungswort für: {list}', { list: result.missing.map((purpose) => t(purpose)).join(', ') })}</li>}
        {result.repeated.length > 0 && (
          <li>
            {t('Oft wiederholt:')} <span lang="fr">{result.repeated.map(({ word, count }) => `${word} (${count})`).join(', ')}</span>
            {t('. Finde für eines davon ein Synonym.')}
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
      <summary>{writing.self ? t('Einschätzung nach Kriterien: {sum} von 25', { sum }) : t('Nach den Prüfungskriterien einschätzen')}</summary>
      <p>{t('Lies deinen Text einmal pro Kriterium. Sei streng: Im Zweifel gilt die tiefere Stufe. Noch besser schätzt ihn jemand ein, der gut Französisch kann.')}</p>
      {criteria.map((criterion) => (
        <fieldset key={criterion.id}>
          <legend>{t(criterion.title)}</legend>
          {writingRubric[criterion.id].map((description, index) => (
            <label key={description}>
              <input
                type="radio"
                name={criterion.id}
                checked={points[criterion.id] === values[index]}
                onChange={() => setPoints({ ...points, [criterion.id]: values[index] })}
              />
              {tc(description)}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="primary" type="button" disabled={!complete} onClick={() => patch(writing.id, { self: points })}>
        {complete ? t('{sum} von 25 Punkten speichern', { sum }) : t('Punkte speichern')}
      </button>
    </details>
  )
}

export function WritingDetail({ writing, prompt }: { writing: Writing; prompt: WritingPrompt }) {
  const [revision, setRevision] = useState(writing.revision ?? writing.text)
  const field = useRef<HTMLTextAreaElement>(null)
  const { correction } = writing
  const revised = writing.revision !== undefined
  const textPay = payFor(`ueben/schreiben/${writing.promptId}`, getState())
  const improved = revised && writing.revision!.trim() !== writing.text.trim()
  return (
    <>
      {textPay && (
        <p className="pay pay-line">
          <Cherries />
          <span>
            <strong>{t('+{n} Kirsche | +{n} Kirschen', { n: textPay.cherries + (improved ? textPay.revision! : 0) })}</strong>
            {!revised && `, ${t('dazu')} ${t('{n} fürs Überarbeiten', { n: textPay.revision! })}`}
          </span>
        </p>
      )}
      <QuickCheck text={writing.revision ?? writing.text} />
      {correction ? (
        <CorrectionView correction={correction} showSolutions={revised} />
      ) : (
        <>
          <h2>{t('Genaue Korrektur')}</h2>
          <CorrectionRequest
            prompt={correctionPrompt(prompt.task, writing.text, language())}
            direct={{ task: prompt.task, text: writing.text }}
            onAnswer={(answer) => {
              const result = parseCorrection(answer, writing.text)
              patch(writing.id, { correction: result })
              if (revised) addErrors(mistakesOf(result))
            }}
          />
        </>
      )}
      {!correction && <SelfRating writing={writing} />}
      {revised ? (
        <details>
          <summary>{t('Deine erste Fassung')}</summary>
          <p className="essay-text" lang="fr">
            {spaced(writing.text)}
          </p>
        </details>
      ) : (
        <section>
          <h2>{t('Verbessere deinen Text selbst')}</h2>
          <p>
            {t('Hier lernst du am meisten.')}{' '}
            {correction ? t('Korrigiere die markierten Stellen, danach siehst du die Lösungen.') : t('Korrigiere die markierten Stellen und ergänze, was fehlt.')}
          </p>
          <textarea
            ref={field}
            className="essay"
            rows={16}
            lang="fr"
            aria-label={t('Verbesserter Text')}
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
            {correction ? t('Lösungen zeigen') : t('Zweite Fassung speichern')}
          </button>
        </section>
      )}
    </>
  )
}

export function WritingRun({ id }: { id: string }) {
  const prompt = allWriting.find((entry) => entry.id === id)
  const [since, setSince, clear] = useSaved(`text-${id}`, 0)
  const { log } = useStore()
  const today = dayKey(new Date())
  const scaffold = log.findLast((entry) => entry.ref === `gf-${id}` && dayKey(entry.at) === today)
  if (!prompt) return <p>{t('Dieses Thema gibt es nicht.')}</p>
  return (
    <>
      <Back to="ueben/schreiben">{t('Schreiben')}</Back>
      <p className="meta">{t(typeLabels[prompt.type])}</p>
      <h1 lang="fr">{prompt.title}</h1>
      {scaffold && <p className="hint">{t('Dein Gerüst hat dir {n} Kirsche gebracht. | Dein Gerüst hat dir {n} Kirschen gebracht.', { n: cherriesFor(scaffold) })}</p>}
      {since ? (
        <>
          <Countdown since={since} minutes={60} />
          <button className="quiet" type="button" onClick={() => setSince(0)}>
            {t('Uhr ausschalten, mit Hilfen weiterschreiben')}
          </button>
        </>
      ) : (
        <div className="row">
          <button type="button" onClick={() => setSince(Date.now())}>
            {t('Mit Prüfungszeit schreiben: 60 Minuten')}
          </button>
          {writingPlans.some((plan) => plan.id === id) && (
            <a className="button" href={`#/ueben/geruest/${id}`}>
              {t('Mit Gerüst schreiben')}
            </a>
          )}
        </div>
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
  if (!writing || !prompt) return <p>{t('Diesen Text gibt es auf diesem Gerät nicht.')}</p>
  return (
    <>
      <Back to={prompt.mock ? `pruefung/${prompt.mock}` : 'ueben/schreiben'}>{prompt.mock ? t('Probeprüfung {mock}', { mock: prompt.mock }) : t('Schreiben')}</Back>
      <h1 lang="fr">{prompt.title}</h1>
      <details>
        <summary>{t('Aufgabe')}</summary>
        <p className="task" lang="fr">
          {prompt.task}
        </p>
      </details>
      <WritingDetail key={writing.id} writing={writing} prompt={prompt} />
      {writing.promptId !== 'w-placement' && (
        <section>
          <h2>{t('Dasselbe Thema nochmals schreiben')}</h2>
          <p>{t('Du beginnst mit einem leeren Blatt. Dieser Text bleibt erhalten.')}</p>
          <a className="button" href={`#/${prompt.mock ? `pruefung/${prompt.mock}/schreiben` : `ueben/schreiben/${prompt.id}`}`}>
            <RotateCcw aria-hidden="true" />
            {t('Nochmals schreiben')}
          </a>
        </section>
      )}
    </>
  )
}

export const writingStatus = (writing: Writing) =>
  writing.correction
    ? t('{points} von 25', { points: totalPoints(writing.correction) })
    : writing.self
      ? t('{points} von 25, eigene Einschätzung', { points: Object.values(writing.self).reduce((sum, value) => sum + value, 0) })
      : t('Noch nicht bewertet')

// Mustertexte ----------------------------------------------------------------

export function ModelPage({ id }: { id: string }) {
  const model = fit(modelTexts.find((entry) => entry.id === id))
  const [notes, setNotes] = useState(false)
  if (!model) return <p>{t('Diesen Text gibt es nicht.')}</p>
  return (
    <>
      <Back to="ueben/schreiben">{t('Schreiben')}</Back>
      <p className="meta">{t('Mustertext, {type}', { type: t(typeLabels[model.type]) })}</p>
      <h1 lang="fr">{model.title}</h1>
      <p className="task" lang="fr">
        {model.task}
      </p>
      <p>{t('Lies zuerst nur den Text. Überlege bei jedem Absatz: Welche Aufgabe hat er? Blende dann die Notizen ein.')}</p>
      <button type="button" aria-pressed={notes} onClick={() => setNotes(!notes)}>
        {notes ? t('Notizen ausblenden') : t('Notizen einblenden')}
      </button>
      <div className="model-text">
        {model.paragraphs.map((paragraph) => (
          <div key={paragraph.text}>
            <p lang="fr">{paragraph.text}</p>
            {notes && <p className="note">{fit(tc(paragraph.note))}</p>}
          </div>
        ))}
      </div>
    </>
  )
}
