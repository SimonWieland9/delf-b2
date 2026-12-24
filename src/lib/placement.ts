import type { GrammarItem, GrammarTopic, Level } from './types'

export const levels: Level[] = ['A2', 'B1', 'B2', 'C1']

export interface Answered {
  item: GrammarItem
  correct: boolean
}

/**
 * Wählt die nächste Aufgabe eines Themas: Start bei B1, nach einer richtigen
 * Antwort schwerer, nach einer falschen leichter. Höchstens drei pro Thema.
 */
export function nextPlacementItem(topic: GrammarTopic, answered: Answered[]): GrammarItem | null {
  const mine = answered.filter((entry) => entry.item.topic === topic.id)
  if (mine.length >= 3) return null
  const pool = topic.items.filter((item) => item.placement)
  const last = mine.at(-1)
  const target = last ? levels.indexOf(last.item.level) + (last.correct ? 1 : -1) : 1
  if (target < 0 || target >= levels.length) return null
  const item = pool.find((candidate) => candidate.level === levels[target])
  return item && !mine.some((entry) => entry.item.id === item.id) ? item : null
}

export type TopicStatus = 'sicher' | 'unsicher' | 'unbekannt'

/** «Sicher» heisst: B2-Aufgabe gelöst. «Unsicher»: nur B1. Sonst «unbekannt». */
export function topicStatus(topicId: string, answered: Answered[]): TopicStatus {
  const solved = answered.filter((entry) => entry.item.topic === topicId && entry.correct).map((entry) => entry.item.level)
  if (solved.includes('B2') || solved.includes('C1')) return 'sicher'
  if (solved.includes('B1')) return 'unsicher'
  return 'unbekannt'
}

/** Höchstes Niveau, dessen Aufgaben im Schnitt aller Themen mindestens zu 60 % sitzen. */
export function grammarLevel(topics: GrammarTopic[], answered: Answered[]): Level | 'A1' {
  const best = topics.map((topic) =>
    Math.max(
      -1,
      ...answered
        .filter((entry) => entry.item.topic === topic.id && entry.correct)
        .map((entry) => levels.indexOf(entry.item.level)),
    ),
  )
  let result: Level | 'A1' = 'A1'
  levels.forEach((level, index) => {
    if (best.filter((value) => value >= index).length / topics.length >= 0.6) result = level
  })
  return result
}

/** Wortschatz: Anteil bekannter Wörter je Niveau, abzüglich der Rate bei erfundenen Wörtern. */
export function vocabLevel(known: Record<Level, number>, falseAlarms: number): Level | 'A1' {
  let result: Level | 'A1' = 'A1'
  for (const level of levels) {
    const adjusted = falseAlarms >= 1 ? 0 : Math.max(0, (known[level] - falseAlarms) / (1 - falseAlarms))
    if (adjusted < 0.6) break
    result = level
  }
  return result
}
