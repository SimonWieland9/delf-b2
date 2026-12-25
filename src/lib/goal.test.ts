import { describe, expect, it } from 'vitest'
import { calendarFile } from './calendar'
import { healthOf } from './cerise'
import { daysToExam, defaultGoal, examOver, goalOf, goalRange, retentionFor } from './goal'
import { openStations } from './journey'
import { buildPlan, currentPhase, examOrder, mocksOf, mockTarget, newCardLimits, phasesOf, weeklyFor, type Budget, type Step } from './plan'
import { dueCards, newCard, Rating, review } from './schedule'
import { emptyState, type LogEntry, type Settings, type State } from './store'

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
    const phase = currentPhase(emptyState(), now)
    expect(weeklyFor(phase, 75)).toEqual(phase.weekly)
    expect(mocksOf(emptyState(), now).map((mock) => mockTarget(mock, 75))).toEqual([undefined, 55, 60, 65, 70, 75])
    expect(retentionFor(75)).toBe(0.9)
  })
  it('endet mit den Richtwerten beim Ziel', () => {
    for (const goal of [50, 60, 95]) expect(mockTarget(mocksOf(emptyState(), now).at(-1)!, goal)).toBe(goal)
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

describe('Eigener Termin oder keiner', () => {
  const with_ = (settings: Partial<Settings>, log: LogEntry[] = []): State => ({ ...emptyState(), log, settings: { at: now.toISOString(), ...settings } })
  const free = with_({ aim: 'french' })
  const local = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-')
  const plans = (state: State, days: number, from = now) =>
    Array.from({ length: days }, (_, index) => buildPlan(state, 90, new Date(from.getFullYear(), from.getMonth(), from.getDate() + index, 18)).map((step) => step.kind))

  it('lässt ohne Wahl alles beim 20. März 2027', () => {
    expect(phasesOf(emptyState(), now).map(({ id, from, until }) => [id, local(from), local(until!)])).toEqual([
      ['basis', '2026-12-24', '2027-1-18'],
      ['training', '2027-1-18', '2027-2-22'],
      ['exam', '2027-2-22', '2027-3-20'],
    ])
    expect(mocksOf(emptyState(), now).map(({ id, date }) => [id, local(date)])).toEqual([
      ['mock-1', '2027-1-3'],
      ['mock-2', '2027-1-17'],
      ['mock-3', '2027-1-31'],
      ['mock-4', '2027-2-14'],
      ['mock-5', '2027-2-28'],
      ['mock-6', '2027-3-14'],
    ])
    expect(phasesOf(with_({ aim: 'exam', exam: '2027-03-20' }), now)).toEqual(phasesOf(emptyState(), now))
  })
  it('rechnet Phasen und Probeprüfungen aus dem eigenen Datum', () => {
    const summer = with_({ exam: '2027-06-19' })
    expect(daysToExam(summer, now)).toBe(150)
    expect(currentPhase(summer, now).id).toBe('basis')
    expect(mocksOf(summer, now).at(-1)).toMatchObject({ id: 'mock-6', below: 0 })
    const soon = with_({ exam: '2027-02-12' })
    expect(phasesOf(soon, now).map(({ id }) => id)).toEqual(['training', 'exam'])
    expect(mocksOf(soon, now).map(({ id, below }) => [id, below])).toEqual([
      ['mock-1', undefined],
      ['mock-2', 0],
    ])
  })
  it('kommt mit jedem Abstand zur Prüfung zurecht', () => {
    for (let days = 0; days < 120; days++) {
      const date = new Date(2027, 0, 20 + days)
      const state = with_({ exam: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}` })
      const phases = phasesOf(state, now)
      phases.slice(1).forEach((phase, index) => expect(phase.from).toEqual(phases[index].until))
      expect(buildPlan(state, 45, now).length).toBeGreaterThan(0)
    }
  })
  it('lernt ohne Prüfung ohne Ende weiter, mit allen Teilen und neuen Karten', () => {
    for (const from of [now, new Date(2027, 2, 15), new Date(2028, 5, 1)]) {
      const kinds = new Set(plans(free, 1, from).flat())
      expect(kinds).toContain('new')
      expect(examOrder(free, from)).toHaveLength(5)
    }
    expect(mocksOf(free, now)).toEqual([])
    expect(daysToExam(free, now)).toBe(Infinity)
    expect(examOver(free, new Date(2030, 0, 1))).toBe(false)
    const file = calendarFile('18:30', 45, free, now)
    expect(file).toContain('RRULE:FREQ=DAILY\r\n')
    expect(file.match(/BEGIN:VEVENT/g)).toHaveLength(1)
  })
  it('holt Karten vor eine Prüfung, die erst später gewählt wurde', () => {
    let card = newCard('v:x', new Date(2026, 5, 1))
    for (let round = 0; round < 6; round++) card = review(card, Rating.Easy, round ? card.card.due : new Date(2026, 5, 1), 0.9, null)
    const last = card.card.last_review!
    const exam = new Date(last.getTime() + 30 * 86_400_000)
    expect(card.card.due > exam).toBe(true)
    const at = (days: number) => new Date(exam.getTime() - days * 86_400_000)
    expect(dueCards([card], at(9), exam)).toHaveLength(0)
    expect(dueCards([card], at(7), exam)).toHaveLength(1)
    expect(dueCards([card], at(7), null)).toHaveLength(0)
    expect(dueCards([review(card, Rating.Good, at(7), 0.9, exam)], at(7), exam)).toHaveLength(0)
  })
  it('hält besuchte Stationen offen und öffnet ohne Prüfung nur nach Kilometern', () => {
    const march = new Date(2027, 2, 1)
    expect(openStations(free, march)).toBe(1)
    const visit: LogEntry = { at: march.toISOString(), skill: 'speaking', correct: 1, total: 1, kind: 'mission', ref: 'm-4' }
    expect(openStations({ ...free, log: [visit] }, march)).toBe(4)
  })
  it('schont Cerise vor dem eigenen Termin und lässt sie sonst weiter ab und zu krank werden', () => {
    const at = new Date(2027, 0, 20, 12)
    expect(healthOf(emptyState(), at).ill).toBe('oreille')
    expect(healthOf(with_({ exam: '2027-01-30' }), at).ill).toBeUndefined()
    expect(healthOf(free, new Date(2027, 2, 16, 12)).ill).toBe('patte')
  })
  it('weiss, wann die Prüfung vorbei ist', () => {
    expect(examOver(emptyState(), new Date(2027, 2, 20, 12))).toBe(false)
    expect(examOver(emptyState(), new Date(2027, 2, 21))).toBe(true)
    expect(examOver(with_({ oral: '2027-03-24' }), new Date(2027, 2, 21))).toBe(false)
  })
})
