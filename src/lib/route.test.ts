import { beforeEach, describe, expect, it, vi } from 'vitest'
import { buildPlan, swapStep, storedPlan, todaysPlan } from './plan'
import { daysUntil, defaultExam } from './schedule'
import { emptyState } from './store'

describe('Herkunft einer Übung', () => {
  beforeEach(() => vi.resetModules())
  it('führt dorthin zurück, wo die erste Übung geöffnet wurde', async () => {
    vi.stubGlobal('scrollY', 0)
    const { enter, origin } = await import('./route')
    enter('heute', false)
    enter('ueben/hoeren/lo-1', true)
    enter('leben/h-1', true)
    expect(origin()).toBe('heute')
    enter('heute', false)
    expect(origin()).toBeNull()
  })
  it('kennt nach einem Neuladen keine Herkunft', async () => {
    const { enter, origin } = await import('./route')
    enter('ueben/hoeren/lo-1', true)
    expect(origin()).toBeNull()
  })
  it('stellt nur beim Verlassen einer Übung die Stelle in der Liste wieder her', async () => {
    const { enter, positionOf } = await import('./route')
    enter('ueben/sprechen', false)
    vi.stubGlobal('scrollY', 900)
    enter('ueben/thema/sp-1', true)
    expect(positionOf('ueben/thema/sp-1')).toBe(0)
    enter('ueben/sprechen', false)
    expect(positionOf('ueben/sprechen')).toBe(900)
    enter('stand', false)
    enter('ueben/sprechen', false)
    expect(positionOf('ueben/sprechen')).toBe(0)
  })
})

describe('Bereiche', () => {
  it('ordnet jede Seite ihrem Menüpunkt zu', async () => {
    const { areaOf } = await import('./route')
    for (const page of ['erleben', 'leben', 'beruf', 'reise', 'ausflug', 'zimmer']) expect(areaOf([page])).toBe('erleben')
    expect(areaOf(['ueben', 'programm', 'grammatik'])).toBe('pruefung')
    expect(areaOf(['ueben', 'lektion', 'le-1'])).toBe('pruefung')
    expect(areaOf(['ueben', 'grammatik'])).toBe('ueben')
    expect(areaOf(['ueben'])).toBe('ueben')
  })
})

describe('Rund um die Prüfung', () => {
  it('zählt Kalendertage, auch frühmorgens', () => {
    expect(daysUntil(defaultExam, new Date(2027, 2, 19, 0, 30))).toBe(1)
    expect(daysUntil(defaultExam, new Date(2027, 2, 19, 23))).toBe(1)
    expect(daysUntil(defaultExam, new Date(2027, 2, 20, 18))).toBe(0)
  })
  it('plant am Prüfungstag keinen Prüfungsteil mehr', () => {
    for (const hour of [6, 18]) {
      const kinds = buildPlan(emptyState(), 90, new Date(2027, 2, 20, hour)).map((step) => step.kind)
      expect(kinds).not.toContain('talk')
      expect(kinds).toContain('life')
    }
  })
  it('bietet beim Tauschen in 20 Minuten keinen ganzen Text und keinen Vortrag an', () => {
    const items = new Map<string, string>()
    vi.stubGlobal('localStorage', { getItem: (key: string) => items.get(key) ?? null, setItem: (key: string, value: string) => void items.set(key, value) })
    const now = new Date(2027, 0, 6, 10)
    todaysPlan(emptyState(), 20, now)
    const seen = Array.from({ length: 6 }, () => {
      const step = storedPlan(now)!.steps.find(({ kind }) => ['listening', 'reading', 'writing', 'talk', 'dictation'].includes(kind))!
      swapStep(emptyState(), step, now)
      return step.kind
    })
    expect(new Set(seen)).toEqual(new Set(['listening', 'reading', 'dictation']))
  })
})
