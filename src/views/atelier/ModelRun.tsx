import { useState } from 'react'
import { modelDebates, modelTalks } from '../../content/atelier/models'
import type { ModelDebate, ModelTalk } from '../../content/atelier/types'
import { t, tc } from '../../i18n'
import { fit, ownLine } from '../../lib/forms'
import { logResult } from '../../lib/store'
import type { Line } from '../../lib/types'
import { usePlayer } from '../../lib/use'
import { Clues } from '../Speaker'
import { Done, PlayButton, PlayerError, Recorder, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'

const slow = 0.8

function Speed({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <label className="switch">
      <input type="checkbox" checked={value === slow} onChange={() => onChange(value === slow ? 1 : slow)} />
      {t('Langsamer abspielen')}
    </label>
  )
}

/** Erst hören, dann den Aufbau ansehen, dann Teil für Teil mitsprechen */
function Talk({ talk, onDone }: { talk: ModelTalk; onDone: (correct: number, total: number) => void }) {
  const player = usePlayer()
  const [rate, setRate] = useState(1)
  const [text, setText] = useState(false)
  const [notes, setNotes] = useState(false)
  const [at, setAt] = useState(-1)
  const [spoken, setSpoken] = useState<number[]>([])
  const lines: Line[] = talk.parts.map((part) => ({ voice: talk.voice, text: part.text }))
  const part = talk.parts[at]

  if (part) {
    return (
      <section className="turn" key={at}>
        <p className="meta">
          {t('Teil {number} von {total}', { number: at + 1, total: talk.parts.length })}: {tc(part.label)}
        </p>
        <p className="essay-text" lang="fr">
          {part.text}
        </p>
        <Speed value={rate} onChange={setRate} />
        <PlayButton player={player} id="part" lines={[lines[at]]} rate={rate}>
          {t('Vorsprechen')}
        </PlayButton>
        <PlayerError player={player} />
        <p className="hint">{t('Hör zu und sprich einmal gleichzeitig mit. Nimm dich danach allein auf und vergleiche Tempo und Melodie.')}</p>
        <Recorder label={t('Nachsprechen')} reference={talk.id} limit={120} onDone={() => setSpoken([...new Set([...spoken, at])])} />
        <div className="row end">
          <button
            className="primary"
            type="button"
            onClick={() => {
              player.stop()
              if (at === talk.parts.length - 1) onDone(spoken.length, talk.parts.length)
              else setAt(at + 1)
              scrollTo(0, 0)
            }}
          >
            {at === talk.parts.length - 1 ? t('Abschliessen') : t('Nächster Teil')}
          </button>
        </div>
      </section>
    )
  }

  return (
    <>
      <p>{t('Hör zuerst nur zu und zähl mit: Wie viele Teile hat der Vortrag? Blende dann den Text und die Notizen ein.')}</p>
      <div className="row">
        <PlayButton player={player} id="all" lines={lines} rate={rate}>
          {t('Ganzen Vortrag hören')}
        </PlayButton>
        <button type="button" aria-pressed={text} onClick={() => setText(!text)}>
          {text ? t('Text ausblenden') : t('Text einblenden')}
        </button>
        <button type="button" aria-pressed={notes} onClick={() => setNotes(!notes)}>
          {notes ? t('Notizen ausblenden') : t('Notizen einblenden')}
        </button>
      </div>
      <Speed value={rate} onChange={setRate} />
      <PlayerError player={player} />
      <ol className="talk-parts">
        {talk.parts.map((entry, index) => (
          <li key={entry.label} className={player.active === 'all' && player.line === index ? 'on' : ''}>
            <h3>{tc(entry.label)}</h3>
            {text && <p lang="fr">{entry.text}</p>}
            {notes && <p className="note">{tc(entry.note)}</p>}
          </li>
        ))}
      </ol>
      <div className="row end">
        <button
          className="primary"
          type="button"
          onClick={() => {
            player.stop()
            setAt(0)
            scrollTo(0, 0)
          }}
        >
          {t('Jetzt mitsprechen')}
        </button>
      </div>
      <a href={`#/ueben/thema/${talk.trigger}`}>{t('Zu diesem Thema einen eigenen Vortrag halten')}</a>
    </>
  )
}

/** Erst zuhören, dann die eine Rolle selbst übernehmen */
function DebateModel({ debate, onDone }: { debate: ModelDebate; onDone: (correct: number, total: number) => void }) {
  const player = usePlayer()
  const [rate, setRate] = useState(1)
  const [text, setText] = useState(false)
  const [at, setAt] = useState(-1)
  const [open, setOpen] = useState(false)
  const [spoken, setSpoken] = useState(0)
  const lines: Line[] = debate.turns.map((turn) => (turn.who === 'jury' ? { voice: 'julie', text: turn.text } : ownLine(turn.text)))
  // Jede Frage der Prüferin mit der Antwort, die darauf folgt
  const rounds = debate.turns.flatMap((turn, index) => (turn.who === 'jury' && debate.turns[index + 1]?.who === 'candidate' ? [index] : []))
  const first = rounds[at]

  if (first !== undefined) {
    const [question, answer] = [debate.turns[first], debate.turns[first + 1]]
    return (
      <section className="turn" key={at}>
        <p className="meta">{t('Frage {number} von {total}', { number: at + 1, total: rounds.length })}</p>
        <Clues rows={[[t('Dein Standpunkt'), <span lang="fr">{debate.position}</span>]]} />
        <p className="says" lang="fr">
          {question.text}
        </p>
        <PlayButton player={player} id="question" lines={[lines[first]]} rate={rate}>
          {t('Frage hören')}
        </PlayButton>
        <Recorder
          label={t('Antworten')}
          reference={debate.id}
          limit={90}
          onDone={() => {
            if (!open) setSpoken(spoken + 1)
            setOpen(true)
          }}
        />
        {open && (
          <div className="model">
            <h3>{t('So klingt es im Vorbild')}</h3>
            <p lang="fr">{answer.text}</p>
            <PlayButton player={player} id="answer" lines={[lines[first + 1]]} rate={rate}>
              {t('Anhören')}
            </PlayButton>
            {answer.note && <p className="note">{tc(answer.note)}</p>}
          </div>
        )}
        <PlayerError player={player} />
        <div className="row end">
          {!open && (
            <button type="button" className="quiet" onClick={() => setOpen(true)}>
              {t('Antwort des Vorbilds zeigen')}
            </button>
          )}
          <button
            className={open ? 'primary' : ''}
            type="button"
            onClick={() => {
              player.stop()
              setOpen(false)
              if (at === rounds.length - 1) onDone(spoken, rounds.length)
              else setAt(at + 1)
              scrollTo(0, 0)
            }}
          >
            {at === rounds.length - 1 ? t('Debatte beenden') : t('Nächste Frage')}
          </button>
        </div>
      </section>
    )
  }

  return (
    <>
      <p className="task" lang="fr">
        {debate.position}
      </p>
      <p>{t('Hör dir die ganze Debatte an. Achte darauf, wie jede Antwort beginnt. Danach übernimmst du selbst.')}</p>
      <div className="row">
        <PlayButton player={player} id="all" lines={lines} rate={rate}>
          {t('Ganze Debatte hören')}
        </PlayButton>
        <button type="button" aria-pressed={text} onClick={() => setText(!text)}>
          {text ? t('Text und Notizen ausblenden') : t('Text und Notizen einblenden')}
        </button>
      </div>
      <Speed value={rate} onChange={setRate} />
      <PlayerError player={player} />
      {text && (
        <ol className="talk-turns">
          {debate.turns.map((turn, index) => (
            <li key={index} className={`${turn.who} ${player.active === 'all' && player.line === index ? 'on' : ''}`}>
              <p lang="fr">{turn.text}</p>
              {turn.note && <p className="note">{tc(turn.note)}</p>}
            </li>
          ))}
        </ol>
      )}
      <div className="row end">
        <button
          className="primary"
          type="button"
          onClick={() => {
            player.stop()
            setAt(0)
            scrollTo(0, 0)
          }}
        >
          {t('Jetzt bist du dran')}
        </button>
      </div>
    </>
  )
}

export function ModelRun({ id }: { id: string }) {
  const talk = fit(modelTalks.find((entry) => entry.id === id))
  const debate = fit(modelDebates.find((entry) => entry.id === id))
  const start = useStart()
  const [result, setResult] = useState<{ correct: number; total: number } | null>(null)
  const model = talk ?? debate
  if (!model) return <Unknown />
  const finish = (correct: number, total: number) => {
    if (correct > 0) logResult('speaking', correct, total, { kind: 'oral', ref: id })
    setResult({ correct, total })
    scrollTo(0, 0)
  }
  if (result) {
    return (
      <Done start={start} title={t('{correct} von {total} Teilen gesprochen', result)} back={listOf(id)} cheer={result.correct > 0}>
        <p className="lead">{t('Such dir einen Satz aus, der dir gefällt, und brauche ihn in deinem nächsten Vortrag.')}</p>
      </Done>
    )
  }
  return (
    <>
      <UnitHead id={id} title={model.title} />
      {talk ? <Talk talk={talk} onDone={finish} /> : <DebateModel debate={debate!} onDone={finish} />}
    </>
  )
}
