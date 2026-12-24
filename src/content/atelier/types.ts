import type { Gloss, VoiceId, WritingPrompt } from '../../lib/types'
import type { criteria } from '../../lib/correction'

/** Aus einfachen Sätzen einen B2-Satz bauen */
export interface SentenceTask {
  id: string
  given: string
  /** vorgegebener Satzanfang */
  start?: string
  /** Muss im kleingeschriebenen Satz vorkommen, damit die Struktur als gebraucht gilt. */
  must: RegExp[]
  models: string[]
}

export interface SentenceUnit {
  id: string
  title: string
  tip: string
  before: string
  after: string
  tasks: SentenceTask[]
}

/** Baustein eines Absatzes: was er leistet, mögliche Anfänge und ein Beispiel */
export interface Move {
  label: string
  tip: string
  starters: string[]
  model: string
}

export interface ParagraphTask {
  id: string
  title: string
  kind: string
  situation: string
  moves: Move[]
}

/** Schreibplan zu einer Aufgabe */
export interface WritingPlan {
  /** Kennung der Schreibaufgabe */
  id: string
  question: string
  position: string
  reasons: { idea: string; example: string }[]
  objection: string
  reply: string
  proposals: string[]
  words: Gloss[]
}

type Criterion = (typeof criteria)[number]['id']
export type GradePoints = 0 | 1 | 3 | 5

export interface GradedVersion {
  id: string
  text: string
  points: Record<Criterion, GradePoints>
  reasons: Record<Criterion, string>
  mistakes: { wrong: string; right: string; rule: string }[]
  /** Der Schritt, der am meisten Punkte bringt */
  step: string
}

export interface GradedSet {
  id: string
  type: WritingPrompt['type']
  title: string
  task: string
  versions: GradedVersion[]
}

/** Mündliche Umformung: Satz hören, umbauen, vergleichen */
export interface ReflexUnit {
  id: string
  title: string
  tip: string
  pattern: string
  items: { cue: string; answer: string }[]
}

export interface SpeakCard {
  id: string
  cue: string
  /** beim Umschreiben: das deutsche Wort */
  de?: string
  model: string
}

export interface SpeakDeck {
  id: string
  title: string
  text: string
  /** Schritte der Antwort */
  frame: string[]
  starters: string[]
  seconds: number
  cards: SpeakCard[]
}

export interface ModelTalk {
  id: string
  title: string
  trigger: string
  voice: VoiceId
  parts: { label: string; text: string; note: string }[]
}

export interface ModelDebate {
  id: string
  title: string
  position: string
  turns: { who: 'jury' | 'candidate'; text: string; note?: string }[]
}
