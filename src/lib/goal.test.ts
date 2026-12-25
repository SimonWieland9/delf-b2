import { describe, expect, it } from 'vitest'
import { defaultGoal, goalOf, goalRange, retentionFor } from './goal'
import { buildPlan, currentPhase, examOrder, mockDates, mockTarget, newCardLimits, weeklyFor, type Budget, type Step } from './plan'
import { newCard, Rating, review } from './schedule'
import { emptyState, type LogEntry, type State } from './store'

const now = new Date(2027, 0, 20, 10)
const aiming = (goal: number | undefined, log: LogEntry[] = []): State => ({ ...emptyState(), log, settings: { at: now.toISOString(), goal } })

/** Fünf Lerntage pro Woche bis zur Prüfung, alles wie geplant erledigt */
function live(goal: number, budget: Budget) {
  const state = aiming(goal)
  const count: Partial<Record<Step['kind'], number>> = {}
  let reviews = 0
  for (let day = new Date(2026, 11, 26, 18); day < new Date(2027, 2, 20); day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1, 18)) {
    if (day.getDay() === 0 || day.getDay() === 6) continue
    for (const step of buildPlan(state, budget, day).filter((entry) => !entry.extra)) {
      count[step.kind] = (count[step.kind] ?? 0) + 1
      if (step.kind === 'review') reviews += step.cardIds!.length
      for (const id of step.cardIds ?? []) state.cards[id] = review(state.cards[id] ?? newCard(id, day), Rating.Good, day, retentionFor(goal))
      const skill = step.kind === 'reading' || step.kind === 'writing' ? step.kind : step.kind === 'talk' ? 'speaking' : 'listening'
      const kind = step.kind === 'listening' || step.kind === 'reading' ? 'exercise' : step.kind === 'writing' ? 'text' : (step.kind as LogEntry['kind'])
      if (!step.cardIds) state.log.push({ at: day.toISOString(), skill, correct: 3, total: 5, kind, ref: step.ref })
    }
  }
  return { ...count, cards: Object.keys(state.cards).length, reviews }
}

describe('Eigenes Ziel', () => {
  it('gilt ohne Wahl bei 75 und fällt nie unter die Grenze zum Bestehen', () => {
    expect(goalOf(emptyState())).toBe(defaultGoal)
    expect(goalOf(aiming(undefined))).toBe(75)
    expect(goalOf(aiming(90))).toBe(90)
    expect(goalOf(aiming(20))).toBe(goalRange.min)
    expect(goalOf(aiming(NaN))).toBe(75)
  })
  it('lässt mit 75 Wochenpensum und Richtwerte, wie sie waren', () => {
    const phase = currentPhase(now)
    expect(weeklyFor(phase, 75)).toEqual(phase.weekly)
    expect(mockDates.map((mock) => mockTarget(mock, 75))).toEqual([undefined, 55, 60, 65, 70, 75])
    expect(retentionFor(75)).toBe(0.9)
  })
  it('endet mit den Richtwerten beim Ziel', () => {
    for (const goal of [50, 60, 95]) expect(mockTarget(mockDates.at(-1)!, goal)).toBe(goal)
  })
  it('stellt zurück, was das Ziel schon erreicht', () => {
    const at = (day: number) => new Date(2027, 0, day).toISOString()
    const log: LogEntry[] = [
      ...[1, 2, 3].map((day): LogEntry => ({ at: at(day), skill: 'reading', correct: 17, total: 25, kind: 'exercise', ref: `re-${day}` })),
      { at: at(18), skill: 'listening', correct: 3, total: 6, kind: 'assisted', ref: 'lo-1' },
      { at: at(19), skill: 'spelling', correct: 90, total: 100, kind: 'dictation', ref: 'd-1' },
    ]
    const first = (goal: number) => examOrder(aiming(goal, log), now).filter((kind) => kind === 'reading' || kind === 'listening')[0]
    expect(first(80)).toBe('reading')
    expect(first(65)).toBe('listening')
  })
  it('zieht vor, was nahe am Minimum liegt', () => {
    const log = [1, 2, 3].map((day): LogEntry => ({ at: new Date(2027, 0, day).toISOString(), skill: 'speaking', correct: 6, total: 25, kind: 'checklist' }))
    expect(examOrder(aiming(50, log), now)[0]).toBe('talk')
  })
  it('verdoppelt mit einem hohen Ziel auch bei 45 Minuten am Tag die Texte', () => {
    expect(live(90, 45).writing!).toBeGreaterThan(live(75, 45).writing! * 1.5)
  })
  it('bringt mit einem höheren Ziel mehr Texte und Vorträge, zum Bestehen weniger neue Karten', () => {
    const [pass, solid, top] = [55, 75, 90].map((goal) => live(goal, 90))
    expect(top.writing! + top.talk!).toBeGreaterThan(solid.writing! + solid.talk!)
    expect(solid.writing! + solid.talk!).toBeGreaterThan(pass.writing! + pass.talk!)
    expect(newCardLimits(aiming(55), 45, now).vocab).toBeLessThan(newCardLimits(aiming(75), 45, now).vocab)
  })
})
