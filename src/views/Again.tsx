import { useState } from 'react'
import { t, type Text } from '../i18n'
import { pastAreas, solved, weakestFirst, type Past, type PastArea } from '../lib/past'
import { useStore } from '../lib/store'
import { areas, Empty, stepLook, Tile } from './look'
import { pastDay, scoreText } from './Past'
import { Pay } from './Pay'
import { GrammarRun, VocabRun } from './Practice'
import { Back, Fold } from './ui'

const looks = { ...areas, alltag: { ...stepLook.life, title: 'Alltag und Reise' as Text }, pruefung: { ...areas.lektionen, title: 'Probeprüfungen' as Text } }

/** Gilt, bis die Seite neu geladen wird, damit die Liste nach einer Übung gleich aussieht. */
let weakest = false

const Row = ({ past }: { past: Past }) => {
  const { href, title, french, area, at, times = 0, last, cards } = past
  return (
    <li>
      <a href={`#/${href}`}>
        <Tile icon={looks[area].icon} tone={looks[area].tone} />
        <strong lang={french ? 'fr' : undefined}>{title}</strong>
        <span>
          {t('Zuletzt am {date}', { date: pastDay(at) })}
          {times > 1 && `, ${t('schon {n} Mal', { n: times })}`}
          {cards && `, ${t('{n} Karte bekannt | {n} Karten bekannt', { n: cards.seen })}`}
        </span>
        <Pay href={href} />
        {last && <em className={last.correct * 2 < last.total ? 'low' : ''}>{scoreText(last)}</em>}
        {cards && cards.weak > 0 && <em className="low">{t('{n} wackelt | {n} wackeln', { n: cards.weak })}</em>}
      </a>
    </li>
  )
}

/** Alles Gelöste an einem Ort, zum Wiederholen */
export function AgainList({ area }: { area: string }) {
  const state = useStore()
  const [weak, setWeak] = useState(weakest)
  const all = solved(state)
  const chosen = pastAreas.find((id) => id === area)
  const present = pastAreas.filter((id) => id === chosen || all.some((past) => past.area === id))
  const chosenOnes = chosen ? all.filter((past) => past.area === chosen) : all
  const order = (value: boolean) => {
    weakest = value
    setWeak(value)
  }
  const chip = (id: PastArea | '', label: string) => (
    <a key={id} className="button" href={`#/ueben/erledigt${id && `/${id}`}`} aria-current={id === (chosen ?? '') ? 'page' : undefined}>
      {label}
    </a>
  )
  return (
    <>
      <Back to="ueben">{t('Üben')}</Back>
      <h1>{t('Nochmals lösen')}</h1>
      <p className="lead">{t('Alles, was du schon gemacht hast. Deine früheren Ergebnisse bleiben erhalten, das neue kommt dazu.')}</p>
      {all.length > 0 && (
        <>
          <div className="chips" role="group" aria-label={t('Bereich')}>
            {chip('', t('Alles'))}
            {present.map((id) => chip(id, t(looks[id].title)))}
          </div>
          <div className="segments again-order" role="group" aria-label={t('Reihenfolge')}>
            <button type="button" aria-pressed={!weak} onClick={() => order(false)}>
              {t('Neueste zuerst')}
            </button>
            <button type="button" aria-pressed={weak} onClick={() => order(true)}>
              {t('Schwächste zuerst')}
            </button>
          </div>
        </>
      )}
      {chosenOnes.length === 0 ? (
        <Empty>{t('Hier ist noch nichts. Sobald du eine Übung gemacht hast, findest du sie hier wieder.')}</Empty>
      ) : (
        <Fold key={`${chosen} ${weak}`} name={`erledigt-${chosen}-${weak}`} entries={weak ? weakestFirst(chosenOnes) : chosenOnes} isDone={() => false} show={12}>
          {(shown) => (
            <ul className="list">
              {shown.map((past) => (
                <Row key={past.href} past={past} />
              ))}
            </ul>
          )}
        </Fold>
      )}
    </>
  )
}

/** Ein Kartenthema nochmals, nur mit bekannten Karten. Die Kennung ist die aus `cardsOfTopic`. */
export const AgainTopic = ({ id }: { id: string }) => (id.startsWith('v:') ? <VocabRun id={id.slice(2)} seen /> : <GrammarRun id={id.slice(2)} seen />)
