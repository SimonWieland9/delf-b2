import { ChevronRight, Play, RefreshCw, Volume2, VolumeX } from 'lucide-react'
import { useReducer, useState } from 'react'
import { t, type Text } from '../i18n'
import { mockExams } from '../content'
import { stations } from '../content/route'
import { healthOf } from '../lib/cerise'
import { mockResult } from '../lib/forecast'
import { dueForecast, weakCards } from '../lib/mastery'
import { daysToExam, examOf, goalOf } from '../lib/goal'
import { dayKey, dayStreak, dayStreaks, goalsOf, learningDays, spokenSeconds, totalKilometres, openStations, weekDays, weeklyDays, weekStreak } from '../lib/journey'
import { canSwap, currentPhase, isDone, mocksOf, mockTarget, stepTitle, storedPlan, swapStep, todaysPlan, type Budget } from '../lib/plan'
import { daysUntil } from '../lib/schedule'
import { useStore } from '../lib/store'
import { useSync } from '../lib/sync'
import { clock } from '../lib/use'
import { Cherries, Dog, Thumb } from '../scenes/Friends'
import { Avatar } from '../scenes/Avatar'
import { Scene } from '../scenes/Scene'
import { JourneyStrip } from './Journey'
import { GoalCard } from './Goal'
import { Meter, stepLook, Tile } from './look'
import { Pay } from './Pay'
import { sections } from './Placement'
import { countdown } from './Progress'
import { RoomCard } from './Room'
import { TourCard } from './Tour'
import { Check, GraduationCap, HeartPulse, Layers, Mic, Search, Smartphone, Target } from '../scenes/signs'

const weekdays: Text[] = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

function Goals({ short }: { short: boolean }) {
  const state = useStore()
  const { log } = state
  const today = dayKey(new Date())
  const goals = goalsOf(log.filter((entry) => dayKey(entry.at) === today), short)
  const list = [
    {
      title: t('Karten'),
      icon: Layers,
      tone: 'sun',
      goal: goals.cards,
      text: t('{value} von {target}', { value: goals.cards.value, target: goals.cards.target }),
    },
    { title: examOf(state) ? t('Prüfungsteil') : t('Grosse Übung'), icon: GraduationCap, tone: 'listening', goal: goals.exam, text: goals.exam.value ? t('gemacht') : t('eine Übung') },
    {
      title: t('Sprechen'),
      icon: Mic,
      tone: 'speaking',
      goal: goals.speech,
      text: t('{time} von {target}', { time: clock(goals.speech.value), target: clock(goals.speech.target) }),
    },
  ]
  return (
    <ul className="goals" aria-label={t('Tagesziele')}>
      {list.map(({ title, icon: Icon, tone, goal, text }) => {
        const share = Math.min(1, goal.value / goal.target)
        return (
          <li key={title} className={`tone-${tone} ${share === 1 ? 'met' : ''}`}>
            <span className="ring" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="19" pathLength="100" />
                {share > 0 && <circle cx="22" cy="22" r="19" pathLength="100" className="arc" strokeDasharray={`${share * 100} 100`} />}
              </svg>
              {share === 1 ? <Thumb /> : <Icon />}
            </span>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        )
      })}
    </ul>
  )
}

function Week() {
  const { log } = useStore()
  const days = dayStreaks(log)
  const now = new Date()
  const week = weekDays(now)
  const count = week.filter((key) => days.has(key)).length
  const streak = weekStreak(log, now)
  const row = dayStreak(log, now)
  return (
    <section className="panel">
      <h2>{t('Deine Woche')}</h2>
      <ol className="week" aria-label={t('Lerntage dieser Woche')}>
        {week.map((key, index) => (
          <li
            key={key}
            className={`${days.has(key) ? 'on' : ''} ${key === dayKey(now) ? 'today' : ''}`}
            aria-label={`${t(weekdays[index])}${days.has(key) ? `${t(', gelernt')}, ${t('+{n} Kirsche | +{n} Kirschen', { n: days.get(key)! })}` : ''}`}
          >
            <span>{days.has(key) && <Cherries />}</span>
            {t(weekdays[index])}
            <small>{days.has(key) && `+${days.get(key)}`}</small>
          </li>
        ))}
      </ol>
      <p className="day-streak">
        <Cherries />
        <span>
          {row.days > 0 && <strong>{t('{n} Lerntag in Folge. | {n} Lerntage in Folge.', { n: row.days })}</strong>}{' '}
          {row.today
            ? t('Morgen gibt es {n} Kirsche dazu. | Morgen gibt es {n} Kirschen dazu.', { n: row.days + 1 })
            : t('Erreichst du heute ein Tagesziel, gibt es {n} Kirsche dazu. | Erreichst du heute ein Tagesziel, gibt es {n} Kirschen dazu.', {
                n: row.days + 1,
              })}{' '}
          {t('Zwei Pausentage pro Woche unterbrechen die Serie nicht.')}
        </span>
      </p>
      <p className="hint">
        {count >= weeklyDays ? t('Wochenziel erreicht') : t('{count} von {weeklyDays} Lerntagen, jeder bringt dir Kirschen', { count, weeklyDays })}
        {streak > 1 && t(', {n} Wochen in Folge', { n: streak })}
      </p>
    </section>
  )
}

/** Rückblick, sobald alle Schritte erledigt sind */
function Summary() {
  const state = useStore()
  const today = dayKey(new Date())
  const entries = state.log.filter((entry) => dayKey(entry.at) === today)
  const cards = entries.filter((entry) => !entry.kind)
  const total = cards.reduce((sum, entry) => sum + entry.total, 0)
  const correct = cards.reduce((sum, entry) => sum + entry.correct, 0)
  const [rest, tomorrow] = dueForecast(state, 2)
  const weak = weakCards(state, 15).length
  const figures = [
    { label: t('Karten richtig'), value: `${correct}/${total}` },
    { label: t('laut gesprochen'), value: clock(spokenSeconds(entries)) },
    { label: t('Kilometer'), value: `+${totalKilometres(entries)}` },
  ]
  return (
    <section className="panel summary">
      <h2>{t('Das war heute')}</h2>
      <dl className="figures">
        {figures.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p>{t('Morgen wartet {n} Karte zum Wiederholen. | Morgen warten {n} Karten zum Wiederholen.', { n: rest + tomorrow })}</p>
      <p>
        <strong>{t('Noch Lust?')}</strong> {t('Freiwillig und kurz:')}
      </p>
      <div className="row">
        {weak > 0 && (
          <a className="button" href="#/ueben/schwach">
            <HeartPulse aria-hidden="true" />
            {t('Wackelkandidaten')}
          </a>
        )}
        <a className="button" href="#/ueben/jagd">
          <Search aria-hidden="true" />
          {t('Fehlerjagd')}
        </a>
        <a className="button" href="#/ueben/rad">
          <Mic aria-hidden="true" />
          {t('Sprechrad')}
        </a>
      </div>
    </section>
  )
}

/** Tage bis zur mündlichen Prüfung, solange sie bevorsteht */
function daysToOral(oral: string | undefined, now: Date): number | null {
  const days = oral ? daysUntil(new Date(`${oral}T00:00`), now) : -1
  return days >= 0 ? days : null
}

export function Today() {
  const state = useStore()
  const sync = useSync()
  const minutes = state.placement.self?.minutes ?? 45
  const [budget, setBudget] = useState<Budget>(() => storedPlan()?.budget ?? (minutes >= 75 ? 90 : minutes >= 35 ? 45 : 20))
  const [quiet, setQuiet] = useState(() => storedPlan()?.quiet ?? false)
  const [, redraw] = useReducer((count: number) => count + 1, 0)
  const plan = todaysPlan(state, budget, new Date(), quiet)
  const tested = sections.filter((section) => state.placement[section.id]).length
  const next = plan.find((step) => !step.extra && !isDone(step, state))
  const started = plan.some((step) => isDone(step, state))
  const now = new Date()
  const days = daysToExam(state, now)
  // Ab drei Tagen vor dem Vorschlag, bis alle vier Teile gemacht sind.
  const mock = days > 2 && mocksOf(state, now).find(({ id, date }) => now.getTime() > date.getTime() - 3 * 86_400_000 && mockResult(state, id).total === undefined)
  const target = mock && mockTarget(mock, goalOf(state))
  const exam = mockExams.find((entry) => mock && entry.id === mock.id)
  const oral = daysToOral(examOf(state) ? state.settings?.oral : undefined, now)
  // In der letzten Woche lohnt sich die Einstufung nicht mehr, kurz vor der Prüfung auch keine ganze Probeprüfung.
  const placement = days > 7 && tested < sections.length
  const station = stations[openStations(state) - 1]

  return (
    <>
      <Scene id={station.mission.id} className="hero">
        <div className="hero-text">
          <p className="countdown">
            {countdown(state, now)}
            {oral !== null && (
              <>
                <br />
                {t('Mündlich in {n} Tag | Mündlich in {n} Tagen', { n: oral })}
              </>
            )}
          </p>
          <h1>
            {next ? (
              started ? (
                t('Weiter geht’s')
              ) : (
                <span lang="fr">Bonjour{state.avatar?.name && ` ${state.avatar.name}`}&nbsp;!</span>
              )
            ) : (
              t('Für heute geschafft')
            )}
          </h1>
          <p>{next ? `${t(currentPhase(state, now).title)}.` : t('Morgen wartet, was dein Gedächtnis dann braucht.')}</p>
          <div className="row">
            {placement && tested === 0 && !started && (
              <a className="button primary" href="#/einstufung">
                {t('Einstufung beginnen')}
              </a>
            )}
            {next && (
              <a className={placement && tested === 0 && !started ? 'button' : 'button primary'} href={`#/${next.href}`}>
                <Play aria-hidden="true" />
                {started ? t('Weitermachen') : t('Heutige Einheit starten')}
              </a>
            )}
          </div>
        </div>
        <Dog mood={healthOf(state).ill ? 'sick' : next ? (started ? 'happy' : 'sit') : 'sleep'} />
        {state.avatar && <Avatar mood={next ? 'ruhig' : 'winkt'} />}
      </Scene>
      <div className="board">
        <div>
          <TourCard />
          <GoalCard />
          {placement && (tested > 0 || started) && (
            <a className="panel callout" href="#/einstufung">
              <Tile icon={Target} tone="sun" />
              <span>
                <strong>{tested === 0 ? t('Zuerst: Wo stehst du?') : t('Einstufung fortsetzen')}</strong>
                <span>
                  {tested === 0
                    ? t('Acht kurze Teile. Danach passt dein Tagesplan genau zu dir.')
                    : t('{tested} von {total} Teilen erledigt', { tested, total: sections.length })}
                </span>
                {tested > 0 && <Meter share={tested / sections.length} />}
              </span>
              <ChevronRight aria-hidden="true" />
            </a>
          )}
          {!next && started && <Summary />}
          <section className="panel">
            <div className="row spread">
              <h2>{t('Dein Plan für heute')}</h2>
              <div className="segments" role="group" aria-label={t('Dauer')}>
                {([20, 45, 90] as const).map((value) => (
                  <button key={value} type="button" aria-pressed={budget === value} onClick={() => setBudget(value)}>
                    {t('{value} Min.', { value })}
                  </button>
                ))}
              </div>
            </div>
            <ol className="plan">
              {plan.map((step) => {
                const done = isDone(step, state)
                const { icon, tone } = stepLook[step.kind]
                return (
                  <li key={step.kind} className={done ? 'past' : step === next ? 'next' : ''}>
                    <a href={`#/${step.href}`}>
                      <Tile icon={done ? Check : icon} tone={tone} />
                      <strong>{stepTitle(step)}</strong>
                      <span>
                        {done ? t('Erledigt') : step.extra && t('Zugabe')}
                        {!done && <Pay href={step.href} />}
                      </span>
                    </a>
                    {!done && canSwap(step) && (
                      <button
                        type="button"
                        className="swap"
                        aria-label={t('{title} tauschen', { title: stepTitle(step) })}
                        title={t('Etwas anderes vorschlagen')}
                        onClick={() => {
                          swapStep(state, step)
                          redraw()
                        }}
                      >
                        <RefreshCw aria-hidden="true" />
                      </button>
                    )}
                  </li>
                )
              })}
            </ol>
            {next && budget === 20 && days > 7 && (
              <p className="hint">{t('Ein ganzer Text oder ein Vortrag braucht mehr Zeit. Wähle dafür einmal pro Woche 45 Minuten.')}</p>
            )}
            {next && (
              <button type="button" className="quiet silent" aria-pressed={quiet} onClick={() => setQuiet(!quiet)}>
                {quiet ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
                {quiet ? t('Heute doch laut sprechen') : t('Heute kann ich nicht laut sprechen')}
              </button>
            )}
          </section>
          {exam && (
            <section className="panel">
              <h2>{t('Zeit für Probeprüfung {number}', { number: exam.number })}</h2>
              <p>
                {t('Vier Teile, am besten am selben Wochenende.')}{' '}
                {target ? t('Richtwert: {target} Punkte.', { target }) : t('Das Ergebnis zeigt, wo du stehst.')}{' '}
                {t('An diesen Tagen genügen vom Plan die Wiederholungen.')}
              </p>
              <a className="button" href={`#/pruefung/${exam.number}`}>
                {t('Zur Probeprüfung')}
              </a>
            </section>
          )}
        </div>
        <div>
          <section className="panel">
            <h2>{t('Tagesziele')}</h2>
            <Goals short={budget === 20} />
          </section>
          <RoomCard />
          <Week />
          <JourneyStrip />
          {sync === 'signed-out' &&
            (learningDays(state.log).size >= 2 ? (
              <a className="panel callout" href="#/profil">
                <Tile icon={Smartphone} tone="listening" />
                <span>
                  <strong>{t('Sichere deinen Lernstand')}</strong>
                  <span>
                    {t(
                      'Er liegt nur auf diesem Gerät. Manche Browser löschen ihn, wenn du die Seite eine Woche nicht öffnest. Melde dich an, dann bleibt er erhalten.',
                    )}
                  </span>
                </span>
                <ChevronRight aria-hidden="true" />
              </a>
            ) : (
              <p className="hint">
                <a href="#/profil">{t('Anmelden')}</a>
                {t(', damit dein Lernstand auf Handy und Laptop gleich ist.')}
              </p>
            ))}
        </div>
      </div>
    </>
  )
}
