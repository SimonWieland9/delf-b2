import { expect, test } from 'vitest'
import { lessonQuiz } from '../content/lesson-quiz'
import { lessons } from '../content/lessons'
import { toExercise } from '../views/Exercises'
import { conjugate, findVerb, hasTense, personsOf, randomTask, verbs, verbTask, type Tense } from './conjugation'
import { allTenses } from './tenses'

const forms = (infinitive: string, tense: Tense) => {
  const verb = findVerb(infinitive)!
  return personsOf(verb, tense).map((person) => conjugate(verb, tense, person)[0])
}

test('unregelmässige und regelmässige Formen stimmen', () => {
  expect(forms('venir', 'present')).toEqual(['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'])
  expect(forms('venir', 'subjonctif')).toEqual(['vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent'])
  expect(forms('être', 'imparfait')).toEqual(['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'])
  expect(forms('faire', 'futur')).toEqual(['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'])
  expect(forms('aller', 'imperatif')).toEqual(['va', 'allons', 'allez'])
})

test('mit être wird angeglichen, männlich und weiblich gilt bei je', () => {
  expect(verbTask('venir|passe|5f')!.answers[0]).toBe('sont venues')
  expect(verbTask('venir|passe|0')!.answers).toEqual(expect.arrayContaining(['suis venu', 'suis venue']))
})

test('jede Form ergibt eine Karte mit einer Lücke', () => {
  for (const verb of verbs)
    for (const tense of allTenses.filter((entry) => hasTense(verb, entry)))
      for (const person of personsOf(verb, tense)) {
        const id = `${verb.infinitive}|${tense}|${person}`
        const exercise = toExercise(`k:${id}`)
        expect(exercise?.prompt.split('___').length, id).toBe(2)
        expect(exercise?.answers.every((answer) => answer && !answer.includes('undefined')), id).toBe(true)
      }
  expect(toExercise('k:unbekannt|futur|1')).toBeNull()
})

test('Zufallsaufgaben halten sich an die gewählten Zeiten', () => {
  for (let i = 0; i < 100; i++) expect(['futur', 'imperatif']).toContain(randomTask(verbs, ['futur', 'imperatif']).tense)
})

test('Fragen gehören zu einem Abschnitt und enthalten ihre Antwort', () => {
  for (const [id, questions] of Object.entries(lessonQuiz)) {
    const lesson = lessons.find((entry) => entry.id === id)!
    for (const { after, options, answer } of questions) {
      expect(after).toBeLessThan(lesson.sections.length)
      expect(options).toContain(answer)
    }
  }
})
