import { mockExams } from '../content'
import { writingPoints } from './correction'
import { partMinimum, passPoints } from './goal'
import type { LogEntry, State } from './store'

export type Part = 'listening' | 'reading' | 'writing' | 'speaking'
export const parts: Part[] = ['listening', 'reading', 'writing', 'speaking']

export interface PartForecast {
  part: Part
  /** fehlt, solange es keine Ergebnisse gibt */
  range?: [low: number, middle: number, high: number]
  results: number
  /** true, solange das Ergebnis auf wenigen Übungen beruht */
  rough: boolean
}

const kinds: Record<Exclude<Part, 'writing'>, LogEntry['kind'][]> = {
  listening: ['exercise', 'mock'],
  reading: ['exercise', 'mock'],
  speaking: ['checklist', 'mock'],
}

/** So lange gilt eine Hör- oder Leseübung als bekannt. Wer die Lösungen noch im Kopf hat, misst nicht sein Können. */
export const knownDays = 28

/** Wurde dieselbe Hör- oder Leseübung kurz vorher schon einmal aufgelöst? */
export const isRepeat = (log: LogEntry[], { ref, skill, at }: Pick<LogEntry, 'ref' | 'skill' | 'at'>) =>
  !!ref &&
  (skill === 'listening' || skill === 'reading') &&
  log.some(
    (entry) =>
      entry.ref === ref &&
      entry.skill === skill &&
      (entry.kind === 'exercise' || entry.kind === 'assisted' || entry.kind === 'mock') &&
      entry.at < at &&
      new Date(at).getTime() - new Date(entry.at).getTime() < knownDays * 86_400_000,
  )

/** Erreichter Anteil je Ergebnis, ältestes zuerst */
function shares(state: State, part: Part): number[] {
  if (part === 'writing') {
    return state.writings
      .toSorted((a, b) => a.at.localeCompare(b.at))
      .flatMap((writing) => writingPoints(writing) ?? [])
      .map((points) => points / 25)
  }
  return state.log
    .filter((entry) => entry.skill === part && kinds[part].includes(entry.kind) && entry.total > 0 && !isRepeat(state.log, entry))
    .map((entry) => entry.correct / entry.total)
}

const clamp = (value: number) => Math.min(25, Math.max(0, value))

/**
 * Punkte je Prüfungsteil aus den letzten sechs Ergebnissen unter Prüfungsbedingungen,
 * neuere zählen mehr. Eine Schätzung, kein Messwert: Die Bandbreite wird mit mehr
 * Ergebnissen schmaler.
 */
export function forecastPart(state: State, part: Part): PartForecast {
  const recent = shares(state, part).slice(-6)
  if (recent.length === 0) return { part, results: 0, rough: true }
  const weights = recent.map((_, index) => 0.8 ** (recent.length - 1 - index))
  const sum = weights.reduce((total, weight) => total + weight, 0)
  const middle = (recent.reduce((total, share, index) => total + share * weights[index], 0) / sum) * 25
  const margin = Math.max(2, 6 / Math.sqrt(recent.length))
  return { part, results: recent.length, rough: recent.length < 3, range: [clamp(middle - margin), middle, clamp(middle + margin)] }
}

/** Unter 8 von 25 ist das Minimum von 5 Punkten am Prüfungstag nicht sicher. */
export const nearMinimum = ({ range, rough }: PartForecast) => !!range && !rough && range[1] < partMinimum + 3

export interface Forecast {
  parts: PartForecast[]
  /** nur wenn alle vier Teile Ergebnisse haben */
  total?: [low: number, middle: number, high: number]
}

export function forecast(state: State): Forecast {
  const list = parts.map((part) => forecastPart(state, part))
  if (list.some((entry) => !entry.range)) return { parts: list }
  const middle = list.reduce((sum, entry) => sum + entry.range![1], 0)
  // Unabhängige Unsicherheiten gleichen sich teilweise aus.
  const margin = Math.sqrt(list.reduce((sum, entry) => sum + ((entry.range![2] - entry.range![0]) / 2) ** 2, 0))
  return { parts: list, total: [Math.max(0, middle - margin), middle, Math.min(100, middle + margin)] }
}

export interface MockResult {
  points: Partial<Record<Part, number>>
  /** nur wenn alle vier Teile gemacht sind */
  total?: number
  passed?: boolean
}

/** Bestanden: mindestens 50 Punkte und in jedem Teil mindestens 5. */
export function mockResult(state: State, id: string): MockResult {
  const points: MockResult['points'] = {}
  const prompt = mockExams.find((exam) => exam.id === id)?.writing.id
  const text = state.writings.find((writing) => writing.promptId === prompt && writingPoints(writing) !== undefined)
  if (text) points.writing = writingPoints(text)
  for (const entry of state.log) if (entry.kind === 'mock' && entry.ref === id) points[entry.skill as Part] = entry.correct
  const values = parts.map((part) => points[part])
  if (values.some((value) => value === undefined)) return { points }
  const total = (values as number[]).reduce((sum, value) => sum + value, 0)
  return { points, total, passed: total >= passPoints && (values as number[]).every((value) => value >= partMinimum) }
}
