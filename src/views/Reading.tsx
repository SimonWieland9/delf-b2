import { useState } from 'react'
import { t, tc } from '../i18n'
import { allReading } from '../content'
import { isRepeat } from '../lib/forecast'
import { getState, logResult } from '../lib/store'
import type { ReadingExercise } from '../lib/types'
import { useSaved } from '../lib/use'
import { Tile } from './look'
import { countCorrect, Questions, type Answers } from './Questions'
import { Back, Countdown, Done, Glosses, Restart, SubmitButton, useStart } from './ui'
import { LifeBuoy, Timer } from '../scenes/signs'

/** Hebt Belegstellen im Text hervor. */
function Marked({ text, marks }: { text: string; marks: string[] }) {
  const spots = marks
    .map((mark) => ({ start: text.indexOf(mark), end: text.indexOf(mark) + mark.length }))
    .filter((spot) => spot.start >= 0)
    .sort((a, b) => a.start - b.start)
  const parts = []
  let position = 0
  for (const { start, end } of spots) {
    if (start < position) continue
    parts.push(text.slice(position, start), <mark key={start}>{text.slice(start, end)}</mark>)
    position = end
  }
  return (
    <>
      {parts}
      {text.slice(position)}
    </>
  )
}

export function ReadingText({ exercise, marks = [] }: { exercise: ReadingExercise; marks?: string[] }) {
  if (exercise.format === 'text') {
    return (
      <div className="reading" lang="fr">
        <Marked text={exercise.text} marks={marks} />
      </div>
    )
  }
  return (
    <div className="reading" lang="fr">
      <p>
        <strong>{exercise.topic}</strong>
      </p>
      {exercise.people.map((person) => (
        <section key={person.name}>
          <h3>{person.name}</h3>
          <Marked text={person.text} marks={marks} />
        </section>
      ))}
    </div>
  )
}

export function ReadingSheet({ exercise, answers, onAnswer }: { exercise: ReadingExercise; answers: Answers; onAnswer?: (key: string, option: number) => void }) {
  const marks = onAnswer ? [] : exercise.questions.map((question) => question.evidence)
  return (
    <div className="split">
      <ReadingText exercise={exercise} marks={marks} />
      <div>
        {exercise.format === 'opinions' && <p className="hint">{t('Wer vertritt diese Meinung? Eine Person kann mehrmals vorkommen.')}</p>}
        <Questions
          group={exercise.id}
          questions={exercise.questions}
          answers={answers}
          onAnswer={onAnswer}
          extra={(question) => (
            <p lang="fr" className="evidence">
              {question.evidence}
            </p>
          )}
        />
      </div>
    </div>
  )
}

export function ReadingRun({ id }: { id: string }) {
  const exercise = allReading.find((entry) => entry.id === id)
  const start = useStart()
  const [saved, setSaved, clear] = useSaved<{ mode: 'exam' | 'help' | null; since: number; answers: Answers }>(id, { mode: null, since: 0, answers: {} })
  const [submitted, setSubmitted] = useState<Answers | null>(null)
  if (!exercise) return <p>{t('Diese Übung gibt es nicht.')}</p>
  const total = exercise.questions.length

  if (submitted) {
    return (
      <>
        <Done
          start={start}
          title={t('{done} von {total} richtig', { done: countCorrect([exercise], submitted), total })}
          back="ueben/lesen"
          cheer={countCorrect([exercise], submitted) * 2 >= total}
        >
          <p className="lead">{t('Die Belegstellen sind im Text markiert. Vergleiche sie mit den falschen Antworten: Welche Falle steckte darin?')}</p>
        </Done>
        <ReadingSheet exercise={exercise} answers={submitted} />
        <h2>{t('Wörter aus diesem Text')}</h2>
        <Glosses words={exercise.words} />
      </>
    )
  }

  const answered = Object.keys(saved.answers).length
  return (
    <>
      <Back to="ueben/lesen">{t('Lesen')}</Back>
      <h1 lang="fr">{exercise.title}</h1>
      {saved.mode ? (
        <>
          {saved.mode === 'exam' ? (
            <Countdown since={saved.since} minutes={20} />
          ) : (
            <details open>
              <summary>{t('Hilfe zum Wortschatz')}</summary>
              <Glosses words={exercise.words} />
            </details>
          )}
          <ReadingSheet
            exercise={exercise}
            answers={saved.answers}
            onAnswer={(key, option) => setSaved((current) => ({ ...current, answers: { ...current.answers, [key]: option } }))}
          />
          <div className="submit">
            <span>{t('{answered} von {total} beantwortet', { answered, total })}</span>
            <SubmitButton
              open={total - answered}
              disabled={answered === 0}
              onSubmit={() => {
                logResult('reading', countCorrect([exercise], saved.answers), total, { kind: saved.mode === 'exam' ? 'exercise' : 'assisted', ref: exercise.id })
                clear()
                setSubmitted(saved.answers)
                scrollTo(0, 0)
              }}
            >
              {t('Abgeben')}
            </SubmitButton>
          </div>
          <Restart onRestart={() => setSaved({ mode: null, since: 0, answers: {} })} />
        </>
      ) : (
        <>
          <p className="lead">
            {tc(exercise.theme)}. {exercise.format === 'text' ? t('Ein Text mit sechs Fragen.') : t('Vier Personen äussern sich. Ordne sieben Aussagen zu.')}
          </p>
          <div className="choices">
            <button type="button" onClick={() => setSaved((current) => ({ ...current, mode: 'exam', since: Date.now() }))}>
              <Tile icon={Timer} tone="reading" />
              <strong>{t('Wie in der Prüfung')}</strong>
              <span>{isRepeat(getState().log, { ref: id, skill: 'reading', at: new Date().toISOString() })
                  ? t('20 Minuten, ohne Hilfe. Zählt nicht für deine Prognose, weil du die Übung noch kennst.')
                  : t('20 Minuten, ohne Hilfe. Zählt für deine Prognose.')}</span>
            </button>
            <button type="button" onClick={() => setSaved((current) => ({ ...current, mode: 'help' }))}>
              <Tile icon={LifeBuoy} tone="sun" />
              <strong>{t('Mit Unterstützung')}</strong>
              <span>{t('Schwierige Wörter erklärt, keine Uhr.')}</span>
            </button>
          </div>
        </>
      )}
    </>
  )
}
