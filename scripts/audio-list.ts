import { allListening, allSpeaking } from '../src/content'
import { debateAnswers } from '../src/content/atelier/answers'
import { speakDecks } from '../src/content/atelier/cards'
import { modelDebates, modelTalks } from '../src/content/atelier/models'
import { reflexUnits } from '../src/content/atelier/reflexes'
import { sentenceUnits } from '../src/content/atelier/sentences'
import { allGrammarItems } from '../src/content/grammar'
import { encounters, lifeScenes } from '../src/content/life'
import { missions } from '../src/content/missions'
import { outings } from '../src/content/outings'
import { pronunciation } from '../src/content/pronunciation'
import { dictations, placementDictation, placementTexts } from '../src/content/texts'
import { allVocab } from '../src/content/vocab'
import { wheelTopics } from '../src/content/wheel'
import { phraseGroups } from '../src/content/writing'
import { audioKey, complete, voiceFor } from '../src/lib/audio-key'
import { masculine } from '../src/lib/forms'
import { linesOf, walkLines } from '../src/lib/life'
import type { VoiceId } from '../src/lib/types'

/** Alles, was die Plattform vorliest. Reihenfolge und Gruppe dienen nur der Übersicht. */
export function audioList(): { key: string; voice: VoiceId; text: string; group: string }[] {
  const list = new Map<string, { key: string; voice: VoiceId; text: string; group: string }>()
  const record = (group: string, text: string, voice: VoiceId) => {
    const key = audioKey(voice, text)
    list.set(key, { key, voice, text, group })
  }
  // Was für die männliche Figur anders lautet, braucht einen zweiten Ton. «own» sind ihre eigenen Sätze.
  const add = (group: string, text: string, voice: VoiceId = voiceFor(text), own = false) => {
    record(group, text, voice)
    const other = masculine(text)
    if (other !== text) record(own ? 'own' : group, other, own ? 'marc' : voice)
  }
  for (const exercise of allListening) for (const doc of exercise.docs) for (const line of doc.lines) add('listening', line.text, line.voice)
  for (const text of placementTexts) if (text.skill === 'listening') add('listening', text.text)
  for (const dictation of [placementDictation, ...dictations]) for (const sentence of dictation.sentences) add('dictation', sentence)
  for (const mission of missions) {
    for (const turn of mission.turns) {
      add('mission', turn.partner, mission.voice)
      add('mission', turn.model, 'claire', true)
    }
  }
  for (const prompt of allSpeaking) for (const question of prompt.debate) add('debate', question, 'julie')
  for (const unit of pronunciation) {
    for (const sentence of unit.sentences) add('sound', sentence)
    for (const pair of unit.pairs) for (const word of pair) for (const voice of ['claire', 'marc'] as const) add('word', word, voice)
  }
  for (const group of phraseGroups) for (const { fr } of group.phrases) if (!/[…/]/.test(fr)) add('phrase', fr)
  for (const topic of wheelTopics) add('wheel', topic.fr)
  for (const item of allVocab) add('vocab', complete(item.sentence, item.gap))
  for (const item of allGrammarItems) if (!item.placement) add('grammar', complete(item.prompt, item.answers[0]))
  for (const unit of sentenceUnits) for (const task of unit.tasks) add('atelier', task.models[0], 'claire', true)
  for (const unit of reflexUnits) {
    for (const { cue, answer } of unit.items) {
      add('atelier', cue, 'julie')
      add('atelier', answer, 'claire', true)
    }
  }
  for (const deck of speakDecks) {
    for (const { cue, model } of deck.cards) {
      add('atelier', cue, 'julie')
      add('atelier', model, 'claire', true)
    }
  }
  for (const answers of Object.values(debateAnswers)) for (const answer of answers) add('atelier', answer, 'claire', true)
  for (const talk of modelTalks) for (const part of talk.parts) add('atelier', part.text, talk.voice)
  for (const debate of modelDebates) for (const turn of debate.turns) add('atelier', turn.text, turn.who === 'jury' ? 'julie' : 'claire', turn.who !== 'jury')
  const said = new Set([...lifeScenes.flatMap(({ beats }) => beats.flatMap((beat) => (beat.kind === 'say' ? [beat.model] : beat.kind === 'pick' ? [beat.options[0]] : []))), ...encounters.map(({ options }) => options[0])])
  for (const { text, voice } of [...lifeScenes.flatMap(linesOf), ...walkLines(encounters)]) add('life', text, voice, voice === 'claire' && said.has(text))
  for (const { spots, voice, beats } of outings.flatMap(({ stops }) => stops)) {
    for (const { text } of spots) add('outing', text, 'claire')
    const own = new Set(beats.flatMap((beat) => (beat.kind === 'say' ? [beat.model] : beat.kind === 'pick' ? [beat.options[0]] : [])))
    for (const line of linesOf({ beats, voice })) add('outing', line.text, line.voice, line.voice === 'claire' && own.has(line.text))
  }
  return [...list.values()]
}
