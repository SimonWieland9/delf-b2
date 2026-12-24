import { allGrammarItems, grammarTopics } from '../content/grammar'
import { writingPoints } from './correction'
import { grammarLevel, topicStatus, vocabLevel, type Answered } from './placement'
import type { State } from './store'
import type { GrammarTopic, Skill } from './types'

export const skillLabels: Record<Skill, string> = {
  vocab: 'Wortschatz',
  grammar: 'Grammatik',
  spelling: 'Rechtschreibung',
  reading: 'Lesen',
  listening: 'Hören',
  writing: 'Schreiben',
  speaking: 'Sprechen',
}

export const scale = ['A1', 'A2', 'B1', 'B2', 'C1'] as const
export type ScaleLevel = (typeof scale)[number]

export interface ProfileEntry {
  skill: Skill
  level: ScaleLevel
  /** true, wenn das Ergebnis auf wenigen Antworten beruht */
  rough: boolean
  detail: string
}

export function placementAnswers(state: State): Answered[] {
  return (state.placement.grammar?.answers ?? []).flatMap(({ id, correct }) => {
    const item = allGrammarItems.find((candidate) => candidate.id === id)
    return item ? [{ item, correct }] : []
  })
}

/** Themen mit Aufgaben im Einstufungstest */
const testedTopics = grammarTopics.filter((topic) => topic.items.some((item) => item.placement))

const fromPoints = (points: number): ScaleLevel => (points >= 20 ? 'C1' : points >= 13 ? 'B2' : points >= 7 ? 'B1' : 'A2')

function fromTexts(correct: Record<string, boolean[]>): { level: ScaleLevel; right: number; total: number } {
  const share = (suffix: string) => {
    const answers = Object.entries(correct).find(([id]) => id.endsWith(suffix))?.[1] ?? []
    return answers.length ? answers.filter(Boolean).length / answers.length : 0
  }
  const all = Object.values(correct).flat()
  const level = share('-b2') >= 0.75 ? 'B2' : share('-b1') >= 0.75 ? 'B1' : 'A2'
  return { level, right: all.filter(Boolean).length, total: all.length }
}

/**
 * Niveau je Bereich. Die Schwellen sind eigene Setzungen und keine offizielle
 * Einstufung; erst eine Musterprüfung übersetzt sie in Prüfungspunkte.
 */
export function buildProfile(state: State): ProfileEntry[] {
  const { placement } = state
  const profile: ProfileEntry[] = []
  if (placement.vocab) {
    const { known, falseAlarms } = placement.vocab
    profile.push({ skill: 'vocab', level: vocabLevel(known, falseAlarms), rough: falseAlarms > 0.3, detail: falseAlarms > 0.3 ? 'Mehrere erfundene Wörter als bekannt markiert' : `${Math.round(known.B2 * 100)} % der B2-Wörter bekannt` })
  }
  if (placement.grammar) {
    const answered = placementAnswers(state)
    const safe = testedTopics.filter((topic) => topicStatus(topic.id, answered) === 'sicher').length
    profile.push({ skill: 'grammar', level: grammarLevel(testedTopics, answered), rough: false, detail: `${safe} von ${testedTopics.length} Themen sicher` })
  }
  if (placement.spelling) {
    const { accuracy } = placement.spelling
    profile.push({ skill: 'spelling', level: accuracy >= 0.97 ? 'C1' : accuracy >= 0.9 ? 'B2' : accuracy >= 0.75 ? 'B1' : 'A2', rough: false, detail: `${Math.round(accuracy * 100)} % richtig geschrieben` })
  }
  for (const skill of ['reading', 'listening'] as const) {
    const result = placement[skill]
    if (!result) continue
    const { level, right, total } = fromTexts(result.correct)
    profile.push({ skill, level, rough: true, detail: `${right} von ${total} Fragen richtig` })
  }
  const writing = state.writings.find((entry) => entry.id === placement.writing?.writingId)
  const points = writing && writingPoints(writing)
  if (points !== undefined) {
    profile.push({ skill: 'writing', level: fromPoints(points), rough: true, detail: `${points} von 25 Punkten, geschätzt` })
  }
  if (placement.speaking) {
    const points = Object.values(placement.speaking.points).reduce((sum, value) => sum + value, 0)
    profile.push({ skill: 'speaking', level: fromPoints(points), rough: true, detail: `${points} von 25 Punkten nach Checkliste` })
  }
  return profile
}

/**
 * Themen, schwächste zuerst. Ohne Test gilt die Reihenfolge der Inhalte. Themen,
 * die der Test nicht abfragt, stehen zwischen «unsicher» und «sicher».
 */
export function topicsByNeed(state: State, group?: GrammarTopic['group']): string[] {
  const answered = placementAnswers(state)
  const rank = { unbekannt: 0, unsicher: 1, sicher: 2 }
  const lapses = (topicId: string) =>
    Object.values(state.cards).filter((stored) => stored.id.startsWith(`g:${topicId}-`) && stored.card.lapses > 0).length
  const base = (topic: GrammarTopic) =>
    !answered.length ? 0 : testedTopics.includes(topic) ? rank[topicStatus(topic.id, answered)] : 1.5
  return grammarTopics
    .filter((topic) => topic.group === group)
    .map((topic, index) => ({ id: topic.id, index, need: base(topic) - lapses(topic.id) / 4 }))
    .sort((a, b) => a.need - b.need || a.index - b.index)
    .map((topic) => topic.id)
}
