import { useRef, useState } from 'react'
import { paragraphTasks } from '../../content/atelier/paragraphs'
import type { Move } from '../../content/atelier/types'
import { spaced, t, tc } from '../../i18n'
import { countWords } from '../../lib/correction'
import { fit } from '../../lib/forms'
import { logResult } from '../../lib/store'
import { useSaved } from '../../lib/use'
import { insertAt, AccentKeys } from '../Exercises'
import { Done, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'
import { ShortCheck } from './text'

/** Ein Schritt mit Tipp, Satzanfängen zum Antippen und Textfeld */
export function MoveField({ number, move, value, rows = 3, onChange }: { number: number; move: Omit<Move, 'model'>; value: string; rows?: number; onChange: (value: string) => void }) {
  const field = useRef<HTMLTextAreaElement>(null)
  return (
    <section className="move">
      <h2>
        <span className="number">{number}</span> {tc(move.label)}
      </h2>
      <p>{fit(tc(move.tip))}</p>
      <div className="chips" lang="fr">
        {move.starters.map((starter) => (
          <button
            key={starter}
            type="button"
            onClick={() => {
              const clean = starter.replace(/\s*…\s*[?!]?$/u, ' ')
              onChange(value.trim() ? `${value.trimEnd()} ${clean}` : clean)
              field.current?.focus()
            }}
          >
            {starter}
          </button>
        ))}
      </div>
      <textarea ref={field} rows={rows} lang="fr" aria-label={tc(move.label)} autoCorrect="off" spellCheck={false} value={value} onChange={(event) => onChange(event.target.value)} />
      <AccentKeys onInsert={(letter) => insertAt(field.current, value, letter, onChange)} />
    </section>
  )
}

export function ParagraphRun({ id }: { id: string }) {
  const task = fit(paragraphTasks.find((entry) => entry.id === id))
  const start = useStart()
  const [texts, setTexts, clear] = useSaved<string[]>(`absatz-${id}`, [])
  const [stage, setStage] = useState<'write' | 'compare' | 'done'>('write')
  const [ticked, setTicked] = useState<number[]>([])
  if (!task) return <Unknown />
  const { moves } = task
  const written = moves.map((_, index) => (texts[index] ?? '').trim())
  const paragraph = written.filter(Boolean).join(' ')
  const model = moves.map((move) => move.model).join(' ')

  if (stage === 'done') {
    return (
      <Done start={start} title={t('Absatz fertig')} back={listOf(id)}>
        <p className="lead">
          {ticked.length === moves.length
            ? t('Jeder Schritt sitzt. Nimm diesen Aufbau in deinen nächsten ganzen Text mit.')
            : t('{done} von {total} Schritten sitzen. Den Rest holst du dir beim nächsten Absatz.', { done: ticked.length, total: moves.length })}
        </p>
        <p className="essay-text" lang="fr">
          {spaced(paragraph)}
        </p>
      </Done>
    )
  }

  return (
    <>
      <UnitHead id={task.id} title={task.title} />
      <p className="meta">{tc(task.kind)}</p>
      <p className="task" lang="fr">
        {task.situation}
      </p>
      {stage === 'write' ? (
        <>
          {moves.map((move, index) => (
            <MoveField
              key={move.label}
              number={index + 1}
              move={move}
              value={texts[index] ?? ''}
              onChange={(value) => setTexts((current) => moves.map((_, position) => (position === index ? value : (current[position] ?? ''))))}
            />
          ))}
          <div className="submit">
            <span className="count">{t('{words} Wörter', { words: countWords(paragraph) })}</span>
            <button
              className="primary"
              type="button"
              disabled={written.some((text) => countWords(text) < 3)}
              onClick={() => {
                setStage('compare')
                scrollTo(0, 0)
              }}
            >
              {t('Vergleichen')}
            </button>
          </div>
        </>
      ) : (
        <>
          <h2>{t('Dein Absatz')}</h2>
          <p className="essay-text" lang="fr">
            {spaced(paragraph)}
          </p>
          <ShortCheck text={paragraph} />
          <button className="quiet" type="button" onClick={() => setStage('write')}>
            {t('Noch einmal verbessern')}
          </button>
          <h2>{t('Schritt für Schritt vergleichen')}</h2>
          <p>{t('Hake ab, was dein Satz auch leistet. Andere Wörter und andere Ideen sind völlig in Ordnung.')}</p>
          <ul className="compare">
            {moves.map((move, index) => (
              <li key={move.label}>
                <h3>{tc(move.label)}</h3>
                <p className="meta">{t('Du')}</p>
                <p lang="fr">{spaced(written[index])}</p>
                <p className="meta">{t('Beispiel')}</p>
                <p lang="fr">{move.model}</p>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={ticked.includes(index)}
                    onChange={() => setTicked(ticked.includes(index) ? ticked.filter((entry) => entry !== index) : [...ticked, index])}
                  />
                  {t('Das leistet mein Satz auch')}
                </label>
              </li>
            ))}
          </ul>
          <details>
            <summary>{t('Beispiel am Stück lesen')}</summary>
            <p className="essay-text" lang="fr">
              {model}
            </p>
          </details>
          <button
            className="primary"
            type="button"
            onClick={() => {
              logResult('writing', ticked.length, moves.length, { kind: 'atelier', ref: task.id })
              clear()
              setStage('done')
              scrollTo(0, 0)
            }}
          >
            {t('Abschliessen')}
          </button>
        </>
      )}
    </>
  )
}
