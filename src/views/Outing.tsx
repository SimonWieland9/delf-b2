import { ArrowRight, Check, Lock, MapPin, PawPrint, User } from 'lucide-react'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { outingById, outings, outingsAt, type Air, type Outing, type Stop } from '../content/outings'
import { nameAndRole } from '../content/life'
import { stations } from '../content/route'
import { t, tc } from '../i18n'
import { dogMood, poseOf } from '../lib/cerise'
import { isOpen, isResting, nextOuting, outingDone, souvenirs } from '../lib/outings'
import { getState, logResult, useStore } from '../lib/store'
import { usePlayer, useSaved } from '../lib/use'
import { Avatar } from '../scenes/Avatar'
import { Dog } from '../scenes/Friends'
import { cast } from '../scenes/places'
import { Scene } from '../scenes/Scene'
import { Souvenir } from '../scenes/souvenirs'
import { collect, Fork, Next, PickOne, Progress, Say } from './LifeRun'
import { Pay } from './Pay'
import { Person } from './Speaker'
import { SpeechReview, usePassages } from './Transcript'
import { Back, Done, Glosses, PlayButton, PlayerError, useStart } from './ui'

const flakes = Array.from({ length: 14 }, (_, index) => ({
  '--at': `${(index * 37 + 5) % 100}%`,
  '--wait': `${-((index * 1.7) % 9)}s`,
  '--pace': `${7 + ((index * 3) % 5)}s`,
  '--big': 0.7 + ((index * 5) % 4) * 0.18,
})) as CSSProperties[]

/** Was durch die Luft fliegt: Schnee, Blätter, Gischt … */
const InTheAir = ({ air }: { air: Air }) => (
  <div className={`airborne ${air}`} aria-hidden="true">
    {flakes.map((style, index) => (
      <i key={index} style={style} />
    ))}
  </div>
)

/** Der Ort mit allen, die dort sind. `children` liegen über dem Bild, etwa die Stellen zum Antippen. */
function Sight({ stop, outing, className, met, talking, children }: { stop: Stop; outing: Outing; className: string; met?: boolean; talking?: boolean; children?: ReactNode }) {
  const state = useStore()
  return (
    <Scene id={stop.scene} className={`sight ${className}`}>
      <div className="visitors">
        {state.avatar && <Avatar />}
        {outing.company === 'hund' && <Dog mood={poseOf(dogMood(state))} />}
        {met && <Person look={cast[stop.cast]} mood={talking ? 'winkt' : 'ruhig'} name={nameAndRole(stop.who).name} />}
      </div>
      {stop.air && <InTheAir air={stop.air} />}
      {children}
    </Scene>
  )
}

/** Sich umsehen: Drei Stellen im Bild erzählen etwas, wie ein Audioguide. */
function Explore({ stop, outing, player, seen, onSee, onNext }: { stop: Stop; outing: Outing; player: ReturnType<typeof usePlayer>; seen: number[]; onSee: (spot: number) => void; onNext: () => void }) {
  const [open, setOpen] = useState<number>()
  const spot = open === undefined ? undefined : stop.spots[open]
  const complete = seen.length === stop.spots.length
  const look = (index: number) => {
    setOpen(index)
    onSee(index)
    void player.play('spot', [{ voice: 'claire', text: stop.spots[index].text }])
  }
  return (
    <>
      <h1 lang="fr">{stop.name}</h1>
      <p className="lead" lang="fr">
        {stop.arrive}
      </p>
      <Sight stop={stop} outing={outing} className="wide-view">
        {stop.spots.map(({ x, y, name }, index) => (
          <button
            key={name}
            type="button"
            lang="fr"
            className={`look-at ${seen.includes(index) ? 'seen' : ''}`}
            style={{ insetInlineStart: `${(x / 320) * 100}%`, insetBlockStart: `${(y / 200) * 100}%` }}
            aria-label={name}
            aria-pressed={open === index}
            onClick={() => look(index)}
          >
            {seen.includes(index) ? <Check aria-hidden="true" /> : <span aria-hidden="true">{index + 1}</span>}
          </button>
        ))}
      </Sight>
      <div className="guide-text" aria-live="polite">
        {spot ? (
          <>
            <h2 lang="fr">{spot.name}</h2>
            <p lang="fr">{spot.text}</p>
            <PlayButton player={player} id="spot" lines={[{ voice: 'claire', text: spot.text }]}>
              {t('Nochmals hören')}
            </PlayButton>
          </>
        ) : (
          <p className="clue">{t('Sieh dich um: Tippe im Bild auf die Zahlen, jede erzählt dir etwas über diesen Ort.')}</p>
        )}
        <PlayerError player={player} />
      </div>
      <Next primary={complete} onClick={onNext}>
        {!complete && t('Weiter, ohne alles anzusehen')}
      </Next>
    </>
  )
}

/** Ein Ausflug am Stück: an jedem Ort zuerst umsehen, dann mit den Leuten reden */
type Step = { stop: Stop; beat?: Stop['beats'][number] }
const stepsOf = ({ stops }: Outing): Step[] => stops.flatMap((stop) => [{ stop }, ...stop.beats.map((beat) => ({ stop, beat }))])

const fresh = { index: -1, points: 0, total: 0, free: 0, seen: [] as number[] }

function OutingRun({ outing }: { outing: Outing }) {
  const { id, station, stops } = outing
  const state = useStore()
  const start = useStart()
  const player = usePlayer()
  const [run, setRun, clear] = useSaved(`ausflug-${id}`, fresh)
  const heard = usePassages(`ausflug-${id}`)
  const [hard, setHard] = useState(false)
  const steps = stepsOf(outing)
  const step = steps[run.index]
  const here = `ausflug/${station}`
  const city = stations.find(({ mission }) => mission.id === station)!.mission.city

  if (!isOpen(state, station)) {
    return (
      <>
        <Back to="reise">{t('Reise')}</Back>
        <p>{t('Diese Station ist noch nicht offen.')}</p>
      </>
    )
  }

  function enter(next: typeof fresh) {
    scrollTo(0, 0)
    player.stop()
    setRun(next)
    const now = steps[next.index]
    if (now?.beat) void player.play('partner', [{ voice: now.stop.voice, text: now.beat.partner }])
  }

  function proceed(points: number, total: number, free = false) {
    const next = { index: run.index + 1, points: run.points + points, total: run.total + total, free: run.free + (free ? 1 : 0), seen: [] }
    if (next.index === steps.length && next.free > 0) {
      const first = !outingDone(getState().log, id)
      logResult('speaking', next.points, next.total, { kind: 'outing', ref: id })
      if (first) collect(outing.words)
      clear()
    }
    enter(next)
  }

  if (run.index >= steps.length) {
    if (run.free === 0) {
      return (
        <Done start={start} title={t('Das Andenken fehlt noch')} back={here} cheer={false}>
          <p className="lead">{t('Du bekommst es, sobald du eine freie Antwort gibst, gesprochen oder geschrieben. Die letzte Frage wartet noch auf dich.')}</p>
          {/* Die übersprungene Frage ist schon mitgezählt, sie kommt gleich noch einmal. */}
          <button className="primary" type="button" onClick={() => enter({ ...run, index: steps.length - 1, total: run.total - 1 })}>
            {t('Zur Frage')}
          </button>
        </Done>
      )
    }
    const other = outingsAt(station).find((entry) => entry.id !== id && !outingDone(state.log, entry.id) && !isResting(state, entry))
    return (
      <Done start={start} title={t('Zurück aus {city}', { city })} back={here}>
        <figure className="keepsake">
          <Scene id={stops[stops.length - 1].scene} className="sight" />
          <Souvenir id={id} />
          <figcaption lang="fr">
            <strong>{outing.souvenir.name}</strong>
            {outing.souvenir.text}
          </figcaption>
        </figure>
        <p className="postcard" lang="fr">
          {outing.end}
        </p>
        <p>{t('{value} von {target} Punkten', { value: run.points, target: run.total })}</p>
        <section className="panel">
          <h2>{t('Wörter von unterwegs')}</h2>
          <p className="hint">{t('Neue kommen von selbst in deine Karten, die übrigen lernst du schon im Wortschatz.')}</p>
          <Glosses words={outing.words} />
        </section>
        <SpeechReview task={outing.intro} passages={heard.passages} mixed />
        {other && (
          <a className="button" href={`#/ausflug/${other.id}`}>
            {other.company === 'hund' ? t('Noch einmal los, mit Cerise') : t('Noch einmal los, allein')}
          </a>
        )}
      </Done>
    )
  }

  if (!step) {
    const done = outingDone(state.log, id)
    if (isResting(state, outing)) {
      return (
        <>
          <Back to={here}>{city}</Back>
          <h1>{t('Cerise bleibt heute zu Hause')}</h1>
          <p className="lead">{t('Sie ist krank und braucht Ruhe. Sobald es ihr besser geht, kommt sie wieder mit.')}</p>
          <div className="row">
            <a className="button primary" href="#/leben">
              {t('Zu Cerise')}
            </a>
            <a className="button" href={`#/ausflug/${station}-allein`}>
              {t('Allein losziehen')}
            </a>
          </div>
        </>
      )
    }
    return (
      <>
        <Back to={here}>{city}</Back>
        <Sight stop={stops[0]} outing={outing} className="wide-view" />
        <p className="meta">
          {city}, {outing.company === 'hund' ? t('mit Cerise') : t('allein unterwegs')}
        </p>
        <h1 lang="fr">{outing.title}</h1>
        <p className="lead" lang="fr">
          {outing.intro}
        </p>
        <ol className="stopovers" lang="fr">
          {stops.map(({ scene, name }) => (
            <li key={scene}>
              <MapPin aria-hidden="true" /> {name}
            </li>
          ))}
        </ol>
        <p>{t('An jedem Ort siehst du dich zuerst um, dann sprichst du mit den Leuten. Zum Schluss bringst du ein Andenken nach Hause.')}</p>
        {done && (
          <label className="switch">
            <input type="checkbox" checked={hard} onChange={(event) => setHard(event.target.checked)} /> {t('Ohne Text und Wendungen, nur nach Gehör')}
          </label>
        )}
        <button
          className="primary"
          type="button"
          onClick={() => {
            heard.reset()
            enter({ ...fresh, index: 0 })
          }}
        >
          {t('Losziehen')}
        </button>
      </>
    )
  }

  const { stop, beat } = step
  const props = { scene: { id, who: stop.who, voice: stop.voice, look: cast[stop.cast] }, index: run.index, player, hard, slot: heard.at(String(run.index), beat?.partner ?? ''), onNext: proceed }
  return (
    <>
      <Progress index={run.index} total={steps.length} />
      {beat ? (
        <>
          <Sight stop={stop} outing={outing} className="talk-view" met talking={player.active !== null} />
          <section className="turn" key={run.index}>
            {beat.kind === 'say' && <Say beat={beat} {...props} />}
            {beat.kind === 'pick' && <PickOne beat={beat} {...props} />}
            {beat.kind === 'fork' && <Fork beat={beat} {...props} />}
          </section>
        </>
      ) : (
        <Explore
          key={run.index}
          stop={stop}
          outing={outing}
          player={player}
          seen={run.seen}
          onSee={(spot) => setRun((current) => (current.seen.includes(spot) ? current : { ...current, seen: [...current.seen, spot] }))}
          onNext={() => proceed(0, 0)}
        />
      )}
    </>
  )
}

/** Eine Stadt, zwei Ausflüge: mit Cerise oder allein */
function City({ station }: { station: string }) {
  const state = useStore()
  const place = stations.find(({ mission }) => mission.id === station)
  const list = outingsAt(station)
  if (!place || !isOpen(state, station)) {
    return (
      <>
        <Back to="reise">{t('Reise')}</Back>
        <p>{t('Diese Station ist noch nicht offen.')}</p>
      </>
    )
  }
  const { city, country } = place.mission
  return (
    <>
      <Back to="reise">{t('Reise')}</Back>
      <p className="meta">{tc(country)}</p>
      <h1>{t('Unterwegs in {city}', { city })}</h1>
      <p className="lead">{t('Nimmst du Cerise mit, oder ziehst du allein los? Jeder Ausflug führt an zwei andere Orte und bringt ein eigenes Andenken.')}</p>
      <ul className="outings">
        {list.map((outing) => {
          const done = outingDone(state.log, outing.id)
          const resting = isResting(state, outing)
          return (
            <li key={outing.id}>
              <a href={`#/ausflug/${outing.id}`}>
                {/* Mit Cerise beginnt es beim Wahrzeichen, das von der Reise schon bekannt ist. Das Bild zeigt den neuen Ort. */}
                <Sight stop={outing.stops[outing.company === 'hund' ? 1 : 0]} outing={outing} className="wide-view" />
                <span className="company">
                  {outing.company === 'hund' ? <PawPrint aria-hidden="true" /> : <User aria-hidden="true" />}
                  {outing.company === 'hund' ? t('Mit Cerise') : t('Allein')}
                </span>
                <h2 lang="fr">{outing.title}</h2>
                <p lang="fr">{outing.stops.map(({ name }) => name).join(' · ')}</p>
                {resting && <p className="hint">{t('Cerise ist krank und bleibt heute zu Hause.')}</p>}
                <Pay href={`ausflug/${outing.id}`} />
                {done && (
                  <span className="brought">
                    <Souvenir id={outing.id} />
                    <span lang="fr">{outing.souvenir.name}</span>
                  </span>
                )}
              </a>
            </li>
          )
        })}
      </ul>
      <p>
        <a href={`#/reise/${station}`}>
          {t('Zur Szene in {city}', { city })} <ArrowRight aria-hidden="true" className="inline" />
        </a>
      </p>
    </>
  )
}

export function OutingPage({ id }: { id: string }) {
  const outing = outingById.get(id)
  return outing ? <OutingRun outing={outing} /> : <City station={id} />
}

/** Verweis unter der Karte einer Station, mit den Andenken, die es dort gibt */
export function OutingLink({ station }: { station: string }) {
  const { log } = useStore()
  return (
    <a className="outing-link" href={`#/ausflug/${station}`}>
      <span className="finds" aria-hidden="true">
        {outingsAt(station).map(({ id }) => (
          <span key={id} className={outingDone(log, id) ? '' : 'missing'}>
            <Souvenir id={id} />
          </span>
        ))}
      </span>
      <strong>{t('Ausflüge')}</strong>
      <ArrowRight aria-hidden="true" />
    </a>
  )
}

/** Alle Andenken, die gesammelten in Farbe */
export function Album() {
  const state = useStore()
  const found = souvenirs(state.log).length
  return (
    <>
      <h2>{t('Andenken')}</h2>
      <p className="hint">{t('{done} von {total} gefunden. Jeder Ausflug bringt ein anderes mit.', { done: found, total: outings.length })}</p>
      <ul className="album">
        {outings.map(({ id, station, souvenir }) => {
          const done = outingDone(state.log, id)
          const { city } = stations.find(({ mission }) => mission.id === station)!.mission
          const content = (
            <>
              <Souvenir id={id} />
              {done ? <strong lang="fr">{souvenir.name}</strong> : <strong>{t('Noch offen')}</strong>}
              <span>{city}</span>
            </>
          )
          return (
            <li key={id} className={done ? '' : 'missing'}>
              {isOpen(state, station) ? (
                <a href={`#/ausflug/${id}`}>{content}</a>
              ) : (
                <div>
                  {content}
                  <Lock aria-hidden="true" />
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}

/** Vorschlag bei den Andenken: der nächste neue Ausflug */
export function OutingHint() {
  const outing = nextOuting(useStore())
  if (!outing) return null
  const { city } = stations.find(({ mission }) => mission.id === outing.station)!.mission
  return (
    <a className="outing-hint" href={`#/ausflug/${outing.id}`}>
      <Scene id={outing.stops[1].scene} />
      <span>
        <small>{outing.company === 'hund' ? t('Ausflug in {city}, mit Cerise', { city }) : t('Ausflug in {city}, allein', { city })}</small>
        <strong lang="fr">{outing.title}</strong>
        <Pay href={`ausflug/${outing.id}`} />
      </span>
    </a>
  )
}
