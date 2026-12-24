import { Dices, HeartPulse, Mic, Repeat2, Search, Zap } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { locale, t, tc } from '../i18n'
import { allWriting, trainingListening, trainingReading, trainingSpeaking, trainingWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { lessonQuiz } from '../content/lesson-quiz'
import { lessons } from '../content/lessons'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { allVocab, vocabThemes } from '../content/vocab'
import { modelTexts, phraseGroups } from '../content/writing'
import { spellingErrorLabels, type DictationToken } from '../lib/dictation'
import { verbs } from '../lib/conjugation'
import { examStep, isDone, remaining, speakingStep, stepTitle, storedPlan } from '../lib/plan'
import { addErrors, addOwn, logResult, update, useStore, type LogEntry } from '../lib/store'
import type { Dictation } from '../lib/types'
import { DictationReview, DictationRun, type DictationResult } from './DictationRun'
import { ExerciseRun } from './Exercises'
import { areas, Empty, Meter, Tile } from './look'
import { Back, Done, PageHead, useStart } from './ui'
import { QuickQuestion, TheoryRun } from './Theory'
import { typeLabels, writingStatus } from './Writing'

// Übersicht ------------------------------------------------------------------

const doneCount = (log: LogEntry[], ids: string[], kinds: LogEntry['kind'][]) => {
  const done = new Set(log.filter((entry) => kinds.includes(entry.kind)).map((entry) => entry.ref))
  return ids.filter((id) => done.has(id)).length
}

export function PracticeHub() {
  const state = useStore()
  const { log, cards, errors, own } = state
  const started = (prefix: string) => Object.keys(cards).filter((id) => id.startsWith(prefix)).length
  const exams = [
    {
      id: 'hoeren',
      done: doneCount(
        log,
        trainingListening.map((entry) => entry.id),
        ['exercise', 'assisted'],
      ),
      total: trainingListening.length,
      unit: '{done} von {total} Übungen',
    },
    {
      id: 'lesen',
      done: doneCount(
        log,
        trainingReading.map((entry) => entry.id),
        ['exercise', 'assisted'],
      ),
      total: trainingReading.length,
      unit: '{done} von {total} Übungen',
    },
    {
      id: 'schreiben',
      done: doneCount(
        log,
        trainingWriting.map((entry) => entry.id),
        ['text'],
      ),
      total: trainingWriting.length,
      unit: '{done} von {total} Themen',
    },
    {
      id: 'sprechen',
      done: doneCount(
        log,
        trainingSpeaking.map((entry) => entry.id),
        ['talk'],
      ),
      total: trainingSpeaking.length,
      unit: '{done} von {total} Themen',
    },
  ] as const
  const basics = [
    { id: 'grammatik', text: t('{started} Aufgaben begonnen', { started: started('g:') }) },
    { id: 'verben', text: t('{n} Verb in elf Zeiten | {n} Verben in elf Zeiten', { n: verbs.length }) },
    { id: 'wortschatz', text: t('{started} von {total} Wörtern begonnen', { started: started('v:'), total: allVocab.length }) },
    { id: 'rechtschreibung', text: t('Regeln und {total} Diktate', { total: dictations.length }) },
    {
      id: 'lektionen',
      text: t('{done} von {total} Lektionen gelesen', {
        done: doneCount(
          log,
          lessons.map((entry) => entry.id),
          ['lesson'],
        ),
        total: lessons.length,
      }),
    },
    { id: 'karten', text: t('{total} gesammelt', { total: own.filter((word) => !word.hidden).length }) },
    { id: 'fehler', text: t('{n} Eintrag | {n} Einträge', { n: errors.filter((entry) => !entry.hidden).length }) },
  ] as const
  const games = [
    { href: 'schwach', icon: HeartPulse, title: t('Wackelkandidaten'), text: t('Karten, die noch nicht sitzen') },
    { href: 'blitz', icon: Zap, title: t('Blitzrunde'), text: t('Wörter erkennen, 60 Sekunden') },
    { href: 'wuerfel', icon: Dices, title: t('Verbwürfel'), text: t('Zehn Würfe: Person, Verb, Zeit') },
    { href: 'jagd', icon: Search, title: t('Fehlerjagd'), text: t('Finde das falsche Wort') },
    { href: 'rad', icon: Repeat2, title: t('Sprechrad'), text: t('Dreimal erzählen, immer schneller') },
  ]
  return (
    <>
      <h1>{t('Üben')}</h1>
      <h2>{t('Die vier Prüfungsteile')}</h2>
      <div className="exam-parts">
        {exams.map(({ id, done, total, unit }) => {
          const { title, icon: Icon, tone } = areas[id]
          return (
            <a key={id} className={`tone-${tone}`} href={`#/ueben/${id}`}>
              <Icon aria-hidden="true" />
              <strong>{t(title)}</strong>
              <span>{t(unit, { done, total })}</span>
              <Meter share={done / total} />
            </a>
          )
        })}
      </div>
      <h2>{t('Zwischendurch spielen')}</h2>
      <div className="games">
        {games.map(({ href, icon: Icon, title, text }) => (
          <a key={href} href={`#/ueben/${href}`}>
            <Icon aria-hidden="true" />
            <strong>{title}</strong>
            <span>{text}</span>
          </a>
        ))}
      </div>
      <h2>{t('Grundlagen und Sammlungen')}</h2>
      <div className="tiles">
        {basics.map(({ id, text }) => (
          <a key={id} href={`#/ueben/${id}`}>
            <Tile icon={areas[id].icon} tone="plain" />
            <strong>{t(areas[id].title)}</strong>
            <span>{text}</span>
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
              <span>{tc(entry.theme)}</span>
              {last && <em>{t('{correct} von {total}', { correct: last.correct, total: last.total })}</em>}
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
      <PageHead area="hoeren" />
      <h2>{t('Lange Dokumente')}</h2>
      <ExerciseList path="hoeren" entries={trainingListening.filter((entry) => entry.format === 'long')} />
      <h2>{t('Drei kurze Dokumente')}</h2>
      <ExerciseList path="hoeren" entries={trainingListening.filter((entry) => entry.format === 'short')} />
      <h2>{t('Echtes Radio und Fernsehen')}</h2>
      <p>{t('Zehn Minuten am Tag gewöhnen dein Ohr an echtes Tempo und echte Stimmen.')}</p>
      <ul className="list">
        <External href="https://francaisfacile.rfi.fr" title="RFI Français facile" text={t('Nachrichten in einfachem Französisch, mit Text')} />
        <External href="https://apprendre.tv5monde.com/fr/exercices/b2-avance" title="TV5MONDE Apprendre" text={t('Videos mit Übungen auf B2')} />
      </ul>
    </>
  )
}

export function ReadingList() {
  return (
    <>
      <PageHead area="lesen" />
      <h2>{t('Artikel mit Fragen')}</h2>
      <ExerciseList path="lesen" entries={trainingReading.filter((entry) => entry.format === 'text')} />
      <h2>{t('Meinungen zuordnen')}</h2>
      <ExerciseList path="lesen" entries={trainingReading.filter((entry) => entry.format === 'opinions')} />
    </>
  )
}

export function SpeakingList() {
  const state = useStore()
  const { log } = state
  const times = (id: string, kind: LogEntry['kind']) => log.filter((entry) => entry.kind === kind && entry.ref === id).length
  const mark = (count: number) => (count ? <em>{t('Einmal gemacht | {n}-mal gemacht', { n: count })}</em> : null)
  const next = speakingStep(state)
  return (
    <>
      <PageHead area="sprechen">{t('Jeden Tag fünf Minuten laut, das bringt mehr als eine Stunde am Sonntag.')}</PageHead>
      <a className="button primary" href={`#/${next.href}`}>
        <Mic aria-hidden="true" />
        {t('Jetzt fünf Minuten sprechen')}
      </a>
      <h2>{t('Vortrag und Debatte')}</h2>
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
      <h2>{t('Aussprache')}</h2>
      <ul className="list">
        {pronunciation.map((unit) => (
          <li key={unit.id}>
            <a href={`#/ueben/aussprache/${unit.id}`}>
              <strong>{tc(unit.title)}</strong>
              {mark(times(unit.id, 'sound'))}
            </a>
          </li>
        ))}
      </ul>
      <h2>{t('Wendungen')}</h2>
      <ul className="list">
        {phraseGroups.map((group) => (
          <li key={group.id}>
            <a href={`#/ueben/wendungen/${group.id}`}>
              <strong>{tc(group.title)}</strong>
              <span>{t('{total} Wendungen', { total: group.phrases.length })}</span>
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
      <PageHead area="schreiben" />
      {state.writings.length > 0 && (
        <>
          <h2>{t('Deine Texte')}</h2>
          <ul className="list">
            {state.writings.map((writing) => {
              const prompt = allWriting.find((entry) => entry.id === writing.promptId)
              return (
                prompt && (
                  <li key={writing.id}>
                    <a href={`#/ueben/text/${writing.id}`}>
                      <strong lang="fr">{prompt.title}</strong>
                      <span>{new Date(writing.at).toLocaleDateString(locale())}</span>
                      <em className="below">{writingStatus(writing)}</em>
                    </a>
                  </li>
                )
              )
            })}
          </ul>
        </>
      )}
      <h2>{t('Themen')}</h2>
      <ul className="list">
        {trainingWriting.map((prompt) => (
          <li key={prompt.id}>
            <a href={`#/ueben/schreiben/${prompt.id}`}>
              <strong lang="fr">{prompt.title}</strong>
              <span>{t(typeLabels[prompt.type])}</span>
              {state.drafts[prompt.id] && <em>{t('Entwurf vorhanden')}</em>}
            </a>
          </li>
        ))}
      </ul>
      <h2>{t('Aufbau lernen')}</h2>
      <ul className="list">
        <li>
          <a href="#/ueben/ordnen">
            <strong>{t('Text ordnen')}</strong>
            <span>{t('Bring die Absätze eines guten Textes in die richtige Reihenfolge')}</span>
          </a>
        </li>
        {modelTexts.map((model) => (
          <li key={model.id}>
            <a href={`#/ueben/muster/${model.id}`}>
              <strong lang="fr">{model.title}</strong>
              <span>{t('Mustertext, {type}', { type: t(typeLabels[model.type]) })}</span>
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
                <strong>{tc(topic.title)}</strong>
                <span>
                  {items.filter((item) => cards[`g:${item.id}`]).length} {t('von {total} begonnen', { total: items.length })}
                </span>
                <Meter share={items.filter((item) => cards[`g:${item.id}`]).length / items.length} />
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
      <PageHead area="grammatik" />
      <TopicList />
    </>
  )
}

export function SpellingList() {
  const { log } = useStore()
  return (
    <>
      <PageHead area="rechtschreibung" />
      <h2>{t('Regeln')}</h2>
      <TopicList group="spelling" />
      <h2>{t('Diktate')}</h2>
      <ul className="list">
        {dictations.map((dictation) => {
          const last = log.findLast((entry) => entry.kind === 'dictation' && entry.ref === dictation.id)
          return (
            <li key={dictation.id}>
              <a href={`#/ueben/diktat/${dictation.id}`}>
                <strong lang="fr">{dictation.title}</strong>
                <span>{dictation.level}</span>
                {last && <em>{t('{correct} % richtig', { correct: last.correct })}</em>}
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
      <PageHead area="wortschatz" />
      <ul className="list">
        {vocabThemes.map((theme) => (
          <li key={theme.id}>
            <a href={`#/ueben/wortschatz/${theme.id}`}>
              <strong>{tc(theme.title)}</strong>
              <span>
                {theme.items.filter((item) => cards[`v:${item.id}`]).length} {t('von {total} begonnen', { total: theme.items.length })}
              </span>
              <Meter share={theme.items.filter((item) => cards[`v:${item.id}`]).length / theme.items.length} />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

/** Kartenabfrage mit Abschluss. Die Auswahl steht beim Öffnen fest. */
export function CardSession({ ids, back, empty }: { ids: string[]; back?: string; empty?: ReactNode }) {
  const start = useStart()
  const [cardIds] = useState(ids)
  const [summary, setSummary] = useState<{ correct: number; total: number } | null>(null)
  if (empty && cardIds.length === 0) return empty
  if (summary || cardIds.length === 0) {
    return (
      <Done
        start={start}
        title={summary ? t('{correct} von {total} richtig', { correct: summary.correct, total: summary.total }) : t('Schon erledigt')}
        back={back}
        cheer={!summary || summary.correct * 2 >= summary.total}
      >
        <p className="lead">{t('Jede Karte kommt wieder, kurz bevor du sie vergisst.')}</p>
      </Done>
    )
  }
  return (
    <>
      <h1 className="hidden">{t('Karten')}</h1>
      <ExerciseRun
        cardIds={cardIds}
        onDone={(result) => {
          setSummary(result)
          scrollTo(0, 0)
        }}
      />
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
  if (!topic) return <p>{t('Dieses Thema gibt es nicht.')}</p>
  const back = topic.group ? 'ueben/rechtschreibung' : 'ueben/grammatik'
  return (
    <>
      <Back to={back}>{topic.group ? t('Rechtschreibung') : t('Grammatik')}</Back>
      {started ? (
        <CardSession
          back={back}
          ids={pickCards(
            topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`),
            cards,
          )}
        />
      ) : (
        <TheoryRun id={id} onStart={() => setStarted(true)} />
      )}
    </>
  )
}

export function VocabRun({ id }: { id: string }) {
  const { cards } = useStore()
  const theme = vocabThemes.find((entry) => entry.id === id)
  if (!theme) return <p>{t('Dieses Thema gibt es nicht.')}</p>
  return (
    <>
      <Back to="ueben/wortschatz">{t('Wortschatz')}</Back>
      <CardSession
        back="ueben/wortschatz"
        ids={pickCards(
          theme.items.map((item) => `v:${item.id}`),
          cards,
        )}
      />
    </>
  )
}

/** Karten aus dem Plan von heute */
export function PlanCards({ kind }: { kind: 'review' | 'new' }) {
  const state = useStore()
  const step = storedPlan()?.steps.find((entry) => entry.kind === kind)
  const [started, setStarted] = useState(kind === 'review' || !step?.topic || !step.cardIds!.some((id) => id.startsWith('g:') && !state.cards[id]))
  if (!step)
    return (
      <p>
        {t('Für heute ist nichts geplant. Zurück zur')} <a href="#/heute">{t('Übersicht')}</a>.
      </p>
    )
  return (
    <>
      <Back to="heute">{t('Heute')}</Back>
      {started ? <CardSession ids={isDone(step, state) ? [] : remaining(step, state)} /> : <TheoryRun id={step.topic!} onStart={() => setStarted(true)} />}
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
    return [
      {
        source: 'spelling' as const,
        wrong: join([...before, token.given, ...after]),
        right: join([...before, token.expected, ...after]),
        rule: `Diktat, Fehlerart: ${spellingErrorLabels[token.error]}.`,
      },
    ]
  })
}

export function DictationPage({ id }: { id: string }) {
  const dictation: Dictation | undefined = dictations.find((entry) => entry.id === id)
  const start = useStart()
  const [result, setResult] = useState<DictationResult | null>(null)
  if (!dictation) return <p>{t('Dieses Diktat gibt es nicht.')}</p>
  if (result) {
    return (
      <Done start={start} title={dictation.title} back="ueben/rechtschreibung">
        <DictationReview result={result} />
      </Done>
    )
  }
  return (
    <>
      <Back to="ueben/rechtschreibung">{t('Rechtschreibung')}</Back>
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
      <PageHead area="karten">{t('Wörter und Wendungen, die du unterwegs triffst. Sie kommen beim Wiederholen mit dran. Schreib Nomen immer mit Artikel.')}</PageHead>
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
          {t('Französisch')}
          <input lang="fr" autoCapitalize="none" value={fr} onChange={(event) => setFr(event.target.value)} />
        </label>
        <label>
          {t('Deutsch')}
          <input lang="de" value={de} onChange={(event) => setDe(event.target.value)} />
        </label>
        <div className="row">
          <button className="primary" disabled={!fr.trim() || !de.trim()}>
            {t('Karte hinzufügen')}
          </button>
        </div>
      </form>
      {words.length === 0 && <Empty>{t('Noch keine Karten. In jeder Hör- und Leseübung kannst du Wörter mit einem Tippen mitnehmen.')}</Empty>}
      <ul className="glosses">
        {words.map((word) => (
          <li key={word.id}>
            <span lang="fr">{word.fr}</span>
            <span lang="de">{word.de}</span>
            <button
              type="button"
              aria-label={t('{fr} entfernen', { fr: word.fr })}
              onClick={() => update((current) => ({ ...current, own: current.own.map((entry) => (entry.id === word.id ? { ...entry, hidden: true } : entry)) }))}
            >
              {t('Entfernen')}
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
      <PageHead area="lektionen">{t('Kurze Lektionen dazu, wie die Prüfung funktioniert und wofür es Punkte gibt.')}</PageHead>
      <ul className="list">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <a href={`#/ueben/lektion/${lesson.id}`}>
              <strong>{tc(lesson.title)}</strong>
              <span>{t('{minutes} Min.', { minutes: lesson.minutes })}</span>
              {log.some((entry) => entry.kind === 'lesson' && entry.ref === lesson.id) && <em>{t('Gelesen')}</em>}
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
  if (!lesson) return <p>{t('Diese Lektion gibt es nicht.')}</p>
  const target = lesson.skill === 'exam' ? null : examStep(state, lesson.skill === 'speaking' ? 'talk' : lesson.skill)
  if (done) {
    return (
      <Done start={start} title={t('Gelesen, jetzt anwenden')} back="ueben/lektionen">
        {target && (
          <p className="lead">
            {t('Passt dazu:')} <a href={`#/${target.href}`}>{stepTitle(target)}</a>
          </p>
        )}
      </Done>
    )
  }
  return (
    <>
      <Back to="ueben/lektionen">{t('Prüfungswissen')}</Back>
      <h1>{tc(lesson.title)}</h1>
      <p className="lead">{tc(lesson.intro)}</p>
      {lesson.sections.map((section, index) => (
        <section key={section.title}>
          <h2>{tc(section.title)}</h2>
          <ul className="plain">
            {section.points.map((point) => (
              <li key={point}>{tc(point)}</li>
            ))}
          </ul>
          {lessonQuiz[lesson.id]?.filter(({ after }) => after === index).map((quiz) => <QuickQuestion key={quiz.question} quiz={quiz} />)}
        </section>
      ))}
      <button
        className="primary"
        type="button"
        onClick={() => {
          if (!state.log.some((entry) => entry.kind === 'lesson' && entry.ref === lesson.id))
            logResult(lesson.skill === 'exam' ? 'reading' : lesson.skill, 1, 1, { kind: 'lesson', ref: lesson.id })
          setDone(true)
          scrollTo(0, 0)
        }}
      >
        {t('Verstanden')}
      </button>
    </>
  )
}
