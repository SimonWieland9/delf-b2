import { Fragment, useEffect, useMemo, useState } from 'react'
import { t, tc } from '../i18n'
import { errorHunts } from '../content/hunt'
import { allVocab, confusable } from '../content/vocab'
import { checkAnswer } from '../lib/answer'
import { nextOrder, perHunt } from '../lib/rounds'
import type { ErrorHunt } from '../lib/types'
import { logResult, useStore } from '../lib/store'
import { Thumb } from '../scenes/Friends'
import { AccentKeys } from './Exercises'
import { Back, Done, useStart } from './ui'

export const shuffle = <T,>(list: T[]): T[] =>
  list
    .map((value) => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ value }) => value)

// Fehlerjagd -----------------------------------------------------------------

/** Zerlegt einen Satz in antippbare Stücke. Das gesuchte Stück bleibt ganz, auch mit Apostroph oder Leerzeichen. */
export function pieces(sentence: string, wrong: string): { text: string; tap: boolean; hit: boolean }[] {
  const match = new RegExp(`(?<![\\p{L}])${wrong.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u').exec(sentence)
  const at = match?.index ?? sentence.indexOf(wrong)
  const split = (text: string) => (text.match(/[\p{L}\p{N}-]+’?|[^\p{L}\p{N}]+/gu) ?? []).map((part) => ({ text: part, tap: /[\p{L}\p{N}]/u.test(part), hit: false }))
  return [...split(sentence.slice(0, at)), { text: wrong, tap: true, hit: true }, ...split(sentence.slice(at + wrong.length))]
}

/** Fasst Stücke ohne Leerzeichen dazwischen zusammen, damit «l’» und Satzzeichen beim Wort bleiben. */
export function chunks(parts: { text: string; tap: boolean }[]): { text: string; position: number | null }[][] {
  const list: { text: string; position: number | null }[][] = [[]]
  parts.forEach((part, position) => {
    if (part.tap) return list.at(-1)!.push({ text: part.text, position })
    part.text.split(' ').forEach((text, index) => {
      if (index > 0) list.push([])
      if (text) list.at(-1)!.push({ text, position: null })
    })
  })
  return list
}

/** «j’avais» und «avais» gelten beide, solange der Fehler nicht im weggelassenen Teil steckt. */
export function isFix({ wrong, right, also = [] }: ErrorHunt, given: string): boolean {
  const [prefix = ''] = right.match(/^\p{L}+’/u) ?? []
  const short = prefix && wrong.startsWith(prefix) ? [right.slice(prefix.length)] : []
  return checkAnswer(given, [right, ...also, ...short]) === 'correct'
}

export function HuntRun() {
  const { log } = useStore()
  const start = useStart()
  const [first] = useState(() => log.filter((entry) => entry.kind === 'hunt').length)
  const hunts = useMemo(() => Array.from({ length: perHunt }, (_, index) => errorHunts[(first * perHunt + index) % errorHunts.length]), [first])
  const [index, setIndex] = useState(0)
  const [tapped, setTapped] = useState<number | null>(null)
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState(false)
  const [points, setPoints] = useState(0)
  const hunt = hunts[index]
  const parts = useMemo(() => (hunt ? pieces(hunt.sentence, hunt.wrong) : []), [hunt])

  if (!hunt) {
    return (
      <Done start={start} title={t('{points} von {value} Punkten', { points, value: hunts.length * 2 })} back="ueben" cheer={points >= hunts.length}>
        <p className="lead">{t('Genau so liest du in der Prüfung deinen eigenen Text durch: Wort für Wort, auf der Jagd nach Fehlern.')}</p>
      </Done>
    )
  }
  const found = tapped !== null && parts[tapped].hit
  const right = checked && isFix(hunt, value)
  return (
    <>
      <Back to="ueben">{t('Üben')}</Back>
      <h1>{t('Fehlerjagd')}</h1>
      <p className="meta">{t('Satz {number} von {total}, {n} Punkt | Satz {number} von {total}, {n} Punkte', { number: index + 1, total: hunts.length, n: points })}</p>
      <section className="panel">
        <p>
          {tapped === null
            ? t('Ein Wort ist falsch. Tippe es an.')
            : found
              ? t('Gefunden. Wie heisst es richtig?')
              : t('Das war es nicht. Der Fehler ist markiert. Wie heisst es richtig?')}
        </p>
        <p className="prompt hunt" lang="fr">
          {chunks(parts).map((chunk, index) => (
            <Fragment key={index}>
              {index > 0 && ' '}
              <span className="glued">
                {chunk.map(({ text, position }) =>
                  position === null ? (
                    text
                  ) : (
                    <button
                      key={position}
                      type="button"
                      disabled={tapped !== null}
                      className={tapped !== null && parts[position].hit ? 'wrong' : ''}
                      onClick={() => {
                        setTapped(position)
                        if (parts[position].hit) setPoints(points + 1)
                      }}
                    >
                      {text}
                    </button>
                  ),
                )}
              </span>
            </Fragment>
          ))}
        </p>
        {tapped !== null && !checked && (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (!value.trim()) return
              setChecked(true)
              if (isFix(hunt, value)) setPoints(points + 1)
            }}
          >
            <input
              autoFocus
              aria-label={t('Richtige Form')}
              lang="fr"
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <AccentKeys onInsert={(letter) => setValue(value + letter)} />
            <button className="primary" disabled={!value.trim()}>
              {t('Prüfen')}
            </button>
          </form>
        )}
        {checked && (
          <div className={`feedback ${right ? 'correct' : ''}`} role="status">
            {right && <Thumb />}
            <p>
              <strong>{right ? t('Richtig.') : t('Noch nicht.')}</strong>{' '}
              <span lang="fr">
                <del>{hunt.wrong}</del> <ins>{hunt.right}</ins>
              </span>
            </p>
            <p>{tc(hunt.rule)}</p>
            <button
              className="primary"
              type="button"
              autoFocus
              onClick={() => {
                if (index === hunts.length - 1) logResult('grammar', points, hunts.length * 2, { kind: 'hunt' })
                setIndex(index + 1)
                setTapped(null)
                setValue('')
                setChecked(false)
              }}
            >
              {t('Weiter')}
            </button>
          </div>
        )}
      </section>
    </>
  )
}

// Blitzrunde -----------------------------------------------------------------

const blitzSeconds = 60

export function BlitzRun() {
  const { log, cards } = useStore()
  const start = useStart()
  // Bekannte Wörter zuerst, damit es um Tempo geht. Am Anfang wird mit neuen aufgefüllt.
  const [words] = useState(() => {
    const known = allVocab.filter((item) => cards[`v:${item.id}`])
    return shuffle(known.length >= 24 ? known : [...known, ...allVocab.filter((item) => !cards[`v:${item.id}`]).slice(0, 60)])
  })
  const [startedAt, setStartedAt] = useState(0)
  const [left, setLeft] = useState(blitzSeconds)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [missed, setMissed] = useState<typeof allVocab>([])
  const [flash, setFlash] = useState<{ option: string; answer: string } | null>(null)
  const [best] = useState(() => Math.max(0, ...log.filter((entry) => entry.kind === 'blitz').map((entry) => entry.correct)))
  const word = words[index % words.length]
  const options = useMemo(() => shuffle([word, ...shuffle(allVocab.filter((item) => item.theme === word.theme && item.id !== word.id && !confusable(item.fr, word.fr))).slice(0, 3)]), [word])
  const over = startedAt > 0 && left <= 0

  useEffect(() => {
    if (!startedAt) return
    const timer = setInterval(() => setLeft(Math.max(0, blitzSeconds - Math.floor((Date.now() - startedAt) / 1000))), 200)
    return () => clearInterval(timer)
  }, [startedAt])
  useEffect(() => {
    if (over && score.total) logResult('vocab', score.correct, score.total, { kind: 'blitz' })
    // Nur beim Ablaufen der Zeit eintragen.
  }, [over])

  if (over) {
    return (
      <Done start={start} title={t('{correct} Wörter in einer Minute', { correct: score.correct })} back="ueben">
        <p className="lead">{score.correct > best ? t('Neuer Rekord.') : t('Dein Rekord: {best}.', { best })}</p>
        {missed.length > 0 && (
          <section className="panel">
            <h2>{t('Diese Wörter sassen noch nicht')}</h2>
            <ul className="glosses">
              {missed.slice(0, 8).map((item) => (
                <li key={item.id}>
                  <span lang="fr">{item.fr}</span>
                  <span lang="de">{item.de}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Done>
    )
  }
  if (!startedAt) {
    return (
      <>
        <Back to="ueben">{t('Üben')}</Back>
        <h1>{t('Blitzrunde')}</h1>
        <p className="lead">{t('Eine Minute, so viele Wörter wie möglich. Wer Wörter schnell erkennt, hat beim Hören und Lesen den Kopf frei.')}</p>
        {best > 0 && <p>{t('Dein Rekord: {best} Wörter', { best })}</p>}
        <button className="primary" type="button" onClick={() => setStartedAt(Date.now())}>
          {t('Los')}
        </button>
      </>
    )
  }
  return (
    <>
      <div className="bar" aria-hidden="true">
        <span style={{ inlineSize: `${(left / blitzSeconds) * 100}%` }} />
      </div>
      <p className="meta" role="timer">
        {t('{left} Sekunden, {correct} richtig', { left, correct: score.correct })}
      </p>
      <p className="prompt" key={index} lang="de">
        {word.de}
      </p>
      <div className="options">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            lang="fr"
            className={flash ? (option.id === flash.answer ? 'right' : option.id === flash.option ? 'wrong' : '') : ''}
            onClick={() => {
              if (flash) return
              const correct = option.id === word.id
              setScore({ correct: score.correct + (correct ? 1 : 0), total: score.total + 1 })
              if (!correct && !missed.includes(word)) setMissed([...missed, word])
              setFlash({ option: option.id, answer: word.id })
              setTimeout(
                () => {
                  setFlash(null)
                  setIndex((current) => current + 1)
                },
                correct ? 150 : 900,
              )
            }}
          >
            {option.fr}
          </button>
        ))}
      </div>
    </>
  )
}

// Absätze ordnen -------------------------------------------------------------

export function OrderRun() {
  const { log } = useStore()
  const start = useStart()
  const [{ model, body }] = useState(() => nextOrder(log))
  const [mixed] = useState(() => {
    const list = shuffle(body)
    return list.every((paragraph, index) => paragraph === body[index]) ? list.toReversed() : list
  })
  const [chosen, setChosen] = useState<typeof mixed>([])
  const [checked, setChecked] = useState(false)
  const correct = chosen.filter((paragraph, index) => paragraph === body[index]).length

  if (checked) {
    return (
      <>
        <Done
          start={start}
          title={correct === body.length ? t('Alles am richtigen Ort') : t('{correct} von {total} am richtigen Ort', { correct, total: body.length })}
          back="ueben/schreiben"
        />
        <h2>{t('So ist der Text aufgebaut')}</h2>
        <div className="model-text">
          {model.paragraphs.map((paragraph) => (
            <div key={paragraph.text}>
              <p lang="fr">{paragraph.text}</p>
              <p className="note">{tc(paragraph.note)}</p>
            </div>
          ))}
        </div>
      </>
    )
  }
  return (
    <>
      <Back to="ueben/schreiben">{t('Schreiben')}</Back>
      <h1>{t('Text ordnen')}</h1>
      <p className="lead">{t('{title}. Tippe die Absätze in der richtigen Reihenfolge an. Achte auf Verbindungswörter und Rückverweise.', { title: model.title })}</p>
      <ol className="order" lang="fr">
        {mixed.map((paragraph) => {
          const position = chosen.indexOf(paragraph)
          return (
            <li key={paragraph.text}>
              <button
                type="button"
                aria-pressed={position >= 0}
                onClick={() => setChosen(position >= 0 ? chosen.filter((entry) => entry !== paragraph) : [...chosen, paragraph])}
              >
                <span className="number">{position >= 0 ? position + 1 : ''}</span>
                <span>{paragraph.text}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="submit">
        <span>{t('{total} von {count} gewählt', { total: chosen.length, count: mixed.length })}</span>
        <button
          className="primary"
          type="button"
          disabled={chosen.length < mixed.length}
          onClick={() => {
            logResult('writing', correct, mixed.length, { kind: 'order', ref: model.id })
            setChecked(true)
            scrollTo(0, 0)
          }}
        >
          {t('Prüfen')}
        </button>
      </div>
    </>
  )
}
