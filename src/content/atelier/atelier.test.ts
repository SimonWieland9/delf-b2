import { expect, test } from 'vitest'
import { allSpeaking, trainingWriting } from '..'
import { allUnits, groupOf, isGroup } from '../../lib/atelier'
import { audioKey } from '../../lib/audio-key'
import { criteria } from '../../lib/correction'
import { checkText } from '../../lib/textcheck'
import { checkSentence } from '../../lib/workshop'
import { debateAnswers } from './answers'
import { speakDecks } from './cards'
import { gradedSets } from './graded'
import { modelDebates, modelTalks } from './models'
import { paragraphTasks } from './paragraphs'
import { writingPlans } from './plans'
import { reflexUnits } from './reflexes'
import { scaffolds } from './scaffold'
import { sentenceUnits } from './sentences'
import { talkStages } from './stages'
import { theoryBlocks } from './theory'
import { moreSpeaking } from './topics'
import { examThemes } from './topics-exam'

const unique = (ids: string[]) => expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([])

test('Kennungen sind eindeutig, und jede Übung gehört in eine Gruppe', () => {
  unique(allUnits.map(({ id }) => id))
  unique(allUnits.map(({ href }) => href))
  unique([...sentenceUnits.flatMap(({ tasks }) => tasks), ...speakDecks.flatMap(({ cards }) => cards), ...gradedSets.flatMap(({ versions }) => versions)].map(({ id }) => id))
  for (const { id } of allUnits) expect(isGroup(groupOf(id)!)).toBe(true)
})

test('jeder Mustersatz enthält die gesuchte Struktur und beginnt wie vorgegeben', () => {
  for (const task of sentenceUnits.flatMap(({ tasks }) => tasks)) {
    for (const model of task.models) {
      expect(checkSentence(model, task).verdict, model).toBe('exact')
      expect(checkSentence(`${model} Voilà.`, task).verdict, model).toBe('used')
    }
    if (task.start) expect(task.models[0].startsWith(task.start), task.id).toBe(true)
    // Unverändert abgeschrieben zählt nicht.
    expect(checkSentence(task.given, task).verdict, task.id).toBe('missing')
  }
})

test('in den Musterlösungen findet der Sofort-Check nichts', () => {
  const models = [
    ...sentenceUnits.flatMap(({ tasks }) => tasks.flatMap((task) => task.models)),
    ...paragraphTasks.map(({ moves }) => moves.map(({ model }) => model).join(' ')),
    ...speakDecks.flatMap(({ cards }) => cards.map(({ model }) => model)),
    ...modelTalks.flatMap(({ parts }) => parts.map(({ text }) => text)),
    ...Object.values(debateAnswers).flat(),
  ]
  expect(models.flatMap((text) => checkText(text).findings.map((finding) => `${finding.text}: ${text.slice(0, 60)}`))).toEqual([])
})

test('Schreibpläne gehören zu Übungsaufgaben, und das Gerüst reicht für 250 Wörter', () => {
  const ids = trainingWriting.map(({ id }) => id)
  for (const { id, reasons, proposals } of writingPlans) {
    expect(ids).toContain(id)
    expect(reasons.length, id).toBeGreaterThanOrEqual(2)
    expect(proposals.length, id).toBeGreaterThanOrEqual(1)
  }
  for (const steps of Object.values(scaffolds)) {
    expect(steps).toHaveLength(7)
    expect(steps.reduce((sum, step) => sum + step.words, 0)).toBeGreaterThanOrEqual(250)
  }
})

test('bewertete Texte: gültige Punkte, Fehler stehen im Text', () => {
  for (const version of gradedSets.flatMap(({ versions }) => versions)) {
    for (const { id } of criteria) {
      expect([0, 1, 3, 5]).toContain(version.points[id])
      expect(version.reasons[id]).toBeTruthy()
    }
    for (const { wrong, right } of version.mistakes) {
      expect(version.text, version.id).toContain(wrong)
      expect(right).not.toBe(wrong)
    }
  }
})

test('zu jeder Debattenfrage gibt es genau eine mögliche Antwort', () => {
  for (const [id, answers] of Object.entries(debateAnswers)) expect(answers.length, id).toBe(allSpeaking.find((prompt) => prompt.id === id)?.debate.length)
  for (const { id } of [...examThemes, ...moreSpeaking]) expect(debateAnswers[id], id).toBeDefined()
})

test('Vortragspläne passen zu den Etappen', () => {
  for (const prompt of [...examThemes, ...moreSpeaking]) for (const line of prompt.plan!) expect(talkStages, line).toHaveProperty([line.split(/\s*:\s*/u)[0]])
  for (const { trigger, id } of modelTalks) expect(allSpeaking.some((prompt) => prompt.id === trigger), id).toBe(true)
  for (const { turns, id } of modelDebates) expect(turns[0].who, id).toBe('jury')
})

test('Theoriefragen sind lösbar', () => {
  for (const { id, cards } of theoryBlocks) {
    expect(cards.filter(({ kind }) => kind !== 'read').length, id).toBeGreaterThanOrEqual(2)
    for (const card of cards) {
      if (card.kind === 'choice') expect(card.options[card.answer], card.ask).toBeDefined()
      if (card.kind === 'sort') expect(new Set(card.items.map(([, side]) => side)).size, card.ask).toBe(2)
      if (card.kind === 'order') unique(card.lines)
    }
  }
})

test('Reflexe haben je einen Satz und eine andere Antwort', () => {
  for (const { items } of reflexUnits) {
    unique(items.map(({ cue }) => audioKey('julie', cue)))
    for (const { cue, answer } of items) expect(answer).not.toBe(cue)
  }
})
