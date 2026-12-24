import { useState } from 'react'
import { allWriting, trainingListening, trainingReading, trainingSpeaking, trainingWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { lessons } from '../content/lessons'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { vocabThemes } from '../content/vocab'
import { modelTexts, phraseGroups } from '../content/writing'
import { spellingErrorLabels, type DictationToken } from '../lib/dictation'
import { examStep, isDone, remaining, speakingStep, storedPlan } from '../lib/plan'
import { addErrors, addOwn, logResult, update, useStore, type LogEntry } from '../lib/store'
import type { Dictation } from '../lib/types'
import { DictationReview, DictationRun, type DictationResult } from './DictationRun'
import { ExerciseRun } from './Exercises'
import { Back, Done, useStart } from './ui'
import { typeLabels, writingStatus } from './Writing'

// Übersicht ------------------------------------------------------------------

const doneCount = (log: LogEntry[], ids: string[], kinds: LogEntry['kind'][]) => {
  const done = new Set(log.filter((entry) => kinds.includes(entry.kind)).map((entry) => entry.ref))
  return ids.filter((id) => done.has(id)).length
}

export function PracticeHub() {
  const state = useStore()
  const { log, cards, writings, errors, own } = state
  const started = (prefix: string) => Object.keys(cards).filter((id) => id.startsWith(prefix)).length
  const areas = [
    { href: 'hoeren', title: 'Hören', text: `${doneCount(log, trainingListening.map((entry) => entry.id), ['exercise', 'assisted'])} von ${trainingListening.length} Übungen` },
    { href: 'lesen', title: 'Lesen', text: `${doneCount(log, trainingReading.map((entry) => entry.id), ['exercise', 'assisted'])} von ${trainingReading.length} Übungen` },
    { href: 'sprechen', title: 'Sprechen', text: 'Vorträge, Sprechrad, Aussprache, Wendungen' },
    { href: 'schreiben', title: 'Schreiben', text: `${writings.length} ${writings.length === 1 ? 'Text' : 'Texte'} geschrieben` },
    { href: 'grammatik', title: 'Grammatik', text: `${started('g:')} Aufgaben begonnen` },
    { href: 'wortschatz', title: 'Wortschatz', text: `${started('v:')} von 360 Wörtern begonnen` },
    { href: 'rechtschreibung', title: 'Rechtschreibung', text: `Regeln und ${dictations.length} Diktate` },
    { href: 'karten', title: 'Eigene Karten', text: `${own.filter((word) => !word.hidden).length} gesammelt` },
    { href: 'fehler', title: 'Fehlerheft', text: `${errors.length} ${errors.length === 1 ? 'Eintrag' : 'Einträge'}` },
    { href: 'lektionen', title: 'Prüfungswissen', text: `${doneCount(log, lessons.map((entry) => entry.id), ['lesson'])} von ${lessons.length} Lektionen gelesen` },
  ]
  return (
    <>
      <h1>Üben</h1>
      <h2>Zwischendurch spielen</h2>
      <div className="tiles games">
        <a href="#/ueben/blitz">
          <strong>Blitzrunde</strong>
          <span>Wörter erkennen, 60 Sekunden</span>
        </a>
        <a href="#/ueben/jagd">
          <strong>Fehlerjagd</strong>
          <span>Finde das falsche Wort</span>
        </a>
        <a href="#/ueben/rad">
          <strong>Sprechrad</strong>
          <span>Dreimal erzählen, immer schneller</span>
        </a>
      </div>
      <h2>Gezielt trainieren</h2>
      <div className="tiles">
        {areas.map((area) => (
          <a key={area.href} href={`#/ueben/${area.href}`}>
            <strong>{area.title}</strong>
            <span>{area.text}</span>
          </a>
        ))}
      </div>
    </>
  )
}

// Listen ---------------------------------------------------------------------

const lastResult = (log: LogEntry[], id: string) => log.findLast((entry) => entry.ref === id && (entry.kind === 'exercise' || entry.kind === 'assisted'))

function ExerciseList({ entries, path }: { entries: { id: string; title: string; theme: string }[]; path: string }) {
  const { log } = useStore()
  return (
    <ul className="list">
      {entries.map((entry) => {
        const last = lastResult(log, entry.id)
        return (
          <li key={entry.id}>
            <a href={`#/ueben/${path}/${entry.id}`}>
              <strong lang="fr">{entry.title}</strong>
              <span>{entry.theme}</span>
              {last && (
                <em>
                  {last.correct} von {last.total}
                </em>
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

const External = ({ href, title, text }: { href: string; title: string; text: string }) => (
  <li>
    <a href={href} target="_blank" rel="noreferrer">
      <strong>{title}</strong>
      <span>{text}</span>
    </a>
  </li>
)

export function ListeningList() {
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Hören</h1>
      <h2>Lange Dokumente</h2>
      <ExerciseList path="hoeren" entries={trainingListening.filter((entry) => entry.format === 'long')} />
      <h2>Drei kurze Dokumente</h2>
      <ExerciseList path="hoeren" entries={trainingListening.filter((entry) => entry.format === 'short')} />
      <h2>Echtes Radio und Fernsehen</h2>
      <p>Zehn Minuten am Tag gewöhnen dein Ohr an echtes Tempo und echte Stimmen.</p>
      <ul className="list">
        <External href="https://francaisfacile.rfi.fr" title="RFI Français facile" text="Nachrichten in einfachem Französisch, mit Text" />
        <External href="https://apprendre.tv5monde.com/fr/exercices/b2-avance" title="TV5MONDE Apprendre" text="Videos mit Übungen auf B2" />
      </ul>
    </>
  )
}

export function ReadingList() {
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Lesen</h1>
      <h2>Artikel mit Fragen</h2>
      <ExerciseList path="lesen" entries={trainingReading.filter((entry) => entry.format === 'text')} />
      <h2>Meinungen zuordnen</h2>
      <ExerciseList path="lesen" entries={trainingReading.filter((entry) => entry.format === 'opinions')} />
    </>
  )
}

export function SpeakingList() {
  const state = useStore()
  const { log } = state
  const times = (id: string, kind: LogEntry['kind']) => log.filter((entry) => entry.kind === kind && entry.ref === id).length
  const mark = (count: number) => (count ? <em>{count === 1 ? 'Einmal gemacht' : `${count}-mal gemacht`}</em> : null)
  const next = speakingStep(state)
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Sprechen</h1>
      <p className="lead">Jeden Tag fünf Minuten laut, das bringt mehr als eine Stunde am Sonntag.</p>
      <a className="button primary" href={`#/${next.href}`}>
        Jetzt fünf Minuten sprechen
      </a>
      <h2>Vortrag und Debatte</h2>
      <ul className="list">
        {trainingSpeaking.map((prompt) => (
          <li key={prompt.id}>
            <a href={`#/ueben/thema/${prompt.id}`}>
              <strong lang="fr">{prompt.title}</strong>
              {mark(times(prompt.id, 'talk'))}
            </a>
          </li>
        ))}
      </ul>
      <h2>Aussprache</h2>
      <ul className="list">
        {pronunciation.map((unit) => (
          <li key={unit.id}>
            <a href={`#/ueben/aussprache/${unit.id}`}>
              <strong>{unit.title}</strong>
              {mark(times(unit.id, 'sound'))}
            </a>
          </li>
        ))}
      </ul>
      <h2>Wendungen</h2>
      <ul className="list">
        {phraseGroups.map((group) => (
          <li key={group.id}>
            <a href={`#/ueben/wendungen/${group.id}`}>
              <strong>{group.title}</strong>
              <span>{group.phrases.length} Wendungen</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

export function WritingList() {
  const state = useStore()
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Schreiben</h1>
      {state.writings.length > 0 && (
        <>
          <h2>Deine Texte</h2>
          <ul className="list">
            {state.writings.map((writing) => {
              const prompt = allWriting.find((entry) => entry.id === writing.promptId)
              return (
                prompt && (
                  <li key={writing.id}>
                    <a href={`#/ueben/text/${writing.id}`}>
                      <strong>{prompt.title}</strong>
                      <span>{new Date(writing.at).toLocaleDateString('de-CH')}</span>
                      <em>{writingStatus(writing)}</em>
                    </a>
                  </li>
                )
              )
            })}
          </ul>
        </>
      )}
      <h2>Themen</h2>
      <ul className="list">
        {trainingWriting.map((prompt) => (
          <li key={prompt.id}>
            <a href={`#/ueben/schreiben/${prompt.id}`}>
              <strong>{prompt.title}</strong>
              <span>{typeLabels[prompt.type]}</span>
              {state.drafts[prompt.id] && <em>Entwurf vorhanden</em>}
            </a>
          </li>
        ))}
      </ul>
      <h2>Aufbau lernen</h2>
      <ul className="list">
        <li>
          <a href="#/ueben/ordnen">
            <strong>Text ordnen</strong>
            <span>Bring die Absätze eines guten Textes in die richtige Reihenfolge</span>
          </a>
        </li>
        {modelTexts.map((model) => (
          <li key={model.id}>
            <a href={`#/ueben/muster/${model.id}`}>
              <strong>{model.title}</strong>
              <span>Mustertext, {typeLabels[model.type]}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

// Grammatik, Wortschatz, Rechtschreibung --------------------------------------

function TopicList({ group }: { group?: 'spelling' }) {
  const { cards } = useStore()
  return (
    <ul className="list">
      {grammarTopics
        .filter((topic) => topic.group === group)
        .map((topic) => {
          const items = topic.items.filter((item) => !item.placement)
          return (
            <li key={topic.id}>
              <a href={`#/ueben/grammatik/${topic.id}`}>
                <strong>{topic.title}</strong>
                <span>
                  {items.filter((item) => cards[`g:${item.id}`]).length} von {items.length} begonnen
                </span>
              </a>
            </li>
          )
        })}
    </ul>
  )
}

export function GrammarList() {
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Grammatik</h1>
      <TopicList />
    </>
  )
}

export function SpellingList() {
  const { log } = useStore()
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Rechtschreibung</h1>
      <h2>Regeln</h2>
      <TopicList group="spelling" />
      <h2>Diktate</h2>
      <ul className="list">
        {dictations.map((dictation) => {
          const last = log.findLast((entry) => entry.kind === 'dictation' && entry.ref === dictation.id)
          return (
            <li key={dictation.id}>
              <a href={`#/ueben/diktat/${dictation.id}`}>
                <strong lang="fr">{dictation.title}</strong>
                <span>{dictation.level}</span>
                {last && <em>{last.correct} % richtig</em>}
              </a>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export function VocabList() {
  const { cards } = useStore()
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Wortschatz</h1>
      <ul className="list">
        {vocabThemes.map((theme) => (
          <li key={theme.id}>
            <a href={`#/ueben/wortschatz/${theme.id}`}>
              <strong>{theme.title}</strong>
              <span>
                {theme.items.filter((item) => cards[`v:${item.id}`]).length} von {theme.items.length} begonnen
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

/** Kartenabfrage mit Abschluss. Die Auswahl steht beim Öffnen fest. */
function CardSession({ ids, back }: { ids: string[]; back?: string }) {
  const start = useStart()
  const [cardIds] = useState(ids)
  const [summary, setSummary] = useState<{ correct: number; total: number } | null>(null)
  if (summary || cardIds.length === 0) {
    return (
      <Done start={start} title={summary ? `${summary.correct} von ${summary.total} richtig` : 'Schon erledigt'} back={back}>
        <p className="lead">Jede Karte kommt wieder, kurz bevor du sie vergisst.</p>
      </Done>
    )
  }
  return (
    <ExerciseRun
      cardIds={cardIds}
      onDone={(result) => {
        setSummary(result)
        scrollTo(0, 0)
      }}
    />
  )
}

function Rule({ id, onStart }: { id: string; onStart: () => void }) {
  const topic = grammarTopics.find((entry) => entry.id === id)!
  return (
    <>
      <h1>{topic.title}</h1>
      <p>{topic.rule}</p>
      <ul className="examples" lang="fr">
        {topic.examples.map((example) => (
          <li key={example}>{example}</li>
        ))}
      </ul>
      <button className="primary" type="button" onClick={onStart}>
        Üben
      </button>
    </>
  )
}

/** Neues zuerst, sonst alles noch einmal. Höchstens zehn aufs Mal. */
const pickCards = (ids: string[], known: Record<string, unknown>) => {
  const fresh = ids.filter((id) => !known[id])
  return (fresh.length ? fresh : ids).slice(0, 10)
}

export function GrammarRun({ id }: { id: string }) {
  const { cards } = useStore()
  const [started, setStarted] = useState(false)
  const topic = grammarTopics.find((entry) => entry.id === id)
  if (!topic) return <p>Dieses Thema gibt es nicht.</p>
  const back = topic.group ? 'ueben/rechtschreibung' : 'ueben/grammatik'
  return (
    <>
      <Back to={back}>{topic.group ? 'Rechtschreibung' : 'Grammatik'}</Back>
      {started ? (
        <CardSession back={back} ids={pickCards(topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`), cards)} />
      ) : (
        <Rule id={id} onStart={() => setStarted(true)} />
      )}
    </>
  )
}

export function VocabRun({ id }: { id: string }) {
  const { cards } = useStore()
  const theme = vocabThemes.find((entry) => entry.id === id)
  if (!theme) return <p>Dieses Thema gibt es nicht.</p>
  return (
    <>
      <Back to="ueben/wortschatz">Wortschatz</Back>
      <CardSession back="ueben/wortschatz" ids={pickCards(theme.items.map((item) => `v:${item.id}`), cards)} />
    </>
  )
}

/** Karten aus dem Plan von heute */
export function PlanCards({ kind }: { kind: 'review' | 'new' }) {
  const state = useStore()
  const step = storedPlan()?.steps.find((entry) => entry.kind === kind)
  const [started, setStarted] = useState(kind === 'review' || !step?.topic || !step.cardIds!.some((id) => id.startsWith('g:') && !state.cards[id]))
  if (!step) return <p>Für heute ist nichts geplant. Zurück zur <a href="#/heute">Übersicht</a>.</p>
  return (
    <>
      <Back to="heute">Heute</Back>
      {started ? <CardSession ids={isDone(step, state) ? [] : remaining(step, state)} /> : <Rule id={step.topic!} onStart={() => setStarted(true)} />}
    </>
  )
}

// Diktat ---------------------------------------------------------------------

/** Fehler mit zwei Wörtern Umgebung, damit sie später allein verständlich sind */
export function dictationErrors(tokens: DictationToken[]) {
  const join = (list: (string | undefined)[]) =>
    list
      .filter(Boolean)
      .map((word) => (word!.endsWith('’') ? word : `${word} `))
      .join('')
      .trim()
  return tokens.flatMap((token, index) => {
    if (!token.error || !token.given || !token.expected) return []
    const before = tokens.slice(Math.max(0, index - 2), index).map((entry) => entry.expected)
    const after = tokens.slice(index + 1, index + 3).map((entry) => entry.expected)
    return [{ source: 'spelling' as const, wrong: join([...before, token.given, ...after]), right: join([...before, token.expected, ...after]), rule: `Diktat, Fehlerart: ${spellingErrorLabels[token.error]}.` }]
  })
}

export function DictationPage({ id }: { id: string }) {
  const dictation: Dictation | undefined = dictations.find((entry) => entry.id === id)
  const start = useStart()
  const [result, setResult] = useState<DictationResult | null>(null)
  if (!dictation) return <p>Dieses Diktat gibt es nicht.</p>
  if (result) {
    return (
      <Done start={start} title={dictation.title} back="ueben/rechtschreibung">
        <DictationReview result={result} />
      </Done>
    )
  }
  return (
    <>
      <Back to="ueben/rechtschreibung">Rechtschreibung</Back>
      <h1 lang="fr">{dictation.title}</h1>
      <DictationRun
        dictation={dictation}
        onDone={(done) => {
          logResult('spelling', Math.round(done.accuracy * 100), 100, { kind: 'dictation', ref: dictation.id })
          // Mehr als acht neue Karten auf einmal überfordern.
          addErrors(dictationErrors(done.tokens).slice(0, 8))
          setResult(done)
          scrollTo(0, 0)
        }}
      />
    </>
  )
}

// Eigene Karten --------------------------------------------------------------

export function OwnCards() {
  const { own } = useStore()
  const [fr, setFr] = useState('')
  const [de, setDe] = useState('')
  const words = own.filter((word) => !word.hidden)
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Eigene Karten</h1>
      <p className="lead">Wörter und Wendungen, die du unterwegs triffst. Sie kommen beim Wiederholen mit dran. Schreib Nomen immer mit Artikel.</p>
      <form
        className="panel"
        onSubmit={(event) => {
          event.preventDefault()
          addOwn([{ fr: fr.trim().replace(/'/g, '’'), de: de.trim() }])
          setFr('')
          setDe('')
        }}
      >
        <label>
          Französisch
          <input lang="fr" autoCapitalize="none" value={fr} onChange={(event) => setFr(event.target.value)} />
        </label>
        <label>
          Deutsch
          <input value={de} onChange={(event) => setDe(event.target.value)} />
        </label>
        <div className="row">
          <button className="primary" disabled={!fr.trim() || !de.trim()}>
            Karte hinzufügen
          </button>
        </div>
      </form>
      <ul className="glosses">
        {words.map((word) => (
          <li key={word.id}>
            <span lang="fr">{word.fr}</span>
            <span>{word.de}</span>
            <button
              type="button"
              aria-label={`${word.fr} entfernen`}
              onClick={() => update((current) => ({ ...current, own: current.own.map((entry) => (entry.id === word.id ? { ...entry, hidden: true } : entry)) }))}
            >
              Entfernen
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

// Lektionen ------------------------------------------------------------------

export function LessonList() {
  const { log } = useStore()
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Prüfungswissen</h1>
      <p className="lead">Kurze Lektionen dazu, wie die Prüfung funktioniert und wofür es Punkte gibt.</p>
      <ul className="list">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <a href={`#/ueben/lektion/${lesson.id}`}>
              <strong>{lesson.title}</strong>
              <span>{lesson.minutes} Min.</span>
              {log.some((entry) => entry.kind === 'lesson' && entry.ref === lesson.id) && <em>Gelesen</em>}
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

export function LessonPage({ id }: { id: string }) {
  const state = useStore()
  const start = useStart()
  const lesson = lessons.find((entry) => entry.id === id)
  const [done, setDone] = useState(false)
  if (!lesson) return <p>Diese Lektion gibt es nicht.</p>
  const target = lesson.skill === 'exam' ? null : examStep(state, lesson.skill === 'speaking' ? 'talk' : lesson.skill)
  if (done) {
    return (
      <Done start={start} title="Gelesen, jetzt anwenden" back="ueben/lektionen">
        {target && (
          <p className="lead">
            Passt dazu: <a href={`#/${target.href}`}>{target.title}</a>
          </p>
        )}
      </Done>
    )
  }
  return (
    <>
      <Back to="ueben/lektionen">Prüfungswissen</Back>
      <h1>{lesson.title}</h1>
      <p className="lead">{lesson.intro}</p>
      {lesson.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <ul className="plain">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
      <button
        className="primary"
        type="button"
        onClick={() => {
          if (!state.log.some((entry) => entry.kind === 'lesson' && entry.ref === lesson.id)) logResult(lesson.skill === 'exam' ? 'reading' : lesson.skill, 1, 1, { kind: 'lesson', ref: lesson.id })
          setDone(true)
          scrollTo(0, 0)
        }}
      >
        Verstanden
      </button>
    </>
  )
}
