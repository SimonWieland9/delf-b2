import { describe, expect, it } from 'vitest'
import { spaced } from '../i18n'
import { choicesOf, needed } from '../lib/life'
import { countWords } from '../lib/correction'
import { cast, places } from '../scenes/places'
import { walkers } from '../scenes/walkers'
import { encounters, guests, illnessNames, jobIds, jobs, lifeScenes, nameAndRole, roles, sceneById, walkerFacts, type LifeScene } from './life'

const plain = (text: string) => text.replace(/\u00a0/g, ' ')
const optionLists = (scene: LifeScene) =>
  scene.beats.flatMap((beat, index) =>
    beat.kind === 'pick'
      ? [{ seed: `${scene.id}-${index}`, options: beat.options }]
      : 'questions' in beat
        ? beat.questions.map(({ options }, position) => ({ seed: `${scene.id}-${index}-${position}`, options }))
        : [],
  )
const lists = [...lifeScenes.flatMap(optionLists), ...encounters.map(({ id, options }) => ({ seed: id, options }))]

describe('Situationen', () => {
  it('haben eindeutige Kennungen, und keine kollidiert mit dem Spaziergang', () => {
    expect(sceneById.size).toBe(lifeScenes.length)
    expect(sceneById.has('balade')).toBe(false)
  })
  it.each(lifeScenes.map((scene) => [scene.id, scene] as const))('%s ist spielbar', (_, scene) => {
    expect(places[scene.place]).toBeDefined()
    expect(cast[scene.cast]).toBeDefined()
    expect(scene.words.length).toBeGreaterThanOrEqual(3)
    expect(scene.beats.length).toBeGreaterThanOrEqual(3)
    expect(scene.beats.filter(({ kind }) => kind === 'say' || kind === 'write').length).toBeGreaterThanOrEqual(needed(scene))
    for (const beat of scene.beats) {
      if (beat.kind === 'hear' || beat.kind === 'read') {
        const text = beat.kind === 'read' ? beat.text : beat.lines.map((line) => line.text).join('\n')
        for (const { evidence, prompt } of beat.questions) expect(text, prompt).toContain(evidence)
      }
      if (beat.kind === 'write') expect(countWords(beat.model), scene.id).toBeGreaterThanOrEqual(beat.min * 0.9)
      if (beat.kind === 'fork') expect(beat.ways.length).toBeGreaterThanOrEqual(2)
    }
  })
  it('gibt es für jede Krankheit und jeden Beruf', () => {
    for (const ill of Object.keys(illnessNames)) expect(lifeScenes.filter((scene) => scene.ill === ill), ill).toHaveLength(1)
    for (const job of jobIds) expect(lifeScenes.filter((scene) => scene.strand === job).length, job).toBeGreaterThanOrEqual(4)
    expect(jobs.map(({ id }) => id)).toEqual([...jobIds])
  })
  it('üben alle vier Prüfungsteile', () => {
    for (const skill of ['listening', 'reading', 'writing', 'speaking'] as const) expect(lifeScenes.filter((scene) => scene.skill === skill).length, skill).toBeGreaterThanOrEqual(4)
  })
})

describe('Auswahlantworten', () => {
  it('sind drei verschiedene, und die richtige ist nie als falsches Französisch markiert', () => {
    for (const { seed, options } of lists) {
      expect(options, seed).toHaveLength(3)
      expect(new Set(options.map((option) => option.replace(/^\*/, ''))).size, seed).toBe(3)
      expect(options[0].startsWith('*'), seed).toBe(false)
    }
  })
  it('stehen gemischt: Jeder Platz ist etwa gleich oft richtig', () => {
    const places = [0, 0, 0]
    for (const { seed, options } of lists) places[choicesOf(options, seed).findIndex(({ right }) => right)]++
    for (const count of places) expect(count).toBeGreaterThan(lists.length / 5)
  })
  it('zeigen den Stern nie an', () => {
    for (const { seed, options } of lists) for (const choice of choicesOf(options, seed)) expect(choice.text).not.toContain('*')
  })
})

it('In französischen Texten bricht vor hohen Satzzeichen keine Zeile um', () => {
  const texts = JSON.stringify([lifeScenes, encounters])
  expect(texts).toBe(spaced(texts))
  expect(plain(texts)).not.toMatch(/ß|undefined/)
})

describe('Wer spricht', () => {
  it('steht bei jeder Begegnung im Bild und im Text', () => {
    const ids = encounters.map(({ id }) => id).sort()
    expect(Object.keys(walkerFacts).sort()).toEqual(ids)
    expect(Object.keys(walkers).sort()).toEqual(ids)
  })
  it('steht in jeder Situation mit Rolle', () => {
    for (const { id, who } of lifeScenes) expect(nameAndRole(who, roles[id]).role, id).toBeTruthy()
    for (const id of Object.keys(roles)) expect(sceneById.has(id), id).toBe(true)
  })
  it('stimmt auch, wo jemand anders das Wort hat', () => {
    for (const [key, { who }] of Object.entries(guests)) {
      const [, id, index] = key.match(/^(.+)-(\d+)$/)!
      const scene = sceneById.get(id)!
      expect('partner' in scene.beats[Number(index)], key).toBe(true)
      expect(JSON.stringify(scene.beats), key).toContain(who)
    }
  })
})
