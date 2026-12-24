import { useState } from 'react'
import { mockExams } from '../content'
import { mockResult } from '../lib/forecast'
import { dayKey, goalsOf, learningDays, weekDays, weeklyDays, weekStreak } from '../lib/journey'
import { currentPhase, isDone, mockDates, storedPlan, todaysPlan, type Budget } from '../lib/plan'
import { useStore } from '../lib/store'
import { useSync } from '../lib/sync'
import { clock } from '../lib/use'
import { JourneyStrip } from './Journey'
import { sections } from './Placement'
import { daysToExam } from './Progress'

const weekdays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

function Goals() {
  const { log } = useStore()
  const today = dayKey(new Date())
  const goals = goalsOf(log.filter((entry) => dayKey(entry.at) === today))
  const list = [
    { title: 'Karten', goal: goals.cards, text: `${goals.cards.value} von ${goals.cards.target}` },
    { title: 'Prüfungsteil', goal: goals.exam, text: goals.exam.value ? 'gemacht' : 'eine Übung' },
    { title: 'Sprechen', goal: goals.speech, text: `${clock(goals.speech.value)} von ${clock(goals.speech.target)}` },
  ]
  return (
    <ul className="goals" aria-label="Tagesziele">
      {list.map(({ title, goal, text }) => {
        const share = Math.min(1, goal.value / goal.target)
        return (
          <li key={title} className={share === 1 ? 'met' : ''}>
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="18" pathLength="100" />
              <circle cx="22" cy="22" r="18" pathLength="100" className="arc" strokeDasharray={`${share * 100} 100`} />
              {share === 1 && <path d="M14.5 22.5l5 5 10-11" />}
            </svg>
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
    <div className="week">
      <ol aria-label="Lerntage dieser Woche">
        {week.map((key, index) => (
          <li key={key} className={`${days.has(key) ? 'on' : ''} ${key === dayKey(now) ? 'today' : ''}`} aria-label={`${weekdays[index]}${days.has(key) ? ', gelernt' : ''}`}>
            {weekdays[index]}
          </li>
        ))}
      </ol>
      <span>
        {count >= weeklyDays ? 'Wochenziel erreicht' : `${count} von ${weeklyDays} Lerntagen`}
        {streak > 1 && `, ${streak} Wochen in Folge`}
      </span>
    </div>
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

  return (
    <>
      <h1>{next ? (started ? 'Weiter geht’s' : <span lang="fr">Bonjour !</span>) : 'Für heute geschafft'}</h1>
      <p className="lead">
        Noch {days} {days === 1 ? 'Tag' : 'Tage'} bis zur Prüfung. {next ? currentPhase(now).title + '.' : 'Morgen wartet, was dein Gedächtnis dann braucht.'}
      </p>
      <Goals />
      <Week />
      {sync === 'signed-out' && (
        <p>
          <a href="#/stand">Anmelden</a>, damit dein Lernstand auf Handy und Laptop gleich ist.
        </p>
      )}
      {tested < sections.length && (
        <section className="panel">
          <h2>{tested === 0 ? 'Zuerst: Wo stehst du?' : `Einstufung: ${tested} von ${sections.length} Teilen erledigt`}</h2>
          <p>Der Test misst acht Bereiche einzeln. Je mehr davon erledigt sind, desto besser passt dein Tagesplan.</p>
          <a className={tested === 0 ? 'button primary' : 'button'} href="#/einstufung">
            {tested === 0 ? 'Einstufung beginnen' : 'Einstufung fortsetzen'}
          </a>
        </section>
      )}
      {exam && (
        <section className="panel">
          <h2>Zeit für Probeprüfung {exam.number}</h2>
          <p>Vier Teile, am besten am selben Wochenende. {mock!.target ? `Richtwert: ${mock!.target} Punkte.` : 'Das Ergebnis zeigt, wo du stehst.'}</p>
          <a className="button" href={`#/pruefung/${exam.number}`}>
            Zur Probeprüfung
          </a>
        </section>
      )}
      <section>
        <div className="row spread">
          <h2>Dein Plan für heute</h2>
          <div className="segments" role="group" aria-label="Dauer">
            {([20, 45, 90] as const).map((value) => (
              <button key={value} type="button" aria-pressed={budget === value} onClick={() => setBudget(value)}>
                {value} Min.
              </button>
            ))}
          </div>
        </div>
        <ol className="plan">
          {plan.map((step) => {
            const done = isDone(step, state)
            return (
              <li key={step.kind} className={done ? 'past' : ''}>
                <a href={`#/${step.href}`}>
                  <strong>{step.title}</strong>
                  <span>{done ? 'Erledigt' : `${step.minutes} Min.`}</span>
                </a>
              </li>
            )
          })}
        </ol>
        {next && (
          <a className={tested === 0 ? 'button' : 'button primary'} href={`#/${next.href}`}>
            {started ? 'Weitermachen' : 'Heutige Einheit starten'}
          </a>
        )}
      </section>
      <JourneyStrip />
    </>
  )
}
