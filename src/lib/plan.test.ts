import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockExams } from '../content'
import { allGrammarItems } from '../content/grammar'
import { stations } from '../content/route'
import { allVocab } from '../content/vocab'
import { forecast, forecastPart, mockResult } from './forecast'
import { goalsOf, learningDays, openStations, reached, totalKilometres, weekStreak } from './journey'
import { buildPlan, currentPhase, examOrder, examStep, interleave, isDone, lifeStep, remaining, speakingStep, todaysPlan, type Step } from './plan'
import { newCard, Rating, review } from './schedule'
import { emptyState, type LogEntry, type State } from './store'

const now = new Date(2027, 0, 6, 10) // Mittwoch
const at = (day: number, hour = 9) => new Date(2027, 0, day, hour).toISOString()
const state = (log: LogEntry[], change: Partial<State> = {}): State => ({ ...emptyState(), log, ...change })
const speech = (when: string, seconds: number): LogEntry => ({ at: when, skill: 'speaking', correct: 1, total: 1, kind: 'speech', seconds })

describe('Tagesplan', () => {
  it('mischt Neues, Prüfungsteile und Sprechen', () => {
    expect(buildPlan(state([]), 20, now).map((step) => step.kind)).toEqual(['new', 'listening', 'life'])
    const long = buildPlan(state([]), 90, now)
    expect(long[0].kind).toBe('new')
    expect(long.at(-1)!.kind).toBe('mission')
    expect(long).toHaveLength(7)
    expect(long.filter((step) => step.kind === 'atelier')).toHaveLength(1)
  })
  it('plant bei wenig Zeit die Schreibwerkstatt nur jeden zweiten Tag ein', () => {
    const planned = (day: number) =>
      buildPlan(state([{ at: at(day), skill: 'writing', correct: 6, total: 6, kind: 'atelier', ref: 'th-1' }]), 45, now).find((step) => step.kind === 'atelier')
    expect(planned(5)).toBeUndefined()
    expect(planned(4)?.ref).toBe('sa-1')
    expect(buildPlan(state([]), 45, new Date(2027, 2, 21)).some((step) => step.kind === 'atelier')).toBe(false)
  })
  it('wechselt beim Sprechen zwischen Reise, Aussprache, Werkstatt und Sprechrad ab', () => {
    const log: LogEntry[] = []
    const kinds = Array.from({ length: 6 }, (_, index) => {
      const step = speakingStep(state(log), now)
      log.push({ at: at(5, index), skill: 'speaking', correct: 1, total: 1, kind: step.kind as LogEntry['kind'], ref: step.ref })
      return step.kind
    })
    expect(kinds.filter((kind) => kind !== 'mission').slice(0, 3)).toEqual(['sound', 'oral', 'wheel'])
  })
  it('bringt auch an Tagen mit vielen fälligen Karten Neues', () => {
    const cards = Object.fromEntries(allVocab.slice(0, 45).map((item) => [`v:${item.id}`, newCard(`v:${item.id}`, new Date(2027, 0, 1))]))
    expect(buildPlan(state([], { cards }), 45, now).map((step) => step.kind).slice(0, 2)).toEqual(['review', 'new'])
  })
  it('plant jeden Vortrag in den Tagen danach ein zweites Mal ein, dann ein neues Thema', () => {
    const talk = (day: number, ref: string): LogEntry => ({ at: at(day, 22), skill: 'speaking', correct: 1, total: 1, kind: 'talk', ref })
    const planned = (log: LogEntry[], budget: 20 | 45 = 45, quiet = false) => buildPlan(state(log), budget, now, quiet).find((step) => step.kind === 'talk')
    expect(planned([talk(5, 'sp-1')])).toMatchObject({ ref: 'sp-1', again: true })
    expect(planned([talk(4, 'sp-1')])).toMatchObject({ ref: 'sp-1', again: true })
    // Er kommt zum Prüfungsteil dazu und ersetzt ihn nicht
    expect(buildPlan(state([talk(5, 'sp-1')]), 45, now).filter((step) => ['listening', 'reading', 'writing', 'dictation'].includes(step.kind))).toHaveLength(1)
    // Wenig Zeit, unterwegs oder heute schon gehalten
    expect(planned([talk(5, 'sp-1')], 20)).toBeUndefined()
    expect(planned([talk(5, 'sp-1')], 45, true)).toBeUndefined()
    expect(examStep(state([talk(6, 'sp-1')]), 'talk', now)).not.toHaveProperty('again')
    const next = examStep(state([talk(4, 'sp-1'), talk(5, 'sp-1')]), 'talk', now)
    expect(next.again).toBeUndefined()
    expect(next.ref).not.toBe('sp-1')
    expect(examStep(state([{ ...talk(1, 'sp-1'), at: new Date(2026, 11, 20).toISOString() }]), 'talk', now).again).toBeUndefined()
  })
  it('stellt bei grossem Rückstand Wiederholungen vor Neues', () => {
    const cards = Object.fromEntries(allVocab.slice(0, 80).map((item) => [`v:${item.id}`, newCard(`v:${item.id}`, new Date(2027, 0, 1))]))
    expect(buildPlan(state([], { cards }), 20, now).map((step) => step.kind)).toEqual(['review', 'listening', 'life'])
  })
  it('hat jeden Tag eine Situation aus dem Alltag, an vollen Tagen als Zugabe', () => {
    for (const budget of [20, 45, 90] as const) expect(buildPlan(state([]), budget, now).filter((step) => step.kind === 'life')).toHaveLength(1)
    expect(buildPlan(state([]), 45, now).find((step) => step.kind === 'life')!.extra).toBeUndefined()
    expect(buildPlan(state([]), 20, now).at(-1)).toMatchObject({ kind: 'life', extra: true })
  })
  it('wechselt bei wenig Zeit zwischen Prüfungsteil und Situation ab', () => {
    const heard = state([{ at: at(5), skill: 'listening', correct: 5, total: 6, kind: 'exercise', ref: 'lo-1' }])
    const steps = buildPlan(heard, 20, now).filter((step) => !step.extra)
    expect(steps.map((step) => step.kind)).toEqual(['new', 'atelier', 'life'])
  })
  it('bleibt bis zur Prüfung in der gewählten Zeit und macht das Prüfungstraining zum Schwerpunkt', () => {
    const parts = ['listening', 'reading', 'writing', 'talk', 'dictation']
    const kinds: Partial<Record<Step['kind'], LogEntry['kind']>> = { listening: 'exercise', reading: 'exercise', writing: 'text' }
    for (const budget of [20, 45, 90] as const) {
      const lived = state([])
      const minutes = { exam: 0, life: 0, all: 0 }
      for (let day = new Date(2026, 11, 26, 18); day < new Date(2027, 2, 20); day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1, 18)) {
        const steps = buildPlan(lived, budget, day).filter((step) => !step.extra)
        const sum = steps.reduce((total, step) => total + step.minutes, 0)
        expect(sum).toBeLessThanOrEqual(budget * 1.2)
        minutes.all += sum
        for (const step of steps) {
          if (parts.includes(step.kind)) minutes.exam += step.minutes
          if (step.kind === 'life') minutes.life += step.minutes
          for (const id of step.cardIds ?? []) lived.cards[id] = review(lived.cards[id] ?? newCard(id, day), Rating.Good, day)
          if (!step.cardIds)
            lived.log.push({
              at: day.toISOString(),
              skill: step.kind === 'reading' ? 'reading' : step.kind === 'writing' ? 'writing' : step.kind === 'talk' ? 'speaking' : 'listening',
              correct: 3,
              total: 5,
              kind: kinds[step.kind] ?? (step.kind as LogEntry['kind']),
              ref: step.ref,
            })
        }
      }
      expect(minutes.exam).toBeGreaterThan(minutes.life * 1.3)
      if (budget !== 20) expect(minutes.exam / minutes.all).toBeGreaterThan(0.4)
    }
  })
  it('lässt vor der Prüfung nach', () => {
    const last = (day: number) => buildPlan(state([]), 90, new Date(2027, 2, day, 18)).map((step) => step.kind)
    for (const day of [14, 15, 16, 17, 18]) expect(last(day)).not.toContain('writing')
    expect(last(19)).toEqual(['life', 'mission'])
  })
  it('schlägt auf Wunsch eine andere Situation vor', () => {
    const { ref } = lifeStep(state([]), now)
    expect(lifeStep(state([]), now, ref).ref).not.toBe(ref)
  })
  it('wählt den Prüfungsteil mit dem grössten Rückstand der Woche', () => {
    const log: LogEntry[] = [
      { at: at(4), skill: 'listening', correct: 5, total: 6, kind: 'exercise', ref: 'lo-1' },
      { at: at(5), skill: 'reading', correct: 5, total: 6, kind: 'exercise', ref: 're-1' },
      { at: at(5, 11), skill: 'speaking', correct: 1, total: 1, kind: 'talk', ref: 'sp-1' },
      { at: at(5, 12), skill: 'spelling', correct: 90, total: 100, kind: 'dictation', ref: 'd-1' },
    ]
    expect(examOrder(state(log), now)[0]).toBe('writing')
  })
  it('wiederholt keine Übung, solange es neue gibt', () => {
    const first = examStep(state([]), 'listening').ref!
    const log: LogEntry[] = [{ at: at(4), skill: 'listening', correct: 5, total: 6, kind: 'assisted', ref: first }]
    expect(examStep(state(log), 'listening').ref).not.toBe(first)
  })
  it('wechselt beim Sprechen zwischen Reise und Übungen', () => {
    const log: LogEntry[] = [{ at: at(5), skill: 'speaking', correct: 1, total: 1, kind: 'mission', ref: 'm-1' }]
    expect(speakingStep(state(log), now).kind).toBe('sound')
  })
  it('erkennt erledigte Schritte und macht nach einer Unterbrechung weiter', () => {
    const [a, b] = allGrammarItems.filter((item) => !item.placement).map((item) => `g:${item.id}`)
    const step = { kind: 'review' as const, minutes: 1, href: '', cardIds: [a, b] }
    const cards = { [a]: review(newCard(a, new Date(2027, 0, 1)), Rating.Good, now), [b]: newCard(b, new Date(2027, 0, 1)) }
    expect(remaining(step, state([], { cards }), now)).toEqual([b])
    expect(isDone(step, state([], { cards }), now)).toBe(false)
    expect(isDone(step, state([], { cards: { ...cards, [b]: review(cards[b], Rating.Again, now) } }), now)).toBe(true)
  })
  it('kennt die Phase zu jedem Datum', () => {
    expect(currentPhase(emptyState(), new Date(2026, 11, 24)).id).toBe('basis')
    expect(currentPhase(emptyState(), new Date(2027, 0, 18)).id).toBe('training')
    expect(currentPhase(emptyState(), new Date(2027, 2, 25)).id).toBe('exam')
  })
  it('mischt Listen vollständig', () => {
    expect(interleave([1, 2, 3], [9], [])).toEqual([1, 9, 2, 3])
  })
})

describe('Reise', () => {
  it('belohnt Sprechen am stärksten und falsche Antworten nicht', () => {
    expect(totalKilometres([speech(at(4), 60)])).toBe(15)
    expect(totalKilometres([{ at: at(4), skill: 'vocab', correct: 3, total: 10 }])).toBe(6)
  })
  it('öffnet Stationen nach Kilometern und spätestens im Februar', () => {
    expect(openStations(emptyState(), now)).toBe(1)
    expect(openStations(state([speech(at(4), 1200), speech(at(5), 1200)]), now)).toBe(2)
    expect(openStations(emptyState(), new Date(2027, 1, 28))).toBe(stations.length)
  })
  it('zählt Lerntage und Wochen, ohne die laufende Woche abzubrechen', () => {
    const days = [28, 29, 30, 31].map((day) => speech(new Date(2026, 11, day, 9).toISOString(), 300))
    const log = [...days, speech(at(2), 300), speech(at(4), 300), speech(at(5), 100)]
    expect(learningDays(log).size).toBe(6)
    expect(weekStreak(log, now)).toBe(1)
    expect(weekStreak(days, now)).toBe(0)
  })
  it('erkennt erreichte Tagesziele', () => {
    const brief = { ...speech(at(6), 95), short: true as const }
    expect(goalsOf([brief]).speech).toEqual({ value: 95, target: 90 })
    expect(goalsOf([brief, speech(at(6), 20)]).speech.target).toBe(90)
    expect(goalsOf([speech(at(6), 95)]).speech.target).toBe(300)
    expect(goalsOf([], true).speech.target).toBe(90)
    const goals = goalsOf([speech(at(6), 310), { at: at(6), skill: 'vocab', correct: 10, total: 15 }])
    expect(reached(goals)).toBe(2)
  })
})

describe('Prognose', () => {
  const result = (skill: LogEntry['skill'], correct: number, total: number, kind: LogEntry['kind'] = 'exercise', ref?: string): LogEntry => ({
    at: at(4),
    skill,
    correct,
    total,
    kind,
    ref,
  })

  it('rechnet nur Ergebnisse unter Prüfungsbedingungen', () => {
    expect(forecastPart(state([result('listening', 6, 6, 'assisted')]), 'listening').range).toBeUndefined()
    const { range, rough } = forecastPart(state([result('listening', 3, 6)]), 'listening')
    expect(range![1]).toBe(12.5)
    expect(rough).toBe(true)
  })
  it('wird mit mehr Ergebnissen genauer', () => {
    const width = (count: number) => {
      const { range } = forecastPart(state(Array.from({ length: count }, () => result('reading', 3, 6))), 'reading')
      return range![2] - range![0]
    }
    expect(width(6)).toBeLessThan(width(1))
  })
  it('nennt erst eine Gesamtzahl, wenn alle Teile vorliegen', () => {
    const log = [result('listening', 5, 6), result('reading', 5, 6), result('speaking', 19, 25, 'checklist')]
    expect(forecast(state(log)).total).toBeUndefined()
    const writings = [{ id: 'x', promptId: 'w-1', at: at(4), text: '', self: { a: 5, b: 5, c: 3, d: 3, e: 3 } }]
    expect(Math.round(forecast(state(log, { writings })).total![1])).toBe(80)
  })
  it('wendet die Bestehensregel an', () => {
    const [exam] = mockExams
    const log = [result('listening', 22, 25, 'mock', exam.id), result('reading', 22, 25, 'mock', exam.id), result('speaking', 4, 25, 'mock', exam.id)]
    const writings = [{ id: 'x', promptId: exam.writing.id, at: at(4), text: '', self: { a: 5, b: 5 } }]
    expect(mockResult(state(log), exam.id).total).toBeUndefined()
    expect(mockResult(state(log, { writings }), exam.id)).toMatchObject({ total: 58, passed: false })
  })
})

describe('todaysPlan', () => {
  const store = new Map<string, string>()
  beforeEach(() => {
    store.clear()
    vi.stubGlobal('localStorage', { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => void store.set(key, value) })
  })
  const doneLog = (steps: Step[]): LogEntry[] =>
    steps
      .filter((step) => step.ref)
      .map((step, index) => ({
        at: new Date(now.getTime() + index).toISOString(),
        skill: step.kind === 'mission' ? 'speaking' : 'listening',
        correct: 1,
        total: 1,
        kind: step.kind === 'listening' ? 'exercise' : (step.kind as LogEntry['kind']),
        ref: step.ref,
      }))

  it('folgt dem Abgleich, bis etwas angefangen ist, und bleibt dann stehen', () => {
    expect(todaysPlan(state([]), 45, now).some((step) => step.kind === 'review')).toBe(false)
    const cards = { 'v:x': newCard('v:x', new Date(2027, 0, 1)) }
    const plan = todaysPlan(state([], { cards }), 45, now)
    expect(plan[0].kind).toBe('review')
    const log = doneLog(plan)
    expect(todaysPlan(state(log, { cards }), 45, now)).toEqual(plan)
  })
  it('lädt nach dem Wechsel der Dauer nichts nach, was schon erledigt ist', () => {
    const log = doneLog(todaysPlan(state([]), 45, now))
    expect(log.map((entry) => entry.kind)).toEqual(['exercise', 'atelier', 'life', 'mission'])
    expect(todaysPlan(state(log), 90, now)).toHaveLength(7)
    expect(todaysPlan(state(log), 45, now)).toHaveLength(5)
  })

  it('zählt Karten nicht mit, die heute schon dran waren', () => {
    const now = new Date(2027, 0, 13, 18)
    const wrong = (id: string, at: Date) => [id, review(newCard(id, at), Rating.Again, at)] as const
    const today = new Date(2027, 0, 13, 12)
    const cards = Object.fromEntries([wrong('k:parler|present|0', today), wrong('k:finir|present|0', today), wrong('k:venir|present|0', new Date(2027, 0, 12, 12))])
    const step = buildPlan({ ...emptyState(), cards }, 45, now).find(({ kind }) => kind === 'review')
    expect(step?.cardIds).toEqual(['k:venir|present|0'])
  })
})
