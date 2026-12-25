import type { Gloss, Line, VoiceId } from '../../lib/types'

export const jobIds = ['enseignante', 'vendeuse', 'infirmiere', 'journaliste', 'hotel', 'manager', 'juriste'] as const
export type JobId = (typeof jobIds)[number]
export type Strand = 'hund' | 'alltag' | JobId
export type IllnessId = 'ventre' | 'patte' | 'oreille'
export type PlaceId = 'parc' | 'veto' | 'rue' | 'magasin' | 'marche' | 'maison' | 'train' | 'ecole' | 'hopital' | 'bureau' | 'hotel' | 'resto' | 'reunion' | 'etude'
export type CastId = 'dame' | 'jeune' | 'homme' | 'monsieur' | 'medecin' | 'chic' | 'ado' | 'sportif' | 'cadre' | 'avocate'

/** Prüfungsfertigkeit, die eine Situation übt. Texte dazu in goals.ts */
export type GoalId = 'reklamieren' | 'verhandeln' | 'ueberzeugen' | 'erzaehlen' | 'zuhoeren' | 'lesen' | 'schreiben' | 'vermitteln'

/** «evidence» steht wörtlich in einer Zeile oder im Text. */
export interface LifeQuestion {
  prompt: string
  /** die richtige zuerst */
  options: string[]
  evidence: string
  /** deutsch, übersetzt in fr-life.ts */
  why: string
}

export type Beat =
  /** Partner spricht, sie antwortet frei: laut oder geschrieben */
  | { kind: 'say'; partner: string; task: string; model: string; help: string[] }
  /** Genau eine Antwort passt, die richtige zuerst. Ein Stern am Anfang kennzeichnet falsches Französisch: Wer das wählt, bekommt eine Fehlerkarte. */
  | { kind: 'pick'; partner: string; ask: string; options: string[]; why: string }
  /** Freie Entscheidung ohne richtig und falsch. Sie bestimmt, was der Partner darauf sagt. */
  | { kind: 'fork'; partner: string; ask: string; ways: { label: string; reply: string }[] }
  | { kind: 'hear'; intro: string; lines: Line[]; questions: LifeQuestion[] }
  | { kind: 'read'; title: string; text: string; questions: LifeQuestion[] }
  | { kind: 'write'; task: string; min: number; points: string[]; model: string }

export interface LifeScene {
  id: string
  strand: Strand
  title: string
  situation: string
  place: PlaceId
  who: string
  cast: CastId
  voice: VoiceId
  skill: 'listening' | 'reading' | 'writing' | 'speaking'
  goal: GoalId
  /** Behandelt diese Krankheit und kommt vor allem dann dran. */
  ill?: IllnessId
  /** Cerise fehlt und taucht erst zum Schluss auf. */
  lost?: boolean
  beats: Beat[]
  words: Gloss[]
  /** Eintrag im Tagebuch, wenn die Szene geschafft ist */
  end: string
}

/** Kurze Begegnung auf dem Spaziergang. Die richtige Antwort zuerst. */
export interface Encounter {
  id: string
  who: string
  voice: VoiceId
  line: string
  options: string[]
  why: string
}
