export type Level = 'A2' | 'B1' | 'B2' | 'C1'

export type Skill =
  | 'vocab'
  | 'grammar'
  | 'spelling'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'

export interface GrammarItem {
  id: string
  topic: string
  level: Level
  placement: boolean
  prompt: string
  answers: string[]
  options?: string[]
  explanation: string
}

export interface GrammarTopic {
  id: string
  title: string
  rule: string
  examples: string[]
  items: GrammarItem[]
}

export interface VocabItem {
  id: string
  theme: string
  fr: string
  de: string
  /** Beispielsatz mit ___ an der Stelle des gesuchten Wortes */
  sentence: string
  /** Form, die in die Lücke gehört */
  gap: string
}

export interface VocabTheme {
  id: string
  title: string
  items: VocabItem[]
}

export interface Question {
  id: string
  kind: 'main' | 'detail' | 'opinion'
  prompt: string
  options: string[]
  /** Index der richtigen Antwort */
  answer: number
  /** Belegstelle, wörtlich aus dem Text */
  evidence: string
}

export interface TextExercise {
  id: string
  skill: 'reading' | 'listening'
  level: Level
  title: string
  text: string
  /** Hördurchgänge, nur bei Hörtexten */
  plays?: number
  questions: Question[]
}

export interface Dictation {
  id: string
  level: Level
  title: string
  sentences: string[]
}

export interface WritingPrompt {
  id: string
  type: 'lettre formelle' | 'article' | 'contribution'
  title: string
  task: string
  ideas: string[]
}

export interface SpeakingPrompt {
  id: string
  title: string
  text: string
  debate: string[]
}
