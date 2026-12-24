import type { Text } from '../i18n'
import { normalize, stripAccents } from './answer'

export type SpellingError = 'accent' | 'agreement' | 'verb' | 'missing' | 'extra' | 'other'

export interface DictationToken {
  expected?: string
  given?: string
  error?: SpellingError
}

export const spellingErrorLabels: Record<SpellingError, Text> = {
  accent: 'Akzente',
  agreement: 'Angleichung (e, s)',
  verb: 'Verbformen',
  missing: 'fehlende Wörter',
  extra: 'überzählige Wörter',
  other: 'Schreibweise',
}

export function tokenize(text: string): string[] {
  return (
    normalize(text)
      .replace(/’/g, '’ ')
      .match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*’?/gu) ?? []
  )
}

const verbEndings = ['é', 'ée', 'és', 'ées', 'er', 'ez', 'ait', 'ais', 'aient', 'ai', 'ent', 'e', 'es', 't', 's', 'ont', 'ons']

function classify(expected: string, given: string): SpellingError {
  if (stripAccents(expected) === stripAccents(given)) return 'accent'
  let shared = 0
  while (shared < expected.length && expected[shared] === given[shared]) shared++
  const agreement = ['', 'e', 's', 'es']
  if (shared >= 2 && agreement.includes(expected.slice(shared)) && agreement.includes(given.slice(shared))) return 'agreement'
  // Gemeinsame Buchstaben am Wortende gehören zur Endung: travaill|er, travaill|ez.
  for (let stem = shared; stem >= Math.max(3, shared - 2); stem--) {
    if (verbEndings.includes(expected.slice(stem)) && verbEndings.includes(given.slice(stem))) return 'verb'
  }
  return 'other'
}

function similar(a: string, b: string): boolean {
  if (a === b) return true
  const left = stripAccents(a)
  const right = stripAccents(b)
  const row = Array.from({ length: right.length + 1 }, (_, index) => index)
  for (let i = 1; i <= left.length; i++) {
    let diagonal = row[0]
    row[0] = i
    for (let j = 1; j <= right.length; j++) {
      const previous = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (left[i - 1] === right[j - 1] ? 0 : 1))
      diagonal = previous
    }
  }
  return row[right.length] <= Math.max(1, Math.floor(Math.max(left.length, right.length) / 2))
}

/** Richtet Diktat und Vorlage Wort für Wort aus und ordnet jeden Fehler einer Art zu. */
export function compareDictation(expectedText: string, givenText: string): DictationToken[] {
  const expected = tokenize(expectedText)
  const given = tokenize(givenText)
  const cost = Array.from({ length: expected.length + 1 }, () => new Array<number>(given.length + 1).fill(0))
  const swap = (i: number, j: number) => (expected[i] === given[j] ? 0 : similar(expected[i], given[j]) ? 1 : 2.5)
  for (let i = expected.length; i >= 0; i--) {
    for (let j = given.length; j >= 0; j--) {
      if (i === expected.length) cost[i][j] = given.length - j
      else if (j === given.length) cost[i][j] = expected.length - i
      else cost[i][j] = Math.min(cost[i + 1][j + 1] + swap(i, j), cost[i + 1][j] + 1, cost[i][j + 1] + 1)
    }
  }
  const tokens: DictationToken[] = []
  let i = 0
  let j = 0
  while (i < expected.length || j < given.length) {
    if (i < expected.length && j < given.length && cost[i][j] === cost[i + 1][j + 1] + swap(i, j)) {
      const same = expected[i] === given[j]
      tokens.push({ expected: expected[i], given: given[j], error: same ? undefined : classify(expected[i], given[j]) })
      i++
      j++
    } else if (i < expected.length && (j === given.length || cost[i][j] === cost[i + 1][j] + 1)) {
      tokens.push({ expected: expected[i++], error: 'missing' })
    } else {
      tokens.push({ given: given[j++], error: 'extra' })
    }
  }
  return tokens
}

export function dictationAccuracy(tokens: DictationToken[]): number {
  const total = tokens.filter((token) => token.expected).length
  const errors = tokens.filter((token) => token.error).length
  return total === 0 ? 0 : Math.max(0, 1 - errors / total)
}
