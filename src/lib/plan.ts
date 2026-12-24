import { allGrammarItems } from '../content/grammar'
import { allVocab, vocabThemes } from '../content/vocab'
import { buildProfile, scale, topicsByNeed } from './profile'
import { dueCards } from './schedule'
import type { State } from './store'
import type { Skill } from './types'

export type Budget = 20 | 45 | 90

export type Step =
  | { kind: 'review'; minutes: number; cardIds: string[] }
  | { kind: 'new'; minutes: number; topic: string | null; cardIds: string[] }
  | { kind: 'exam'; minutes: number; skill: 'writing' | 'speaking' | 'reading' | 'listening' | 'spelling' }
  | { kind: 'errors'; minutes: number }

const limits: Record<Budget, { review: number; grammar: number; vocab: number }> = {
  20: { review: 25, grammar: 3, vocab: 4 },
  45: { review: 40, grammar: 5, vocab: 6 },
  90: { review: 60, grammar: 8, vocab: 10 },
}

/** Mischt Grammatik und Wortschatz, statt sie blockweise abzufragen. */
export function interleave<T>(first: T[], second: T[]): T[] {
  const result: T[] = []
  const longer = Math.max(first.length, second.length)
  for (let index = 0; index < longer; index++) {
    if (index < first.length) result.push(first[index])
    if (index < second.length) result.push(second[index])
  }
  return result
}

export function nextNewCards(state: State, grammarCount: number, vocabCount: number) {
  const topic = topicsByNeed(state).find((id) =>
    allGrammarItems.some((item) => item.topic === id && !item.placement && !state.cards[`g:${item.id}`]),
  )
  const grammar = allGrammarItems
    .filter((item) => item.topic === topic && !item.placement && !state.cards[`g:${item.id}`])
    .slice(0, grammarCount)
    .map((item) => `g:${item.id}`)
  const theme = vocabThemes.find((candidate) => candidate.items.some((item) => !state.cards[`v:${item.id}`]))
  const vocab = allVocab
    .filter((item) => item.theme === theme?.id && !state.cards[`v:${item.id}`])
    .slice(0, vocabCount)
    .map((item) => `v:${item.id}`)
  return { topic: topic ?? null, cardIds: [...grammar, ...vocab] }
}

/** Prüfungsteil des Tages: der schwächste, aber nicht zweimal hintereinander derselbe. */
export function examSkill(state: State, now: Date): 'writing' | 'speaking' | 'spelling' {
  const candidates = ['writing', 'speaking', 'spelling'] as const
  const profile = buildProfile(state)
  const today = now.toDateString()
  const last = state.log.filter((entry) => new Date(entry.at).toDateString() !== today).findLast((entry) => (candidates as readonly Skill[]).includes(entry.skill))
  const level = (skill: Skill) => scale.indexOf(profile.find((entry) => entry.skill === skill)?.level ?? 'A1')
  return candidates.filter((skill) => skill !== last?.skill).sort((a, b) => level(a) - level(b))[0]
}

export function buildPlan(state: State, budget: Budget, now = new Date()): Step[] {
  const limit = limits[budget]
  const due = dueCards(Object.values(state.cards), now).slice(0, limit.review)
  const grammar = due.filter((stored) => stored.id.startsWith('g:')).map((stored) => stored.id)
  const vocab = due.filter((stored) => stored.id.startsWith('v:')).map((stored) => stored.id)
  const steps: Step[] = []
  if (due.length) steps.push({ kind: 'review', minutes: Math.max(2, Math.round(due.length / 3)), cardIds: interleave(grammar, vocab) })
  // Viele fällige Karten gehen vor: Neues erst, wenn der Rückstand klein ist.
  if (due.length < limit.review) {
    const fresh = nextNewCards(state, limit.grammar, limit.vocab)
    if (fresh.cardIds.length) steps.push({ kind: 'new', minutes: budget === 20 ? 8 : 15, ...fresh })
  }
  if (budget > 20) {
    const skill = examSkill(state, now)
    steps.push({ kind: 'exam', minutes: skill === 'spelling' ? 15 : budget === 90 ? 45 : 20, skill })
  }
  if (budget === 90 && state.errors.some((entry) => !entry.example)) steps.push({ kind: 'errors', minutes: 10 })
  return steps
}
