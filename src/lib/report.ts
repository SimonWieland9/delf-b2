import { mockExams } from '../content'
import { grammarTopics } from '../content/grammar'
import { vocabThemes } from '../content/vocab'
import { forecast, mockResult, type MockResult, type Part } from './forecast'
import { daysToExam, examOf, goalOf } from './goal'
import { dayKey, weekDays } from './journey'
import { dueForecast, topicMastery, type TopicMastery } from './mastery'
import { currentPhase, weekCounts, weeklyFor, type ExamKind } from './plan'
import { buildProfile, type ScaleLevel } from './profile'
import { weekNumbers, type WeekNumbers } from './review'
import type { State } from './store'
import type { Skill } from './types'

/** Geschätzte Punkte als [tief, Mitte, hoch] und wie viele Ergebnisse dahinterstehen */
interface Estimate {
  points?: number[]
  results: number
}

export interface ReportWeek extends WeekNumbers {
  /** Montag der Woche */
  from: string
  /** gemessene Minuten in abgeschlossenen Übungen, ohne Pausen */
  practised: number
  parts: Record<ExamKind, number>
  /** Prognose, wie sie am Ende dieser Woche aussah */
  forecast: Record<Part, Estimate> & { total?: number[] }
}

type CardNumbers = Record<'total' | 'started' | 'strong' | 'weak', number>

/** Der Wochenbericht. Nur Zahlen und Kennungen aus der App, nie etwas, das die Person geschrieben oder benannt hat. */
export interface Report {
  at: string
  /** erster Lerntag */
  since?: string
  goal: number
  exam?: string
  daysLeft?: number
  /** Einheiten pro Woche, die der Lernplan jetzt vorsieht */
  weekly: Record<ExamKind, number>
  /** acht Wochen, die laufende zuletzt */
  weeks: ReportWeek[]
  words: CardNumbers
  grammar: CardNumbers
  /** heute fällige Karten */
  due: number
  levels: Partial<Record<Skill, ScaleLevel>>
  mocks: ({ id: string } & MockResult)[]
}

const tenth = (value: number) => Math.round(value * 10) / 10
const span = (range: number[] | undefined) => range?.map(tenth)

function forecastAt(state: State, until: string): ReportWeek['forecast'] {
  const { parts, total } = forecast({
    ...state,
    log: state.log.filter(({ at }) => dayKey(at) <= until),
    writings: state.writings.filter(({ at }) => dayKey(at) <= until),
  })
  const estimates = Object.fromEntries(parts.map(({ part, range, results }) => [part, { points: span(range), results }])) as Record<Part, Estimate>
  return { ...estimates, total: span(total) }
}

function sum(topics: TopicMastery[], core: Set<string>): CardNumbers {
  const numbers = { total: 0, started: 0, strong: 0, weak: 0 }
  for (const topic of topics) if (core.has(topic.id)) for (const key of ['total', 'started', 'strong', 'weak'] as const) numbers[key] += topic[key]
  return numbers
}

const coreOf = (list: { id: string; extra: boolean }[]) => new Set(list.filter(({ extra }) => !extra).map(({ id }) => id))

export function buildReport(state: State, now = new Date()): Report {
  const exam = examOf(state)
  const mastery = topicMastery(state)
  const weeks = Array.from({ length: 8 }, (_, index): ReportWeek => {
    const offset = 7 - index
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7 * offset)
    const days = weekDays(day)
    const samples = state.tempo.filter(({ at }) => days.includes(dayKey(at)))
    return {
      from: days[0],
      ...weekNumbers(state.log, offset, now),
      practised: Math.round(samples.reduce((minutes, { took }) => minutes + took, 0)),
      parts: weekCounts(state.log, day),
      forecast: forecastAt(state, days[6]),
    }
  })
  return {
    at: now.toISOString(),
    since: state.log.length ? dayKey(state.log[0].at) : undefined,
    goal: goalOf(state),
    ...(exam && { exam: dayKey(exam), daysLeft: daysToExam(state, now) }),
    weekly: weeklyFor(currentPhase(state, now), goalOf(state)),
    weeks,
    words: sum(mastery.filter(({ area }) => area === 'vocab'), coreOf(vocabThemes)),
    grammar: sum(mastery.filter(({ area }) => area !== 'vocab'), coreOf(grammarTopics)),
    due: dueForecast(state, 1, now)[0],
    levels: Object.fromEntries(buildProfile(state).map(({ skill, level }) => [skill, level])),
    mocks: mockExams.map(({ id }) => ({ id, ...mockResult(state, id) })).filter(({ points }) => Object.keys(points).length > 0),
  }
}
