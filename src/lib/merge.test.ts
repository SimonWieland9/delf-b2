import { describe, expect, it } from 'vitest'
import { Rating } from 'ts-fsrs'
import { mergeStates, sameState } from './merge'
import { newCard, review } from './schedule'
import { emptyState, parseState, type State } from './store'

const day = (n: number) => new Date(Date.UTC(2027, 0, n))
const state = (change: Partial<State>): State => ({ ...emptyState(), ...change })

describe('mergeStates', () => {
  it('nimmt je Karte die letzte Wiederholung', () => {
    const early = review(newCard('g:a', day(1)), Rating.Good, day(1))
    const late = review(early, Rating.Again, day(5))
    expect(mergeStates(state({ cards: { a: early } }), state({ cards: { a: late } })).cards.a).toBe(late)
    expect(mergeStates(state({ cards: { a: late } }), state({ cards: { a: early } })).cards.a).toBe(late)
  })

  it('behält Einträge beider Geräte und Korrekturen', () => {
    const base = { promptId: 'w', text: 't' }
    const local = state({ writings: [{ ...base, id: '1', at: '2027-01-01' }], log: [{ at: '1', skill: 'vocab', correct: 1, total: 1 }] })
    const remote = state({
      writings: [
        { ...base, id: '2', at: '2027-01-02' },
        { ...base, id: '1', at: '2027-01-01', revision: 'neu' },
      ],
      log: [{ at: '2', skill: 'vocab', correct: 0, total: 1 }],
    })
    const merged = mergeStates(local, remote)
    expect(merged.writings.map((entry) => [entry.id, entry.revision])).toEqual([
      ['2', undefined],
      ['1', 'neu'],
    ])
    expect(merged.log).toHaveLength(2)
  })

  it('holt einen abgegebenen Entwurf nicht zurück', () => {
    const old = state({ drafts: { w: 'Text' }, draftTimes: { w: '2027-01-01' } })
    const submitted = state({ drafts: { w: '' }, draftTimes: { w: '2027-01-02' } })
    expect(mergeStates(old, submitted).drafts.w).toBe('')
    expect(mergeStates(submitted, old).drafts.w).toBe('')
  })

  it('behält Felder, die diese Fassung noch nicht kennt', () => {
    const later = { ...emptyState(), neu: { a: 1 } } as State
    expect(mergeStates(emptyState(), later)).toHaveProperty('neu', { a: 1 })
    expect(mergeStates(later, emptyState())).toHaveProperty('neu', { a: 1 })
  })

  it('ergibt auf beiden Geräten dasselbe, auch nach dem Speichern', () => {
    const a = state({ cards: { a: review(newCard('a', day(1)), Rating.Good, day(1)) }, drafts: { x: '1' }, draftTimes: { x: '1' } })
    const b = state({ cards: { b: newCard('b', day(2)) }, log: [{ at: '2', skill: 'grammar', correct: 1, total: 1 }] })
    const merged = mergeStates(a, b)
    expect(sameState(merged, mergeStates(b, a))).toBe(true)
    expect(sameState(merged, parseState(JSON.stringify(merged)))).toBe(true)
  })
})
