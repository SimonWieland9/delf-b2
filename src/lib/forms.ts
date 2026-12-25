import { marked, markedPatterns } from '../content/masculine'
import { getState } from './store'
import type { Line } from './types'

/** Texte in der Form, die zur gewählten Figur passt. Die Originale sind weiblich und bleiben unverändert. */

const pairs = marked.map((text): [string, string] => [text.replace(/\{([^|}]*)\|([^}]*)\}/g, '$1'), text.replace(/\{([^|}]*)\|([^}]*)\}/g, '$2')])
export const masculineForms = new Map(pairs)
const patterns = new Map(markedPatterns.map((text) => [text.replace(/\{([^/}]*)\/([^}]*)\}/, '$1'), new RegExp(text.replace(/\{([^/}]*)\/([^}]*)\}/, '$2'))]))
const spokenByMan = new Set(masculineForms.values())

const done = new WeakMap<object, unknown>()

/** Dieselben Inhalte mit männlichen Formen. Was sich nicht ändert, bleibt dasselbe Objekt. */
export function masculine<T>(value: T): T
export function masculine(value: unknown): unknown {
  if (typeof value === 'string') return masculineForms.get(value) ?? value
  if (typeof value !== 'object' || value === null) return value
  if (value instanceof RegExp) return patterns.get(value.source) ?? value
  const known = done.get(value)
  if (known) return known
  const entries = Object.entries(value).map(([key, entry]) => [key, masculine(entry)] as const)
  const changed = entries.some(([key, entry]) => entry !== (value as Record<string, unknown>)[key])
  const result = !changed ? value : Array.isArray(value) ? entries.map(([, entry]) => entry) : Object.fromEntries(entries)
  done.set(value, result)
  return result
}

export const isMan = () => getState().avatar?.body === 'mann'

/** Passt Inhalte an die eigene Figur an. */
export const fit = <T>(value: T): T => (isMan() ? masculine(value) : value)

/** Eine eigene Antwort zum Anhören. Sätze in männlicher Form spricht eine Männerstimme. */
export const ownLine = (text: string): Line => ({ voice: spokenByMan.has(text) ? 'marc' : 'claire', text })
