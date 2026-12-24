import { Check, ChevronRight, GraduationCap, Layers, Mic, Play, Target } from 'lucide-react'
import { useState } from 'react'
import { t, type Text } from '../i18n'
import { mockExams } from '../content'
import { stations } from '../content/route'
import { mockResult } from '../lib/forecast'
import { dayKey, goalsOf, learningDays, openStations, weekDays, weeklyDays, weekStreak } from '../lib/journey'
import { currentPhase, isDone, mockDates, stepTitle, storedPlan, todaysPlan, type Budget } from '../lib/plan'
import { useStore } from '../lib/store'
import { useSync } from '../lib/sync'
import { clock } from '../lib/use'
import { Cherries, Dog, Thumb } from '../scenes/Friends'
import { Scene } from '../scenes/Scene'
import { JourneyStrip } from './Journey'
import { Meter, stepLook, Tile } from './look'
import { sections } from './Placement'
import { daysToExam } from './Progress'

const weekdays: Text[] = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

function Goals() {
  const { log } = useStore()
  const today = dayKey(new Date())
  const goals = goalsOf(log.filter((entry) => dayKey(entry.at) === today))
  const list = [
    { title: t('Karten'), icon: Layers, tone: 'sun', goal: goals.cards, text: t('{value} von {target}', { value: goals.cards.value, target: goals.cards.target }) },
    { title: t('Prüfungsteil'), icon: GraduationCap, tone: 'listening', goal: goals.exam, text: goals.exam.value ? t('gemacht') : t('eine Übung') },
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
  const days = learningDays(log)
  const now = new Date()
  const week = weekDays(now)
  const count = week.filter((key) => days.has(key)).length
  const streak = weekStreak(log, now)
  return (
    <section className="panel">
      <h2>{t('Deine Woche')}</h2>
      <ol className="week" aria-label={t('Lerntage dieser Woche')}>
        {week.map((key, index) => (
          <li
            key={key}
            className={`${days.has(key) ? 'on' : ''} ${key === dayKey(now) ? 'today' : ''}`}
            aria-label={`${t(weekdays[index])}${days.has(key) ? t(', gelernt') : ''}`}
          >
            <span>{days.has(key) && <Cherries />}</span>
            {t(weekdays[index])}
          </li>
        ))}
      </ol>
      <p className="hint">
        {count >= weeklyDays ? t('Wochenziel erreicht') : t('{count} von {weeklyDays} Lerntagen, jeder bringt dir Kirschen', { count, weeklyDays })}
        {streak > 1 && t(', {n} Wochen in Folge', { n: streak })}
      </p>
    </section>
  )
}

export function Today() {
  const state = useStore()
  const sync = useSync()
  const minutes = state.placement.self?.minutes ?? 45
  const [budget, setBudget] = useState<Budget>(() => storedPlan()?.budget ?? (minutes >= 75 ? 90 : minutes >= 35 ? 45 : 20))
  const plan = todaysPlan(state, budget)
  const tested = sections.filter((section) => state.placement[section.id]).length
  const next = plan.find((step) => !isDone(step, state))
  const started = plan.some((step) => isDone(step, state))
  const now = new Date()
  // Ab drei Tagen vor dem Vorschlag, bis alle vier Teile gemacht sind.
  const mock = mockDates.find(({ id, date }) => now.getTime() > date.getTime() - 3 * 86_400_000 && mockResult(state, id).total === undefined)
  const exam = mockExams.find((entry) => entry.id === mock?.id)
  const days = daysToExam()
  const station = stations[openStations(state.log) - 1]

  return (
    <>
      <Scene id={station.mission.id} className="hero">
        <div className="hero-text">
          <p className="countdown">{t('Noch {n} Tag bis zur Prüfung | Noch {n} Tage bis zur Prüfung', { n: days })}</p>
          <h1>{next ? started ? t('Weiter geht’s') : <span lang="fr">Bonjour&nbsp;!</span> : t('Für heute geschafft')}</h1>
          <p>{next ? `${t(currentPhase(now).title)}.` : t('Morgen wartet, was dein Gedächtnis dann braucht.')}</p>
          <div className="row">
            {tested === 0 && !started && (
              <a className="button primary" href="#/einstufung">
                {t('Einstufung beginnen')}
              </a>
            )}
            {next && (
              <a className={tested === 0 && !started ? 'button' : 'button primary'} href={`#/${next.href}`}>
                <Play aria-hidden="true" />
                {started ? t('Weitermachen') : t('Heutige Einheit starten')}
              </a>
            )}
          </div>
        </div>
        <Dog mood={next ? (started ? 'happy' : 'sit') : 'sleep'} />
      </Scene>
      <div className="board">
        <div>
          {tested < sections.length && (tested > 0 || started) && (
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
                      <span>{done ? t('Erledigt') : t('{minutes} Min.', { minutes: step.minutes })}</span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </section>
          {exam && (
            <section className="panel">
              <h2>{t('Zeit für Probeprüfung {number}', { number: exam.number })}</h2>
              <p>
                {t('Vier Teile, am besten am selben Wochenende.')}{' '}
                {mock!.target ? t('Richtwert: {target} Punkte.', { target: mock!.target }) : t('Das Ergebnis zeigt, wo du stehst.')}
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
            <Goals />
          </section>
          <Week />
          <JourneyStrip />
          {sync === 'signed-out' && (
            <p className="hint">
              <a href="#/stand">{t('Anmelden')}</a>
              {t(', damit dein Lernstand auf Handy und Laptop gleich ist.')}
            </p>
          )}
        </div>
      </div>
    </>
  )
}
