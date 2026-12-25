import { daysUntil, defaultExam } from './schedule'
import type { State } from './store'

type Chosen = Pick<State, 'settings'>

/** `exam`: auf die DELF-Prüfung hin lernen. `french`: ohne Prüfung und ohne Enddatum besser werden. */
export type Aim = 'exam' | 'french'
export const aimOf = ({ settings }: Chosen): Aim => (settings?.aim === 'french' ? 'french' : 'exam')

const parseDay = (value: string | undefined): Date | null => {
  const [year, month, day] = (/^(\d{4})-(\d\d)-(\d\d)$/.exec(value ?? '') ?? []).slice(1).map(Number)
  return year ? new Date(year, month - 1, day, 8) : null
}

/** Schriftliche Prüfung, null beim Lernen ohne Prüfung */
export const examOf = (state: Chosen): Date | null => (aimOf(state) === 'french' ? null : (parseDay(state.settings?.exam) ?? defaultExam))

/** Tage bis zur Prüfung, danach negativ. Ohne Prüfung unendlich viele. */
export function daysToExam(state: Chosen, now = new Date()): number {
  const exam = examOf(state)
  return exam ? daysUntil(exam, now) : Infinity
}

/** Die Prüfung ist vorbei, auch die mündliche, soweit ihr Termin bekannt ist. */
export function examOver(state: Chosen, now = new Date()): boolean {
  const oral = parseDay(state.settings?.oral)
  return daysToExam(state, now) < 0 && (!oral || daysUntil(oral, now) < 0)
}

/** Bestanden ist das DELF B2 ab 50 von 100 Punkten, mit mindestens 5 von 25 in jedem Teil. Tiefer lässt sich kein Ziel setzen. */
export const passPoints = 50
export const partMinimum = 5
export const goalRange = { min: passPoints, max: 95, step: 5 }

/** Gilt, solange jemand noch kein eigenes Ziel gewählt hat. */
export const defaultGoal = 75

/** Gewählte Punktzahl */
export function goalOf({ settings }: Pick<State, 'settings'>): number {
  const goal = settings?.goal
  if (typeof goal !== 'number' || !Number.isFinite(goal)) return defaultGoal
  return Math.min(goalRange.max, Math.max(goalRange.min, goal))
}

/** Bestehen, sicher bestehen oder sehr gut abschneiden. Die Grenzen sind eigene Setzungen. */
export type Ambition = 'pass' | 'solid' | 'top'
export const ambitionOf = (goal: number): Ambition => (goal <= 60 ? 'pass' : goal <= 80 ? 'solid' : 'top')

/** Wie sicher eine Karte sitzen soll, wenn sie wiederkommt. Zum Bestehen reicht etwas weniger, das spart rund ein Drittel der Wiederholungen. */
export const retentionFor = (goal: number) => (ambitionOf(goal) === 'pass' ? 0.87 : 0.9)
