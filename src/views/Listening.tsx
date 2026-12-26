import { Headphones, Play, Square } from 'lucide-react'
import { Fragment, useState } from 'react'
import { t, tc, type Text } from '../i18n'
import { allListening } from '../content'
import { isRepeat } from '../lib/forecast'
import { getState, logResult } from '../lib/store'
import type { ListeningDoc, ListeningExercise } from '../lib/types'
import { usePlayer, useSaved } from '../lib/use'
import { Tile } from './look'
import { countCorrect, Questions, type Answers } from './Questions'
import { Back, Done, Equalizer, Glosses, PlayButton, PlayerError, Restart, SubmitButton, useStart } from './ui'
import { LifeBuoy, Timer } from '../scenes/signs'

export const speakers: Record<string, Text> = { claire: 'Frau 1', julie: 'Frau 2', marc: 'Mann 1', paul: 'Mann 2' }

interface SheetProps {
  exercise: ListeningExercise
  /** wie in der Prüfung: normale Geschwindigkeit, begrenzte Durchgänge */
  strict: boolean
  name: string
  /** fehlt in der Probeprüfung */
  onCancel?: () => void
  onSubmit: (answers: Answers) => void
}

export function ListeningSheet({ exercise, strict, name, onCancel, onSubmit }: SheetProps) {
  const [saved, setSaved, clear] = useSaved<{ answers: Answers; plays: Record<string, number> }>(name, { answers: {}, plays: {} })
  const [slow, setSlow] = useState(!strict)
  const player = usePlayer()
  const allowed = exercise.format === 'long' ? 2 : 1
  const total = exercise.docs.reduce((sum, doc) => sum + doc.questions.length, 0)
  const answered = Object.keys(saved.answers).length

  async function play(doc: ListeningDoc) {
    const count = (change: number) => setSaved((current) => ({ ...current, plays: { ...current.plays, [doc.id]: (current.plays[doc.id] ?? 0) + change } }))
    count(1)
    const complete = await player.play(doc.id, doc.lines, slow ? 0.85 : 1)
    // Bricht der Ton wegen eines Fehlers ab, zählt der Durchgang nicht.
    if (!complete && strict) count(-1)
  }

  return (
    <>
      {!strict && (
        <label className="switch">
          <input type="checkbox" checked={slow} onChange={(event) => setSlow(event.target.checked)} /> {t('Etwas langsamer abspielen')}
        </label>
      )}
      {exercise.docs.map((doc, index) => {
        const plays = saved.plays[doc.id] ?? 0
        const playing = player.active === doc.id
        const left = allowed - plays
        const from = 1 + exercise.docs.slice(0, index).reduce((sum, entry) => sum + entry.questions.length, 0)
        return (
          <section key={doc.id} className="sheet">
            {exercise.docs.length > 1 && <h2>{t('Dokument {number}', { number: index + 1 })}</h2>}
            <div className="player">
              {strict ? (
                <button className="primary" type="button" disabled={player.active !== null || left <= 0} onClick={() => void play(doc)}>
                  {playing ? <Equalizer /> : <Headphones aria-hidden="true" />}
                  {playing
                    ? t('Läuft …')
                    : left <= 0
                      ? t('Gehört')
                      : allowed === 1
                        ? t('Abspielen (einmal)')
                        : plays === 0
                          ? t('Erster Durchgang')
                          : t('Zweiter Durchgang')}
                </button>
              ) : (
                <button className="primary" type="button" onClick={() => (playing ? player.stop() : void play(doc))}>
                  {playing ? <Square aria-hidden="true" /> : <Play aria-hidden="true" />}
                  {playing ? t('Stopp') : plays ? t('Nochmals abspielen') : t('Abspielen')}
                </button>
              )}
              <span className="hint">{plays === 0 ? t('Lies zuerst die Fragen.') : strict && left > 0 ? t('Prüfe beim zweiten Mal, was offen blieb.') : ''}</span>
            </div>
            <Questions
              group={doc.id}
              from={from}
              questions={doc.questions}
              answers={saved.answers}
              onAnswer={(key, option) => setSaved((current) => ({ ...current, answers: { ...current.answers, [key]: option } }))}
            />
          </section>
        )
      })}
      <PlayerError player={player} />
      <div className="submit">
        <span>{t('{answered} von {total} beantwortet', { answered, total })}</span>
        <SubmitButton
          open={total - answered}
          disabled={answered === 0}
          onSubmit={() => {
            player.stop()
            clear()
            onSubmit(saved.answers)
          }}
        >
          {t('Abgeben')}
        </SubmitButton>
      </div>
      {onCancel && (
        <Restart
          onRestart={() => {
            player.stop()
            clear()
            onCancel()
          }}
        />
      )}
    </>
  )
}

/** Lösungen mit Belegstelle zum Nachhören und dem ganzen Text Zeile für Zeile */
export function ListeningReview({ exercise, answers }: { exercise: ListeningExercise; answers: Answers }) {
  const player = usePlayer()
  const [slow, setSlow] = useState(false)
  const rate = slow ? 0.8 : 1
  return (
    <>
      <PlayerError player={player} />
      <label className="switch">
        <input type="checkbox" checked={slow} onChange={(event) => setSlow(event.target.checked)} /> {t('Langsamer nachhören')}
      </label>
      {exercise.docs.map((doc) => (
        <section key={doc.id} className="sheet">
          <h2 lang="fr">{doc.title}</h2>
          <Questions
            group={doc.id}
            questions={doc.questions}
            answers={answers}
            extra={(question) => {
              const line = doc.lines.find((entry) => entry.text.includes(question.evidence))
              return (
                <>
                  <p lang="fr" className="evidence">
                    {question.evidence}
                  </p>
                  {line && (
                    <PlayButton player={player} id={`${doc.id} ${question.id}`} lines={[line]} rate={rate}>
                      {t('Stelle nachhören')}
                    </PlayButton>
                  )}
                </>
              )
            }}
          />
          <details>
            <summary>{t('Ganzer Text zum Mitlesen')}</summary>
            <p className="hint">{t('Tippe auf eine Zeile, um sie zu hören. Lies danach laut mit, im gleichen Tempo.')}</p>
            <div className="transcript">
              {doc.lines.map((line, index) => (
                <Fragment key={index}>
                  <button
                    type="button"
                    className={player.active === `${doc.id}-${index}` ? 'on' : ''}
                    onClick={() => void player.play(`${doc.id}-${index}`, [line], rate)}
                  >
                    {doc.lines.length > 1 && <small>{t(speakers[line.voice])}</small>}
                    <span lang="fr">{line.text}</span>
                  </button>
                </Fragment>
              ))}
            </div>
          </details>
        </section>
      ))}
      <h2>{t('Wörter aus dieser Übung')}</h2>
      <Glosses words={exercise.words} />
    </>
  )
}

export function ListeningRun({ id }: { id: string }) {
  const exercise = allListening.find((entry) => entry.id === id)
  const start = useStart()
  const [mode, setMode] = useState<'exam' | 'help' | null>(null)
  const [answers, setAnswers] = useState<Answers | null>(null)
  if (!exercise) return <p>{t('Diese Übung gibt es nicht.')}</p>
  const total = exercise.docs.reduce((sum, doc) => sum + doc.questions.length, 0)

  if (answers) {
    const correct = countCorrect(exercise.docs, answers)
    return (
      <>
        <Done start={start} title={t('{correct} von {total} richtig', { correct, total })} back="ueben/hoeren" cheer={correct * 2 >= total}>
          <p className="lead">{t('Schau dir jetzt an, wo die Antworten im Text stecken. Dabei lernst du am meisten.')}</p>
        </Done>
        <ListeningReview exercise={exercise} answers={answers} />
      </>
    )
  }

  return (
    <>
      <Back to="ueben/hoeren">{t('Hören')}</Back>
      <h1 lang="fr">{exercise.title}</h1>
      {mode ? (
        <ListeningSheet
          exercise={exercise}
          strict={mode === 'exam'}
          name={`${exercise.id}-${mode}`}
          onCancel={() => setMode(null)}
          onSubmit={(given) => {
            logResult('listening', countCorrect(exercise.docs, given), total, { kind: mode === 'exam' ? 'exercise' : 'assisted', ref: exercise.id })
            setAnswers(given)
            scrollTo(0, 0)
          }}
        />
      ) : (
        <>
          <p className="lead">
            {tc(exercise.theme)}.{' '}
            {exercise.format === 'long'
              ? t('Ein längeres Dokument, in der Prüfung zweimal zu hören, sechs Fragen.')
              : t('Drei kurze Dokumente, in der Prüfung je einmal zu hören, zusammen sieben Fragen.')}
          </p>
          <div className="choices">
            <button type="button" onClick={() => setMode('exam')}>
              <Tile icon={Timer} tone="listening" />
              <strong>{t('Wie in der Prüfung')}</strong>
              <span>{isRepeat(getState().log, { ref: id, skill: 'listening', at: new Date().toISOString() })
                  ? t('Normales Tempo, begrenzte Durchgänge. Zählt nicht für deine Prognose, weil du die Übung noch kennst.')
                  : t('Normales Tempo, begrenzte Durchgänge. Zählt für deine Prognose.')}</span>
            </button>
            <button type="button" onClick={() => setMode('help')}>
              <Tile icon={LifeBuoy} tone="sun" />
              <strong>{t('Mit Unterstützung')}</strong>
              <span>{t('Etwas langsamer und so oft du willst.')}</span>
            </button>
          </div>
          <details>
            <summary>{t('Wörter vorher anschauen')}</summary>
            <Glosses words={exercise.words} />
          </details>
        </>
      )}
    </>
  )
}
