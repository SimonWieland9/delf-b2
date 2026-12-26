import { useState } from 'react'
import { theoryBlocks, type TheoryCard } from '../../content/atelier/theory'
import { t, tc } from '../../i18n'
import { fit } from '../../lib/forms'
import { shuffle } from '../../lib/shuffle'
import { logResult } from '../../lib/store'
import { Thumb } from '../../scenes/Friends'
import { Done, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'

type Card<K extends TheoryCard['kind']> = Extract<TheoryCard, { kind: K }>

/** Meldet einmal, wie viele Antworten sassen. */
interface TaskProps<K extends TheoryCard['kind']> {
  card: Card<K>
  onSolved: (correct: number, total: number) => void
}

function Choice({ card, onSolved }: TaskProps<'choice'>) {
  const [options] = useState(() => shuffle(card.options.map((_, index) => index)))
  const [given, setGiven] = useState<number | null>(null)
  return (
    <>
      <p className="prompt">{tc(card.ask)}</p>
      {card.fr && (
        <p className="says" lang="fr">
          {card.fr}
        </p>
      )}
      <div className="options wide">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            lang={card.german ? undefined : 'fr'}
            disabled={given !== null}
            className={given === null ? '' : option === card.answer ? 'right' : option === given ? 'wrong' : ''}
            onClick={() => {
              setGiven(option)
              onSolved(option === card.answer ? 1 : 0, 1)
            }}
          >
            {tc(card.options[option])}
          </button>
        ))}
      </div>
    </>
  )
}

/** Ein Kärtchen nach dem anderen in den linken oder rechten Korb */
function Sort({ card, onSolved }: TaskProps<'sort'>) {
  const [items] = useState(() => shuffle(card.items))
  const [given, setGiven] = useState<(0 | 1)[]>([])
  const current = items[given.length]
  const put = (side: 0 | 1) => {
    const next = [...given, side]
    setGiven(next)
    if (next.length === items.length) onSolved(next.filter((value, index) => value === items[index][1]).length, items.length)
  }
  return (
    <>
      <p className="prompt">{tc(card.ask)}</p>
      {current && (
        <p className="says sort-item" key={given.length} lang="fr" aria-live="polite">
          {current[0]}
        </p>
      )}
      <div className="buckets">
        {([0, 1] as const).map((side) => (
          <div key={side}>
            <button type="button" disabled={!current} onClick={() => put(side)}>
              {tc(card.buckets[side])}
            </button>
            <ul lang="fr">
              {given.map(
                (_, index) =>
                  items[index][1] === side && (
                    <li key={index} className={given[index] === side ? 'ok' : 'moved'}>
                      {items[index][0]}
                    </li>
                  ),
              )}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}

function Order({ card, onSolved }: TaskProps<'order'>) {
  const [mixed] = useState(() => {
    const list = shuffle(card.lines)
    return list.every((line, index) => line === card.lines[index]) ? list.toReversed() : list
  })
  const [chosen, setChosen] = useState<string[]>([])
  const [checked, setChecked] = useState(false)
  return (
    <>
      <p className="prompt">{tc(card.ask)}</p>
      <ol className="order" lang="fr">
        {(checked ? card.lines : mixed).map((line, index) => {
          const position = checked ? index : chosen.indexOf(line)
          return (
            <li key={line}>
              <button
                type="button"
                disabled={checked}
                className={checked ? (chosen[index] === line ? 'right' : 'wrong') : ''}
                aria-pressed={position >= 0}
                onClick={() => setChosen(position >= 0 ? chosen.filter((entry) => entry !== line) : [...chosen, line])}
              >
                <span className="number">{position >= 0 ? position + 1 : ''}</span>
                <span>{line}</span>
              </button>
            </li>
          )
        })}
      </ol>
      {!checked && (
        <button
          className="primary"
          type="button"
          disabled={chosen.length < mixed.length}
          onClick={() => {
            setChecked(true)
            onSolved(chosen.every((line, index) => line === card.lines[index]) ? 1 : 0, 1)
          }}
        >
          {t('Prüfen')}
        </button>
      )}
    </>
  )
}

export function BlockRun({ id }: { id: string }) {
  const block = fit(theoryBlocks.find((entry) => entry.id === id))
  const start = useStart()
  const [index, setIndex] = useState(0)
  const [solved, setSolved] = useState<{ correct: number; total: number } | null>(null)
  const [score, setScore] = useState({ correct: 0, total: 0, streak: 0 })
  if (!block) return <Unknown />
  const card = block.cards[index]

  if (!card) {
    const next = theoryBlocks.find((entry, position) => entry.skill === block.skill && position > theoryBlocks.findIndex(({ id }) => id === block.id))
    return (
      <Done start={start} title={t('{correct} von {total} richtig', { correct: score.correct, total: score.total })} back={listOf(id)} cheer={score.correct * 2 >= score.total}>
        <p className="lead">{t('Wende es heute noch einmal an, dann bleibt es.')}</p>
        {next && (
          <p>
            <a href={`#/ueben/theorie/${next.id}`}>{t('Nächster Block: {title}', { title: tc(next.title) })}</a>
          </p>
        )}
      </Done>
    )
  }

  const forward = () => {
    if (index === block.cards.length - 1) {
      logResult(block.skill, score.correct, score.total, { kind: block.skill === 'writing' ? 'atelier' : 'oral', ref: block.id })
    }
    setSolved(null)
    setIndex(index + 1)
    scrollTo(0, 0)
  }
  const answer = (correct: number, total: number) => {
    setSolved({ correct, total })
    setScore({ correct: score.correct + correct, total: score.total + total, streak: correct === total ? score.streak + 1 : 0 })
  }
  const task = { onSolved: answer }

  return (
    <>
      <UnitHead id={block.id} title={block.title} at={index} of={block.cards.length} />
      <section className="card theory" key={index}>
        {card.kind === 'read' && (
          <>
            <h2>{tc(card.title)}</h2>
            <p>{tc(card.text)}</p>
            {card.examples && (
              <ul className="examples" lang="fr">
                {card.examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            )}
          </>
        )}
        {card.kind === 'choice' && <Choice card={card} {...task} />}
        {card.kind === 'sort' && <Sort card={card} {...task} />}
        {card.kind === 'order' && <Order card={card} {...task} />}
        {solved && card.kind !== 'read' && (
          <div className={solved.correct === solved.total ? 'feedback correct' : 'feedback'} role="status">
            {solved.correct === solved.total && <Thumb />}
            <strong>
              {solved.correct === solved.total
                ? score.streak > 1
                  ? t('Richtig, schon {n} in Folge', { n: score.streak })
                  : t('Richtig')
                : solved.total > 1
                  ? t('{correct} von {total} richtig', solved)
                  : t('Noch nicht')}
            </strong>
            <p>{tc(card.why)}</p>
          </div>
        )}
      </section>
      {(card.kind === 'read' || solved) && (
        <div className="row end">
          <button className="primary" type="button" onClick={forward}>
            {card.kind === 'read' ? t('Verstanden') : t('Weiter')}
          </button>
        </div>
      )}
    </>
  )
}
