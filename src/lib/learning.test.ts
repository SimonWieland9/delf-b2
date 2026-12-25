import { beforeEach, describe, expect, it } from 'vitest'
import { allGrammarItems } from '../content/grammar'
import { isTypo } from './answer'
import { calendarFile, googleLink } from './calendar'
import { dueForecast, topicMastery, weakCards } from './mastery'
import { mergeStates } from './merge'
import { buildPlan, canSwap, examOrder, newCardLimits, storedPlan, swapStep, todaysPlan } from './plan'
import { mistakeCounts, weekNumbers } from './review'
import { newCard, Rating, type StoredCard } from './schedule'
import { addErrors, emptyState, forgiveTypo, getState, gradeCard, hideError, logCard, replaceState, type LogEntry, type State } from './store'
import { unlocked, worn } from './wardrobe'

const now = new Date(2027, 0, 13, 10)
const day = 86_400_000

function card(id: string, change: Partial<StoredCard['card']>): StoredCard {
  const fresh = newCard(id, now)
  return { ...fresh, card: { ...fresh.card, reps: 3, last_review: new Date(now.getTime() - 2 * day), due: now, ...change } }
}
const withCards = (cards: StoredCard[]): State => ({ ...emptyState(), cards: Object.fromEntries(cards.map((entry) => [entry.id, entry])) })
const items = allGrammarItems.filter((item) => item.topic === 'subj' && !item.placement).map((item) => `g:${item.id}`)

beforeEach(() => {
  const saved = new Map<string, string>()
  Object.assign(globalThis, {
    localStorage: {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => void saved.set(key, value),
      removeItem: (key: string) => void saved.delete(key),
    },
  })
  replaceState(emptyState())
})

describe('Tippfehler', () => {
  it('erkennt einen Buchstaben daneben, aber keine anderen Wörter', () => {
    expect(isTypo('envrionnement', 'environnement')).toBe(true)
    expect(isTypo('environnment', 'environnement')).toBe(true)
    expect(isTypo('environnemment', 'environnement')).toBe(true)
    expect(isTypo('environnement', 'environnement')).toBe(false)
    expect(isTypo('gouvernement', 'environnement')).toBe(false)
    expect(isTypo('son', 'ton')).toBe(false)
  })

  it('nimmt die falsche Wertung samt Fehlereintrag zurück', () => {
    const before = getState()
    gradeCard('v:x', Rating.Again, now)
    logCard('vocab', false, now)
    addErrors([{ source: 'vocab', wrong: 'a', right: 'b', rule: '' }], now)
    forgiveTypo(before, 'v:x', 'vocab', now)
    const after = getState()
    expect(after.errors[0].hidden).toBe(true)
    expect(after.log[0]).toMatchObject({ correct: 1, total: 1 })
    expect(after.cards['v:x'].card.reps).toBe(1)
    expect(after.cards['v:x'].card.stability).toBeGreaterThan(gradeAgain())
  })
  const gradeAgain = () => {
    gradeCard('v:y', Rating.Again, now)
    return getState().cards['v:y'].card.stability
  }
})

describe('Beherrschung', () => {
  it('stuft ein Thema nach seinen Karten ein', () => {
    const status = (state: State) => topicMastery(state).find((topic) => topic.id === 'subj')!.status
    expect(status(emptyState())).toBe('neu')
    expect(status(withCards(items.map((id) => card(id, { stability: 40 }))))).toBe('sicher')
    expect(status(withCards(items.slice(0, 5).map((id) => card(id, { stability: 0.5, lapses: 2 }))))).toBe('wacklig')
    expect(status(withCards(items.slice(0, 5).map((id) => card(id, { stability: 10 }))))).toBe('im Aufbau')
  })

  it('zeigt Wackliges ohne entfernte Fehler und ohne eben Geübtes', () => {
    const weak = { stability: 1, lapses: 2 }
    const state: State = {
      ...withCards([card('g:a', weak), card('e:b', weak), card('g:c', { ...weak, last_review: now }), card('g:d', { stability: 50 })]),
      errors: [{ id: 'b', at: '', source: 'writing', wrong: '', right: '', rule: '', hidden: true }],
    }
    expect(weakCards(state, 10, now)).toEqual(['g:a'])
  })

  it('zählt Fälliges je Tag', () => {
    const state = withCards([
      card('g:a', { due: new Date(now.getTime() - 5 * day) }),
      card('g:b', { due: new Date(now.getTime() + day) }),
      card('g:c', { due: new Date(now.getTime() + 30 * day) }),
    ])
    expect(dueForecast(state, 3, now)).toEqual([1, 1, 0])
  })
})

describe('neue Karten', () => {
  const log = (correct: number): LogEntry[] => [{ at: now.toISOString(), skill: 'grammar', correct, total: 40 }]
  it('bremst bei vielen Fehlern und hört vor der Prüfung auf', () => {
    const good = newCardLimits({ ...emptyState(), log: log(36) }, 45, now)
    const bad = newCardLimits({ ...emptyState(), log: log(20) }, 45, now)
    expect(good.grammar).toBeLessThanOrEqual(8)
    expect(bad.grammar).toBeLessThan(good.grammar)
    expect(newCardLimits(emptyState(), 90, new Date(2027, 2, 13))).toEqual({ grammar: 0, vocab: 0 })
    expect(buildPlan(emptyState(), 45, new Date(2027, 2, 13)).some((step) => step.kind === 'new')).toBe(false)
  })
})

describe('Tagesplan anpassen', () => {
  it('kommt an leisen Tagen ohne Sprechen aus', () => {
    for (const budget of [20, 45, 90] as const) {
      const kinds = buildPlan(emptyState(), budget, now, true).map((step) => step.kind)
      // Bei wenig Zeit genügt die Situation aus dem Alltag, in der man auch schreiben kann.
      expect(kinds).toContain(budget === 20 ? 'life' : 'hunt')
      expect(kinds.filter((kind) => ['talk', 'mission', 'sound', 'wheel'].includes(kind))).toEqual([])
    }
  })

  it('tauscht einen Schritt und behält ihn', () => {
    const state = emptyState()
    const before = todaysPlan(state, 45, now)
    const step = before.find(canSwap)!
    swapStep(state, step, now)
    const after = todaysPlan(state, 45, now)
    expect(after).toHaveLength(before.length)
    expect(after.some((entry) => entry.kind === step.kind)).toBe(false)
    expect(storedPlan(now)!.steps).toEqual(after)
  })

  it('übt nach der schriftlichen Prüfung nur noch das Sprechen', () => {
    expect(examOrder(emptyState(), new Date(2027, 2, 22))).toEqual(['talk'])
  })
})

describe('Rückblick', () => {
  it('vergleicht Wochen', () => {
    const log: LogEntry[] = [
      { at: now.toISOString(), skill: 'grammar', correct: 15, total: 20 },
      { at: now.toISOString(), skill: 'speaking', correct: 1, total: 1, kind: 'speech', seconds: 120 },
      { at: new Date(now.getTime() - 7 * day).toISOString(), skill: 'reading', correct: 3, total: 6, kind: 'exercise' },
    ]
    expect(weekNumbers(log, 0, now)).toEqual({ days: 1, cards: 20, accuracy: 0.75, exercises: 0, minutes: 2 })
    expect(weekNumbers(log, 1, now)).toMatchObject({ days: 1, cards: 0, accuracy: undefined, exercises: 1 })
  })

  it('zählt Fehlerarten der letzten Texte', () => {
    const mistake = (type: 'verb' | 'accent') => ({ wrong: 'a', right: 'b', type, rule: '' })
    const writing = {
      id: 'w',
      promptId: 'p',
      at: now.toISOString(),
      text: '',
      correction: { criteria: [], strength: '', next: '', mistakes: [mistake('verb'), mistake('verb'), mistake('accent')] },
    }
    const result = mistakeCounts({ ...emptyState(), writings: [writing as unknown as State['writings'][number]] })
    expect(result.texts).toBe(1)
    expect(result.counts.map(({ type, count }) => [type, count])).toEqual([
      ['verb', 2],
      ['accent', 1],
    ])
  })
})

describe('Kalender', () => {
  it('schreibt gültige Zeilen und Termine', () => {
    const file = calendarFile('18:30', 45, { ...emptyState(), settings: { at: '', oral: '2027-03-24' } }, now)
    expect(file.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true)
    expect(file).toContain('DTSTART:20270113T183000\r\nDURATION:PT45M\r\nRRULE:FREQ=DAILY;UNTIL=20270319T235959')
    expect(file).toContain('DTSTART;VALUE=DATE:20270320')
    expect(file).toContain('DTSTART;VALUE=DATE:20270324')
    expect(file.match(/BEGIN:VEVENT/g)).toHaveLength(file.match(/END:VEVENT/g)!.length)
    for (const line of file.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
    expect(googleLink('23:30', 45, emptyState(), now)).toContain('20270113T233000%2F20270114T001500')
  })
})

describe('Garderobe und Einstellungen', () => {
  const log = (count: number): LogEntry[] =>
    Array.from({ length: count }, (_, index) => ({ at: new Date(now.getTime() - index * day).toISOString(), skill: 'reading', correct: 3, total: 6, kind: 'exercise' }))
  it('öffnet Kleider mit den Lerntagen', () => {
    const state = { ...emptyState(), log: log(5), settings: { at: '', outfit: 'krone' } }
    expect(unlocked(state).map((outfit) => outfit.id)).toEqual(['schleife', 'beret'])
    expect(worn(state)).toBeUndefined()
    expect(worn({ ...state, settings: { at: '', outfit: 'beret' } })).toBe('beret')
  })

  it('behält beim Abgleich die neuere Einstellung', () => {
    const older = { ...emptyState(), settings: { at: '2027-01-01T10:00:00Z', oral: '2027-03-05' } }
    const newer = { ...emptyState(), settings: { at: '2027-01-02T10:00:00Z', oral: '2027-03-09' } }
    expect(mergeStates(older, newer).settings?.oral).toBe('2027-03-09')
    expect(mergeStates(newer, older).settings?.oral).toBe('2027-03-09')
    expect(mergeStates(emptyState(), older).settings?.oral).toBe('2027-03-05')
  })

  it('entfernt Fehler, ohne sie zu löschen', () => {
    addErrors([{ source: 'writing', wrong: 'a', right: 'b', rule: '' }], now)
    hideError(getState().errors[0].id)
    expect(getState().errors).toHaveLength(1)
    expect(buildPlan(getState(), 45, new Date(now.getTime() + day)).some((step) => step.kind === 'review')).toBe(false)
  })
})
