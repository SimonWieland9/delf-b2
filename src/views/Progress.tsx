import { Timer } from 'lucide-react'
import { locale, t, type Text } from '../i18n'
import { forecast, nearMinimum } from '../lib/forecast'
import { ambitionOf, daysToExam, examOf, examOver, goalOf, type Ambition } from '../lib/goal'
import { dayKey, spokenSeconds, weekDays } from '../lib/journey'
import { currentPhase, examStep, phasesOf, weekCounts, weeklyFor, type ExamKind } from '../lib/plan'
import { buildProfile, scale, skillLabels } from '../lib/profile'
import { useStore, type State } from '../lib/store'
import { examPace } from '../lib/tempo'
import type { Skill } from '../lib/types'
import { Cherries } from '../scenes/Friends'
import { GoalTab } from './Goal'
import { Meter, skillLook } from './look'
import { DueReview, MistakeReview, TopicMap, WeekReview } from './Review'

/** Wie lange es noch dauert, auch am Prüfungstag und danach */
export function countdown(state: State, now = new Date()): string {
  if (!examOf(state)) return t('Ohne Prüfung, in deinem Tempo')
  const days = daysToExam(state, now)
  if (days > 0) return t('Noch {n} Tag bis zur Prüfung | Noch {n} Tage bis zur Prüfung', { n: days })
  if (days === 0) return t('Heute ist die Prüfung')
  return state.settings?.oral && examOver(state, now) ? t('Die Prüfung ist geschafft') : t('Der schriftliche Teil ist geschafft')
}

const round = (value: number) => Math.round(value)

const arc = 'M20 110A90 90 0 0 1 200 110'

/** Halbkreis von 0 bis 100 Punkten mit der Bandbreite und einer Kirsche beim Ziel */
function Gauge({ range, goalPoints }: { range?: number[]; goalPoints: number }) {
  const angle = Math.PI * (1 - goalPoints / 100)
  return (
    <div className="gauge">
      <svg viewBox="0 0 220 122" aria-hidden="true">
        <path d={arc} pathLength="100" />
        {range && <path className="arc" d={arc} pathLength="100" strokeDasharray={`${Math.max(1, range[2] - range[0])} 200`} strokeDashoffset={-range[0]} />}
        <g transform={`translate(${110 + 90 * Math.cos(angle)} ${110 - 90 * Math.sin(angle)})`}>
          <circle className="goal-dot" r="13" />
          <svg x="-10" y="-11" width="20" height="20">
            <Cherries />
          </svg>
        </g>
      </svg>
      <p>
        <strong>{range ? t('{points} bis {high}', { points: round(range[0]), high: round(range[2]) }) : t('Noch offen')}</strong>
        <span>{range ? t('Punkte, Ziel {goalPoints}', { goalPoints }) : t('Ziel {goalPoints} Punkte', { goalPoints })}</span>
      </p>
    </div>
  )
}

/** Punkteprognose als Bandbreite. Der Strich markiert das Ziel. */
function Forecast() {
  const state = useStore()
  const { parts, total } = forecast(state)
  const goalPoints = goalOf(state)
  const gap = total && Math.round(goalPoints - total[1])
  const weakest = total && parts.toSorted((a, b) => a.range![1] - b.range![1])[0]
  const risky = parts.filter(nearMinimum)
  const missing = parts.filter((entry) => !entry.range)
  return (
    <section className="panel">
      <h2>{t('Prognose')}</h2>
      <Gauge range={total} goalPoints={goalPoints} />
      {!total && (
        <p>
          {t('Sobald jeder Teil einmal unter Prüfungsbedingungen geübt und bewertet ist, steht hier deine Punktzahl. Es fehlt noch:')}{' '}
          {missing.map((entry) => t(skillLabels[entry.part])).join(', ')}.
        </p>
      )}
      {gap !== undefined && weakest && (
        <p>
          {gap > 0
            ? t('Bis zum Ziel fehlen etwa {points} Punkte. Am meisten holst du hier: {part}.', { points: gap, part: t(skillLabels[weakest.part]) })
            : t('Nach dieser Schätzung erreichst du dein Ziel. Wenn du magst, setz es höher.')}
        </p>
      )}
      {risky.length > 0 && <p>{t('Nahe am Minimum von 5 Punkten: {parts}. Das kommt jetzt zuerst dran.', { parts: risky.map((entry) => t(skillLabels[entry.part])).join(', ') })}</p>}
      <div className="forecast">
        {parts.map(({ part, range, results, rough }) => (
          <div key={part} className={`tone-${skillLook[part].tone}`}>
            <strong>{t(skillLabels[part])}</strong>
            <span>
              {range ? t('{points} bis {high} von 25', { points: round(range[0]), high: round(range[2]) }) : t('offen')}
              {range && rough && t(', unsicher ({n} Ergebnis) | , unsicher ({n} Ergebnisse)', { n: results })}
            </span>
            <div
              className="scale"
              role="img"
              aria-label={range ? t('{points} bis {high} von 25 Punkten', { points: round(range[0]), high: round(range[2]) }) : t('noch keine Ergebnisse')}
            >
              {range && <span className="range" style={{ insetInlineStart: `${range[0] * 4}%`, inlineSize: `${(range[2] - range[0]) * 4}%` }} />}
              <span className="goal" style={{ insetInlineStart: `${goalPoints}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="hint">
        {t(
          'Eine Schätzung aus deinen letzten Ergebnissen, keine Garantie. Der Strich zeigt {share} Punkte, so viel brauchst du im Schnitt pro Teil für {goalPoints}.',
          {
            goalPoints,
            share: (goalPoints / 4).toLocaleString(locale()),
          },
        )}
      </p>
      <a className="button" href="#/stand/ziel">
        {t('Ziel ändern')}
      </a>
    </section>
  )
}

const weeklyLabels: Record<ExamKind, Text> = { listening: 'Hören', reading: 'Lesen', writing: 'Schreiben', talk: 'Vortrag und Debatte', dictation: 'Diktat' }
const formatDay = (date: Date) => date.toLocaleDateString(locale(), { day: 'numeric', month: 'short' })

function Roadmap() {
  const state = useStore()
  const { log } = state
  const now = new Date()
  const phase = currentPhase(state, now)
  const phases = phasesOf(state, now)
  const counts = weekCounts(log, now)
  const weekly = weeklyFor(phase, goalOf(state))
  return (
    <section className="panel">
      <h2>{phase.until ? t('Weg bis zur Prüfung') : t('Dein Lernweg')}</h2>
      <ol className="phases">
        {phases.map((entry) => (
          <li key={entry.id} aria-current={entry.id === phase.id ? 'step' : undefined}>
            <strong>{t(entry.title)}</strong>
            {entry.until && <span>{t('{date} bis {until}', { date: formatDay(entry.from), until: formatDay(entry.until) })}</span>}
            {entry.id === phase.id && <p>{t(entry.text)}</p>}
          </li>
        ))}
      </ol>
      <h3>{t('Diese Woche')}</h3>
      <ul className="checks">
        {(Object.keys(weekly) as ExamKind[]).map((kind) => (
          <li key={kind} className={counts[kind] >= weekly[kind] ? 'ok' : ''}>
            {t('{part}: {done} von {total}', { part: t(weeklyLabels[kind]), done: counts[kind], total: weekly[kind] })}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Gesprochene Minuten der letzten sechs Wochen */
function Voice() {
  const { log } = useStore()
  const now = new Date()
  const weeks = Array.from({ length: 6 }, (_, index) => {
    const days = weekDays(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7 * (5 - index)))
    return { from: new Date(`${days[0]}T12:00`), minutes: Math.round(spokenSeconds(log.filter((entry) => days.includes(dayKey(entry.at)))) / 60) }
  })
  const most = Math.max(35, ...weeks.map((week) => week.minutes))
  return (
    <section className="panel">
      <h2>{t('Minuten laut gesprochen, pro Woche')}</h2>
      <ol className="columns-chart">
        {weeks.map((week) => (
          <li key={week.from.getTime()}>
            <span>{week.minutes}</span>
            <span className="column" style={{ blockSize: `${(week.minutes / most) * 6}rem` }} />
            <small>{formatDay(week.from)}</small>
          </li>
        ))}
      </ol>
    </section>
  )
}

const tabs: { id: string; label: Text }[] = [
  { id: '', label: 'Überblick' },
  { id: 'themen', label: 'Was sitzt' },
  { id: 'ziel', label: 'Mein Ziel' },
]

const reach: Record<Ambition, Text> = {
  pass: 'Dafür genügt B2 in den meisten Bereichen.',
  solid: 'Dafür brauchst du B2 in jedem Bereich, in einigen etwas mehr.',
  top: 'Dafür musst du in den meisten Bereichen über B2 liegen.',
}

const paceText: Record<'fast' | 'tight' | 'slow', Text> = {
  fast: 'Du hast genug Zeit.',
  tight: 'Das reicht, aber knapp.',
  slow: 'In der Prüfung würde die Zeit nicht reichen.',
}

/** Vergleich ihrer Zeiten mit der Prüfungszeit. Steht nur hier, nie während einer Übung. */
function ExamPace() {
  const state = useStore()
  return (
    <section className="panel pace">
      <h2>{t('Deine Zeit in der Prüfung')}</h2>
      {examPace(state.tempo).map(({ part, allowed, needed, verdict }) => {
        const skill = part === 'lesen' ? 'reading' : 'writing'
        return (
          <div key={part} className={`tone-${skillLook[skill].tone}`}>
            <p>
              <strong>{part === 'lesen' ? t('Lesen, je Übung') : t('Schreiben, ganzer Text')}</strong>
              <span>{needed ? t('{needed} Min., erlaubt {allowed}', { needed, allowed }) : t('{minutes} Min.', { minutes: allowed })}</span>
            </p>
            {needed && <Meter share={Math.min(1, needed / allowed)} />}
            <p className="hint">
              {verdict
                ? t(paceText[verdict])
                : part === 'lesen'
                  ? t('Der Vergleich kommt nach zwei Leseübungen «Wie in der Prüfung».')
                  : t('Der Vergleich kommt nach zwei Texten mit etwa 250 Wörtern.')}
            </p>
            {(verdict === 'slow' || verdict === 'tight') && (
              <a className="button" href={`#/${examStep(state, skill).href}`}>
                <Timer aria-hidden="true" />
                {part === 'lesen' ? t('Leseübung auf Zeit') : t('Text mit Prüfungszeit schreiben')}
              </a>
            )}
          </div>
        )
      })}
      <p className="hint">{t('Beim Hören gibt der Ton das Tempo vor, beim Sprechen die Prüfungskommission.')}</p>
      <p className="hint">{t('Die Zeitangaben in der App passen sich deinem Tempo an. Pausen zählen nicht mit.')}</p>
    </section>
  )
}

export function Progress({ tab }: { tab: string }) {
  const state = useStore()
  const profile = buildProfile(state)
  const goal = goalOf(state)
  const exam = examOf(state)

  return (
    <>
      <h1>{t('Dein Stand')}</h1>
      <p className="lead">
        {countdown(state)}. {exam ? `${t('Dein Ziel sind {goal} Punkte.', { goal })} ${t(reach[ambitionOf(goal)])}` : t('Hier siehst du, was schon sitzt und was noch Übung braucht.')}
      </p>
      <div className="chips" role="navigation" aria-label={t('Dein Stand')}>
        {tabs.map(({ id, label }) => (
          <a key={id} className="button" href={`#/stand${id && `/${id}`}`} aria-current={id === tab ? 'page' : undefined}>
            {t(label)}
          </a>
        ))}
      </div>
      {tab === '' && (
        <div className="board even">
          <div>
            {exam && <Forecast />}
            <WeekReview />
            {!exam && <Voice />}
          </div>
          <div>
            <Roadmap />
            {exam && <ExamPace />}
            {exam && <Voice />}
          </div>
        </div>
      )}
      {tab === 'ziel' && <GoalTab />}
      {tab === 'themen' && (
        <div className="board even">
          <div>
            <TopicMap />
          </div>
          <div>
            <section className="panel">
              <h2>{t('Niveau je Bereich')}</h2>
              <div className="profile" role="table" aria-label={t('Niveau je Bereich')}>
                {(Object.keys(skillLabels) as Skill[]).map((skill) => {
                  const entry = profile.find((candidate) => candidate.skill === skill)
                  return (
                    <div role="row" key={skill}>
                      <strong role="rowheader">{t(skillLabels[skill])}</strong>
                      <div role="cell" className="steps" aria-label={entry?.level ?? t('offen')}>
                        {scale.map((level) => (
                          <span
                            key={level}
                            className={`${entry && scale.indexOf(level) <= scale.indexOf(entry.level) ? 'on' : ''} ${level === 'B2' ? 'goal' : ''}`}
                          >
                            {level}
                          </span>
                        ))}
                      </div>
                      <span role="cell">{entry ? `${entry.detail}${entry.rough ? t(', noch unsicher') : ''}` : t('Noch nicht getestet')}</span>
                    </div>
                  )
                })}
              </div>
              {profile.length < 7 && (
                <a className="button" href="#/einstufung">
                  {profile.length ? t('Einstufung fortsetzen') : t('Einstufung beginnen')}
                </a>
              )}
            </section>
            <MistakeReview />
            <DueReview />
          </div>
        </div>
      )}
    </>
  )
}
