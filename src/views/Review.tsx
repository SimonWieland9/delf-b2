import { useState } from 'react'
import { locale, t, tc, type Text } from '../i18n'
import { mistakeTypes } from '../lib/correction'
import { dueForecast, topicMastery, weakCards, type Mastery, type TopicMastery } from '../lib/mastery'
import { topicsByNeed } from '../lib/profile'
import { mistakeCounts, weekNumbers, type WeekNumbers } from '../lib/review'
import { useStore } from '../lib/store'
import { Fold } from './ui'

const percent = (share?: number) => (share === undefined ? '–' : `${Math.round(share * 100)} %`)

/** Diese Woche neben der letzten */
export function WeekReview() {
  const state = useStore()
  const [current, last] = [weekNumbers(state.log, 0), weekNumbers(state.log, 1)]
  const rows: { label: Text; value: (week: WeekNumbers) => string | number }[] = [
    { label: 'Lerntage', value: (week) => week.days },
    { label: 'Karten', value: (week) => week.cards },
    { label: 'Karten richtig', value: (week) => percent(week.accuracy) },
    { label: 'Übungen zu Prüfungsteilen', value: (week) => week.exercises },
    { label: 'Minuten laut gesprochen', value: (week) => week.minutes },
  ]
  return (
    <section className="panel">
      <h2>{t('Deine Woche im Vergleich')}</h2>
      <table className="weeks">
        <thead>
          <tr>
            <td />
            <th scope="col">{t('Letzte Woche')}</th>
            <th scope="col">{t('Diese Woche')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ label, value }) => (
            <tr key={label}>
              <th scope="row">{t(label)}</th>
              <td>{value(last)}</td>
              <td>{value(current)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

const areaLabels: Record<TopicMastery['area'], Text> = { grammar: 'Grammatik', spelling: 'Rechtschreibung', vocab: 'Wortschatz' }
const statusClass: Record<Mastery, string> = { neu: 'new', wacklig: 'weak', 'im Aufbau': 'growing', sicher: 'strong' }

/** Alle Themen auf einen Blick, die Farbe zeigt, wie gut sie sitzen. Rechnet mit den Karten, nicht mit der Einstufung. */
export function TopicMap() {
  const state = useStore()
  const topics = topicMastery(state)
  const [area, setArea] = useState<TopicMastery['area']>('grammar')
  const weak = weakCards(state, 15).length
  return (
    <section className="panel">
      <h2>{t('Was schon sitzt')}</h2>
      <div className="chips" role="group" aria-label={t('Bereich')}>
        {(Object.keys(areaLabels) as TopicMastery['area'][]).map((id) => (
          <button key={id} type="button" aria-pressed={id === area} onClick={() => setArea(id)}>
            {t(areaLabels[id])}
          </button>
        ))}
      </div>
      {/* Begonnenes steht immer da, Neues erst auf Wunsch. */}
      <Fold
        key={area}
        name={`stand-${area}`}
        entries={topics.filter((topic) => topic.area === area).toSorted((a, b) => Number(b.started > 0) - Number(a.started > 0))}
        isDone={() => false}
        show={Math.max(5, topics.filter((topic) => topic.area === area && topic.started > 0).length)}
      >
        {(shown) => (
          <ul className="topic-map">
            {shown.map((topic) => (
              <li key={topic.id}>
                <a href={`#/ueben/${area === 'vocab' ? 'wortschatz' : 'grammatik'}/${topic.id}`}>
                  <strong>{tc(topic.title)}</strong>
                  <span className={`status ${statusClass[topic.status]}`}>{t(topic.status)}</span>
                  <span className="stack" aria-hidden="true">
                    <i className="strong" style={{ inlineSize: `${(topic.strong / topic.total) * 100}%` }} />
                    <i className="growing" style={{ inlineSize: `${((topic.started - topic.strong - topic.weak) / topic.total) * 100}%` }} />
                    <i className="weak" style={{ inlineSize: `${(topic.weak / topic.total) * 100}%` }} />
                  </span>
                  <span className="hint">
                    {t('{started} von {total} Karten begonnen, {strong} sicher', { started: topic.started, total: topic.total, strong: topic.strong })}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Fold>
      {area !== 'vocab' && (
        <p>
          <strong>{t('Als Nächstes:')}</strong>{' '}
          {topicsByNeed(state, area === 'spelling' ? area : undefined)
            .slice(0, 3)
            .map((id) => tc(topics.find((topic) => topic.id === id)!.title))
            .join(', ')}
        </p>
      )}
      <p className="hint">{t('«Sicher» heisst: Du weisst es voraussichtlich auch in drei Wochen noch.')}</p>
      {weak > 0 && (
        <a className="button" href="#/ueben/schwach">
          {t('{n} wacklige Karte üben | {n} wacklige Karten üben', { n: weak })}
        </a>
      )}
    </section>
  )
}

/** Häufigste Fehlerarten der letzten korrigierten Texte, mit dem Weg zur Regel */
export function MistakeReview() {
  const { counts, texts } = mistakeCounts(useStore())
  if (counts.length === 0) return null
  return (
    <section className="panel">
      <h2>{t('Deine häufigsten Fehler beim Schreiben')}</h2>
      <p>{t('Aus deinem letzten korrigierten Text. | Aus deinen letzten {n} korrigierten Texten.', { n: texts })}</p>
      <ul className="bars">
        {counts.slice(0, 5).map(({ type, count, topic }) => (
          <li key={type}>
            <span>{t(mistakeTypes[type])}</span>
            <span className="bar-line" aria-hidden="true">
              <i style={{ inlineSize: `${(count / counts[0].count) * 100}%` }} />
            </span>
            <strong>{count}</strong>
            {topic && <a href={`#/ueben/grammatik/${topic}`}>{t('Regel üben')}</a>}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Fällige Karten der nächsten sieben Tage */
export function DueReview() {
  const state = useStore()
  const now = new Date()
  const counts = dueForecast(state, 7, now)
  const most = Math.max(20, ...counts)
  if (!counts.some(Boolean)) return null
  return (
    <section className="panel">
      <h2>{t('Wiederholungen der nächsten Tage')}</h2>
      <ol className="columns-chart">
        {counts.map((count, index) => {
          const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index)
          return (
            <li key={index}>
              <span>{count}</span>
              <span className="column" style={{ blockSize: `${(count / most) * 6}rem` }} />
              <small>{index === 0 ? t('Heute') : date.toLocaleDateString(locale(), { weekday: 'short' })}</small>
            </li>
          )
        })}
      </ol>
      <p className="hint">{t('Jede Karte kommt wieder, kurz bevor du sie vergisst.')}</p>
    </section>
  )
}
