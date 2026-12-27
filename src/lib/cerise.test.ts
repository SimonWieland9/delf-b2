import { beforeEach, describe, expect, it } from 'vitest'
import { lifeScenes } from '../content/life'
import { dogMood, happiness, healthOf, mostNeeded, needsOf, wouldOvereat } from './cerise'
import { diary, jobOf, jobScene, nextWalk, sceneOfDay } from './life'
import { mergeStates } from './merge'
import { cuddle, feed, type Purchase } from './purse'
import { emptyState, getState, replaceState, type LogEntry, type State } from './store'

const now = new Date(2027, 0, 14, 12)
const hour = 3_600_000
const later = (hours: number) => new Date(now.getTime() + hours * hour)
const life = (ref: string, at = now): LogEntry => ({ at: at.toISOString(), skill: 'speaking', correct: 3, total: 4, kind: 'life', ref })
const meal = (item: string, at = now): Purchase => ({ id: `${item}-${at.getTime()}`, at: at.toISOString(), item, price: 0, used: at.toISOString() })
const with_ = (change: Partial<State>): State => ({ ...emptyState(), ...change })

beforeEach(() => replaceState(emptyState()))

describe('Bedürfnisse', () => {
  it('beginnen zufrieden und sinken erst, wenn sie sich um Cerise kümmert', () => {
    expect(dogMood(emptyState(), now)).toBe('gut')
    expect(needsOf(with_({ purse: [meal('napf')] }), later(10)).futter).toBeLessThan(needsOf(with_({ purse: [meal('napf')] }), now).futter)
  })
  it('steigen je nach dem, was sie bekommt', () => {
    const start = needsOf(emptyState(), now)
    const walked = needsOf(with_({ log: [{ at: now.toISOString(), skill: 'grammar', correct: 0, total: 3, kind: 'walk' }] }), now)
    expect(walked.auslauf).toBeGreaterThan(start.auslauf)
    expect(walked.futter).toBe(start.futter)
    expect(needsOf(with_({ purse: [meal('napf')] }), now).futter).toBeGreaterThan(start.futter)
    cuddle(now)
    cuddle(later(1))
    expect(getState().purse).toHaveLength(1)
    expect(needsOf(getState(), now).naehe).toBeGreaterThan(start.naehe)
  })
  it('lassen sie nach zwei Wochen Pause traurig werden, und ein guter Tag genügt', () => {
    const old = [meal('napf', later(-14 * 24))]
    expect(dogMood(with_({ purse: old }), now)).toBe('traurig')
    expect(happiness(with_({ purse: old }), later(5000))).toBe(15)
    const talk: LogEntry = { at: now.toISOString(), skill: 'speaking', correct: 1, total: 1, kind: 'speech', seconds: 400 }
    const walk: LogEntry = { ...talk, skill: 'grammar', kind: 'walk', seconds: undefined }
    expect(['gut', 'super']).toContain(dogMood(with_({ purse: [...old, meal('napf')], log: [talk, walk] }), now))
  })
  it('bleiben bis zum nächsten Tag erfüllt, wenn sie sich täglich kümmert', () => {
    const days = [5, 4, 3, 2, 1].map((ago) => later(-24 * ago))
    const log = days.flatMap((at): LogEntry[] => [
      { at: at.toISOString(), skill: 'speaking', correct: 1, total: 1, kind: 'speech', seconds: 300 },
      { at: at.toISOString(), skill: 'grammar', correct: 3, total: 3, kind: 'walk' },
    ])
    expect(dogMood(with_({ log, purse: days.map((at) => meal('napf', at)) }), now)).toBe('gut')
  })
  it('nennen, was am meisten fehlt', () => {
    expect(mostNeeded({ futter: 80, auslauf: 20, naehe: 40 })).toBe('auslauf')
    expect(mostNeeded({ futter: 80, auslauf: 70, naehe: 60 })).toBeNull()
  })
})

describe('Krankheit', () => {
  const sick = new Date(2027, 0, 8, 12)
  it('kommt von selbst und vergeht durch den Besuch in der Praxis', () => {
    expect(healthOf(emptyState(), sick).ill).toBe('patte')
    expect(happiness(emptyState(), sick)).toBeLessThanOrEqual(35)
    const visit = lifeScenes.find((scene) => scene.ill === 'patte')!
    const healed = with_({ log: [life(visit.id, sick)] })
    expect(healthOf(healed, sick)).toEqual({ recovering: 'patte' })
    expect(healthOf(healed, new Date(sick.getTime() + 30 * hour))).toEqual({ recovering: undefined })
  })
  it('vergeht nach vier Tagen auch von selbst', () => {
    expect(healthOf(emptyState(), new Date(2027, 0, 12, 7)).ill).toBeUndefined()
  })
  it('trifft sie nicht in den zwei Wochen vor der Prüfung', () => {
    for (let day = 8; day <= 20; day++) expect(healthOf(emptyState(), new Date(2027, 2, day, 12)).ill, String(day)).toBeUndefined()
  })
  it('folgt aus zu viel Futter, und der Knopf warnt vorher', () => {
    const two = with_({ purse: [meal('festin'), meal('napf')] })
    expect(healthOf(two, later(1)).ill).toBeUndefined()
    expect(wouldOvereat(emptyState(), 'festin', now)).toBe(false)
    expect(wouldOvereat(two, 'os', later(1))).toBe(true)
    expect(wouldOvereat(two, 'os', later(4))).toBe(false)
    expect(healthOf(with_({ purse: [...two.purse, meal('os', later(1))] }), later(2)).ill).toBe('ventre')
  })
  it('trifft bei der Tagesportion allein nie ein', () => {
    expect(feed('napf', now)).toBe(true)
    expect(healthOf(getState(), later(1)).ill).toBeUndefined()
  })
  it('ist auf zwei Geräten gleich', () => {
    const a = with_({ purse: [meal('os')] })
    const b = with_({ log: [life('h-1')] })
    expect(needsOf(mergeStates(a, b), later(1))).toEqual(needsOf(mergeStates(b, a), later(1)))
  })
})

describe('Situation des Tages', () => {
  it('geht reihum durch Hund, Alltag und Beruf und wiederholt erst, wenn alles gespielt ist', () => {
    const log: LogEntry[] = []
    const settings = { at: '', job: 'vendeuse' }
    const list = Array.from({ length: 12 }, (_, index) => {
      const scene = sceneOfDay(with_({ log, settings }), now)
      log.push(life(scene.id, later(index)))
      return scene
    })
    expect(new Set(list.slice(0, 3).map(({ strand }) => strand))).toEqual(new Set(['hund', 'alltag', 'vendeuse']))
    expect(new Set(list.map(({ id }) => id)).size).toBe(12)
  })
  it('ist der Besuch in der Praxis, solange Cerise krank ist', () => {
    const sick = new Date(2027, 0, 8, 12)
    expect(sceneOfDay(emptyState(), sick).ill).toBe('patte')
    expect(sceneOfDay(emptyState(), sick, sceneOfDay(emptyState(), sick).id).ill).toBeUndefined()
    expect(sceneOfDay(emptyState(), now).ill).toBeUndefined()
  })
  it('schlägt im Beruf zuerst vor, was noch nie gespielt wurde', () => {
    const first = jobScene(emptyState(), 'manager')
    const log = [{ at: new Date().toISOString(), skill: 'speaking' as const, correct: 1, total: 1, kind: 'life' as const, ref: first.id }]
    expect(first.strand).toBe('manager')
    expect(jobScene({ ...emptyState(), log }, 'manager').id).not.toBe(first.id)
    expect(jobScene(emptyState(), 'manager', first.id).id).not.toBe(first.id)
  })
  it('übersteht unbekannte Berufe und Situationen', () => {
    const state = with_({ log: [life('gibt-es-nicht')], settings: { at: '', job: 'pirate' } })
    expect(jobOf(state)).toBeUndefined()
    expect(sceneOfDay(state, now)).toBeDefined()
    expect(diary(state.log)).toEqual([])
  })
  it('bringt auf dem nächsten Spaziergang neue Leute', () => {
    const walk: LogEntry = { at: '', skill: 'grammar', correct: 3, total: 3, kind: 'walk' }
    const all = Array.from({ length: 10 }, (_, count) => nextWalk(Array(count).fill(walk))).flat()
    expect(new Set(all.map(({ id }) => id)).size).toBe(30)
  })
})
