import { useState } from 'react'
import { stations } from '../content/route'
import { badges, earned, missionDone, openStations, spokenSeconds, totalKilometres } from '../lib/journey'
import { logResult, useStore } from '../lib/store'
import { usePlayer, useSaved } from '../lib/use'
import { Back, Done, PlayButton, PlayerError, Recorder, useStart } from './ui'

/** Passstempel: Form und Neigung wechseln je Station. */
export function Stamp({ index, date }: { index: number; date: string }) {
  const { mission } = stations[index]
  const day = new Date(date).toLocaleDateString('fr-CH', { day: 'numeric', month: 'short', year: 'numeric' })
  const shape = index % 3
  return (
    <svg className={`stamp ink-${index % 2}`} viewBox="0 0 160 110" role="img" aria-label={`Stempel ${mission.city}, ${day}`} style={{ rotate: `${((index * 5) % 13) - 6}deg` }}>
      {shape === 0 && (
        <>
          <ellipse cx="80" cy="55" rx="76" ry="51" />
          <ellipse cx="80" cy="55" rx="70" ry="45" className="thin" />
        </>
      )}
      {shape === 1 && (
        <>
          <rect x="4" y="8" width="152" height="94" rx="6" />
          <rect x="10" y="14" width="140" height="82" rx="3" className="thin" />
        </>
      )}
      {shape === 2 && (
        <>
          <path d="M28 4H132L156 55L132 106H28L4 55Z" />
          <path d="M31 10H129L149 55L129 100H31L11 55Z" className="thin" />
        </>
      )}
      <text x="80" y="38" className="small">
        {mission.country.replace(/,.*/, '').toUpperCase()}
      </text>
      <text x="80" y="63" className="city" textLength={mission.city.length > 9 ? 112 : undefined} lengthAdjust="spacingAndGlyphs">
        {mission.city.toUpperCase()}
      </text>
      <text x="80" y="83" className="small">
        {day.toUpperCase()}
      </text>
    </svg>
  )
}

const formatDay = (date: Date) => date.toLocaleDateString('de-CH', { day: 'numeric', month: 'long' })

export function Journey() {
  const state = useStore()
  const { log } = state
  const km = totalKilometres(log)
  const open = openStations(log)
  const list = badges(state)
  const next = stations[open]
  const minutes = Math.floor(spokenSeconds(log) / 60)
  const from = stations[open - 1]?.km ?? 0
  const progress = next ? Math.min(1, Math.max(0, (km - from) / (next.km - from))) : 1
  return (
    <>
      <h1>Deine Reise durch die Frankophonie</h1>
      <p className="lead">Jede richtige Antwort bringt dich weiter, am meisten aber jede Minute, in der du laut Französisch sprichst: 15 km.</p>
      <dl className="figures">
        <div>
          <dt>Kilometer</dt>
          <dd>{km.toLocaleString('de-CH')}</dd>
        </div>
        <div>
          <dt>Sprechminuten</dt>
          <dd>{minutes}</dd>
        </div>
        <div>
          <dt>von {stations.length} Stempeln</dt>
          <dd>{stations.filter((station) => missionDone(log, station.mission.id)).length}</dd>
        </div>
      </dl>
      <ol className="route">
        {stations.map(({ mission, km: needed, opens }, index) => {
          const done = missionDone(log, mission.id)
          const reachable = index < open
          return (
            <li key={mission.id} className={done ? 'visited' : reachable ? 'open' : 'closed'}>
              <div>
                {done && <Stamp index={index} date={done.at} />}
                <h2>
                  {reachable ? <a href={`#/reise/${mission.id}`}>{mission.city}</a> : mission.city} <small>{mission.country}</small>
                </h2>
                {reachable ? (
                  <p>{mission.title}</p>
                ) : (
                  <p>{index === open ? `Noch ${(needed - km).toLocaleString('de-CH')} km, spätestens ab ${formatDay(opens)}` : `bei ${needed.toLocaleString('de-CH')} km`}</p>
                )}
                {done && <p className="postcard">{mission.postcard}</p>}
                {index === open && next && (
                  <div className="bar" role="progressbar" aria-label={`Weg nach ${mission.city}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                    <span style={{ inlineSize: `${progress * 100}%` }} />
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      <h2>Abzeichen</h2>
      <ul className="badges">
        {list.map((badge) => (
          <li key={badge.id} className={earned(badge) ? 'won' : ''}>
            <strong lang="fr">{badge.title}</strong>
            <span>{badge.text}</span>
            <span className="meta">{earned(badge) ? 'Geschafft' : badge.target === 1 ? 'Noch offen' : `${badge.value} von ${badge.target}`}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

/** So viele Antworten braucht es für den Stempel */
const enough = 5

export function MissionRun({ id }: { id: string }) {
  const { log } = useStore()
  const position = stations.findIndex((station) => station.mission.id === id)
  const start = useStart()
  const player = usePlayer()
  const [{ index, said }, setRun, clear] = useSaved(`reise-${id}`, { index: -1, said: 0 })
  const [spoken, setSpoken] = useState(false)
  const [shown, setShown] = useState(false)
  const [hard, setHard] = useState(false)
  const station = stations[position]
  if (!station || position >= openStations(log)) {
    return (
      <>
        <Back to="reise">Reise</Back>
        <p>Diese Station ist noch nicht offen.</p>
      </>
    )
  }
  const { mission } = station
  const turn = mission.turns[index]
  const partner = turn && [{ voice: mission.voice, text: turn.partner }]
  const visited = missionDone(log, mission.id)

  if (index >= mission.turns.length) {
    if (said < enough) {
      return (
        <Done start={start} title="Noch kein Stempel" back="reise">
          <p className="lead">Den Stempel gibt es, wenn du mindestens {enough} der {mission.turns.length} Antworten laut sprichst.</p>
          <button className="primary" type="button" onClick={() => setRun({ index: -1, said: 0 })}>
            Noch einmal versuchen
          </button>
        </Done>
      )
    }
    return (
      <Done start={start} title={`${mission.city}: geschafft`} back="reise">
        <Stamp index={position} date={visited?.at ?? new Date().toISOString()} />
        <p className="postcard">{mission.postcard}</p>
      </Done>
    )
  }

  const proceed = (next: number) => {
    const count = said + (spoken ? 1 : 0)
    setSpoken(false)
    setShown(false)
    scrollTo(0, 0)
    if (next === mission.turns.length) {
      player.stop()
      if (count >= enough) logResult('speaking', 1, 1, { kind: 'mission', ref: mission.id })
      clear()
      setRun({ index: next, said: count })
      return
    }
    setRun({ index: next, said: count })
    void player.play('partner', [{ voice: mission.voice, text: mission.turns[next].partner }])
  }

  if (!turn) {
    return (
      <>
        <Back to="reise">Reise</Back>
        <p className="meta">
          {mission.city}, {mission.country}
        </p>
        <h1>{mission.title}</h1>
        <p className="lead">{mission.situation}</p>
        <p>
          Du hörst {mission.partnerName}, dann bist du an der Reihe: Sprich laut, in ganzen Sätzen, und nimm dich auf. Es gibt nicht die eine richtige Antwort. Hinterher
          hörst du ein Beispiel zum Vergleichen.
        </p>
        {visited && (
          <label className="switch">
            <input type="checkbox" checked={hard} onChange={(event) => setHard(event.target.checked)} /> Ohne Text und Wendungen, nur nach Gehör
          </label>
        )}
        <button className="primary" type="button" onClick={() => proceed(0)}>
          Gespräch beginnen
        </button>
      </>
    )
  }

  return (
    <>
      <div className="bar" role="progressbar" aria-label="Fortschritt" aria-valuemin={0} aria-valuemax={mission.turns.length} aria-valuenow={index}>
        <span style={{ inlineSize: `${(index / mission.turns.length) * 100}%` }} />
      </div>
      <section className="turn">
        <p className="meta">{mission.partnerName}</p>
        <div className="row">
          <PlayButton player={player} id="partner" lines={partner}>
            Nochmals hören
          </PlayButton>
          <PlayButton player={player} id="partner-slow" lines={partner} rate={0.8}>
            Langsam
          </PlayButton>
          {!shown && !hard && (
            <button className="quiet" type="button" onClick={() => setShown(true)}>
              Text zeigen
            </button>
          )}
        </div>
        {(shown || spoken) && (
          <p className="says" lang="fr">
            {turn.partner}
          </p>
        )}
        <PlayerError player={player} />
        <h2>Du bist dran</h2>
        <p>{turn.task}</p>
        {!hard && (
          <details key={index}>
            <summary>Wendungen als Hilfe</summary>
            <ul lang="fr">
              {turn.help.map((phrase) => (
                <li key={phrase}>{phrase}</li>
              ))}
            </ul>
          </details>
        )}
        <Recorder key={`${mission.id}-${index}`} label="Antworten" reference={mission.id} limit={120} onDone={() => setSpoken(true)} />
        {spoken && (
          <div className="model">
            <h3>So könnte es klingen</h3>
            <p lang="fr">{turn.model}</p>
            <PlayButton player={player} id="model" lines={[{ voice: 'claire', text: turn.model }]}>
              Anhören
            </PlayButton>
            <p className="hint">Gefällt dir eine Wendung? Sprich deine Antwort noch einmal und baue sie ein.</p>
          </div>
        )}
        <div className="row end">
          <button className={spoken ? 'primary' : ''} type="button" onClick={() => proceed(index + 1)}>
            {spoken ? 'Weiter' : 'Überspringen'}
          </button>
        </div>
      </section>
    </>
  )
}

/** Kleine Wegmarke für die Startseite */
export function JourneyStrip() {
  const { log } = useStore()
  const km = totalKilometres(log)
  const open = openStations(log)
  const next = stations[open]
  const waiting = stations.slice(0, open).find((station) => !missionDone(log, station.mission.id))
  const from = stations[open - 1]?.km ?? 0
  const progress = next ? Math.min(1, Math.max(0, (km - from) / (next.km - from))) : 1
  return (
    <a className="strip" href={waiting ? `#/reise/${waiting.mission.id}` : '#/reise'}>
      <span>
        <strong>{waiting ? `${waiting.mission.city} wartet auf dich` : next ? `Unterwegs nach ${next.mission.city}` : 'Alle Stationen offen'}</strong>
        <small>{waiting ? waiting.mission.title : next ? `noch ${next.km - km} km` : `${km.toLocaleString('de-CH')} km gereist`}</small>
      </span>
      <span className="track" aria-hidden="true">
        <span style={{ inlineSize: `${progress * 100}%` }} />
      </span>
    </a>
  )
}

