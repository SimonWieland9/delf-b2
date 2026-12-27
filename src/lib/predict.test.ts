import { describe, expect, it } from 'vitest'
import { allListening, allReading } from '../content'
import { theoryBlocks } from '../content/atelier/theory'
import { grammarTopics } from '../content/grammar'
import { lessonQuiz } from '../content/lesson-quiz'
import { encounters, lifeScenes } from '../content/life'
import { outings } from '../content/outings'
import { isLongest, middle } from './predict'
import { theory } from '../content/theory'

/** Alle Auswahlaufgaben. Weder die Mitte noch die Länge noch der Platz soll verraten, was stimmt. */
interface Pick {
  at: string
  options: string[]
  answer: number
}
const first = (at: string, options: string[]): Pick => ({ at, options: options.map((option) => option.replace(/^\*/, '')), answer: 0 })

const life = [
  ...encounters.map(({ id, options }) => first(id, options)),
  ...lifeScenes.flatMap(({ id, beats }) => beats.flatMap((beat) => (beat.kind === 'pick' ? [first(id, beat.options)] : 'questions' in beat ? beat.questions.map(({ options }) => first(id, options)) : []))),
]
const trips = outings.flatMap(({ id, stops }) => stops.flatMap(({ beats }) => beats.flatMap((beat) => (beat.kind === 'pick' ? [first(id, beat.options)] : []))))
const exam = [
  ...allListening.flatMap(({ docs }) => docs.flatMap(({ id, questions }) => questions.map(({ options, answer }) => ({ at: id, options, answer })))),
  ...allReading.flatMap((exercise) => (exercise.format === 'text' ? exercise.questions.map(({ options, answer }) => ({ at: exercise.id, options, answer })) : [])),
]
const rules = [
  ...grammarTopics.flatMap(({ items }) => items.flatMap(({ id, options, answers }) => (options ? [{ at: id, options, answer: options.findIndex((option) => answers.includes(option)) }] : []))),
  ...Object.entries(theory).flatMap(([at, steps]) => steps.map(({ options, answer }) => ({ at, options, answer: options.indexOf(answer) }))),
]
const quizzes = [
  ...Object.entries(lessonQuiz).flatMap(([at, questions]) => questions.map(({ options, answer }) => ({ at, options, answer: options.indexOf(answer) }))),
  ...theoryBlocks.flatMap(({ id, cards }) => cards.flatMap((card) => (card.kind === 'choice' ? [{ at: id, options: card.options, answer: card.answer }] : []))),
]
const groups = { life, trips, exam, rules, quizzes }

describe('Die richtige Antwort verrät sich nicht', () => {
  it('erkennt die Antwort in der Mitte', () => {
    expect(middle(['Oui, c’est tout droit.', 'Oui, il est tout droit.', 'Non, c’est tout droit.'])).toBe(0)
    expect(middle(['Oui, c’est tout droit.', 'Oui, il est tout droit.', 'Non, il est tout droit.'])).toBe(1)
    expect(middle(['si ça ne dure pas', 'si ça ne durera pas', 'si ça ne durerait pas'])).toBe(-1)
  })
  it('durch ihre Mitte: Sie ist dort etwa jedes dritte Mal, wie beim Raten', () => {
    const centred = Object.values(groups)
      .flat()
      .filter(({ options }) => middle(options) >= 0)
    const right = centred.filter(({ options, answer }) => middle(options) === answer)
    const share = right.length / centred.length
    const list = right.map(({ at }) => at).join(', ')
    expect(share, `Richtig in der Mitte: ${list}`).toBeLessThan(0.42)
    expect(share, 'Die Mitte ist fast immer falsch, auch das verrät etwas').toBeGreaterThan(0.2)
  })
  it.each(Object.entries(groups))('durch ihre Länge: %s', (_, list) => {
    const longest = list.filter(({ options, answer }) => isLongest(options, answer))
    expect(longest.length / list.length, longest.map(({ at }) => at).join(', ')).toBeLessThan(0.42)
  })
})
