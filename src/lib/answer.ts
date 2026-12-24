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

export type AnswerResult = 'correct' | 'accent' | 'wrong'

export function checkAnswer(given: string, accepted: string[]): AnswerResult {
  const answer = normalize(given)
  if (!answer) return 'wrong'
  const targets = accepted.map(normalize)
  if (targets.includes(answer)) return 'correct'
  if (targets.some((target) => stripAccents(target) === stripAccents(answer))) return 'accent'
  return 'wrong'
}
