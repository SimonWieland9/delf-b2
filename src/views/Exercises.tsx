import { useEffect, useMemo, useRef, useState } from 'react'
import { allGrammarItems, grammarTopics } from '../content/grammar'
import { allVocab } from '../content/vocab'
import { checkAnswer, type AnswerResult } from '../lib/answer'
import { Rating } from '../lib/schedule'
import { speak } from '../lib/speech'
import { addErrors, gradeCard, logResult } from '../lib/store'

export interface Exercise {
  cardId: string
  label: string
  prompt: string
  hint?: string
  answers: string[]
  options?: string[]
  explanation: string
}

export function toExercise(cardId: string): Exercise | null {
  const id = cardId.slice(2)
  if (cardId.startsWith('g:')) {
    const item = allGrammarItems.find((candidate) => candidate.id === id)
    if (!item) return null
    const topic = grammarTopics.find((candidate) => candidate.id === item.topic)!
    return { cardId, label: topic.title, prompt: item.prompt, answers: item.answers, options: item.options, explanation: item.explanation }
  }
  const item = allVocab.find((candidate) => candidate.id === id)
  if (!item) return null
  return { cardId, label: 'Wortschatz', prompt: item.sentence, hint: item.de, answers: [item.gap], explanation: `${item.fr}: ${item.de}` }
}

/** Setzt die Antwort ein und entfernt Hinweise wie «(être)». */
export function complete(prompt: string, answer: string): string {
  const sentence = prompt.replace('___', answer).replace(/\s*\([^)]*\)/g, '')
  return sentence.charAt(0).toUpperCase() + sentence.slice(1)
}

const accents = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']

export function AccentKeys({ onInsert }: { onInsert: (letter: string) => void }) {
  return (
    <div className="accents" role="group" aria-label="Sonderzeichen einfügen">
      {accents.map((letter) => (
        <button key={letter} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => onInsert(letter)}>
          {letter}
        </button>
      ))}
    </div>
  )
}

export function Prompt({ text, filled, state }: { text: string; filled?: string; state?: AnswerResult }) {
  const [before, after = ''] = text.split('___')
  return (
    <p className="prompt" lang="fr">
      {before}
      <span className={`gap ${state ?? ''}`}>{filled || '\u00a0'}</span>
      {after}
    </p>
  )
}

interface Props {
  cardIds: string[]
  onDone: (summary: { correct: number; total: number }) => void
}

/** Abfrage: erst antworten, dann erklären. Falsches kommt am Ende noch einmal. */
export function ExerciseRun({ cardIds, onDone }: Props) {
  const first = useMemo(() => cardIds.flatMap((id) => toExercise(id) ?? []), [cardIds])
  const [queue, setQueue] = useState(first)
  const [position, setPosition] = useState(0)
  const [value, setValue] = useState('')
  const [result, setResult] = useState<AnswerResult | null>(null)
  const [correct, setCorrect] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  const exercise = queue[position]
  const isRepeat = position >= first.length

  useEffect(() => {
    if (result) next.current?.focus()
    else input.current?.focus()
  }, [position, result])

  if (!exercise) return null

  function submit(given: string) {
    if (result || !given.trim()) return
    const outcome = checkAnswer(given, exercise.answers)
    setValue(given)
    setResult(outcome)
    const skill = exercise.cardId.startsWith('g:') ? 'grammar' : 'vocab'
    if (!isRepeat) {
      gradeCard(exercise.cardId, outcome === 'correct' ? Rating.Good : outcome === 'accent' ? Rating.Hard : Rating.Again)
      logResult(skill, outcome === 'wrong' ? 0 : 1, 1)
      if (outcome !== 'wrong') setCorrect((count) => count + 1)
    }
    if (outcome === 'wrong' && !isRepeat) {
      setQueue((current) => [...current, exercise])
      addErrors([{ source: skill, wrong: complete(exercise.prompt, given.trim()), right: complete(exercise.prompt, exercise.answers[0]), rule: exercise.explanation }])
    }
  }

  function advance() {
    if (position + 1 >= queue.length) {
      onDone({ correct, total: first.length })
      return
    }
    setPosition(position + 1)
    setValue('')
    setResult(null)
  }

  function insert(letter: string) {
    const field = input.current
    const start = field?.selectionStart ?? value.length
    const end = field?.selectionEnd ?? value.length
    setValue(value.slice(0, start) + letter + value.slice(end))
    requestAnimationFrame(() => field?.setSelectionRange(start + 1, start + 1))
  }

  const solution = complete(exercise.prompt, exercise.answers[0])

  return (
    <section className="exercise" aria-live="polite">
      <div className="bar" role="progressbar" aria-label="Fortschritt" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={position}>
        <span style={{ inlineSize: `${(position / queue.length) * 100}%` }} />
      </div>
      <p className="meta">{isRepeat ? `${exercise.label}, zweiter Versuch` : exercise.label}</p>
      <Prompt text={exercise.prompt} filled={value} state={result ?? undefined} />
      {exercise.hint && <p className="hint">{exercise.hint}</p>}

      {exercise.options ? (
        <div className="options">
          {exercise.options.map((option) => (
            <button
              key={option}
              type="button"
              lang="fr"
              disabled={result !== null}
              className={result ? (exercise.answers.includes(option) ? 'right' : option === value ? 'wrong' : '') : ''}
              onClick={() => submit(option)}
            >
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
            aria-label="Antwort"
            lang="fr"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={value}
            readOnly={result !== null}
            onChange={(event) => setValue(event.target.value)}
          />
          {!result && <AccentKeys onInsert={insert} />}
          {!result && (
            <button className="primary" disabled={!value.trim()}>
              Prüfen
            </button>
          )}
        </form>
      )}

      {result && (
        <div className={`feedback ${result}`}>
          <p>
            <strong>{result === 'correct' ? 'Richtig.' : result === 'accent' ? 'Fast: Achte auf die Akzente.' : 'Noch nicht.'}</strong>{' '}
            {result !== 'correct' && <span lang="fr">{solution}</span>}
          </p>
          <p>{exercise.explanation}</p>
          <div className="row">
            <button ref={next} className="primary" type="button" onClick={advance}>
              Weiter
            </button>
            <button type="button" onClick={() => void speak(solution)}>
              Anhören
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
