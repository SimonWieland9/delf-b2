import { beforeEach, describe, expect, it } from 'vitest'
import { allSpeaking } from '../content'
import { debateAnswers } from '../content/atelier/answers'
import { speakDecks } from '../content/atelier/cards'
import { modelDebates } from '../content/atelier/models'
import { paragraphTasks } from '../content/atelier/paragraphs'
import { reflexUnits } from '../content/atelier/reflexes'
import { scaffolds } from '../content/atelier/scaffold'
import { sentenceUnits } from '../content/atelier/sentences'
import { talkStages } from '../content/atelier/stages'
import { theoryBlocks } from '../content/atelier/theory'
import { lessons } from '../content/lessons'
import { encounters, lifeScenes } from '../content/life'
import { marked, markedPatterns } from '../content/masculine'
import { missions } from '../content/missions'
import { outings } from '../content/outings'
import { modelTexts } from '../content/writing'
import { content as french } from '../i18n/fr-content'
import { hasAudio } from './audio'
import { startLook } from './avatar'
import { fit, masculine, masculineForms, ownLine } from './forms'
import { linesOf, walkLines } from './life'
import { emptyState, replaceState, setAvatar } from './store'
import type { Line } from './types'
import { checkSentence } from './workshop'

const everything = [allSpeaking, debateAnswers, speakDecks, modelDebates, paragraphTasks, reflexUnits, scaffolds, sentenceUnits, talkStages, theoryBlocks, lessons, encounters, lifeScenes, missions, outings, modelTexts, french]
const texts = new Set<string>()
const patterns = new Set<string>()
function collect(value: unknown) {
  if (typeof value === 'string') texts.add(value)
  else if (value instanceof RegExp) patterns.add(value.source)
  else if (value && typeof value === 'object') Object.values(value).forEach(collect)
}
everything.forEach(collect)

beforeEach(() => replaceState(emptyState()))

describe('Männliche Formen', () => {
  it('gehören zu Texten, die es wörtlich gibt', () => {
    expect(masculineForms.size).toBe(marked.length)
    expect([...masculineForms.keys()].filter((text) => !texts.has(text))).toEqual([])
    expect([...masculineForms].filter(([woman, man]) => woman === man || /[{}|]/.test(man))).toEqual([])
    const sources = markedPatterns.map((text) => text.replace(/\{([^/}]*)\/([^}]*)\}/, '$1'))
    expect(sources.filter((source) => !patterns.has(source))).toEqual([])
  })

  it('gelten nur für die männliche Figur und lassen die Originale unverändert', () => {
    const [first] = missions
    expect(fit(first)).toBe(first)
    setAvatar({}, { ...startLook, name: '' })
    expect(fit(first)).toBe(first)
    setAvatar({ body: 'mann' }, { ...startLook, name: '' }, new Date(Date.now() + 1000))
    expect(fit(first).turns[0].model).toContain('Léo Keller')
    expect(first.turns[0].model).toContain('Léa Keller')
    expect(fit(first).id).toBe(first.id)
    // Was keine solche Stelle enthält, bleibt dasselbe Objekt.
    expect(masculine(lifeScenes[0].words)).toBe(lifeScenes[0].words)
  })

  it('zählen beim Umbauen von Sätzen als richtig', () => {
    const tasks = sentenceUnits.flatMap((unit) => unit.tasks)
    for (const task of tasks) for (const model of masculine(task).models) expect([model, checkSentence(model, masculine(task)).verdict]).toEqual([model, 'exact'])
    for (const task of tasks) for (const pattern of masculine(task).must) expect(masculine(task).models.some((model) => new RegExp(pattern.source, 'i').test(model))).toBe(true)
  })

  it('haben überall einen Ton', () => {
    const own = [
      ...missions.flatMap(({ turns }) => turns.map(({ model }) => model)),
      ...Object.values(debateAnswers).flat(),
      ...speakDecks.flatMap(({ cards }) => cards.map(({ model }) => model)),
      ...reflexUnits.flatMap(({ items }) => items.map(({ answer }) => answer)),
      ...sentenceUnits.flatMap(({ tasks }) => tasks.map(({ models }) => models[0])),
      ...modelDebates.flatMap(({ turns }) => turns.filter(({ who }) => who === 'candidate').map(({ text }) => text)),
    ]
    const lines: Line[] = [
      ...masculine(own).map(ownLine),
      ...missions.flatMap((mission) => masculine(mission).turns.map(({ partner }) => ({ voice: mission.voice, text: partner }))),
      ...allSpeaking.flatMap(({ debate }) => masculine(debate).map((text): Line => ({ voice: 'julie', text }))),
      ...reflexUnits.flatMap(({ items }) => masculine(items).map(({ cue }): Line => ({ voice: 'julie', text: cue }))),
      ...masculine(lifeScenes).flatMap(linesOf),
      ...walkLines(masculine(encounters)),
    ]
    expect(lines.filter(({ voice, text }) => !hasAudio(voice, text))).toEqual([])
  })
})
