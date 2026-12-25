import { beforeEach, describe, expect, it } from 'vitest'
import { mockExams, trainingListening, trainingReading, trainingWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { vocabThemes } from '../content/vocab'
import { forecastPart } from './forecast'
import { cardsOfTopic, pastOf, solved, weakestFirst } from './past'
import { minutesFor, payFor } from './pay'
import { pickCards, pickSeen } from './rounds'
import { Rating } from './schedule'
import { emptyState, getState, gradeCard, logResult, replaceState } from './store'

const day = (number: number) => new Date(2027, 0, number, 10)
const [reading, other] = trainingReading
const read = (correct: number, number: number, kind: 'exercise' | 'assisted' = 'exercise', ref = reading.id) =>
  logResult('reading', correct, 6, { kind, ref }, day(number))

beforeEach(() => replaceState(emptyState()))

describe('Nochmals lösen', () => {
  it('behält erstes, letztes und bestes Ergebnis', () => {
    read(2, 4)
    read(5, 5)
    read(4, 6)
    expect(pastOf(`ueben/lesen/${reading.id}`, getState())).toMatchObject({ times: 3, first: { correct: 2 }, last: { correct: 4 }, best: { correct: 5 } })
    expect(pastOf(`ueben/lesen/${other.id}`, getState())).toBeUndefined()
  })

  it('zeigt das Neueste oder das Schwächste zuerst', () => {
    read(1, 4)
    read(6, 5, 'exercise', other.id)
    logResult('reading', 1, 1, { kind: 'lesson', ref: 'gibt-es-nicht' }, day(6))
    const list = solved(getState())
    expect(list.map(({ href }) => href)).toEqual([`ueben/lesen/${other.id}`, `ueben/lesen/${reading.id}`])
    expect(weakestFirst(list)[0].href).toBe(`ueben/lesen/${reading.id}`)
  })

  it('trennt die Teile einer Probeprüfung', () => {
    const [exam] = mockExams
    logResult('listening', 14, 25, { kind: 'mock', ref: exam.id }, day(3))
    logResult('writing', 1, 1, { kind: 'text', ref: exam.writing.id }, day(3))
    expect(solved(getState()).map(({ href }) => href).sort()).toEqual(['pruefung/1/hoeren', 'pruefung/1/schreiben'])
  })

  it('nimmt die Punkte eines Textes aus der letzten Bewertung', () => {
    const { id } = trainingWriting[0]
    const text = (number: number, points: number) => ({ id: String(number), promptId: id, at: day(number).toISOString(), text: '', self: { task: points } })
    replaceState({ ...emptyState(), writings: [text(8, 5), text(4, 3)] })
    logResult('writing', 1, 1, { kind: 'text', ref: id }, day(8))
    expect(pastOf(`ueben/schreiben/${id}`, getState())).toMatchObject({ first: { correct: 3 }, last: { correct: 5, total: 25 } })
  })

  it('geht bei Karten reihum durch die bekannten', () => {
    const cards = cardsOfTopic(`g:${grammarTopics[0].id}`)
    expect(cards.length).toBeGreaterThan(10)
    cards.forEach((card, index) => gradeCard(card, Rating.Good, new Date(day(4).getTime() + index * 60_000)))
    const first = pickCards(cards, getState().cards)
    expect(first).toEqual(cards.slice(0, 10))
    first.forEach((card) => gradeCard(card, Rating.Good, day(5)))
    expect(pickCards(cards, getState().cards)[0]).toBe(cards[10])
  })

  it('nimmt bei angefangenen Themen nur bekannte Karten und nennt ihren Verdienst', () => {
    const { id } = vocabThemes[0]
    const cards = cardsOfTopic(`v:${id}`)
    gradeCard(cards[3], Rating.Again, day(4))
    expect(pickSeen(cards, getState().cards)).toEqual([cards[3]])
    const [past] = solved(getState())
    expect(past).toMatchObject({ href: `ueben/nochmals/v:${id}`, area: 'wortschatz', cards: { seen: 1 } })
    expect(payFor(past.href, getState())?.cherries).toBeGreaterThan(0)
    expect(minutesFor(past.href, getState())).toBeGreaterThan(0)
  })

  it('verwechselt keine Themen aus Grammatik und Wortschatz', () => {
    for (const { id } of grammarTopics) expect(cardsOfTopic(`g:${id}`).every((card) => card.startsWith('g:')), id).toBe(true)
    for (const { id } of vocabThemes) expect(cardsOfTopic(`v:${id}`).every((card) => card.startsWith('v:')), id).toBe(true)
  })
})

describe('Prognose bei Wiederholungen', () => {
  it('zählt eine noch bekannte Übung nicht, nach vier Wochen schon', () => {
    read(3, 1)
    read(6, 2)
    expect(forecastPart(getState(), 'reading').results).toBe(1)
    read(6, 31)
    expect(forecastPart(getState(), 'reading').results).toBe(2)
  })
  it('gilt auch nach einem Durchgang mit Hilfe', () => {
    read(5, 1, 'assisted')
    read(6, 2)
    expect(forecastPart(getState(), 'reading').results).toBe(0)
    logResult('listening', 5, 6, { kind: 'exercise', ref: trainingListening[0].id }, day(2))
    expect(forecastPart(getState(), 'listening').results).toBe(1)
  })
})
