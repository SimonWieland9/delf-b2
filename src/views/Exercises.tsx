import { useEffect, useMemo, useRef, useState } from 'react'
import { t, tc } from '../i18n'
import { allGrammarItems, grammarTopics } from '../content/grammar'
import { allVocab } from '../content/vocab'
import { checkAnswer, cue, isTypo, type AnswerResult } from '../lib/answer'
import { hasAudio } from '../lib/audio'
import { complete, voiceFor } from '../lib/audio-key'
import { verbTask } from '../lib/conjugation'
import { Rating } from '../lib/schedule'
import { shuffle } from '../lib/shuffle'
import { addErrors, forgiveTypo, gradeCard, getState, logCard, type State } from '../lib/store'
import { recipes, tenseNames } from '../lib/tenses'
import type { Skill } from '../lib/types'
import { readLocal, usePlayer, writeLocal } from '../lib/use'
import { Cherries, Thumb } from '../scenes/Friends'
import { Clues } from './Speaker'
import { PlayButton, PlayerError } from './ui'

export interface Exercise {
  cardId: string
  skill: Skill
  label: string
  /** Satz mit ___ an der Stelle der Antwort */
  prompt: string
  /** deutsche Bedeutung */
  hint?: string
  /** Die Lücke verlangt eine andere Form als das Wort im Wörterbuch. */
  adapted?: boolean
  /** die falsche Fassung aus dem Fehlerheft */
  written?: string
  answers: string[]
  options?: string[]
  explanation: string
}

const loose = (text: string) =>
  text
    .replace(/[…,;:!?.«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export function toExercise(cardId: string): Exercise | null {
  const id = cardId.slice(2)
  if (cardId.startsWith('g:')) {
    const item = allGrammarItems.find((candidate) => candidate.id === id)
    if (!item) return null
    const topic = grammarTopics.find((candidate) => candidate.id === item.topic)!
    return {
      cardId,
      skill: topic.group ?? 'grammar',
      label: topic.title,
      prompt: item.prompt,
      answers: item.answers,
      options: item.options,
      explanation: item.explanation,
    }
  }
  if (cardId.startsWith('o:')) {
    const word = getState().own.find((entry) => entry.id === id && !entry.hidden)
    return word ? { cardId, skill: 'vocab', label: 'Eigene Karte', prompt: '___', hint: word.de, answers: [word.fr], explanation: word.de } : null
  }
  if (cardId.startsWith('e:')) {
    const error = getState().errors.find((entry) => entry.id === id)
    return error
      ? {
          cardId,
          skill: error.source,
          label: 'Aus deinem Fehlerheft',
          prompt: '___',
          written: error.wrong,
          answers: [error.right],
          explanation: error.rule,
        }
      : null
  }
  if (cardId.startsWith('k:')) {
    const task = verbTask(id)
    if (!task) return null
    const person = task.tense === 'imperatif' ? `, ${['', 'tu', '', 'nous', 'vous'][task.person]}` : ''
    return {
      cardId,
      skill: 'grammar',
      label: 'Verben',
      prompt: `${task.prompt} (${task.verb.infinitive}, ${tenseNames[task.tense]}${person})`,
      hint: task.verb.de,
      answers: task.answers,
      explanation: recipes[task.tense],
    }
  }
  const item = allVocab.find((candidate) => candidate.id === id)
  if (!item) return null
  return { cardId, skill: 'vocab', label: 'Wortschatz', prompt: item.sentence, hint: item.de, adapted: isAdapted(item), answers: [item.gap], explanation: `${item.fr}: ${item.de}` }
}

/** «licencier» wird im Satz zu «licenciée». Steht die Lücke wörtlich im Eintrag, braucht es keinen Hinweis. */
export const isAdapted = ({ fr, gap }: { fr: string; gap: string }) => {
  const words = (text: string) => [...text.toLowerCase().matchAll(/[\p{L}-]+/gu)].map(([word]) => word)
  const entry = words(fr)
  return !words(gap).every((word) => entry.includes(word))
}

const article = /^(?:l’|(?:le|la|les|un|une|des) )/

/** Bei Karten mit Auswahl zählt nur die genaue Wahl, denn dort ist der Akzent oft die Frage. */
export function grade(exercise: Exercise, given: string): AnswerResult {
  if (exercise.options) return exercise.answers.includes(given) ? 'correct' : 'wrong'
  // Im Fehlerheft ist der Akzent oft gerade der Fehler.
  if (exercise.cardId.startsWith('e:')) return checkAnswer(given, exercise.answers) === 'correct' ? 'correct' : 'wrong'
  if (!exercise.cardId.startsWith('o:')) return checkAnswer(given, exercise.answers)
  const answers = exercise.answers.map(loose)
  const result = checkAnswer(loose(given), answers)
  if (result !== 'wrong') return result
  return checkAnswer(
    loose(given),
    answers.map((answer) => answer.replace(article, '')),
  ) === 'wrong'
    ? 'wrong'
    : 'accent'
}

const accents = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']

/** Setzt ein Zeichen an der Schreibmarke ein und lässt sie dahinter stehen. */
export function insertAt(field: HTMLInputElement | HTMLTextAreaElement | null, value: string, letter: string, change: (next: string) => void) {
  const start = field?.selectionStart ?? value.length
  const end = field?.selectionEnd ?? value.length
  change(value.slice(0, start) + letter + value.slice(end))
  requestAnimationFrame(() => field?.setSelectionRange(start + letter.length, start + letter.length))
}

export function AccentKeys({ onInsert }: { onInsert: (letter: string) => void }) {
  return (
    <div className="accents" role="group" aria-label={t('Sonderzeichen einfügen')}>
      {accents.map((letter) => (
        <button key={letter} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => onInsert(letter)}>
          {letter}
        </button>
      ))}
    </div>
  )
}

export function Prompt({ text, filled, state }: { text: string; filled?: string; state?: AnswerResult }) {
  const [before, rest = ''] = text.split('___')
  // Nach einem Apostroph folgt das nächste Wort ohne Abstand: «d’» + «argent».
  const after = filled?.endsWith('’') ? rest.trimStart() : rest
  // Was die Lücke berührt, bleibt mit ihr auf einer Zeile, etwa «l’» oder ein Satzzeichen.
  const [head] = before.match(/[^ ]*$/)!
  const [tail] = after.match(/^[^ ]*/)!
  return (
    <p className="prompt" lang="fr">
      {before.slice(0, before.length - head.length)}
      <span className="glued">
        {head}
        <span className={`gap ${state ?? ''}`}>{filled || '\u00a0'}</span>
        {tail}
      </span>
      {after.slice(tail.length)}
    </p>
  )
}

const solutionOf = ({ prompt, answers }: Exercise) => (prompt === '___' ? answers[0] : complete(prompt, answers[0]))

/** Steht hier etwas, gibt es keine Hörkarten. */
export const silentKey = 'delf-b2-ohne-hoerkarten'

/** Jede dritte Wiederholung eines Wortes kommt als Hörkarte: Satz hören, Wort schreiben. Das übt Ohr und Schreibweise zugleich. */
function byEar({ cardId, options, ...exercise }: Exercise): boolean {
  const card = getState().cards[cardId]?.card
  if (!cardId.startsWith('v:') || options || !card || card.reps % 3 !== 2 || readLocal(silentKey)) return false
  const solution = solutionOf({ cardId, ...exercise })
  return hasAudio(voiceFor(solution), solution)
}

/** So oft kommt eine Karte in einer Sitzung höchstens dran. */
const maxTries = 3

interface Props {
  cardIds: string[]
  onDone: (summary: { correct: number; total: number }) => void
}

/** Abfrage: erst antworten, dann erklären. Falsches kommt am Ende wieder, bis es einmal sitzt. */
export function ExerciseRun({ cardIds, onDone }: Props) {
  const first = useMemo(
    () =>
      cardIds.flatMap((id) => {
        const exercise = toExercise(id)
        return exercise ? [{ ...exercise, ear: byEar(exercise) }] : []
      }),
    [cardIds],
  )
  const [queue, setQueue] = useState(first)
  const [position, setPosition] = useState(0)
  const [value, setValue] = useState('')
  const [result, setResult] = useState<AnswerResult | null>(null)
  const [correct, setCorrect] = useState(0)
  const [helped, setHelped] = useState(false)
  const [before, setBefore] = useState<State | null>(null)
  const player = usePlayer()
  const input = useRef<HTMLInputElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  const exercise = queue[position]
  const isRepeat = position >= first.length
  // Neu gemischt bei jeder Aufgabe, auch beim zweiten Versuch: Der Platz soll nichts verraten.
  const options = useMemo(() => exercise?.options && shuffle(exercise.options), [exercise, position])

  useEffect(() => {
    if (result) next.current?.focus()
    else input.current?.focus()
  }, [position, result])

  // Am Laptop reichen die Ziffern, um eine Antwort zu wählen.
  useEffect(() => {
    const choose = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const option = options?.[Number(event.key) - 1]
      if (option && !result) submit(option)
    }
    addEventListener('keydown', choose)
    return () => removeEventListener('keydown', choose)
  })

  const { play } = player
  const spokenSentence = exercise?.ear && !isRepeat ? solutionOf(exercise) : ''
  useEffect(() => {
    // Beim ersten Mal kann der Browser den Ton verweigern. Der Knopf bleibt.
    if (spokenSentence) void play('solution', [{ voice: voiceFor(spokenSentence), text: spokenSentence }])
  }, [spokenSentence, play])

  if (!exercise) return null

  function submit(given: string) {
    if (result || !given.trim()) return
    const outcome = grade(exercise, given)
    setValue(given)
    setResult(outcome)
    setBefore(getState())
    if (!isRepeat) {
      gradeCard(exercise.cardId, outcome === 'wrong' ? Rating.Again : outcome === 'accent' || helped ? Rating.Hard : Rating.Good)
      logCard(exercise.skill, outcome !== 'wrong')
      if (outcome !== 'wrong') setCorrect((count) => count + 1)
    }
    if (outcome === 'wrong') {
      setQueue((current) => (current.filter((entry) => entry.cardId === exercise.cardId).length < maxTries ? [...current, exercise] : current))
      if (!isRepeat && /^[gv]:/.test(exercise.cardId)) {
        addErrors([
          {
            source: exercise.skill === 'vocab' ? 'vocab' : 'grammar',
            wrong: complete(exercise.prompt, given.trim()),
            right: complete(exercise.prompt, exercise.answers[0]),
            rule: exercise.explanation,
          },
        ])
      }
    }
  }

  function advance() {
    if (position + 1 >= queue.length) {
      onDone({ correct, total: first.length })
      return
    }
    setPosition(position + 1)
    player.stop()
    setValue('')
    setHelped(false)
    setResult(null)
  }

  const solution = solutionOf(exercise)
  const listening = exercise.ear && !isRepeat
  // Der Artikel gehört bei eigenen Karten zur Antwort, soll hier aber nicht mitzählen.
  const initial = /^[vo]:/.test(exercise.cardId) ? cue(exercise.answers[0].replace(article, '')) : null
  const withArticle = exercise.cardId.startsWith('o:') && article.test(exercise.answers[0])
  // Bei Grammatik ist der eine Buchstabe oft gerade die Frage, deshalb nur bei Wörtern.
  const typo = result === 'wrong' && !isRepeat && before && /^[vo]:/.test(exercise.cardId) && isTypo(value, exercise.answers[0])

  const tip = exercise.answers[0].slice(0, Math.max(1, Math.floor(exercise.answers[0].length / (initial ? 2 : 3))))

  function forgive() {
    forgiveTypo(before!, exercise.cardId, exercise.skill)
    setQueue((current) => current.slice(0, -1))
    setCorrect((count) => count + 1)
    setResult('accent')
  }

  return (
    <section className="exercise" aria-live="polite">
      <div className="bar" role="progressbar" aria-label={t('Fortschritt')} aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={position}>
        <span style={{ inlineSize: `${(position / queue.length) * 100}%` }} />
      </div>
      <div className="card" key={position}>
        <p className="topic">{isRepeat ? t('{label}, noch einmal', { label: tc(exercise.label) }) : tc(exercise.label)}</p>
        {listening && !result && (
          <div className="row ear">
            <PlayButton player={player} id="solution" lines={[{ voice: voiceFor(solution), text: solution }]}>
              {t('Satz hören')}
            </PlayButton>
            <span className="clue">{t('Hör zu und schreib das fehlende Wort.')}</span>
            <button
              type="button"
              className="quiet"
              onClick={() => {
                player.stop()
                writeLocal(silentKey, '1')
                setQueue((current) => current.map((entry) => ({ ...entry, ear: false })))
              }}
            >
              {t('Lieber ohne Ton')}
            </button>
          </div>
        )}
        <Prompt text={exercise.prompt} filled={value} state={result ?? undefined} />
        <Clues
          rows={[
            exercise.hint && (!listening || result) && [t('Bedeutung'), <span lang="de">{exercise.hint}</span>],
            exercise.adapted && !result && !listening && [t('Form'), t('an den Satz anpassen, nicht die Grundform')],
            withArticle && !result && [t('Form'), t('mit Artikel')],
            initial && !result && !listening && [t('Anfang'), t('{start} …, {count} Buchstaben', { start: initial.start, count: initial.count })],
            exercise.written && [t('Dein Fehler'), <span lang="fr">{exercise.written}</span>],
            exercise.written && !result && [t('Aufgabe'), t('Schreib es richtig.')],
          ]}
        />

        {options ? (
          <div className="options">
            {options.map((option, index) => (
              <button
                key={option}
                type="button"
                lang="fr"
                disabled={result !== null}
                className={result ? (exercise.answers.includes(option) ? 'right' : option === value ? 'wrong' : '') : ''}
                onClick={() => submit(option)}
              >
                <kbd aria-hidden="true">{index + 1}</kbd>
                {option}
              </button>
            ))}
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              submit(value)
            }}
          >
            <input
              ref={input}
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
              <div className="row">
                <button className="primary" disabled={!value.trim()}>
                  {t('Prüfen')}
                </button>
                {!helped && !exercise.cardId.startsWith('e:') && (
                  <button
                    type="button"
                    className="quiet"
                    onClick={() => {
                      setHelped(true)
                      input.current?.focus()
                    }}
                  >
                    {t('Tipp')}
                  </button>
                )}
                {helped && (
                  <span className="clue">
                    {t('Beginnt mit «')}
                    <span lang="fr">{tip}</span>»
                  </span>
                )}
              </div>
            )}
          </form>
        )}

        {result && (
          <div className={`feedback ${result}`}>
            {result === 'correct' && <Thumb />}
            {result !== 'wrong' && !isRepeat && (
              <span className="plus-one" aria-hidden="true">
                +1 <Cherries />
              </span>
            )}
            <p>
              <strong>
                {result === 'correct'
                  ? t('Richtig.')
                  : result === 'accent' && before && !isRepeat && isTypo(value, exercise.answers[0]) && grade(exercise, value) === 'wrong'
                    ? t('Gut, nur vertippt.')
                    : result === 'accent'
                      ? exercise.cardId.startsWith('o:')
                        ? t('Fast: Achte auf Akzente und Artikel.')
                        : t('Fast: Achte auf die Akzente.')
                      : t('Noch nicht.')}
              </strong>{' '}
              {result !== 'correct' && <span lang="fr">{solution.replace(/’ /g, '’')}</span>}
            </p>
            <p>{tc(exercise.explanation)}</p>
            {exercise.adapted && result === 'wrong' && <p>{t('Im Satz braucht es die angepasste Form: «{form}».', { form: exercise.answers[0] })}</p>}
            <div className="row">
              <button ref={next} className="primary" type="button" onClick={advance}>
                {t('Weiter')}
              </button>
              {typo && (
                <button type="button" onClick={forgive}>
                  {t('Nur vertippt')}
                </button>
              )}
              {!/[…/]/.test(solution) && (
                <PlayButton player={player} id="solution" lines={[{ voice: voiceFor(solution), text: solution }]}>
                  {t('Anhören')}
                </PlayButton>
              )}
            </div>
            <PlayerError player={player} />
          </div>
        )}
      </div>
    </section>
  )
}
