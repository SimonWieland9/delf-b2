import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { t, tc } from '../i18n'
import { checkAnswer, type AnswerResult } from '../lib/answer'
import { pastSimple } from '../content/verbs'
import { complete, voiceFor } from '../lib/audio-key'
import { conjugate, findVerb, hasTense, pastInfinitive, personsOf, presentParticiple, randomTask, subject, verbs, verbTask, type Person, type Tense, type VerbTask } from '../lib/conjugation'
import { perDice, travelStops } from '../lib/rounds'
import { Rating } from '../lib/schedule'
import { getState, gradeCard, logResult, useStore } from '../lib/store'
import { allTenses, recipes, tenseNames } from '../lib/tenses'
import { readLocal, usePlayer, writeLocal } from '../lib/use'
import { Dog, Thumb } from '../scenes/Friends'
import { AccentKeys, insertAt, Prompt } from './Exercises'
import { Pay } from './Pay'
import { Clues } from './Speaker'
import { Back, Done, PageHead, PlayButton, PlayerError, useStart } from './ui'
import { Dices, Route, Table2, Zap } from '../scenes/signs'

const back = 'ueben/verben'
const tensesKey = 'delf-b2-zeiten'
const starters: Tense[] = ['present', 'imparfait', 'passe', 'futur', 'conditionnel', 'subjonctif']

function storedTenses(): Tense[] {
  const list = (readLocal(tensesKey) ?? '').split(',').filter((entry): entry is Tense => (allTenses as string[]).includes(entry))
  return list.length ? list : starters
}

/** Der Vorrat wächst mit der Übung: zuerst die 26 häufigsten Verben, nach jeder Runde vier weitere. */
const pool = () => verbs.slice(0, 26 + getState().log.filter((entry) => entry.kind === 'verbs').length * 4)

/** Falsches kommt als Karte in die Wiederholung, Richtiges festigt eine vorhandene Karte. */
function record(task: VerbTask, result: AnswerResult) {
  const card = `k:${task.id}`
  if (result === 'wrong') gradeCard(card, Rating.Again)
  else if (getState().cards[card]) gradeCard(card, result === 'accent' ? Rating.Hard : Rating.Good)
}

const personLabel = (task: VerbTask) => {
  if (task.tense === 'imperatif') return ['', 'tu', '', 'nous', 'vous'][task.person]
  return subject(task.person, 'x', task.id.endsWith('f')).trim()
}

const reelTenses = allTenses.map((tense) => tenseNames[tense])
const reelPersons = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles']

/** Drei Würfel, die kurz rollen und dann stehen bleiben */
function Roll({ task }: { task: VerbTask }) {
  const [tick, setTick] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 9 : 0))
  useEffect(() => {
    if (tick >= 9) return
    const timer = setTimeout(() => setTick(tick + 1), 45 + tick * 9)
    return () => clearTimeout(timer)
  }, [tick])
  const face = (list: string[], stop: number, value: string) => (tick >= stop ? value : list[(tick * 5 + stop) % list.length])
  const faces = [
    { stop: 5, text: face(reelPersons, 5, personLabel(task)) },
    { stop: 7, text: face(verbs.slice(0, 26).map((verb) => verb.infinitive), 7, task.verb.infinitive) },
    { stop: 9, text: face(reelTenses, 9, tenseNames[task.tense]) },
  ]
  return (
    <div className="dice" lang="fr">
      {faces.map(({ stop, text }) => (
        <span key={stop} className={tick >= stop ? 'still' : ''}>
          {text}
        </span>
      ))}
    </div>
  )
}

/** Eine Form tippen, dann sehen, wie sie gebaut ist */
function TypeForm({ task, top, onDone }: { task: VerbTask; top?: ReactNode; onDone: (right: boolean) => void }) {
  const [value, setValue] = useState('')
  const [result, setResult] = useState<AnswerResult | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const player = usePlayer()
  const solution = complete(task.prompt, task.answers[0])
  return (
    <section className="exercise">
      <div className="card">
        {top}
        <Prompt text={task.prompt} filled={value} state={result ?? undefined} />
        <Clues
          rows={[
            [t('Verb'), <span lang="fr">{task.verb.infinitive}</span>],
            [t('Zeit'), <span lang="fr">{tenseNames[task.tense]}{task.tense === 'imperatif' && `, ${personLabel(task)}`}</span>],
            [t('Bedeutung'), <span lang="de">{task.verb.de}</span>],
          ]}
        />
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (result || !value.trim()) return
            const outcome = checkAnswer(value, task.answers)
            record(task, outcome)
            setResult(outcome)
          }}
        >
          <input
            ref={input}
            autoFocus
            aria-label={t('Antwort')}
            lang="fr"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={value}
            readOnly={result !== null}
            onChange={(event) => setValue(event.target.value)}
          />
          {!result && <AccentKeys onInsert={(letter) => insertAt(input.current, value, letter, setValue)} />}
          {!result && (
            <button className="primary" disabled={!value.trim()}>
              {t('Prüfen')}
            </button>
          )}
        </form>
        {result && (
          <div className={`feedback ${result}`} role="status">
            {result === 'correct' && <Thumb />}
            <p>
              <strong>{result === 'correct' ? t('Richtig.') : result === 'accent' ? t('Fast: Achte auf die Akzente.') : t('Noch nicht.')}</strong>{' '}
              {result !== 'correct' && <span lang="fr">{task.answers[0]}</span>}
            </p>
            {result !== 'correct' && <p>{tc(recipes[task.tense])}</p>}
            <div className="row">
              <button className="primary" type="button" autoFocus onClick={() => onDone(result !== 'wrong')}>
                {t('Weiter')}
              </button>
              <PlayButton player={player} id="form" lines={[{ voice: voiceFor(solution), text: solution }]}>
                {t('Anhören')}
              </PlayButton>
            </div>
            <PlayerError player={player} />
          </div>
        )}
      </div>
    </section>
  )
}

// Verbwürfel -----------------------------------------------------------------

export function DiceRun() {
  const start = useStart()
  const [tasks] = useState(() => {
    const tenses = storedTenses()
    const list = new Map<string, VerbTask>()
    for (let tries = 0; list.size < perDice && tries < 500; tries++) {
      const task = randomTask(pool(), tenses)
      list.set(task.id, task)
    }
    return [...list.values()]
  })
  const [index, setIndex] = useState(0)
  const [points, setPoints] = useState(0)
  const [streak, setStreak] = useState(0)
  const task = tasks[index]
  if (!task) {
    return (
      <Done start={start} title={t('{correct} von {total} richtig', { correct: points, total: tasks.length })} back={back} cheer={points * 2 >= tasks.length}>
        <p className="lead">{t('Was noch nicht sass, kommt beim Wiederholen von selbst zurück.')}</p>
      </Done>
    )
  }
  return (
    <>
      <Back to={back}>{t('Verben')}</Back>
      <h1>{t('Verbwürfel')}</h1>
      <p className="meta">
        {t('Wurf {number} von {total}', { number: index + 1, total: tasks.length })}
        {streak > 1 && <strong className="streak"> {t('{n} in Folge', { n: streak })}</strong>}
      </p>
      <TypeForm
        key={task.id}
        task={task}
        top={<Roll task={task} />}
        onDone={(right) => {
          const total = points + (right ? 1 : 0)
          setPoints(total)
          setStreak(right ? streak + 1 : 0)
          if (index === tasks.length - 1) logResult('grammar', total, tasks.length, { kind: 'verbs', ref: 'dice' })
          setIndex(index + 1)
        }}
      />
    </>
  )
}

// Zeitreise ------------------------------------------------------------------

/** Ein Verb reist durch die Zeiten. Cerise läuft mit. */
export function TimeRun() {
  const start = useStart()
  const [tasks] = useState(() => {
    const candidates = pool().filter((verb) => !verb.impersonal)
    const verb = candidates[Math.floor(Math.random() * candidates.length)]
    const person = Math.floor(Math.random() * 6) as Person
    return travelStops.map((tense) => verbTask(`${verb.infinitive}|${tense}|${person}`)!)
  })
  const [index, setIndex] = useState(0)
  const [points, setPoints] = useState(0)
  const task = tasks[index]
  const { infinitive } = tasks[0].verb
  if (!task) {
    return (
      <Done start={start} title={t('{correct} von {total} richtig', { correct: points, total: tasks.length })} back={back} cheer={points * 2 >= tasks.length}>
        <p className="lead">
          <a href={`#/ueben/verben/${encodeURIComponent(infinitive)}`}>{t('Alle Formen von «{verb}» ansehen', { verb: infinitive })}</a>
        </p>
      </Done>
    )
  }
  return (
    <>
      <Back to={back}>{t('Verben')}</Back>
      <h1>
        {t('Zeitreise mit')} <span lang="fr">«{infinitive}»</span>
      </h1>
      <div className="timeline" lang="fr">
        <span className="walker" style={{ insetInlineStart: `${(index / (tasks.length - 1)) * 100}%` }} aria-hidden="true">
          <Dog />
        </span>
        <ol>
          {tasks.map(({ tense }, position) => (
            <li key={tense} className={position < index ? 'past' : ''} aria-current={position === index ? 'step' : undefined}>
              <span>{tenseNames[tense]}</span>
            </li>
          ))}
        </ol>
      </div>
      <TypeForm
        key={task.id}
        task={task}
        onDone={(right) => {
          const total = points + (right ? 1 : 0)
          setPoints(total)
          if (index === tasks.length - 1) logResult('grammar', total, tasks.length, { kind: 'verbs', ref: 'time' })
          setIndex(index + 1)
        }}
      />
    </>
  )
}

// Formen-Blitz ---------------------------------------------------------------

const seconds = 60
/** So viele falsche Formen einer Runde werden Karten, sonst verdrängen sie beim Wiederholen alles andere. */
const mostCards = 5
const shuffle = <T,>(list: T[]) =>
  list
    .map((value) => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ value }) => value)

/** Eine richtige und drei falsche Formen desselben Verbs. Gleichlautendes ist erlaubt, denn genau das ist die Falle. */
function quickTask(tenses: Tense[]) {
  const task = randomTask(pool(), tenses)
  const others = shuffle(
    allTenses
      .filter((tense) => hasTense(task.verb, tense))
      .flatMap((tense) => personsOf(task.verb, tense).map((person) => conjugate(task.verb, tense, person, task.id.endsWith('f'))[0])),
  ).filter((form) => !task.answers.includes(form))
  const near = others.filter((form) => form.split(' ').length === task.answers[0].split(' ').length)
  return { task, options: shuffle([task.answers[0], ...[...new Set([...near, ...others])].slice(0, 3)]) }
}

export function FormsRun() {
  const { log } = useStore()
  const start = useStart()
  const [tenses] = useState(storedTenses)
  const [best] = useState(() => Math.max(0, ...log.filter((entry) => entry.kind === 'verbs' && entry.ref === 'blitz').map((entry) => entry.correct)))
  const [startedAt, setStartedAt] = useState(0)
  const [left, setLeft] = useState(seconds)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [chosen, setChosen] = useState<string | null>(null)
  const { task, options } = useMemo(() => quickTask(tenses), [tenses, round])
  const over = startedAt > 0 && left <= 0

  useEffect(() => {
    if (!startedAt) return
    const timer = setInterval(() => setLeft(Math.max(0, seconds - Math.floor((Date.now() - startedAt) / 1000))), 200)
    return () => clearInterval(timer)
  }, [startedAt])
  useEffect(() => {
    if (over && score.total) logResult('grammar', score.correct, score.total, { kind: 'verbs', ref: 'blitz' })
    // Nur beim Ablaufen der Zeit eintragen.
  }, [over])
  useEffect(() => {
    if (chosen === null) return
    const timer = setTimeout(
      () => {
        setChosen(null)
        setRound((current) => current + 1)
      },
      task.answers.includes(chosen) ? 200 : 1300,
    )
    return () => clearTimeout(timer)
  }, [chosen, task])

  if (over) {
    return (
      <Done start={start} title={t('{n} Form in einer Minute | {n} Formen in einer Minute', { n: score.correct })} back={back} cheer={score.correct > 0}>
        <p className="lead">{score.correct > best ? t('Neuer Rekord.') : t('Dein Rekord: {best}.', { best })}</p>
      </Done>
    )
  }
  if (!startedAt) {
    return (
      <>
        <Back to={back}>{t('Verben')}</Back>
        <h1>{t('Formen-Blitz')}</h1>
        <p className="lead">{t('Eine Minute, vier Formen zur Wahl. Tippe die an, die in den Satz passt.')}</p>
        <button className="primary" type="button" onClick={() => setStartedAt(Date.now())}>
          {t('Los')}
        </button>
      </>
    )
  }
  return (
    <>
      <div className="bar" aria-hidden="true">
        <span style={{ inlineSize: `${(left / seconds) * 100}%` }} />
      </div>
      <p className="meta" role="timer">
        {t('{left} Sekunden, {correct} richtig', { left, correct: score.correct })}
      </p>
      <Prompt key={round} text={task.prompt} filled={chosen === null ? undefined : task.answers[0]} state={chosen === null ? undefined : 'correct'} />
      <Clues
        rows={[
          [t('Verb'), <span lang="fr">{task.verb.infinitive}</span>],
          [t('Zeit'), <span lang="fr">{tenseNames[task.tense]}{task.tense === 'imperatif' && `, ${personLabel(task)}`}</span>],
        ]}
      />
      <div className="options">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            lang="fr"
            className={chosen === null ? '' : task.answers.includes(option) ? 'right' : option === chosen ? 'wrong' : ''}
            onClick={() => {
              if (chosen !== null) return
              const correct = task.answers.includes(option)
              if (!correct && score.total - score.correct < mostCards) record(task, 'wrong')
              setScore({ correct: score.correct + (correct ? 1 : 0), total: score.total + 1 })
              setChosen(option)
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </>
  )
}

// Übersicht ------------------------------------------------------------------

export function VerbHub() {
  const { cards } = useStore()
  const [tenses, setTenses] = useState(storedTenses)
  const [query, setQuery] = useState('')
  const open = Object.keys(cards).filter((id) => id.startsWith('k:')).length
  const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const found = verbs.filter((verb) => plain(`${verb.infinitive} ${verb.de}`).includes(plain(query.trim())))
  const games = [
    { href: 'wuerfel', icon: Dices, title: t('Verbwürfel'), text: t('Zehn Würfe: Person, Verb, Zeit') },
    { href: 'zeitreise', icon: Route, title: t('Zeitreise'), text: t('Ein Verb durch sieben Zeiten') },
    { href: 'formen', icon: Zap, title: t('Formen-Blitz'), text: t('60 Sekunden, vier zur Wahl') },
  ]
  return (
    <>
      <PageHead area="verben">{t('Kurze Runden, bis die Formen von selbst kommen. Falsches kommt beim Wiederholen zurück.')}</PageHead>
      <div className="games">
        {games.map(({ href, icon: Icon, title, text }) => (
          <a key={href} href={`#/ueben/${href}`}>
            <Icon aria-hidden="true" />
            <strong>{title}</strong>
            <span>{text}</span>
            <Pay href={`ueben/${href}`} />
          </a>
        ))}
      </div>
      {open > 0 && <p className="hint">{t('{n} Form ist in deiner Wiederholung. | {n} Formen sind in deiner Wiederholung.', { n: open })}</p>}
      <h2>{t('Welche Zeiten willst du üben?')}</h2>
      <div className="chips toggles" lang="fr">
        {allTenses.map((tense) => (
          <button
            key={tense}
            type="button"
            aria-pressed={tenses.includes(tense)}
            onClick={() => {
              const next = tenses.includes(tense) ? tenses.filter((entry) => entry !== tense) : [...tenses, tense]
              if (!next.length) return
              setTenses(next)
              writeLocal(tensesKey, next.join())
            }}
          >
            {tenseNames[tense]}
          </button>
        ))}
      </div>
      <h2>{t('So werden die Zeiten gebaut')}</h2>
      <div className="recipes">
        {allTenses.map((tense) => {
          const task = verbTask(`${tense === 'imperatif' ? 'parler' : 'venir'}|${tense}|${tense === 'imperatif' ? 1 : 3}`)!
          return (
            <details key={tense}>
              <summary lang="fr">{tenseNames[tense]}</summary>
              <p>{tc(recipes[tense])}</p>
              <p className="sample" lang="fr">
                {complete(task.prompt, task.answers[0])}
              </p>
            </details>
          )
        })}
      </div>
      <h2>
        <Table2 aria-hidden="true" /> {t('Verbtabellen')}
      </h2>
      <input type="search" lang="fr" aria-label={t('Verb suchen')} placeholder={t('Verb suchen')} value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul className="verb-list">
        {found.map((verb) => (
          <li key={verb.infinitive}>
            <a href={`#/ueben/verben/${encodeURIComponent(verb.infinitive)}`}>
              <strong lang="fr">{verb.infinitive}</strong>
              <span lang="de">{verb.de}</span>
            </a>
          </li>
        ))}
      </ul>
      {found.length === 0 && <p className="hint">{t('Dieses Verb ist nicht dabei.')}</p>}
    </>
  )
}

export function VerbPage({ id }: { id: string }) {
  const verb = findVerb(id)
  const player = usePlayer()
  if (!verb) return <h1>{t('Dieses Verb ist nicht dabei.')}</h1>
  const line = (tense: Tense, person: Person) => {
    const form = conjugate(verb, tense, person)[0]
    if (tense === 'imperatif') return `${form}\u00a0!`
    const text = subject(person, form) + form
    return tense.startsWith('subjonctif') ? (person === 2 || person === 5 ? `qu’${text}` : `que ${text}`) : text
  }
  const simple = pastSimple.find(([infinitive]) => infinitive === verb.infinitive)
  const others = [
    { name: 'participe présent', form: presentParticiple(verb) },
    { name: 'infinitif passé', form: pastInfinitive(verb) },
  ].filter(({ form }) => form)
  return (
    <>
      <Back to={back}>{t('Verben')}</Back>
      <h1 lang="fr">{verb.infinitive}</h1>
      <p className="lead" lang="de">
        {verb.de}
      </p>
      <div className="conjugation" lang="fr">
        {allTenses
          .filter((tense) => hasTense(verb, tense))
          .map((tense) => {
            const lines = personsOf(verb, tense).map((person) => line(tense, person))
            return (
              <section key={tense}>
                <h2>{tenseNames[tense]}</h2>
                <ul>
                  {lines.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
                <PlayButton player={player} id={tense} lines={[{ voice: 'claire', text: `${lines.join(', ')}.` }]}>
                  {t('Anhören')}
                </PlayButton>
              </section>
            )
          })}
      </div>
      {(others.length > 0 || simple) && (
        <>
          <h2>{t('Weitere Formen')}</h2>
          <ul className="glosses two">
            {others.map(({ name, form }) => (
              <li key={name}>
                <span lang="fr">{form}</span>
                <span lang="fr">{name}</span>
              </li>
            ))}
            {simple && (
              <li>
                <span lang="fr">
                  {[`il ${simple[1]}`, ...(simple[2] ? [`ils ${simple[2]}`] : [])].join(', ')}
                </span>
                <span>
                  <span lang="fr">passé simple</span>, {t('nur zum Erkennen beim Lesen')}
                </span>
              </li>
            )}
          </ul>
        </>
      )}
      <PlayerError player={player} />
    </>
  )
}
