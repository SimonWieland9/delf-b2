import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { trainingReading, trainingWriting } from '../content'
import { minutesOf } from './duration'
import { mergeStates } from './merge'
import { buildPlan } from './plan'
import { openPage } from './stopwatch'
import { emptyState, getState, gradeCard, logResult, replaceState, type State } from './store'
import { examPace, keptSamples, paceOf, paceType, type PaceType, type Sample } from './tempo'
import { Rating } from './schedule'

let count = 0
const sample = (type: PaceType, base: number, took: number, exam?: number): Sample => ({
  id: `s${++count}`,
  at: new Date(2027, 0, 1, 8, count).toISOString(),
  type,
  base,
  took,
  ...(exam && { exam }),
})
const many = (number: number, type: PaceType, ratio: number) => Array.from({ length: number }, () => sample(type, 20, 20 * ratio))
const withTempo = (tempo: Sample[]): State => ({ ...emptyState(), tempo })

describe('persönliches Tempo', () => {
  it('beginnt mit der Schätzung und nähert sich langsam ihrem Tempo', () => {
    expect(paceOf([], 'lesen')).toBe(1)
    const once = paceOf(many(1, 'lesen', 1.6), 'lesen')
    const often = paceOf(many(15, 'lesen', 1.6), 'lesen')
    expect(once).toBeGreaterThan(1.05)
    expect(once).toBeLessThan(1.35)
    expect(often).toBeGreaterThan(1.45)
    expect(often).toBeLessThanOrEqual(1.6)
  })
  it('überträgt auf ähnliche Übungen stärker als auf andere', () => {
    const samples = many(8, 'lesen', 1.6)
    const [own, near, far] = (['lesen', 'hoeren', 'karten'] as const).map((type) => paceOf(samples, type))
    expect(own).toBeGreaterThan(near)
    expect(near).toBeGreaterThan(far)
    expect(far).toBeGreaterThan(1)
  })
  it('lässt sich von einem Ausreisser kaum stören', () => {
    const calm = many(8, 'lesen', 1)
    expect(paceOf([...calm, sample('lesen', 20, 200)], 'lesen')).toBeLessThan(1.12)
    expect(paceOf([...calm, sample('lesen', 20, 1)], 'lesen')).toBe(paceOf([...calm], 'lesen'))
  })
  it('passt Angaben und Tagesplan an, Prüfungszeiten bleiben', () => {
    const slow = withTempo(many(15, 'lesen', 1.6))
    const href = `ueben/lesen/${trainingReading[0].id}`
    expect(minutesOf(href, slow)!).toBeGreaterThan(minutesOf(href, emptyState())! * 1.35)
    expect(minutesOf('pruefung/1', slow)).toBe(minutesOf('pruefung/1', emptyState()))
    expect(minutesOf('ueben/blitz', slow)).toBe(1)
  })
  it('streicht den Prüfungsteil auch bei langsamem Tempo nicht', () => {
    const slow = withTempo((['lesen', 'hoeren', 'schreiben', 'thema', 'diktat', 'karten', 'szene'] as const).flatMap((type) => many(15, type, 2.4)))
    const parts = ['listening', 'reading', 'writing', 'talk', 'dictation']
    for (const budget of [20, 45, 90] as const) expect(buildPlan(slow, budget, new Date(2027, 0, 6)).some((step) => parts.includes(step.kind))).toBe(true)
  })
  it('kennt die Art jeder Übung', () => {
    expect(paceType('ueben/lesen/re-1')).toBe('lesen')
    expect(paceType('ueben/lesen')).toBeUndefined()
    expect(paceType('leben/h-1')).toBe('szene')
    expect(paceType('pruefung/1/lesen')).toBeUndefined()
  })
  it('behält beim Abgleich die Messungen beider Geräte und auch ältere Fassungen ohne das Feld', () => {
    const [a, b] = [many(2, 'lesen', 1), many(3, 'karten', 1)]
    expect(mergeStates(withTempo(a), withTempo(b)).tempo).toHaveLength(5)
    const { tempo: _, ...old } = emptyState()
    expect(mergeStates(withTempo(a), old as State).tempo).toHaveLength(2)
    expect(mergeStates(withTempo(many(250, 'lesen', 1)), withTempo(many(250, 'karten', 1))).tempo).toHaveLength(keptSamples)
  })
})

describe('Vergleich mit der Prüfungszeit', () => {
  it('braucht zwei Messungen und nimmt den Median', () => {
    expect(examPace([sample('lesen', 18, 30, 25)])[0].needed).toBeUndefined()
    expect(examPace([24, 26, 60].map((exam) => sample('lesen', 18, 30, exam)))[0]).toMatchObject({ needed: 26, verdict: 'slow' })
    expect(examPace([19, 19].map((exam) => sample('lesen', 18, 30, exam)))[0].verdict).toBe('tight')
    expect(examPace([40, 44].map((exam) => sample('schreiben', 45, 45, exam)))[1]).toMatchObject({ needed: 42, verdict: 'fast' })
  })
})

describe('Stoppuhr', () => {
  const store = new Map<string, string>()
  const minute = 60_000
  const start = new Date(2027, 0, 5, 10).getTime()
  beforeEach(() => {
    store.clear()
    vi.stubGlobal('localStorage', { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => void store.set(key, value) })
    vi.stubGlobal('document', { visibilityState: 'visible' })
    replaceState(emptyState())
    openPage('heute', start - minute)
  })
  afterEach(() => vi.unstubAllGlobals())
  const reading = trainingReading[0]
  const href = `ueben/lesen/${reading.id}`

  it('misst erst, wenn die Übung fertig ist, und läuft nach einer Unterbrechung weiter', () => {
    openPage(href, start)
    openPage('heute', start + 3 * minute)
    expect(getState().tempo).toEqual([])
    openPage(href, start + 60 * minute)
    logResult('reading', 5, 6, { kind: 'exercise', ref: reading.id }, new Date(start + 63 * minute))
    openPage('heute', start + 64 * minute)
    expect(getState().tempo).toMatchObject([{ type: 'lesen', took: 7 }])
    openPage(href, start + 70 * minute)
    openPage('heute', start + 71 * minute)
    expect(getState().tempo).toHaveLength(1)
  })
  it('zählt lange Pausen nicht und verwirft Durchgeklicktes', () => {
    openPage(href, start)
    logResult('reading', 5, 6, { kind: 'exercise', ref: reading.id }, new Date(start + minute))
    openPage('heute', start + 50 * minute)
    expect(getState().tempo).toEqual([])
  })
  it('rechnet bei Karten mit denen, die wirklich beantwortet wurden', () => {
    openPage('heute/neu', start)
    for (let index = 0; index < 4; index++) gradeCard(`v:test-${index}`, Rating.Good, new Date(start + index * 20_000))
    openPage('heute', start + 2 * minute)
    expect(getState().tempo).toMatchObject([{ type: 'karten', base: 2.6, took: 2 }])
  })
  it('kennt jede Schreibaufgabe', () => {
    openPage(`ueben/schreiben/${trainingWriting[0].id}`, start)
    openPage('heute', start + 3 * minute)
    expect(JSON.parse(store.get('delf-b2-uhr')!)).toHaveProperty([`ueben/schreiben/${trainingWriting[0].id}`, 'ms'], 3 * minute)
  })
})
