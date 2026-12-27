import { ArrowLeft, Check, Mic, Play, Plus, RotateCcw, Square } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { t } from '../i18n'
import { missions } from '../content/missions'
import { stations } from '../content/route'
import { stopAudio } from '../lib/audio'
import { badges, earned, kilometres, openStations, totalKilometres } from '../lib/journey'
import { isDone, stepTitle, storedPlan } from '../lib/plan'
import { areas, Confetti, Count, type AreaId } from './look'
import { pastOf, type Past, type PastArea } from '../lib/past'
import { origin, restart, useRoute } from '../lib/route'
import { canRecognize, setWantsRecognition, sharesMicrophone, startRecognition, wantsRecognition, type ActiveRecognition } from '../lib/recognition'
import { countWords } from '../lib/correction'
import { startRecording, type ActiveRecording, type Recording } from '../lib/recorder'
import { affordable, incomeOf, type Income } from '../lib/purse'
import { addOwn, getState, logResult, useStore } from '../lib/store'
import type { Gloss, Line } from '../lib/types'
import { Avatar } from '../scenes/Avatar'
import { Cherries, Dog, Thumb } from '../scenes/Friends'
import { PastLine, scoreText } from './Past'
import { PayLine } from './Pay'
import { TranscriptField, type SpeechSlot } from './Transcript'
import { clock, useSeconds, type usePlayer } from '../lib/use'

/** Rückweg am Anfang einer Seite. Ist sie eine Übung, steht darunter, was sie einbringt. */
export function Back({ to, children }: { to: string; children: ReactNode }) {
  const route = useRoute().join('/')
  const from = origin()
  return (
    <>
      <a className="back" href={`#/${from ?? to}`}>
        <ArrowLeft aria-hidden="true" /> {!from || from === to ? children : from === 'heute' ? t('Heute') : t('Zurück')}
      </a>
      <PayLine href={route} key={route} />
      <PastLine href={route} key={`${route} past`} />
    </>
  )
}

/** Kopf einer Übersicht im Übungsbereich */
export function PageHead({ area, children }: { area: AreaId; children?: ReactNode }) {
  const { title, icon: Icon, tone } = areas[area]
  return (
    <header className={`page-head tone-${tone}`}>
      {area === 'programm' || area === 'lektionen' ? <Back to="pruefung">{t('Prüfung')}</Back> : <Back to="ueben">{t('Üben')}</Back>}
      <h1>{t(title)}</h1>
      {children && <p>{children}</p>}
      <Icon aria-hidden="true" />
    </header>
  )
}

type Player = ReturnType<typeof usePlayer>

export function PlayButton({ player, id, lines, rate = 1, children }: { player: Player; id: string; lines: Line[]; rate?: number; children: ReactNode }) {
  const playing = player.active === id
  return (
    <button type="button" className={playing ? 'play playing' : 'play'} onClick={() => (playing ? player.stop() : void player.play(id, lines, rate))}>
      {playing ? <Equalizer /> : <Play aria-hidden="true" />} {playing ? t('Stopp') : children}
    </button>
  )
}

/** Tanzende Balken, solange Ton läuft */
export const Equalizer = () => (
  <span className="equalizer" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
)

export function PlayerError({ player }: { player: Player }) {
  return player.error ? (
    <p className="notice" role="alert">
      {player.error}
    </p>
  ) : null
}

// Aufnahme -------------------------------------------------------------------

export function Playback({ recording, name }: { recording: Recording; name: string }) {
  return (
    <>
      <audio controls src={recording.url} aria-label={t('Deine Aufnahme')} />
      <a href={recording.url} download={`aufnahme-${name}.${recording.extension}`}>
        {t('Aufnahme sichern')}
      </a>
    </>
  )
}

interface RecorderProps {
  label: string
  /** Kennung der Übung für das Protokoll */
  reference: string
  /** Sekunden, nach denen die Aufnahme von selbst endet */
  limit?: number
  /** Die Aufnahme wird nach dem Verlassen noch gebraucht */
  keep?: boolean
  /** Freies Sprechen: Auf Wunsch schreibt der Browser mit. */
  speech?: SpeechSlot
  /** nur wenn wirklich gesprochen wurde */
  onDone?: (recording: Recording | null) => void
}

/** Nimmt auf, spielt ab und schreibt die gesprochene Zeit gut. Ohne Mikrofon zählt eine Uhr die halbe Zeit. */
export function Recorder({ label, reference, limit, keep, speech, onDone }: RecorderProps) {
  const [mode, setMode] = useState<'idle' | 'mic' | 'text' | 'clock' | 'wait'>('idle')
  const [write, setWrite] = useState(wantsRecognition)
  const [recording, setRecording] = useState<Recording | null>(null)
  const [message, setMessage] = useState('')
  const [denied, setDenied] = useState(false)
  const [level, setLevel] = useState(0)
  const active = useRef<ActiveRecording | null>(null)
  const listening = useRef<ActiveRecognition | null>(null)
  const seconds = useSeconds(mode !== 'idle' && mode !== 'wait')
  const stopping = useRef(false)
  const pending = useRef(false)
  const gone = useRef(false)

  useEffect(() => {
    gone.current = false
    return () => {
      gone.current = true
      active.current?.cancel()
      listening.current?.cancel()
    }
  }, [])
  useEffect(() => () => void (recording && !keep && URL.revokeObjectURL(recording.url)), [recording, keep])
  useEffect(() => {
    if (mode !== 'mic') return
    const timer = setInterval(() => setLevel(active.current?.level() ?? 0), 100)
    return () => clearInterval(timer)
  }, [mode])
  useEffect(() => {
    if (limit && mode !== 'idle' && mode !== 'wait' && seconds >= limit) void stop()
  })

  async function start() {
    if (pending.current) return
    pending.current = true
    setMessage('')
    stopping.current = false
    // Sonst nimmt das Mikrofon die Stimme aus dem Lautsprecher auf.
    stopAudio()
    if (speech && write && !sharesMicrophone()) {
      listening.current = startRecognition()
      pending.current = false
      setRecording(null)
      return setMode('text')
    }
    try {
      const started = await startRecording()
      // Die Erlaubnis kann erst kommen, wenn die Übung schon verlassen ist.
      if (gone.current) return started.cancel()
      active.current = started
      if (speech && write) listening.current = startRecognition()
      setMode('mic')
    } catch {
      setDenied(true)
    } finally {
      pending.current = false
    }
  }

  /** Schreibt die Zeit gut. False, wenn kaum gesprochen wurde. */
  function credit(spoken: number): boolean {
    if (spoken < 2) {
      setMessage(t('Ich habe fast nichts gehört. Sprich näher am Mikrofon.'))
      return false
    }
    const now = new Date()
    logResult('speaking', 1, 1, { kind: 'speech', ref: reference, seconds: spoken, ...(storedPlan()?.budget === 20 && { short: true as const }) }, now)
    setMessage(
      t('{time} gesprochen, +{points} km', {
        time: clock(spoken),
        points: Math.round(kilometres({ at: '', skill: 'speaking', correct: 1, total: 1, kind: 'speech', seconds: spoken })),
      }),
    )
    return true
  }

  async function stop() {
    if (stopping.current) return
    stopping.current = true
    if (mode === 'clock') {
      setMode('idle')
      if (credit(Math.round(seconds / 2))) onDone?.(null)
      return
    }
    const length = seconds
    setMode('wait')
    const [result, heard] = await Promise.all([active.current?.stop(), listening.current?.stop()])
    active.current = null
    listening.current = null
    if (gone.current) return
    setMode('idle')
    setRecording(result ?? null)
    // Ohne Aufnahme lässt sich die Sprechzeit nur aus den Wörtern schätzen, etwa zwei pro Sekunde.
    const guessed = Math.min(length, Math.round(countWords(heard?.text ?? '') / 2))
    if (heard?.text) speech?.onText(heard.text)
    if (credit(Math.max(result?.spoken ?? 0, guessed))) onDone?.(result ?? null)
    if (heard && !heard.text) {
      setMessage((current) =>
        `${current} ${heard.problem === 'blocked' ? t('Der Browser darf hier nicht mitschreiben. Öffne die Seite direkt in Chrome oder Safari und erlaube das Mikrofon, oder schalte das Mitschreiben aus.') : t('Mitgeschrieben wurde nichts. Dafür braucht es Internet und eine deutliche Stimme.')}`.trim(),
      )
    }
  }

  return (
    <div className="recorder">
      {mode === 'idle' ? (
        <button className={recording || speech?.text ? 'record again' : 'record'} type="button" onClick={() => void start()}>
          <span className="mic" aria-hidden="true">
            <Mic />
          </span>
          {recording || speech?.text ? t('Nochmals sprechen') : label}
        </button>
      ) : mode === 'wait' ? (
        <p role="status">{t('Einen Moment …')}</p>
      ) : (
        <button className="record live" type="button" onClick={() => void stop()}>
          <span className="mic" style={{ '--level': mode === 'mic' ? level : 0.5 } as CSSProperties} aria-hidden="true">
            <Square />
          </span>
          {t('Fertig')} <time>{limit ? clock(Math.max(0, limit - seconds)) : clock(seconds)}</time>
        </button>
      )}
      {recording && mode === 'idle' && <Playback recording={recording} name={reference} />}
      {speech?.text && mode === 'idle' && <TranscriptField slot={speech} />}
      {message && (
        <p className="hint" role="status">
          {message}
        </p>
      )}
      {speech && mode === 'idle' && canRecognize() && (
        <div className="write-along">
          <label className="switch">
            <input
              type="checkbox"
              checked={write}
              onChange={(event) => {
                setWrite(event.target.checked)
                setWantsRecognition(event.target.checked)
              }}
            />{' '}
            {t('Beim Sprechen mitschreiben')}
          </label>
          <p className="hint">
            {!write &&
              t('Danach siehst du deinen Text und kannst ihn korrigieren lassen. Je nach Gerät geht deine Stimme dafür an Google, Apple oder Microsoft.')}{' '}
            {!sharesMicrophone() && t('Auf diesem Gerät gibt es dann keine Aufnahme zum Anhören.')}
          </p>
        </div>
      )}
      {denied && mode === 'idle' && (
        <div className="notice" role="alert">
          <p>{t('Kein Zugriff auf das Mikrofon. Erlaube ihn in den Einstellungen des Browsers, dann kannst du dich selbst hören.')}</p>
          <button
            type="button"
            onClick={() => {
              stopping.current = false
              setMode('clock')
            }}
          >
            {t('Ohne Aufnahme laut sprechen')}
          </button>
        </div>
      )}
    </div>
  )
}

// Abgabe ---------------------------------------------------------------------

/** Sind noch Fragen offen, fragt der Knopf einmal nach. */
export function SubmitButton({ open, disabled, onSubmit, children }: { open: number; disabled?: boolean; onSubmit: () => void; children: ReactNode }) {
  const [asked, setAsked] = useState(false)
  useEffect(() => setAsked(false), [open])
  return (
    <>
      <button className="primary" type="button" disabled={disabled} onClick={() => (open > 0 && !asked ? setAsked(true) : onSubmit())}>
        {asked ? t('Trotzdem abgeben') : children}
      </button>
      {asked && (
        <p className="ask" role="alert">
          {t(
            '{n} Frage ist noch offen. Falsche Antworten geben keinen Abzug, raten lohnt sich also. | {n} Fragen sind noch offen. Falsche Antworten geben keinen Abzug, raten lohnt sich also.',
            {
              n: open,
            },
          )}
        </p>
      )}
    </>
  )
}

export function download(name: string, type: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

// Abschluss ------------------------------------------------------------------

export interface Snapshot {
  km: number
  income: Income
  open: number
  badges: string[]
  /** Was von dieser Übung schon da war */
  past?: Past
}

const snapshot = (route: string): Snapshot => {
  const state = getState()
  return {
    km: totalKilometres(state.log),
    income: incomeOf(state),
    open: openStations(state),
    badges: badges(state)
      .filter(earned)
      .map((badge) => badge.id),
    past: pastOf(route, state),
  }
}

/** Merkt sich den Stand zu Beginn, damit am Schluss sichtbar ist, was dazukam. */
export function useStart(): Snapshot {
  const route = useRoute().join('/')
  return useState(() => snapshot(route))[0]
}

/** `cheer` ist aus, wenn das Ergebnis schwach war: Konfetti wäre dann unpassend. */
export function Done({ start, title, back, cheer = true, children }: { start: Snapshot; title: string; back?: string; cheer?: boolean; children?: ReactNode }) {
  const state = useStore()
  const route = useRoute().join('/')
  const now = snapshot(route)
  const gained = now.km - start.km
  const parts = [
    { count: now.income.practice - start.income.practice, text: t('fürs Üben') },
    { count: now.income.words - start.income.words, text: t('für neue Wörter') },
    { count: now.income.days - start.income.days, text: t('für Lerntag und Tagesziele') },
    { count: now.income.streak - start.income.streak, text: t('für Lerntage in Folge') },
  ].filter(({ count }) => count > 0)
  const picked = parts.reduce((sum, { count }) => sum + count, 0)
  // Das schönste Stück, das neu in Reichweite ist
  const treat = picked > 0 ? affordable(state).toSorted((a, b) => b.price - a.price)[0] : undefined
  const fresh = badges(state).filter((badge) => earned(badge) && !start.badges.includes(badge.id))
  const next = storedPlan()?.steps.find((step) => !step.extra && !isDone(step, state) && step.href !== route)
  const upcoming = stations.find((station) => station.km > now.km)
  const home = !back || origin() === 'heute'
  return (
    <section className="done">
      {((cheer && gained > 0) || fresh.length > 0) && <Confetti />}
      {state.avatar ? (
        <div className="couple">
          <Avatar mood={cheer ? 'jubelt' : 'ruhig'} />
          <Dog mood={cheer ? 'happy' : 'sit'} />
        </div>
      ) : (
        <Dog mood={cheer ? 'happy' : 'sit'} />
      )}
      <h1 tabIndex={-1}>{title}</h1>
      {start.past?.last && <p className="hint">{t('Letztes Mal: {score}', { score: scoreText(start.past.last) })}</p>}
      {children}
      {gained > 0 && (
        <p className="gain">
          <strong>
            +<Count value={gained} /> km
          </strong>
          {upcoming && now.open < stations.length && ' ' + t('Noch {value} km bis {city}.', { value: upcoming.km - now.km, city: upcoming.mission.city })}
        </p>
      )}
      {picked > 0 && (
        <p className="unlock">
          <Cherries />
          <span>
            <strong>{t('+{n} Kirsche | +{n} Kirschen', { n: picked })}.</strong>
            {parts.length > 1 && ` ${parts.map(({ count, text }) => `${count} ${text}`).join(', ')}.`}
            {treat && ' ' + t('Du kannst dir {item} leisten.', { item: treat.fr })}{' '}
            <a href={treat?.station ? `#/zimmer/laden/${treat.station}` : '#/zimmer/laden'}>{t('Zur Boutique')}</a>
          </span>
        </p>
      )}
      {picked === 0 && <p className="hint">{t('Diesmal gab es keine Kirschen.')}</p>}
      {now.open > start.open && (
        <p className="unlock">
          <Thumb />
          <span>
            {t('Neue Station offen:')} <a href={`#/reise/${missions[now.open - 1].id}`}>{missions[now.open - 1].city}</a>
          </span>
        </p>
      )}
      {fresh.map((badge) => (
        <p className="unlock" key={badge.id}>
          <Cherries />
          <span>
            {t('Neues Abzeichen:')} <strong lang="fr">{badge.title}</strong>. {t(badge.text)}.
          </span>
        </p>
      ))}
      <div className="row">
        {next && (
          <a className="button primary" href={`#/${next.href}`}>
            {t('Weiter: {title}', { title: stepTitle(next) })}
          </a>
        )}
        <a className={next ? 'button' : 'button primary'} href={`#/${home ? 'heute' : (origin() ?? back)}`}>
          {home ? t('Zur Übersicht') : t('Weiter üben')}
        </a>
        {/* Nur wenn dieser Durchgang gezählt hat */}
        {now.past && now.past.times !== start.past?.times && (
          <button type="button" onClick={restart}>
            <RotateCcw aria-hidden="true" />
            {t('Nochmals lösen')}
          </button>
        )}
      </div>
    </section>
  )
}

/** Wörter aus einem Text, mit einem Tippen in die eigenen Karten */
export function Glosses({ words, listen }: { words: Gloss[]; listen?: (word: Gloss) => ReactNode }) {
  const { own } = useStore()
  const fresh = words.filter((word) => !own.some((entry) => entry.fr === word.fr && !entry.hidden))
  return (
    <>
      <ul className={listen ? 'glosses heard' : 'glosses'}>
        {words.map((word) => (
          <li key={word.fr}>
            <span lang="fr">{word.fr}</span>
            <span lang="de">{word.de}</span>
            {listen?.(word)}
            <button type="button" disabled={!fresh.includes(word)} onClick={() => addOwn([word])} aria-label={t('{fr} merken', { fr: word.fr })}>
              {fresh.includes(word) ? <Plus aria-hidden="true" /> : <Check aria-hidden="true" />}
              {fresh.includes(word) ? t('Merken') : t('Gemerkt')}
            </button>
          </li>
        ))}
      </ul>
      {fresh.length > 1 && !listen && (
        <button type="button" onClick={() => addOwn(fresh)}>
          {t('Alle {total} merken', { total: fresh.length })}
        </button>
      )}
    </>
  )
}

/** Rückwärts laufende Prüfungsuhr. Die Startzeit kommt von aussen, damit sie ein Neuladen übersteht. */
export function Countdown({ since, minutes, onEnd }: { since: number; minutes: number; onEnd?: () => void }) {
  const [now, setNow] = useState(Date.now)
  const left = Math.max(0, minutes * 60 - Math.floor((now - since) / 1000))
  // Wer erst nach Ablauf zurückkommt, soll selbst entscheiden.
  const ended = useRef(left === 0)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (left > 0 || ended.current) return
    ended.current = true
    onEnd?.()
  }, [left, onEnd])
  return (
    <p className={left < 300 ? 'clock low' : 'clock'} role="timer" aria-label={t('Verbleibende Zeit')}>
      {left ? clock(left) : t('Zeit ist um')}
    </p>
  )
}

export function Restart({ onRestart }: { onRestart: () => void }) {
  return (
    <button className="quiet" type="button" onClick={onRestart}>
      {t('Abbrechen und später neu beginnen')}
    </button>
  )
}

// Lange Listen ---------------------------------------------------------------

const foldFrom = 8
const unfolded = new Set<string>()

/** Kürzt eine lange Liste auf das, was als Nächstes kommt. Was einmal aufgeklappt ist, bleibt es bis zum Neuladen. */
export function Fold<T>({
  name,
  area,
  entries,
  isDone,
  show = 5,
  children,
}: {
  name: string
  /** Wo das Erledigte zum Wiederholen steht, das hier eingeklappt ist */
  area?: PastArea
  entries: T[]
  isDone: (entry: T) => boolean
  show?: number
  children: (shown: T[]) => ReactNode
}) {
  const [open, setOpen] = useState(() => unfolded.has(name))
  const fresh = entries.filter((entry) => !isDone(entry))
  if (open || entries.length <= Math.max(foldFrom, show)) return children(entries)
  return (
    <div className="fold">
      {children((fresh.length ? fresh : entries).slice(0, show))}
      <div className="row">
        <button
          type="button"
          onClick={() => {
            unfolded.add(name)
            setOpen(true)
          }}
        >
          {t('Alle {n} zeigen', { n: entries.length })}
        </button>
        {area && fresh.length > 0 && fresh.length < entries.length && (
          <a className="button" href={`#/ueben/erledigt/${area}`}>
            <RotateCcw aria-hidden="true" />
            {t('Erledigte nochmals lösen')}
          </a>
        )}
      </div>
    </div>
  )
}
