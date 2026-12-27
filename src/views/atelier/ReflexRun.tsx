import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { reflexUnits } from '../../content/atelier/reflexes'
import { t, tc } from '../../i18n'
import { fit, ownLine } from '../../lib/forms'
import { logResult } from '../../lib/store'
import { usePlayer, useSaved } from '../../lib/use'
import { Done, Equalizer, PlayButton, PlayerError, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'

const pauses = [9, 6, 4]
type Phase = 'cue' | 'think' | 'answer' | 'repeat'

/** Läuft ohne Tippen: Satz hören, in der Pause umbauen, Lösung hören, nachsprechen. */
export function ReflexRun({ id }: { id: string }) {
  const unit = fit(reflexUnits.find((entry) => entry.id === id))
  const start = useStart()
  const player = usePlayer()
  const [seconds, setSeconds] = useSaved('reflex-pause', 6)
  const [reading, setReading] = useState(false)
  const [round, setRound] = useState<number[]>([])
  const [position, setPosition] = useState(0)
  const [phase, setPhase] = useState<Phase>('cue')
  const [running, setRunning] = useState(false)
  const [stage, setStage] = useState<'intro' | 'loop' | 'review' | 'done'>('intro')
  const [open, setOpen] = useState<number[]>([])
  const run = useRef(0)
  const { stop } = player
  useEffect(
    () => () => {
      run.current++
    },
    [],
  )
  if (!unit) return <Unknown />

  const total = unit.items.length
  const item = unit.items[round[position]]

  async function loop(items: number[], from: number) {
    const mine = ++run.current
    const live = () => mine === run.current
    const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time * 1000))
    setRound(items)
    setStage('loop')
    setRunning(true)
    for (let index = from; index < items.length; index++) {
      const { cue, answer } = unit!.items[items[index]]
      setPosition(index)
      setPhase('cue')
      if (!(await player.play('cue', [{ voice: 'julie', text: cue }])) || !live()) return live() && setRunning(false)
      setPhase('think')
      await wait(seconds)
      if (!live()) return
      setPhase('answer')
      if (!(await player.play('answer', [ownLine(answer)])) || !live()) return live() && setRunning(false)
      setPhase('repeat')
      await wait(Math.max(3, seconds * 0.7))
      if (!live()) return
    }
    setRunning(false)
    setStage('review')
    scrollTo(0, 0)
  }
  const halt = () => {
    run.current++
    stop()
    setRunning(false)
  }

  if (stage === 'done') {
    return (
      <Done start={start} title={t('{correct} von {total} sitzen', { correct: total - open.length, total })} back={listOf(id)}>
        <p className="lead">{seconds > 4 ? t('Nächstes Mal mit kürzerer Pause: Dann kommt die Antwort, bevor du überlegst.') : t('Mit so kurzer Pause ist das schon fast ein echtes Gespräch.')}</p>
      </Done>
    )
  }

  return (
    <>
      <UnitHead id={unit.id} title={unit.title} at={stage === 'loop' ? position : undefined} of={round.length} />
      {stage === 'intro' && (
        <>
          <p>{tc(unit.tip)}</p>
          <p className="says" lang="fr">
            {unit.pattern}
          </p>
          <p>{t('Du hörst einen Satz, baust ihn in der Pause laut um, hörst die Lösung und sprichst sie nach. Alles läuft von selbst.')}</p>
          <fieldset className="inline">
            <legend>{t('Zeit zum Überlegen')}</legend>
            {pauses.map((value) => (
              <label key={value}>
                <input type="radio" name="pause" checked={seconds === value} onChange={() => setSeconds(value)} />
                {t('{value} Sekunden', { value })}
              </label>
            ))}
          </fieldset>
          <label className="switch">
            <input type="checkbox" checked={reading} onChange={() => setReading(!reading)} />
            {t('Die Sätze auch zum Mitlesen zeigen')}
          </label>
          <button
            className="primary"
            type="button"
            onClick={() =>
              void loop(
                unit.items.map((_, index) => index),
                0,
              )
            }
          >
            <Play aria-hidden="true" />
            {t('Los')}
          </button>
        </>
      )}
      {stage === 'loop' && item && (
        <section className="reflex" data-phase={phase}>
          <p className="meta">{t('Satz {number} von {total}', { number: position + 1, total: round.length })}</p>
          <p className="clue" lang="fr">
            {unit.pattern}
          </p>
          <div className="dial" key={`${position}-${phase}`} data-running={running} style={{ '--time': `${phase === 'think' ? seconds : Math.max(3, seconds * 0.7)}s` } as CSSProperties}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="45" />
              {(phase === 'think' || phase === 'repeat') && <circle className="run" cx="50" cy="50" r="45" pathLength={100} />}
            </svg>
            <strong role="status">
              {phase === 'cue' || phase === 'answer' ? <Equalizer /> : null}
              {phase === 'cue' ? t('Hör zu') : phase === 'think' ? t('Jetzt du') : phase === 'answer' ? t('Lösung') : t('Sprich nach')}
            </strong>
          </div>
          <div className="script" lang="fr">
            <p>{reading || phase === 'answer' || phase === 'repeat' ? item.cue : '…'}</p>
            <p className="solution">{phase === 'answer' || phase === 'repeat' ? item.answer : ''}</p>
          </div>
          <PlayerError player={player} />
          <div className="row center">
            <button className="primary" type="button" onClick={() => (running ? halt() : void loop(round, position))}>
              {running ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              {running ? t('Pause') : t('Weiter')}
            </button>
            <button
              type="button"
              className="quiet"
              onClick={() => {
                halt()
                setStage('review')
              }}
            >
              {t('Zur Auswertung')}
            </button>
          </div>
        </section>
      )}
      {stage === 'review' && (
        <>
          <p>{t('Welche Sätze kamen noch nicht schnell genug? Tippe sie an und mach mit ihnen eine kurze zweite Runde.')}</p>
          <ul className="reflex-list">
            {unit.items.map(({ cue, answer }, index) => (
              <li key={cue}>
                <button
                  type="button"
                  aria-pressed={open.includes(index)}
                  onClick={() => setOpen(open.includes(index) ? open.filter((entry) => entry !== index) : [...open, index])}
                >
                  {open.includes(index) ? t('wackelt') : t('sitzt')}
                </button>
                <p lang="fr">
                  {cue}
                  <br />
                  <strong>{answer}</strong>
                </p>
                <PlayButton player={player} id={cue} lines={[ownLine(answer)]}>
                  {t('Anhören')}
                </PlayButton>
              </li>
            ))}
          </ul>
          <PlayerError player={player} />
          <div className="row end">
            {open.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  stop()
                  const again = open
                  setOpen([])
                  void loop(again, 0)
                }}
              >
                {t('{n} Satz noch einmal | {n} Sätze noch einmal', { n: open.length })}
              </button>
            )}
            <button
              className="primary"
              type="button"
              onClick={() => {
                stop()
                logResult('speaking', total - open.length, total, { kind: 'oral', ref: unit.id })
                setStage('done')
                scrollTo(0, 0)
              }}
            >
              {t('Abschliessen')}
            </button>
          </div>
        </>
      )}
    </>
  )
}
