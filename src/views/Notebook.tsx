import { Play } from 'lucide-react'
import { useState } from 'react'
import { t, tc } from '../i18n'
import { skillLabels } from '../lib/profile'
import { retrievability } from '../lib/schedule'
import { hideError, update, useStore, type ErrorEntry, type State } from '../lib/store'
import { Empty } from './look'
import { CardSession } from './Practice'
import { Back, PageHead } from './ui'

function Entry({ entry }: { entry: ErrorEntry }) {
  const [example, setExample] = useState(entry.example ?? '')
  return (
    <li>
      <p lang="fr">
        <del>{entry.wrong}</del>
        <br />
        <ins>{entry.right}</ins>
      </p>
      <p>
        {t(skillLabels[entry.source])}. {tc(entry.rule)}
      </p>
      <form
        className="row"
        onSubmit={(event) => {
          event.preventDefault()
          update((current) => ({ ...current, errors: current.errors.map((item) => (item.id === entry.id ? { ...item, example: example.trim() } : item)) }))
        }}
      >
        <input
          lang="fr"
          aria-label={t('Eigener Beispielsatz')}
          placeholder={t('Eigener Beispielsatz')}
          value={example}
          onChange={(event) => setExample(event.target.value)}
        />
        <button disabled={!example.trim() || example.trim() === entry.example}>
          {entry.example && example.trim() === entry.example ? t('Gespeichert') : t('Speichern')}
        </button>
        <button type="button" className="quiet" onClick={() => hideError(entry.id)}>
          {t('Aus dem Heft nehmen')}
        </button>
      </form>
    </li>
  )
}

/** Fehler aus eigenen Texten und Diktaten als Karten, das Wackligste zuerst. Fehler aus Karten kommen über die Karte selbst wieder. */
function mistakeCards(state: State, count: number): string[] {
  const now = new Date()
  return state.errors
    .flatMap((entry) => (!entry.hidden && state.cards[`e:${entry.id}`] ? [state.cards[`e:${entry.id}`]] : []))
    .sort((a, b) => retrievability(a, now) - retrievability(b, now))
    .slice(0, count)
    .map((stored) => stored.id)
}

export function MistakeRun() {
  const state = useStore()
  return (
    <>
      <Back to="ueben/fehler">{t('Fehlerheft')}</Back>
      <CardSession ids={mistakeCards(state, 12)} back="ueben/fehler" />
    </>
  )
}

const pageSize = 20

export function Notebook() {
  const state = useStore()
  const errors = state.errors.filter((entry) => !entry.hidden)
  const [source, setSource] = useState<ErrorEntry['source'] | null>(null)
  const [limit, setLimit] = useState(pageSize)
  const sources = [...new Set(errors.map((entry) => entry.source))]
  const shown = errors.filter((entry) => !source || !sources.includes(source) || entry.source === source)
  const cards = mistakeCards(state, 12).length
  const choose = (next: ErrorEntry['source'] | null) => {
    setSource(next)
    setLimit(pageSize)
  }
  return (
    <>
      <PageHead area="fehler" />
      {errors.length === 0 ? (
        <Empty>{t('Hier sammeln sich deine Fehler aus allen Übungen, jeweils mit Regel. Noch ist es leer.')}</Empty>
      ) : (
        <>
          <p className="lead">{t('Schreib zu jedem Fehler einen eigenen Satz, der die Regel richtig anwendet.')}</p>
          {cards > 0 && (
            <a className="button primary" href="#/ueben/fehlerrunde">
              <Play aria-hidden="true" />
              {t('{n} Fehler aus deinen Texten verbessern | {n} Fehler aus deinen Texten verbessern', { n: cards })}
            </a>
          )}
          {sources.length > 1 && (
            <div className="chips" role="group" aria-label={t('Bereich')}>
              <button type="button" aria-pressed={!source || !sources.includes(source)} onClick={() => choose(null)}>
                {t('Alle')} ({errors.length})
              </button>
              {sources.map((id) => (
                <button key={id} type="button" aria-pressed={source === id} onClick={() => choose(id)}>
                  {t(skillLabels[id])} ({errors.filter((entry) => entry.source === id).length})
                </button>
              ))}
            </div>
          )}
          <ul className="mistakes">
            {shown.slice(0, limit).map((entry) => (
              <Entry key={entry.id} entry={entry} />
            ))}
          </ul>
          {shown.length > limit && (
            <button type="button" onClick={() => setLimit(limit + pageSize)}>
              {t('Mehr anzeigen')}
            </button>
          )}
        </>
      )}
    </>
  )
}
