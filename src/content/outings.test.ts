import { beforeEach, describe, expect, it } from 'vitest'
import { spaced } from '../i18n'
import { hasAudio } from '../lib/audio'
import { needsOf } from '../lib/cerise'
import { choicesOf, linesOf } from '../lib/life'
import { isOpen, isResting, nextOuting, outingDone, souvenirs } from '../lib/outings'
import { solved } from '../lib/past'
import { emptyState, getState, logResult, replaceState } from '../lib/store'
import { landmarks } from '../scenes/landmarks'
import { cast } from '../scenes/places'
import { sightMoods, sights } from '../scenes/sights'
import { hasSouvenir } from '../scenes/souvenirs'
import { outingById, outings, outingsAt } from './outings'
import { stations } from './route'

beforeEach(() => replaceState(emptyState()))

const plain = (text: string) => text.replace(/\u00a0/g, ' ')
const stops = outings.flatMap((outing) => outing.stops)

describe('Ausflüge', () => {
  it('gibt es an jeder Station genau zwei, mit Cerise und allein', () => {
    expect(outingById.size).toBe(outings.length)
    for (const { mission } of stations) expect(outingsAt(mission.id).map(({ company }) => company)).toEqual(['hund', 'allein'])
    expect(outings).toHaveLength(stations.length * 2)
  })
  it('führen immer an andere Orte, und jede Zeichnung wird gebraucht', () => {
    const scenes = stops.map(({ scene }) => scene)
    expect(new Set(scenes).size).toBe(scenes.length)
    expect(Object.keys(sights).filter((id) => !scenes.includes(id))).toEqual([])
    expect(Object.keys(sightMoods).toSorted()).toEqual(Object.keys(sights).toSorted())
  })
  it.each(outings.map((outing) => [outing.id, outing] as const))('%s ist spielbar', (id, outing) => {
    expect(hasSouvenir(id)).toBe(true)
    expect(outing.words.length).toBeGreaterThanOrEqual(5)
    // Wer die freie Antwort überspringt, kehrt zur letzten Frage zurück.
    expect(outing.stops.at(-1)!.beats.at(-1)!.kind).toBe('say')
    for (const { scene, cast: person, spots, beats } of outing.stops) {
      expect(scene in sights || scene in landmarks, scene).toBe(true)
      expect(cast[person]).toBeDefined()
      expect(spots).toHaveLength(3)
      for (const { x, y, name } of spots) {
        expect(x > 12 && x < 308.5 && y > 12 && y < 188, name).toBe(true)
        // Knöpfe dürfen sich auch auf dem Telefon nicht überdecken.
        for (const other of spots) if (other.name !== name) expect(Math.hypot(other.x - x, other.y - y), `${name}, ${other.name}`).toBeGreaterThan(38)
      }
      for (const beat of beats) {
        if (beat.kind === 'fork') expect(beat.ways).toHaveLength(2)
        if (beat.kind !== 'pick') continue
        expect(new Set(beat.options.map((option) => option.replace(/^\*/, ''))).size).toBe(3)
        expect(beat.options[0].startsWith('*')).toBe(false)
      }
    }
  })
  it('haben überall einen Ton', () => {
    const lines = stops.flatMap((stop) => [...linesOf(stop), ...stop.spots.map(({ text }) => ({ voice: 'claire' as const, text }))])
    expect(lines.filter((line) => !hasAudio(line.voice, line.text)).map(({ text }) => text)).toEqual([])
  })
  it('verteilen die richtige Antwort auf alle Plätze', () => {
    const places = [0, 0, 0]
    const picks = outings.flatMap(({ id, stops: list }) => {
      const steps = list.flatMap(({ beats }) => [undefined, ...beats])
      return steps.flatMap((beat, index) => (beat?.kind === 'pick' ? [choicesOf(beat.options, `${id}-${index}`)] : []))
    })
    for (const choices of picks) places[choices.findIndex(({ right }) => right)]++
    for (const count of places) expect(count).toBeGreaterThan(picks.length / 6)
  })
  it('brechen vor hohen Satzzeichen keine Zeile um und schreiben schweizerisch', () => {
    const texts = JSON.stringify(outings)
    expect(texts).toBe(spaced(texts))
    expect(plain(texts)).not.toMatch(/ß|undefined/)
  })
})

describe('Fortschritt', () => {
  it('sammelt jedes Andenken einmal und schlägt danach etwas Neues vor', () => {
    const first = nextOuting(getState())!
    expect(isOpen(getState(), first.station)).toBe(true)
    logResult('speaking', 3, 4, { kind: 'outing', ref: first.id })
    logResult('speaking', 4, 4, { kind: 'outing', ref: first.id })
    expect(outingDone(getState().log, first.id)).toBeDefined()
    expect(souvenirs(getState().log)).toEqual([first])
    expect(nextOuting(getState())!.id).not.toBe(first.id)
    expect(solved(getState()).find(({ href }) => href === `ausflug/${first.id}`)).toMatchObject({ times: 2, area: 'alltag' })
  })
  it('bringt Cerise Auslauf, aber nur, wenn sie dabei ist', () => {
    logResult('speaking', 3, 4, { kind: 'outing', ref: 'm-1-allein' })
    const alone = needsOf(getState()).auslauf
    logResult('speaking', 3, 4, { kind: 'outing', ref: 'm-1-hund' })
    expect(needsOf(getState()).auslauf).toBeGreaterThan(alone)
  })
  it('lässt eine kranke Cerise zu Hause', () => {
    const now = new Date()
    const [dog, alone] = outingsAt('m-1')
    expect(isResting(getState(), dog)).toBe(false)
    const ill = { ...getState(), purse: ['a', 'b', 'c', 'd'].map((id) => ({ id, at: now.toISOString(), item: 'napf', price: 0, used: now.toISOString() })) }
    expect([isResting(ill, dog), isResting(ill, alone)]).toEqual([true, false])
    expect(nextOuting(ill)!.company).toBe('allein')
  })
})
