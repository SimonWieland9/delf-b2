import { useMemo, useRef, useState } from 'react'
import { sentenceUnits } from '../../content/atelier/sentences'
import { t, tc } from '../../i18n'
import { fit, ownLine } from '../../lib/forms'
import { logResult } from '../../lib/store'
import { checkSentence } from '../../lib/workshop'
import { useWords } from './text'
import { usePlayer } from '../../lib/use'
import { AccentKeys, insertAt } from '../Exercises'
import { FindingList } from '../Writing'
import { Done, PlayButton, PlayerError, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'

/** Einfache Sätze verbinden. Zwei Versuche, danach das Muster zum Vergleichen. */
export function SentenceRun({ id }: { id: string }) {
  const unit = fit(sentenceUnits.find((entry) => entry.id === id))
  const start = useStart()
  const player = usePlayer()
  const field = useRef<HTMLTextAreaElement>(null)
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState<string | null>(null)
  const [given, setGiven] = useState('')
  const [tries, setTries] = useState(0)
  const [open, setOpen] = useState(false)
  const [correct, setCorrect] = useState(0)
  const task = unit?.tasks[index]
  const spelling = useWords(given)
  const result = useMemo(() => (task && given ? checkSentence(given, task) : null), [task, given])
  if (!unit) return <Unknown />

  if (!task) {
    return (
      <Done start={start} title={t('{correct} von {total} Sätzen gebaut', { correct, total: unit.tasks.length })} back={listOf(id)} cheer={correct * 2 >= unit.tasks.length}>
        <p className="lead">{t('Bau eine dieser Strukturen in deinen nächsten Text ein. So wird sie zu deiner eigenen.')}</p>
      </Done>
    )
  }

  const text = value ?? (task.start ? `${task.start} ` : '')
  const solved = result?.verdict === 'exact' || result?.verdict === 'used'
  const finished = solved || open
  const findings = [...(result?.findings ?? []), ...spelling]

  const check = () => {
    const next = checkSentence(text, task)
    setGiven(text)
    setTries(tries + 1)
    if (next.verdict !== 'missing') setCorrect(correct + 1)
    else if (tries >= 1) setOpen(true)
  }
  const forward = () => {
    player.stop()
    if (index === unit.tasks.length - 1) logResult('writing', correct, unit.tasks.length, { kind: 'atelier', ref: unit.id })
    setIndex(index + 1)
    setValue(null)
    setGiven('')
    setTries(0)
    setOpen(false)
    scrollTo(0, 0)
  }

  return (
    <>
      <UnitHead id={unit.id} title={unit.title} at={index} of={unit.tasks.length} />
      {index === 0 && !given && (
        <div className="model">
          <p>{tc(unit.tip)}</p>
          <p lang="fr">
            {unit.before}
            <br />
            <strong>{unit.after}</strong>
          </p>
        </div>
      )}
      <section className="turn" key={task.id}>
        <p className="meta">{t('Satz {number} von {total}', { number: index + 1, total: unit.tasks.length })}</p>
        <p className="says" lang="fr">
          {task.given}
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!finished && text.trim()) check()
          }}
        >
          <textarea
            ref={field}
            rows={3}
            lang="fr"
            aria-label={t('Dein Satz')}
            autoCorrect="off"
            spellCheck={false}
            readOnly={finished}
            value={text}
            onChange={(event) => setValue(event.target.value.replace(/\n/g, ''))}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }}
          />
          {!finished && (
            <>
              <AccentKeys onInsert={(letter) => insertAt(field.current, text, letter, setValue)} />
              <div className="row">
                <button className="primary" disabled={!text.trim() || text.trim() === task.start || text === given}>
                  {t('Prüfen')}
                </button>
                {tries > 0 && (
                  <button type="button" className="quiet" onClick={() => setOpen(true)}>
                    {t('Lösung zeigen')}
                  </button>
                )}
              </div>
            </>
          )}
        </form>
        {result && (
          <div className={solved ? 'feedback correct' : 'feedback'} role="status">
            <strong>{result.verdict === 'exact' ? t('Genau so') : solved ? t('Die Struktur sitzt') : t('Die gesuchte Struktur fehlt noch')}</strong>
            {result.verdict === 'missing' && !open && <p>{tc(unit.tip)}</p>}
            {result.verdict === 'used' && <p>{t('Vergleiche die übrigen Wörter mit dem Muster. Kleine Unterschiede sind oft auch richtig.')}</p>}
            {result.verdict !== 'exact' && findings.length > 0 && <FindingList findings={findings} />}
          </div>
        )}
        {finished && (
          <div className="model">
            <h3>{task.models.length > 1 ? t('Mögliche Lösungen') : t('Mögliche Lösung')}</h3>
            {task.models.map((model) => (
              <p key={model} lang="fr">
                {model}
              </p>
            ))}
            <PlayButton player={player} id={task.id} lines={[ownLine(task.models[0])]}>
              {t('Anhören')}
            </PlayButton>
            <PlayerError player={player} />
            <p className="hint">{t('Sag den Satz einmal laut, ohne hinzuschauen.')}</p>
          </div>
        )}
      </section>
      {finished && (
        <div className="row end">
          <button className="primary" type="button" onClick={forward}>
            {index === unit.tasks.length - 1 ? t('Abschliessen') : t('Nächster Satz')}
          </button>
        </div>
      )}
    </>
  )
}
