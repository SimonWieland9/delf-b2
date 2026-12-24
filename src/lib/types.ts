export type Level = 'A2' | 'B1' | 'B2' | 'C1'

export type Skill = 'vocab' | 'grammar' | 'spelling' | 'reading' | 'listening' | 'writing' | 'speaking'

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
  /** Rechtschreibthemen stehen im eigenen Bereich und zählen nicht zur Einstufung der Grammatik. */
  group?: 'spelling'
  /** Kommt am Schluss der Lernreihenfolge und bestimmt das Tempo nicht mit */
  extra: boolean
  items: GrammarItem[]
}

/** Ein Schritt der Theorie: Beispiele ansehen, Frage beantworten, Regel lesen. */
export interface TheoryStep {
  title: string
  /** *Sternchen* heben die Stelle hervor, auf die es ankommt. */
  examples: { fr: string; de: string }[]
  prompt: string
  options: string[]
  answer: string
  rule: string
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
  /** Kommt am Schluss der Lernreihenfolge und bestimmt das Tempo nicht mit */
  extra: boolean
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
  /** Deutsche Erklärung: warum richtig, welche Falle steckt in den anderen Antworten */
  explain?: string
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
  /** nur für diese Probeprüfung (1 bis 6) */
  mock?: number
}

export interface SpeakingPrompt {
  id: string
  title: string
  text: string
  /** Fragen und Einwände der Prüfenden, von leicht zu schwer */
  debate: string[]
  /** Argumente für und gegen, stichwortartig auf Französisch */
  pro?: string[]
  contra?: string[]
  /** Musterplan: Fragestellung, Teile, Schluss */
  plan?: string[]
  mock?: number
}

export type VoiceId = 'claire' | 'julie' | 'marc' | 'paul'

export interface Line {
  voice: VoiceId
  text: string
}

export interface Gloss {
  fr: string
  de: string
}

/** Ein Hördokument. «evidence» der Fragen steht wörtlich in genau einer Zeile. */
export interface ListeningDoc {
  id: string
  title: string
  lines: Line[]
  questions: Question[]
}

/**
 * long: ein Dokument, zweimal gehört, 6 Fragen, 9 Punkte.
 * short: drei kurze Dokumente, je einmal gehört, zusammen 7 Fragen, 7 Punkte.
 */
export interface ListeningExercise {
  id: string
  format: 'long' | 'short'
  title: string
  theme: string
  docs: ListeningDoc[]
  words: Gloss[]
  mock?: number
}

/** text: 6 Fragen, 9 Punkte. opinions: vier Personen, 7 Aussagen zuordnen, 7 Punkte. */
export type ReadingExercise = {
  id: string
  title: string
  theme: string
  questions: Question[]
  words: Gloss[]
  mock?: number
} & ({ format: 'text'; text: string } | { format: 'opinions'; topic: string; people: { name: string; text: string }[] })

export interface MissionTurn {
  /** Was die Person am anderen Ende sagt */
  partner: string
  /** Auftrag: was die Lernende jetzt sagen soll */
  task: string
  /** Mögliche Antwort auf Französisch */
  model: string
  /** Nützliche Wendungen */
  help: string[]
}

/** Gesprochene Alltagsszene an einer Station der Reise */
export interface Mission {
  id: string
  city: string
  country: string
  title: string
  situation: string
  partnerName: string
  voice: VoiceId
  turns: MissionTurn[]
  /** Kurzer, gesicherter Fakt über den Ort */
  postcard: string
}

export interface PronunciationUnit {
  id: string
  title: string
  tip: string
  /** Minimalpaare, die sich nur im geübten Laut unterscheiden */
  pairs: [string, string][]
  sentences: string[]
}

export interface ModelText {
  id: string
  type: WritingPrompt['type']
  title: string
  task: string
  /** Absätze mit deutscher Randnotiz, was der Absatz leistet */
  paragraphs: { text: string; note: string }[]
}

export interface Phrase {
  fr: string
  de: string
}

export interface PhraseGroup {
  id: string
  title: string
  use: 'writing' | 'speaking' | 'both'
  phrases: Phrase[]
}

/** Fehlerjagd: In jedem Satz steckt genau ein falsches Wort. */
export interface ErrorHunt {
  id: string
  sentence: string
  wrong: string
  right: string
  /** weitere richtige Fassungen */
  also?: string[]
  rule: string
}

export interface Lesson {
  id: string
  title: string
  skill: 'listening' | 'reading' | 'writing' | 'speaking' | 'exam'
  minutes: number
  intro: string
  sections: { title: string; points: string[] }[]
}
