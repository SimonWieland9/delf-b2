import { beforeEach, describe, expect, it } from 'vitest'
import { mockExams, trainingListening, trainingReading, trainingSpeaking, trainingWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { lessons } from '../content/lessons'
import { lifeScenes } from '../content/life'
import { missions } from '../content/missions'
import { outings } from '../content/outings'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { vocabThemes } from '../content/vocab'
import { allUnits } from './atelier'
import { minutesFor, payFor, topPay, perMinute } from './pay'
import { buildPlan } from './plan'
import { earnedCherries, incomeOf } from './purse'
import { emptyState, getState, logCard, logResult, replaceState } from './store'

const state = emptyState()
beforeEach(() => replaceState(emptyState()))

describe('Verdienst je Übung', () => {
  it('steht bei jeder Übung fest', () => {
    const hrefs = [
      ...trainingListening.map(({ id }) => `ueben/hoeren/${id}`),
      ...trainingReading.map(({ id }) => `ueben/lesen/${id}`),
      ...trainingWriting.map(({ id }) => `ueben/schreiben/${id}`),
      ...trainingSpeaking.map(({ id }) => `ueben/thema/${id}`),
      ...pronunciation.map(({ id }) => `ueben/aussprache/${id}`),
      ...grammarTopics.map(({ id }) => `ueben/grammatik/${id}`),
      ...vocabThemes.map(({ id }) => `ueben/wortschatz/${id}`),
      ...dictations.map(({ id }) => `ueben/diktat/${id}`),
      ...lessons.map(({ id }) => `ueben/lektion/${id}`),
      ...lifeScenes.map(({ id }) => `leben/${id}`),
      'leben/balade',
      ...missions.map(({ id }) => `reise/${id}`),
      ...outings.map(({ id }) => `ausflug/${id}`),
      ...allUnits.map(({ href }) => href),
      ...mockExams.flatMap(({ number }) => ['', '/hoeren', '/lesen', '/schreiben', '/sprechen'].map((part) => `pruefung/${number}${part}`)),
      ...['rad', 'jagd', 'ordnen', 'blitz', 'formen', 'wuerfel', 'zeitreise'].map((id) => `ueben/${id}`),
    ]
    expect(hrefs.filter((href) => !((payFor(href, state)?.cherries ?? 0) > 0))).toEqual([])
    expect(hrefs.filter((href) => !((minutesFor(href, state) ?? 0) > 0))).toEqual([])
  })

  it('nennt dieselbe Dauer wie der Tagesplan', () => {
    for (let day = 0; day < 14; day++)
      for (const step of buildPlan(state, 90, new Date(2027, 0, 4 + day))) if (!step.cardIds) expect(minutesFor(step.href, state), step.href).toBe(step.minutes)
  })

  it('schweigt bei Übersichten und Unbekanntem', () => {
    for (const href of [
      'heute',
      'ueben',
      'ueben/lesen',
      'ueben/grammatik',
      'ueben/lesen/gibt-es-nicht',
      'ueben/constructor',
      'reise',
      'pruefung',
      'pruefung/9',
      'zimmer/laden',
      'leben',
      'leben/gibt-es-nicht',
      'ausflug/m-1',
    ])
      expect(payFor(href, state), href).toBeUndefined()
  })

  it('entspricht dem, was danach gutgeschrieben wird', () => {
    const gain = (log: () => void) => {
      replaceState(emptyState())
      log()
      return incomeOf(getState()).practice
    }
    const reading = trainingReading[0]
    const total = reading.questions.length
    expect(gain(() => logResult('reading', total, total, { kind: 'exercise', ref: reading.id }))).toBe(payFor(`ueben/lesen/${reading.id}`, state)!.cherries)
    expect(gain(() => logResult('speaking', 3, 5, { kind: 'life', ref: 'h-1' }))).toBe(payFor('leben/h-1', state)!.cherries)
    expect(gain(() => logResult('speaking', 3, 5, { kind: 'outing', ref: 'm-1-hund' }))).toBe(payFor('ausflug/m-1-hund', state)!.cherries)
    expect(gain(() => logResult('grammar', 3, 3, { kind: 'walk' }))).toBe(payFor('leben/balade', state)!.cherries)
    expect(gain(() => logResult('writing', 1, 1, { kind: 'text' }))).toBe(payFor(`ueben/schreiben/${trainingWriting[0].id}`, state)!.cherries)
    expect(gain(() => Array.from({ length: 10 }, () => logCard('vocab', true)))).toBe(payFor(`ueben/wortschatz/${vocabThemes[0].id}`, state)!.cherries)
    expect(gain(() => logResult('speaking', 1, 1, { kind: 'speech', seconds: 120 }))).toBe(perMinute * 2)
  })

  it('gibt es für eine Lektion nur einmal', () => {
    const { id } = lessons[0]
    expect(payFor(`ueben/lektion/${id}`, getState())!.cherries).toBe(5)
    logResult('reading', 1, 1, { kind: 'lesson', ref: id })
    expect(payFor(`ueben/lektion/${id}`, getState())!.cherries).toBe(0)
    expect(earnedCherries(getState())).toBeGreaterThanOrEqual(5)
  })

  it('zeigt, was heute schon abgeholt ist', () => {
    const pays = (href: string) => payFor(href, getState())
    logResult('listening', 5, 7, { kind: 'assisted', ref: trainingListening[0].id })
    logResult('speaking', 1, 1, { kind: 'life', ref: 'h-1' })
    logResult('writing', 1, 1, { kind: 'text', ref: mockExams[0].writing.id })
    for (const href of [`ueben/hoeren/${trainingListening[0].id}`, 'leben/h-1', 'pruefung/1/schreiben']) expect(pays(href), href).toMatchObject({ cherries: 0, today: true })
    for (const href of [`ueben/hoeren/${trainingListening[1].id}`, 'pruefung/1/lesen']) expect(pays(href)!.cherries, href).toBeGreaterThan(0)
    for (const unit of allUnits) {
      replaceState(emptyState())
      logResult('writing', 1, 1, { kind: 'atelier', ref: unit.id })
      expect(pays(unit.href), unit.href).toMatchObject({ cherries: 0 })
    }
    for (let round = 0; round < 3; round++) logResult('vocab', 20, 25, { kind: 'blitz' })
    expect(pays('ueben/blitz')).toMatchObject({ cherries: 0, today: true })
    expect(pays('ueben/formen')!.today).toBeUndefined()
  })

  it('fasst Gruppen zusammen', () => {
    const listening = topPay(
      trainingListening.map(({ id }) => `ueben/hoeren/${id}`),
      state,
    )
    expect(listening).toMatchObject({ fixed: false, speech: false })
    expect(
      topPay(
        trainingSpeaking.map(({ id }) => `ueben/thema/${id}`),
        state,
      ),
    ).toMatchObject({ cherries: 15, fixed: true, speech: true })
    expect(topPay(['heute'], state)).toBeUndefined()
  })
})
