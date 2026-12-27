import {
  Award,
  Blocks,
  Brain,
  Ear,
  Feather,
  Globe,
  GraduationCap,
  House,
  Lock,
  Luggage,
  Map,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Mic,
  PawPrint,
  PenLine,
  Search,
  ShoppingBag,
  SpellCheck,
  Star,
  TrainFront,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import { locale, t, tc, type Text } from '../i18n'
import { stations } from '../content/route'
import { fit, ownLine } from '../lib/forms'
import { examOf } from '../lib/goal'
import { badges, earned, missionDone, openStations, spokenSeconds, totalKilometres } from '../lib/journey'
import { logResult, useStore, type State } from '../lib/store'
import { usePlayer, useSaved } from '../lib/use'
import { Avatar } from '../scenes/Avatar'
import { Dog } from '../scenes/Friends'
import { Scene } from '../scenes/Scene'
import { Count, Meter } from './look'
import { Album, OutingHint, OutingLink } from './Outing'
import { Pay } from './Pay'
import { SpeechReview, usePassages } from './Transcript'
import { Speaker } from './Speaker'
import { Back, Done, PlayButton, PlayerError, Recorder, useStart } from './ui'

/** Passstempel: Form und Neigung wechseln je Station. */
export function Stamp({ index, date }: { index: number; date: string }) {
  const { mission } = stations[index]
  const day = new Date(date).toLocaleDateString('fr-CH', { day: 'numeric', month: 'short', year: 'numeric' })
  const shape = index % 3
  return (
    <svg
      className={`stamp ink-${index % 2}`}
      viewBox="0 0 160 110"
      role="img"
      aria-label={t('Stempel {city}, {day}', { city: mission.city, day })}
      style={{ rotate: `${((index * 5) % 13) - 6}deg` }}
    >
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
        {tc(mission.country).replace(/,.*/, '').toUpperCase()}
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

const medals: Record<string, LucideIcon> = {
  'voice-1': Mic,
  'voice-2': MessageCircle,
  'voice-3': Megaphone,
  'stamps-3': Luggage,
  'stamps-12': Globe,
  day: Star,
  'day-20': Trophy,
  'week-3': TrainFront,
  texts: Feather,
  revision: PenLine,
  ear: Ear,
  reader: Search,
  memory: Brain,
  dictation: SpellCheck,
  mock: GraduationCap,
  atelier: Blocks,
  oral: MessagesSquare,
  life: House,
  walk: PawPrint,
  'outings-6': ShoppingBag,
  'outings-24': Map,
}

const formatDay = (date: Date) => date.toLocaleDateString(locale(), { day: 'numeric', month: 'long' })

/** Alle Stationen auf einer Linie, der Zug steht bei den gefahrenen Kilometern. */
function Line({ open, progress }: { open: number; progress: number }) {
  const { log } = useStore()
  const last = stations.length - 1
  const position = Math.min(last, open - 1 + progress) / last
  return (
    <div className="line" aria-hidden="true">
      <span className="done-line" style={{ inlineSize: `${position * 100}%` }} />
      {stations.map(({ mission }, index) => (
        <span
          key={mission.id}
          className={`stop ${missionDone(log, mission.id) ? 'visited' : index < open ? 'open' : ''}`}
          style={{ insetInlineStart: `${(index / last) * 100}%` }}
        />
      ))}
      <span className="train" style={{ insetInlineStart: `${position * 100}%` }}>
        <Dog />
      </span>
    </div>
  )
}

/** Eine Station mit Szene, Stempel und Ausflügen */
function Stop({ index, open }: { index: number; open: number }) {
  const { log } = useStore()
  const { mission, km: needed } = stations[index]
  const done = missionDone(log, mission.id)
  const reachable = index < open
  const card = (
    <>
      <Scene id={mission.id}>
        {done && <Stamp index={index} date={done.at} />}
        {!reachable && (
          <span className="lock">
            <Lock aria-hidden="true" />
            {t('{value} km', { value: needed.toLocaleString(locale()) })}
          </span>
        )}
      </Scene>
      <h3>
        {mission.city} <small>{tc(mission.country)}</small>
      </h3>
      {reachable && <p lang="fr">{mission.title}</p>}
      {reachable && <Pay href={`reise/${mission.id}`} />}
      {done && (
        <p className="postcard" lang="fr">
          {fit(mission.postcard)}
        </p>
      )}
      {reachable && !done && (
        <span className="button primary">
          <Mic aria-hidden="true" />
          {t('Szene spielen')}
        </span>
      )}
    </>
  )
  return (
    <li className={done ? 'visited' : reachable ? 'open' : 'closed'}>
      {reachable ? <a href={`#/reise/${mission.id}`}>{card}</a> : <div>{card}</div>}
      {reachable && <OutingLink station={mission.id} />}
    </li>
  )
}

export const journeyTabs: { id: string; label: Text }[] = [
  { id: '', label: 'Strecke' },
  { id: 'andenken', label: 'Andenken' },
  { id: 'abzeichen', label: 'Abzeichen' },
]

export function Journey({ tab }: { tab: string }) {
  const state = useStore()
  const { log } = state
  const km = totalKilometres(log)
  const open = openStations(state)
  const exam = examOf(state)
  const list = badges(state)
  const next = stations[open]
  const waiting = stations.findIndex((station, index) => index < open && !missionDone(log, station.mission.id))
  const minutes = Math.floor(spokenSeconds(log) / 60)
  const from = stations[open - 1]?.km ?? 0
  const progress = next ? Math.min(1, Math.max(0, (km - from) / (next.km - from))) : 1
  const stamps = stations.filter((station) => missionDone(log, station.mission.id)).length
  return (
    <>
      <Back to="erleben">{t('Erleben')}</Back>
      <h1>{t('Deine Reise durch die Frankophonie')}</h1>
      {tab === '' && <p className="lead">{t('Cerise reist mit. Jede richtige Antwort bringt euch weiter, am meisten aber jede Minute, in der du laut Französisch sprichst: 15 km.')}</p>}
      <div className="chips" role="navigation" aria-label={t('Reise')}>
        {journeyTabs.map(({ id, label }) => (
          <a key={id} className="button" href={`#/reise${id && `/${id}`}`} aria-current={id === tab ? 'page' : undefined}>
            {t(label)}
          </a>
        ))}
      </div>
      {tab === 'andenken' && (
        <>
          <OutingHint />
          <Album />
        </>
      )}
      {tab === 'abzeichen' && (
        <ul className="badges">
          {list.map((badge) => {
            const Icon = medals[badge.id] ?? Award
            return (
              <li key={badge.id} className={earned(badge) ? 'won' : ''}>
                <span className="medal" aria-hidden="true">
                  <Icon />
                </span>
                <strong lang="fr">{badge.title}</strong>
                <span>{t(badge.text)}</span>
                {earned(badge) ? (
                  <span className="meta">{t('Geschafft')}</span>
                ) : badge.target === 1 ? (
                  <span className="meta">{t('Noch offen')}</span>
                ) : (
                  <>
                    <Meter share={badge.value / badge.target} />
                    <span className="meta">{t('{value} von {target}', { value: badge.value, target: badge.target })}</span>
                  </>
                )}
              </li>
            )
          })}
        </ul>
      )}
      {tab === '' && (
        <>
          <section className="panel travel">
            <dl className="figures">
              <div>
                <dt>{t('Kilometer')}</dt>
                <dd>
                  <Count value={km} />
                </dd>
              </div>
              <div>
                <dt>{t('Sprechminuten')}</dt>
                <dd>
                  <Count value={minutes} />
                </dd>
              </div>
              <div>
                <dt>{t('von {total} Stempeln', { total: stations.length })}</dt>
                <dd>
                  <Count value={stamps} />
                </dd>
              </div>
            </dl>
            <Line open={open} progress={progress} />
            {next && (
              <p className="hint">
                {exam && exam > new Date()
                  ? t('Noch {value} km bis {city}, spätestens am {date} geht es dort weiter.', {
                      value: (next.km - km).toLocaleString(locale()),
                      city: next.mission.city,
                      date: formatDay(new Date(exam.getTime() - next.daysBefore * 86_400_000)),
                    })
                  : t('Noch {value} km bis {city}.', { value: (next.km - km).toLocaleString(locale()), city: next.mission.city })}
              </p>
            )}
          </section>
          {waiting >= 0 && (
            <>
              <h2>{t('Hier geht es weiter')}</h2>
              <ol className="route lead-stop">
                <Stop index={waiting} open={open} />
              </ol>
              <h2>{t('Weitere Stationen')}</h2>
            </>
          )}
          <ol className="route">
            {stations.map(({ mission }, index) => index !== waiting && <Stop key={mission.id} index={index} open={open} />)}
          </ol>
        </>
      )}
    </>
  )
}

/** So viele Antworten braucht es für den Stempel */
const enough = 5

export function MissionRun({ id }: { id: string }) {
  const state = useStore()
  const { log, avatar } = state
  const position = stations.findIndex((station) => station.mission.id === id)
  const start = useStart()
  const player = usePlayer()
  const [{ index, said }, setRun, clear] = useSaved(`reise-${id}`, { index: -1, said: 0 })
  const heard = usePassages(`reise-${id}`)
  const [spoken, setSpoken] = useState(false)
  const [shown, setShown] = useState(false)
  const [hard, setHard] = useState(false)
  const station = stations[position]
  if (!station || position >= openStations(state)) {
    return (
      <>
        <Back to="reise">{t('Reise')}</Back>
        <p>{t('Diese Station ist noch nicht offen.')}</p>
      </>
    )
  }
  const mission = fit(station.mission)
  const turn = mission.turns[index]
  const partner = turn && [{ voice: mission.voice, text: turn.partner }]
  const visited = missionDone(log, mission.id)

  if (index >= mission.turns.length) {
    if (said < enough) {
      return (
        <Done start={start} title={t('Noch kein Stempel')} back="reise">
          <p className="lead">{t('Den Stempel gibt es, wenn du mindestens {enough} der {total} Antworten laut sprichst.', { enough, total: mission.turns.length })}</p>
          <button className="primary" type="button" onClick={() => setRun({ index: -1, said: 0 })}>
            {t('Noch einmal versuchen')}
          </button>
        </Done>
      )
    }
    return (
      <Done start={start} title={t('{city}: geschafft', { city: mission.city })} back="reise">
        <Scene id={mission.id} className="banner">
          <Stamp index={position} date={visited?.at ?? new Date().toISOString()} />
        </Scene>
        <p className="postcard" lang="fr">
          {mission.postcard}
        </p>
        <a className="button" href={`#/ausflug/${mission.id}`}>
          {t('{city} entdecken', { city: mission.city })}
        </a>
        <SpeechReview task={mission.situation} passages={heard.passages} />
      </Done>
    )
  }

  const proceed = (next: number) => {
    const count = said + (spoken ? 1 : 0)
    if (next === 0) heard.reset()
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
        <Back to="reise">{t('Reise')}</Back>
        <Scene id={mission.id} className="banner">
          <Dog />
          {avatar && <Avatar />}
        </Scene>
        <p className="meta">
          {mission.city}, {tc(mission.country)} · <a href={`#/ausflug/${mission.id}`}>{t('Ausflüge')}</a> · <a href={`#/zimmer/laden/${mission.id}`}>{t('Zur Boutique')}</a>
        </p>
        <h1 lang="fr">{mission.title}</h1>
        <p className="lead" lang="fr">
          {mission.situation}
        </p>
        <p>
          {t(
            'Du hörst {partnerName}, dann bist du an der Reihe: Sprich laut, in ganzen Sätzen, und nimm dich auf. Es gibt nicht die eine richtige Antwort. Hinterher hörst du ein Beispiel zum Vergleichen.',
            { partnerName: mission.partnerName },
          )}
        </p>
        {visited && (
          <label className="switch">
            <input type="checkbox" checked={hard} onChange={(event) => setHard(event.target.checked)} /> {t('Ohne Text und Wendungen, nur nach Gehör')}
          </label>
        )}
        <button className="primary" type="button" onClick={() => proceed(0)}>
          {t('Gespräch beginnen')}
        </button>
      </>
    )
  }

  return (
    <>
      <div className="bar" role="progressbar" aria-label={t('Fortschritt')} aria-valuemin={0} aria-valuemax={mission.turns.length} aria-valuenow={index}>
        <span style={{ inlineSize: `${(index / mission.turns.length) * 100}%` }} />
      </div>
      <section className="turn" key={index}>
        <Speaker who={mission.partnerName} />
        <div className="row">
          <PlayButton player={player} id="partner" lines={partner}>
            {t('Nochmals hören')}
          </PlayButton>
          <PlayButton player={player} id="partner-slow" lines={partner} rate={0.8}>
            {t('Langsam')}
          </PlayButton>
          {!shown && !hard && (
            <button type="button" onClick={() => setShown(true)}>
              {t('Text zeigen')}
            </button>
          )}
        </div>
        {(shown || spoken) && (
          <p className="says" lang="fr">
            {turn.partner}
          </p>
        )}
        <PlayerError player={player} />
        <h2>{t('Du bist dran')}</h2>
        <p className="task" lang="fr">
          {turn.task}
        </p>
        {!hard && (
          <details key={index}>
            <summary>{t('Wendungen als Hilfe')}</summary>
            <ul lang="fr">
              {turn.help.map((phrase) => (
                <li key={phrase}>{phrase}</li>
              ))}
            </ul>
          </details>
        )}
        <Recorder
          key={`${mission.id}-${index}`}
          label={t('Antworten')}
          reference={mission.id}
          limit={120}
          speech={heard.at(String(index), turn.partner)}
          onDone={() => setSpoken(true)}
        />
        {spoken && (
          <div className="model">
            <h3>{t('So könnte es klingen')}</h3>
            <p lang="fr">{turn.model}</p>
            <PlayButton player={player} id="model" lines={[ownLine(turn.model)]}>
              {t('Anhören')}
            </PlayButton>
            <p className="hint">{t('Gefällt dir eine Wendung? Sprich deine Antwort noch einmal und baue sie ein.')}</p>
          </div>
        )}
        <div className="row end">
          <button className={spoken ? 'primary' : ''} type="button" onClick={() => proceed(index + 1)}>
            {spoken ? t('Weiter') : t('Überspringen')}
          </button>
        </div>
        <details className="recall">
          <summary>{t('Worum es geht, nochmals ansehen')}</summary>
          <p lang="fr">{mission.situation}</p>
        </details>
      </section>
    </>
  )
}

/** Wie es auf der Reise steht, für die Übersicht */
export function journeyNews(state: State): { scene: string; text: string } {
  const open = openStations(state)
  const next = stations[open]
  const waiting = stations.slice(0, open).find((station) => !missionDone(state.log, station.mission.id))
  return {
    scene: (waiting ?? next ?? stations[stations.length - 1]).mission.id,
    text: waiting ? t('{city} wartet auf dich', { city: waiting.mission.city }) : next ? t('Unterwegs nach {city}', { city: next.mission.city }) : t('Alle Stationen offen'),
  }
}
