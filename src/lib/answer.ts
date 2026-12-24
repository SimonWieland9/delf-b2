/** Vergleicht getippte Antworten. Akzente zählen, Gross-/Kleinschreibung und Apostrophform nicht. */
export function normalize(value: string): string {
  return value
    .normalize('NFC')
    .toLowerCase()
    .replace(/['’ʼ`´]/g, '’')
    .replace(/\s+/g, ' ')
    .replace(/\s*’\s*/g, '’')
    .replace(/[.!?]+$/, '')
    .trim()
}

export function stripAccents(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
}

/** Genau ein Buchstabe falsch, zu viel, zu wenig oder zwei vertauscht */
export function isTypo(given: string, answer: string): boolean {
  const [a, b] = [normalize(given), normalize(answer)]
  if (b.length < 5 || a === b || Math.abs(a.length - b.length) > 1) return false
  let start = 0
  while (start < a.length && a[start] === b[start]) start++
  const [restA, restB] = [a.slice(start), b.slice(start)]
  if (restA.slice(1) === restB.slice(1) || restA === restB.slice(1) || restA.slice(1) === restB) return true
  return restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2)
}

/** Anfangsbuchstabe und Länge. Ohne diese Angaben passt zu vielen deutschen Bedeutungen mehr als ein Wort. */
export function cue(answer: string): { start: string; count: number } {
  const letters = answer.match(/\p{L}/gu) ?? []
  return { start: letters[0] ?? '', count: letters.length }
}

export type AnswerResult = 'correct' | 'accent' | 'wrong'

export function checkAnswer(given: string, accepted: string[]): AnswerResult {
  const answer = normalize(given)
  if (!answer) return 'wrong'
  const targets = accepted.map(normalize)
  if (targets.includes(answer)) return 'correct'
  if (targets.some((target) => stripAccents(target) === stripAccents(answer))) return 'accent'
  return 'wrong'
}
