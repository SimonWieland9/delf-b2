import { mistakeTypes, type MistakeType } from './correction'
import { dayKey, learningDays, spokenSeconds, weekDays } from './journey'
import type { LogEntry, State } from './store'

export interface WeekNumbers {
  days: number
  cards: number
  /** Anteil richtiger Karten, fehlt ohne Karten */
  accuracy?: number
  exercises: number
  minutes: number
}

const exerciseKinds: LogEntry['kind'][] = ['exercise', 'assisted', 'dictation', 'talk', 'text', 'revision', 'mock']

/** Zahlen einer Woche, `offset` Wochen zurück */
export function weekNumbers(log: LogEntry[], offset: number, now = new Date()): WeekNumbers {
  const keys = new Set(weekDays(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7 * offset)))
  const entries = log.filter((entry) => keys.has(dayKey(entry.at)))
  const cards = entries.filter((entry) => !entry.kind)
  const total = cards.reduce((sum, entry) => sum + entry.total, 0)
  return {
    days: learningDays(entries).size,
    cards: total,
    accuracy: total ? cards.reduce((sum, entry) => sum + entry.correct, 0) / total : undefined,
    exercises: entries.filter((entry) => exerciseKinds.includes(entry.kind)).length,
    minutes: Math.round(spokenSeconds(entries) / 60),
  }
}

export interface MistakeCount {
  type: MistakeType
  count: number
  /** Grammatikthema, das dazu passt */
  topic?: string
}

const topics: Partial<Record<MistakeType, string>> = {
  accent: 'acc',
  spelling: 'homo',
  agreement: 'accord',
  verb: 'passe',
  preposition: 'prep',
  article: 'nom',
  pronoun: 'pron',
  syntax: 'relief',
}

/** Fehlerarten aus den letzten korrigierten Texten, häufigste zuerst */
export function mistakeCounts(state: State, texts = 5): { counts: MistakeCount[]; texts: number } {
  const corrected = state.writings
    .filter((writing) => writing.correction)
    .toSorted((a, b) => b.at.localeCompare(a.at))
    .slice(0, texts)
  const counts = new Map<MistakeType, number>()
  for (const { correction } of corrected) for (const { type } of correction!.mistakes) if (type in mistakeTypes) counts.set(type, (counts.get(type) ?? 0) + 1)
  return {
    texts: corrected.length,
    counts: [...counts].map(([type, count]) => ({ type, count, topic: topics[type] })).sort((a, b) => b.count - a.count),
  }
}
