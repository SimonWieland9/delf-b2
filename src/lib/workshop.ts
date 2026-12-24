import type { SentenceTask, GradePoints } from '../content/atelier/types'
import { checkAnswer } from './answer'
import { checkText, type Finding } from './textcheck'

export interface SentenceResult {
  /** `exact`: wie ein Muster, `used`: Struktur gebraucht, `missing`: Struktur fehlt */
  verdict: 'exact' | 'used' | 'missing'
  findings: Finding[]
}

const plain = (text: string) =>
  text
    .normalize('NFC')
    .toLowerCase()
    .replace(/['ʼ`´]/g, '’')
    .replace(/\s+/g, ' ')

/** Ob der Satz stimmt, lässt sich ohne KI nicht sicher sagen. Sicher erkennen lässt sich die gesuchte Struktur. */
export function checkSentence(text: string, task: SentenceTask): SentenceResult {
  const { findings } = checkText(text)
  if (checkAnswer(text, task.models) === 'correct') return { verdict: 'exact', findings: [] }
  const sentence = plain(text)
  return { verdict: task.must.every((pattern) => pattern.test(sentence)) ? 'used' : 'missing', findings }
}

const steps: GradePoints[] = [0, 1, 3, 5]

/** Abstand zweier Urteile in Stufen */
export const distance = (given: GradePoints, reference: GradePoints) => Math.abs(steps.indexOf(given) - steps.indexOf(reference))
