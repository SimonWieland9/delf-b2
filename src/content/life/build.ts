import { spaced } from '../../i18n'
import type { VoiceId } from '../../lib/types'
import type { Beat, LifeQuestion, LifeScene } from './types'

/** Kurzschreibweise für die Situationen. Die richtige Antwort steht immer zuerst, gemischt wird beim Anzeigen. */
type Options = [right: string, ...wrong: string[]]

export const say = (partner: string, task: string, model: string, help: string[]): Beat => ({ kind: 'say', partner, task, model, help })
export const pick = (partner: string, ask: string, options: Options, why: string): Beat => ({ kind: 'pick', partner, ask, options, why })
export const fork = (partner: string, ask: string, ...ways: [label: string, reply: string][]): Beat => ({
  kind: 'fork',
  partner,
  ask,
  ways: ways.map(([label, reply]) => ({ label, reply })),
})
export const q = (prompt: string, options: Options, evidence: string, why: string): LifeQuestion => ({ prompt, options, evidence, why })
export const hear = (intro: string, lines: [VoiceId, string][], ...questions: LifeQuestion[]): Beat => ({
  kind: 'hear',
  intro,
  lines: lines.map(([voice, text]) => ({ voice, text })),
  questions,
})
export const read = (title: string, text: string, ...questions: LifeQuestion[]): Beat => ({ kind: 'read', title, text, questions })
export const write = (task: string, min: number, points: string[], model: string): Beat => ({ kind: 'write', task, min, points, model })
export const words = (...list: [fr: string, de: string][]) => list.map(([fr, de]) => ({ fr, de }))

/** Setzt in allen Texten geschützte Leerzeichen, damit vor «?» und in Guillemets keine Zeile umbricht. */
const protect = <T>(value: T): T =>
  (typeof value === 'string'
    ? spaced(value)
    : Array.isArray(value)
      ? value.map(protect)
      : value && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, protect(entry)]))
        : value) as T

export const scenes = (list: LifeScene[]): LifeScene[] => protect(list)
export const protectAll = protect
