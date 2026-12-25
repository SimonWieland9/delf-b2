import type { State } from './store'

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
