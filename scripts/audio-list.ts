import { allGrammarItems } from '../src/content/grammar'
import { listening as long } from '../src/content/listening/long'
import { listening as short } from '../src/content/listening/short'
import { missions } from '../src/content/missions'
import { pronunciation } from '../src/content/pronunciation'
import { speakingTraining } from '../src/content/speaking'
import { dictations, placementDictation, placementTexts, speakingPrompts } from '../src/content/texts'
import { allVocab } from '../src/content/vocab'
import { wheelTopics } from '../src/content/wheel'
import { phraseGroups } from '../src/content/writing'
import { audioKey, complete, voiceFor } from '../src/lib/audio-key'
import type { VoiceId } from '../src/lib/types'

/** Alles, was die Plattform vorliest. Reihenfolge und Gruppe dienen nur der Übersicht. */
export function audioList(): { key: string; voice: VoiceId; text: string; group: string }[] {
  const list = new Map<string, { key: string; voice: VoiceId; text: string; group: string }>()
  const add = (group: string, text: string, voice: VoiceId = voiceFor(text)) => {
    const key = audioKey(voice, text)
    list.set(key, { key, voice, text, group })
  }
  for (const exercise of [...long, ...short]) for (const doc of exercise.docs) for (const line of doc.lines) add('listening', line.text, line.voice)
  for (const text of placementTexts) if (text.skill === 'listening') add('listening', text.text)
  for (const dictation of [placementDictation, ...dictations]) for (const sentence of dictation.sentences) add('dictation', sentence)
  for (const mission of missions) {
    for (const turn of mission.turns) {
      add('mission', turn.partner, mission.voice)
      add('mission', turn.model, 'claire')
    }
  }
  for (const prompt of [...speakingPrompts, ...speakingTraining]) for (const question of prompt.debate) add('debate', question, 'julie')
  for (const unit of pronunciation) {
    for (const sentence of unit.sentences) add('sound', sentence)
    for (const pair of unit.pairs) for (const word of pair) for (const voice of ['claire', 'marc'] as const) add('word', word, voice)
  }
  for (const group of phraseGroups) for (const { fr } of group.phrases) if (!/[…/]/.test(fr)) add('phrase', fr)
  for (const topic of wheelTopics) add('wheel', topic.fr)
  for (const item of allVocab) add('vocab', complete(item.sentence, item.gap))
  for (const item of allGrammarItems) if (!item.placement) add('grammar', complete(item.prompt, item.answers[0]))
  return [...list.values()]
}
