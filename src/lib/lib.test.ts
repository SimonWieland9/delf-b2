import { describe, expect, it } from 'vitest'
import { grammarTopics } from '../content/grammar'
import { allVocab } from '../content/vocab'
import { checkAnswer } from './answer'
import { countWords, criteria, parseCorrection, totalPoints } from './correction'
import { compareDictation, dictationAccuracy } from './dictation'
import { grammarLevel, nextPlacementItem, topicStatus, vocabLevel, type Answered } from './placement'
import { buildPlan, examSkill, interleave } from './plan'
import { emptyState } from './store'
import { dueCards, examDate, newCard, Rating, review, revive } from './schedule'

describe('checkAnswer', () => {
  it('akzeptiert Apostroph- und Grossschreibvarianten', () => {
    expect(checkAnswer("  M'EN ", ['m’en'])).toBe('correct')
  })
  it('meldet reine Akzentfehler getrennt', () => {
    expect(checkAnswer('aggravera', ['s’aggravera'])).toBe('wrong')
    expect(checkAnswer('interesse', ['intéressé'])).toBe('accent')
    expect(checkAnswer('', ['à'])).toBe('wrong')
  })
})

describe('compareDictation', () => {
  const errors = (expected: string, given: string) => compareDictation(expected, given).flatMap((token) => token.error ?? [])

  it('findet keine Fehler bei gleichem Text ohne Satzzeichen', () => {
    expect(errors('Aujourd’hui, elle est partie.', "aujourd'hui elle est partie")).toEqual([])
  })
  it('ordnet Fehlerarten zu', () => {
    expect(errors('la décision qu’elle a prise', 'la decision qu’elle a pris')).toEqual(['accent', 'agreement'])
    expect(errors('il faut travailler', 'il faut travaillez')).toEqual(['verb'])
    expect(errors('ils ne connaissaient personne', 'ils connaissaient personne')).toEqual(['missing'])
    expect(errors('elle est là', 'elle est très là')).toEqual(['extra'])
  })
  it('misst die Trefferquote', () => {
    expect(dictationAccuracy(compareDictation('un deux trois quatre', 'un deux trois'))).toBe(0.75)
    expect(dictationAccuracy(compareDictation('un deux', ''))).toBe(0)
  })
})

describe('Einstufung', () => {
  const run = (isCorrect: (level: string) => boolean) => {
    const answered: Answered[] = []
    for (const topic of grammarTopics) {
      for (let item = nextPlacementItem(topic, answered); item; item = nextPlacementItem(topic, answered)) {
        answered.push({ item, correct: isCorrect(item.level) })
      }
    }
    return answered
  }

  it('erkennt das simulierte Niveau', () => {
    expect(grammarLevel(grammarTopics, run(() => true))).toBe('C1')
    expect(grammarLevel(grammarTopics, run((level) => level !== 'C1'))).toBe('B2')
    expect(grammarLevel(grammarTopics, run((level) => level === 'A2' || level === 'B1'))).toBe('B1')
    expect(grammarLevel(grammarTopics, run((level) => level === 'A2'))).toBe('A2')
    expect(grammarLevel(grammarTopics, run(() => false))).toBe('A1')
  })
  it('stellt höchstens drei Aufgaben pro Thema', () => {
    expect(run(() => true).length).toBeLessThanOrEqual(36)
  })
  it('stuft Themen ein', () => {
    const answered = run((level) => level === 'A2' || level === 'B1')
    expect(topicStatus('subj', answered)).toBe('unsicher')
    expect(topicStatus('subj', [])).toBe('unbekannt')
  })
  it('zieht geratene Wörter ab', () => {
    const known = { A2: 1, B1: 1, B2: 0.75, C1: 0.25 }
    expect(vocabLevel(known, 0)).toBe('B2')
    expect(vocabLevel(known, 0.5)).toBe('B1')
    expect(vocabLevel(known, 1)).toBe('A1')
  })
})

describe('Wiederholungsplan', () => {
  const start = new Date('2026-12-28T09:00:00Z')

  it('vergrössert Abstände bei Erfolg und kürzt sie bei Fehlern', () => {
    let stored = newCard('x', start)
    for (let i = 0; i < 4; i++) stored = review(stored, Rating.Good, stored.card.due)
    const interval = stored.card.scheduled_days
    expect(interval).toBeGreaterThan(5)
    expect(review(stored, Rating.Again, stored.card.due).card.scheduled_days).toBeLessThan(interval)
  })
  it('plant nichts nach der Prüfung ein', () => {
    let stored = newCard('x', start)
    while (stored.card.due < new Date('2027-03-10')) stored = review(stored, Rating.Easy, stored.card.due)
    expect(stored.card.due.getTime()).toBeLessThan(examDate.getTime())
  })
  it('übersteht Speichern und Laden', () => {
    const stored = review(newCard('x', start), Rating.Good, start)
    const loaded = revive(JSON.parse(JSON.stringify(stored)))
    expect(loaded).toEqual(stored)
    expect(dueCards([loaded], new Date('2027-02-01'))).toHaveLength(1)
  })
})

describe('Textkorrektur', () => {
  const text = Array.from({ length: 130 }, () => 'mot').join(' ') + ' Je suis allé a la mairie.'
  const answer = (over: object = {}) =>
    'Voici : ' +
    JSON.stringify({
      criteria: criteria.map(({ id }) => ({ id, points: 3, reason: 'ok' })),
      mistakes: [
        { wrong: 'allé a la', right: 'allé à la', type: 'accent', rule: 'r' },
        { wrong: 'steht nicht im Text', right: 'x', type: 'word', rule: 'r' },
      ],
      strength: 's',
      next: 'n',
      ...over,
    })

  it('übernimmt nur Fehler, die im Text stehen', () => {
    const correction = parseCorrection(answer(), text)
    expect(correction.mistakes.map((mistake) => mistake.wrong)).toEqual(['allé a la'])
    expect(totalPoints(correction)).toBe(15)
  })
  it('gibt unter 125 Wörtern keine Punkte', () => {
    expect(totalPoints(parseCorrection(answer(), 'Je suis allé a la mairie.'))).toBe(0)
  })
  it('lehnt unvollständige Antworten ab', () => {
    expect(() => parseCorrection('Désolé', text)).toThrow()
    expect(() => parseCorrection(answer({ criteria: [] }), text)).toThrow()
    expect(() => parseCorrection('{"criteria": [', text)).toThrow()
  })
  it('zählt Wörter wie in der Prüfung', () => {
    expect(countWords('C’est-à-dire : il  y a trois choses !')).toBe(6)
  })
})

describe('Tagesplan', () => {
  const now = new Date('2027-01-05T09:00:00Z')

  it('beginnt ohne Karten mit Neuem', () => {
    expect(buildPlan(emptyState(), 90, now).map((step) => step.kind)).toEqual(['new', 'exam'])
  })
  it('stellt bei grossem Rückstand Wiederholungen vor Neues', () => {
    const state = emptyState()
    for (const item of allVocab.slice(0, 40)) state.cards[`v:${item.id}`] = newCard(`v:${item.id}`, new Date('2027-01-01'))
    expect(buildPlan(state, 20, now).map((step) => step.kind)).toEqual(['review'])
  })
  it('wechselt den Prüfungsteil', () => {
    const state = emptyState()
    expect(examSkill(state, now)).toBe('writing')
    state.log = [{ at: '2027-01-04T09:00:00Z', skill: 'writing', correct: 1, total: 1 }]
    expect(examSkill(state, now)).toBe('speaking')
  })
  it('mischt zwei Listen vollständig', () => {
    expect(interleave([1, 2, 3], [9])).toEqual([1, 9, 2, 3])
  })
})
