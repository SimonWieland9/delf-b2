import { expect, it } from 'vitest'
import { buildReport } from './report'
import { emptyState, type LogEntry, type State } from './store'

const now = new Date(2027, 0, 20, 18)
const on = (day: number) => new Date(2027, 0, day, 17).toISOString()
const exercise = (day: number, correct: number, ref: string): LogEntry => ({ at: on(day), skill: 'reading', kind: 'exercise', correct, total: 10, ref })

const state: State = {
  ...emptyState(),
  settings: { at: on(1), goal: 80 },
  log: [exercise(12, 4, 'a'), exercise(19, 8, 'b'), { at: on(19), skill: 'vocab', correct: 15, total: 20 }],
  tempo: [{ id: '1', at: on(19), type: 'lesen', base: 10, took: 12 }],
  writings: [{ id: 'w', promptId: 'geheim-1', at: on(19), text: 'geheim-2', revision: 'geheim-3', self: { a: 12 } }],
  drafts: { x: 'geheim-4' },
  errors: [{ id: 'e', at: on(19), source: 'writing', wrong: 'geheim-5', right: 'geheim-6', rule: 'geheim-7' }],
  own: [{ id: 'o', at: on(19), fr: 'geheim-8', de: 'geheim-9' }],
  avatar: { at: on(1), name: 'geheim-10' } as State['avatar'],
}

it('zeigt die Entwicklung über die Wochen', () => {
  const report = buildReport(state, now)
  expect(report).toMatchObject({ goal: 80, exam: '2027-03-20', daysLeft: 59, since: '2027-01-12' })
  expect(report.weeks).toHaveLength(8)
  const [before, current] = report.weeks.slice(-2)
  expect(current).toMatchObject({ from: '2027-01-18', cards: 20, accuracy: 0.75, practised: 12, parts: { reading: 1 } })
  expect(before.forecast.reading).toMatchObject({ results: 1, points: [4, 10, 16] })
  expect(current.forecast.reading.points![1]).toBeGreaterThan(10)
  expect(before.forecast.writing.results).toBe(0)
  expect(current.forecast.writing.results).toBe(1)
})

it('enthält nichts Geschriebenes und keinen Namen', () => {
  expect(JSON.stringify(buildReport(state, now))).not.toContain('geheim')
})

it('kommt auch mit einem leeren Lernstand und ohne Prüfung aus', () => {
  const report = buildReport({ ...emptyState(), settings: { at: on(1), aim: 'french' } }, now)
  expect(report.exam).toBeUndefined()
  expect(JSON.parse(JSON.stringify(report))).toMatchObject({ due: 0, mocks: [], words: { started: 0 } })
})
