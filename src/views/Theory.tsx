import { ArrowRight, Lightbulb } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import { grammarTopics } from '../content/grammar'
import type { LessonQuestion } from '../content/lesson-quiz'
import { theory } from '../content/theory'
import { t, tc } from '../i18n'
import { shuffle } from '../lib/shuffle'
import { logResult, useStore } from '../lib/store'
import { Dog, Thumb } from '../scenes/Friends'
import { Prompt } from './Exercises'

/** *Sternchen* werden zu Hervorhebungen. */
export function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, index) => (index % 2 ? <mark key={index}>{part}</mark> : <Fragment key={index}>{part}</Fragment>))}
    </>
  )
}

/** Eine Frage mitten in der Lektion. Sie zählt nicht, sie macht nur wach. */
export function QuickQuestion({ quiz }: { quiz: LessonQuestion }) {
  const [chosen, setChosen] = useState<string | null>(null)
  return (
    <div className="panel quick">
      <p className="meta">{t('Kurz gefragt')}</p>
      <p>
        <strong>{tc(quiz.question)}</strong>
      </p>
      <Choice options={quiz.options} answer={quiz.answer} chosen={chosen} onChoose={setChosen} label={tc} />
      {chosen !== null && (
        <div className="insight" role="status">
          {chosen === quiz.answer ? <Thumb /> : <Dog />}
          <p>{tc(quiz.why)}</p>
        </div>
      )}
    </div>
  )
}

/** Antworten zum Antippen. Die Wahl ist endgültig, danach zeigt sich die richtige. */
export function Choice({
  options,
  answer,
  chosen,
  onChoose,
  label,
}: {
  options: string[]
  answer: string
  chosen: string | null
  onChoose: (option: string) => void
  /** Übersetzt die Antworten. Ohne Angabe sind sie französischer Lernstoff. */
  label?: (option: string) => string
}) {
  const mixed = useMemo(() => shuffle(options), [options])
  return (
    <div className="options three">
      {mixed.map((option) => (
        <button
          key={option}
          type="button"
          lang={label ? undefined : 'fr'}
          disabled={chosen !== null}
          className={chosen === null ? '' : option === answer ? 'right' : option === chosen ? 'wrong' : ''}
          onClick={() => onChoose(option)}
        >
          {label ? label(option) : option}
        </button>
      ))}
    </div>
  )
}

function Summary({ id, onStart, onDiscover }: { id: string; onStart: () => void; onDiscover: () => void }) {
  const topic = grammarTopics.find((entry) => entry.id === id)!
  return (
    <>
      <h1>{tc(topic.title)}</h1>
      <ol className="rules">
        {theory[id].map((step) => (
          <li key={step.title}>
            <strong>{tc(step.title)}</strong>
            <span>{tc(step.rule)}</span>
            <span className="sample" lang="fr">
              <Highlighted text={step.examples[0].fr} />
            </span>
          </li>
        ))}
      </ol>
      <details className="whole">
        <summary>{t('Die ganze Regel')}</summary>
        <p>{tc(topic.rule)}</p>
        <ul className="examples" lang="fr">
          {topic.examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      </details>
      <div className="row">
        <button className="primary" type="button" onClick={onStart}>
          {t('Üben')}
        </button>
        <button type="button" onClick={onDiscover}>
          {t('Schritt für Schritt entdecken')}
        </button>
      </div>
    </>
  )
}

/** Führt in ein Thema ein: Beispiele ansehen, Regel erraten, dann lesen. Wer es kennt, sieht gleich die Übersicht. */
export function TheoryRun({ id, onStart }: { id: string; onStart: () => void }) {
  const topic = grammarTopics.find((entry) => entry.id === id)!
  const steps = theory[id]
  const { cards, log } = useStore()
  const [position, setPosition] = useState(() =>
    log.some((entry) => entry.kind === 'theory' && entry.ref === id) || topic.items.some((item) => cards[`g:${item.id}`]) ? steps.length : 0,
  )
  const [chosen, setChosen] = useState<string | null>(null)
  const [points, setPoints] = useState(0)
  const step = steps[position]

  function discover() {
    setPoints(0)
    setChosen(null)
    setPosition(0)
    scrollTo(0, 0)
  }
  if (!step) return <Summary id={id} onStart={onStart} onDiscover={discover} />

  function advance() {
    if (position === steps.length - 1) logResult(topic.group ?? 'grammar', points, steps.length, { kind: 'theory', ref: id })
    setChosen(null)
    setPosition(position + 1)
    scrollTo(0, 0)
  }

  return (
    <>
      <p className="meta">{t('{topic}, Schritt {number} von {total}', { topic: tc(topic.title), number: position + 1, total: steps.length })}</p>
      <div className="path" aria-hidden="true">
        {steps.map((entry, index) => (
          <i key={entry.title} className={index < position || (index === position && chosen) ? 'past' : index === position ? 'now' : ''} />
        ))}
      </div>
      <section className="discover" key={position}>
        <h1>{tc(step.title)}</h1>
        <div className="samples">
          {step.examples.map(({ fr, de }) => (
            <p key={fr}>
              <span lang="fr">
                <Highlighted text={fr} />
              </span>
              <small lang="de">{de}</small>
            </p>
          ))}
        </div>
        <div className="panel">
          <p className="clue">{t('Was passt hier? Rate ruhig, danach kommt die Regel.')}</p>
          <Prompt text={step.prompt} filled={chosen ?? undefined} state={chosen === null ? undefined : chosen === step.answer ? 'correct' : 'wrong'} />
          <Choice
            options={step.options}
            answer={step.answer}
            chosen={chosen}
            onChoose={(option) => {
              setChosen(option)
              if (option === step.answer) setPoints(points + 1)
            }}
          />
        </div>
        {chosen !== null && (
          <div className="insight" role="status">
            {chosen === step.answer ? <Thumb /> : <Dog />}
            <div>
              <strong>{chosen === step.answer ? t('Richtig. Darum ist es so:') : t('Knapp daneben. So merkst du es dir:')}</strong>
              <p>{tc(step.rule)}</p>
              <button className="primary" type="button" autoFocus onClick={advance}>
                {position === steps.length - 1 ? t('Alles auf einen Blick') : t('Weiter')} <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
      <button
        className="quiet"
        type="button"
        onClick={() => {
          setChosen(null)
          setPosition(steps.length)
        }}
      >
        <Lightbulb aria-hidden="true" /> {t('Kenne ich schon, zur Übersicht')}
      </button>
    </>
  )
}
