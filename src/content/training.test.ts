import { describe, expect, it } from 'vitest'
import type {
  ErrorHunt,
  Lesson,
  ListeningExercise,
  Mission,
  ModelText,
  PhraseGroup,
  PronunciationUnit,
  Question,
  ReadingExercise,
  SpeakingPrompt,
  WritingPrompt,
} from '../lib/types'

/** Prüft alle Inhaltsdateien des Trainings, sobald sie vorhanden sind. */
const files = import.meta.glob<Record<string, unknown>>(
  ['./listening/*.ts', './reading/*.ts', './speaking.ts', './exam-tasks.ts', './missions.ts', './pronunciation.ts', './writing.ts', './lessons.ts', './hunt.ts'],
  { eager: true },
)

const collect = <T>(name: string): T[] => Object.values(files).flatMap((file) => (file[name] as T[] | undefined) ?? [])

const words = (text: string) => text.split(/\s+/).filter((word) => /\p{L}|\d/u.test(word)).length

function checkQuestions(id: string, questions: Question[], source: (question: Question) => string[]) {
  expect(new Set(questions.map((question) => question.id)).size, id).toBe(questions.length)
  for (const question of questions) {
    const at = `${id} ${question.id}`
    expect(question.options.length, at).toBeGreaterThanOrEqual(3)
    expect(new Set(question.options).size, at).toBe(question.options.length)
    expect(question.options[question.answer], at).toBeTruthy()
    expect(question.explain, at).toBeTruthy()
    expect(
      source(question).some((text) => text.includes(question.evidence)),
      `${at}: Beleg fehlt: ${question.evidence}`,
    ).toBe(true)
  }
}

/** Die richtige Antwort darf nicht fast immer an derselben Stelle stehen. */
function checkSpread(id: string, questions: Question[]) {
  const counts = new Map<number, number>()
  for (const { answer } of questions) counts.set(answer, (counts.get(answer) ?? 0) + 1)
  expect(Math.max(...counts.values()), `${id}: Lösungen zu einseitig verteilt`).toBeLessThanOrEqual(Math.ceil(questions.length * 0.6))
}

describe('Hören', () => {
  for (const exercise of collect<ListeningExercise>('listening')) {
    it(`${exercise.id} ist prüfungsgerecht`, () => {
      const questions = exercise.docs.flatMap((doc) => doc.questions.map((question) => ({ ...question, id: `${doc.id}-${question.id}` })))
      expect(exercise.docs).toHaveLength(exercise.format === 'long' ? 1 : 3)
      expect(questions).toHaveLength(exercise.format === 'long' ? 6 : 7)
      for (const doc of exercise.docs) {
        const length = words(doc.lines.map((line) => line.text).join(' '))
        const [min, max] = exercise.format === 'long' ? [380, 620] : [90, 190]
        expect(length, `${doc.id}: ${length} Wörter`).toBeGreaterThanOrEqual(min)
        expect(length, `${doc.id}: ${length} Wörter`).toBeLessThanOrEqual(max)
        checkQuestions(doc.id, doc.questions, () => doc.lines.map((line) => line.text))
      }
      checkSpread(exercise.id, questions)
      expect(exercise.words.length).toBeGreaterThanOrEqual(6)
    })
  }
})

describe('Lesen', () => {
  for (const exercise of collect<ReadingExercise>('reading')) {
    it(`${exercise.id} ist prüfungsgerecht`, () => {
      if (exercise.format === 'text') {
        expect(exercise.questions).toHaveLength(6)
        const length = words(exercise.text)
        expect(length, `${length} Wörter`).toBeGreaterThanOrEqual(380)
        expect(length, `${length} Wörter`).toBeLessThanOrEqual(620)
        checkQuestions(exercise.id, exercise.questions, () => [exercise.text])
        checkSpread(exercise.id, exercise.questions)
      } else {
        expect(exercise.questions).toHaveLength(7)
        expect(exercise.people).toHaveLength(4)
        const names = exercise.people.map((person) => person.name)
        for (const question of exercise.questions) expect(question.options).toEqual(names)
        checkQuestions(exercise.id, exercise.questions, (question) => [exercise.people[question.answer].text])
        expect(new Set(exercise.questions.map((question) => question.answer)).size).toBe(4)
        for (const person of exercise.people) expect(words(person.text), person.name).toBeGreaterThanOrEqual(70)
      }
      expect(exercise.words.length).toBeGreaterThanOrEqual(6)
    })
  }
})

describe('Sprechen', () => {
  for (const prompt of collect<SpeakingPrompt>('speakingTraining')) {
    it(`${prompt.id} ist vollständig`, () => {
      expect(words(prompt.text)).toBeGreaterThanOrEqual(110)
      expect(prompt.debate.length).toBeGreaterThanOrEqual(6)
      expect(prompt.pro!.length).toBeGreaterThanOrEqual(3)
      expect(prompt.contra!.length).toBeGreaterThanOrEqual(3)
      expect(prompt.plan!.length).toBeGreaterThanOrEqual(4)
    })
  }
  for (const mission of collect<Mission>('missions')) {
    it(`${mission.id} ist vollständig`, () => {
      expect(mission.turns.length).toBeGreaterThanOrEqual(6)
      expect(mission.postcard).toBeTruthy()
      for (const turn of mission.turns) {
        expect(turn.partner && turn.task && turn.model).toBeTruthy()
        expect(turn.help.length).toBeGreaterThanOrEqual(2)
      }
    })
  }
  for (const unit of collect<PronunciationUnit>('pronunciation')) {
    it(`${unit.id} ist vollständig`, () => {
      expect(unit.sentences.length).toBeGreaterThanOrEqual(5)
      for (const [a, b] of unit.pairs) expect(a).not.toBe(b)
    })
  }
})

describe('Schreiben', () => {
  for (const model of collect<ModelText>('modelTexts')) {
    it(`${model.id} hat Prüfungslänge`, () => {
      const length = words(model.paragraphs.map((paragraph) => paragraph.text).join(' '))
      expect(length, `${length} Wörter`).toBeGreaterThanOrEqual(250)
      expect(length, `${length} Wörter`).toBeLessThanOrEqual(340)
      for (const paragraph of model.paragraphs) expect(paragraph.note).toBeTruthy()
    })
  }
  for (const hunt of collect<ErrorHunt>('errorHunts')) {
    it(`${hunt.id} enthält den Fehler genau einmal`, () => {
      const parts = hunt.sentence.split(/[\s.,;:!?«»()]+/)
      expect(
        parts.filter((part) => part === hunt.wrong),
        hunt.sentence,
      ).toHaveLength(1)
      expect(hunt.right).not.toBe(hunt.wrong)
      expect(hunt.rule).toBeTruthy()
    })
  }
})

describe('Alle Trainingsinhalte', () => {
  it('haben eindeutige Kennungen', () => {
    const ids = [
      'listening',
      'reading',
      'speakingTraining',
      'missions',
      'pronunciation',
      'writingTraining',
      'modelTexts',
      'phraseGroups',
      'errorHunts',
      'lessons',
    ].flatMap((name) => collect<ListeningExercise | ReadingExercise | SpeakingPrompt | Mission | WritingPrompt | PhraseGroup | Lesson>(name).map((entry) => entry.id))
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([])
  })
})

it('kein Umbruch vor hohen Satzzeichen oder in Guillemets', () => {
  // Alltag und Ausflüge setzen die geschützten Leerzeichen beim Laden, das prüfen life.test.ts und outings.test.ts.
  const sources = import.meta.glob<string>(['./**/*.ts', '!./**/*.test.ts', '!./index.ts', '!./life/*.ts', '!./outings/*.ts'], { query: '?raw', import: 'default', eager: true })
  const loose = Object.entries(sources).flatMap(([file, source]) =>
    source
      .split('\n')
      .flatMap((line, index) =>
        /[\p{L}\p{N}…)] [;:!»%]|« |[\p{L}…)_] \?[ '`»]/u.test(line) && !/^ +(options: options|const gap)/.test(line) ? [`${file}:${index + 1}`] : [],
      ),
  )
  expect(loose).toEqual([])
})
