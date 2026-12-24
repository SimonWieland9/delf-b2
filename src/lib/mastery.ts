import { grammarTopics } from '../content/grammar'
import { vocabThemes } from '../content/vocab'
import { retrievability, type StoredCard } from './schedule'
import type { State } from './store'

export type Mastery = 'neu' | 'wacklig' | 'im Aufbau' | 'sicher'

export interface TopicMastery {
  id: string
  title: string
  area: 'grammar' | 'spelling' | 'vocab'
  total: number
  started: number
  /** Karten, die voraussichtlich mindestens drei Wochen halten */
  strong: number
  /** Karten, die vergessen wurden und noch nicht wieder sitzen */
  weak: number
  status: Mastery
}

const day = 86_400_000
export const strongDays = 21

export const isStrong = ({ card }: StoredCard) => card.stability >= strongDays
export const isWeak = ({ card }: StoredCard) => card.reps > 0 && card.stability < 7 && (card.lapses > 0 || card.stability < 1)

function rate(id: string, title: string, area: TopicMastery['area'], cardIds: string[], state: State): TopicMastery {
  const cards = cardIds.flatMap((cardId) => (state.cards[cardId]?.card.reps ? [state.cards[cardId]] : []))
  const strong = cards.filter(isStrong).length
  const weak = cards.filter(isWeak).length
  const total = cardIds.length
  const status: Mastery =
    cards.length === 0 ? 'neu' : weak >= 2 && weak * 3 >= cards.length ? 'wacklig' : cards.length * 10 >= total * 7 && strong * 10 >= cards.length * 6 ? 'sicher' : 'im Aufbau'
  return { id, title, area, total, started: cards.length, strong, weak, status }
}

/** Beherrschung je Thema, berechnet aus den Karten. Anders als die Einstufung ändert sie sich mit jedem Lerntag. */
export function topicMastery(state: State): TopicMastery[] {
  return [
    ...grammarTopics.map((topic) =>
      rate(
        topic.id,
        topic.title,
        topic.group ?? 'grammar',
        topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`),
        state,
      ),
    ),
    ...vocabThemes.map((theme) =>
      rate(
        theme.id,
        theme.title,
        'vocab',
        theme.items.map((item) => `v:${item.id}`),
        state,
      ),
    ),
  ]
}

/** Die wackligsten Karten, auch wenn sie noch nicht fällig sind. Heute Geübtes ruht bis morgen. */
export function weakCards(state: State, count: number, now = new Date()): string[] {
  const hidden = new Set([...state.own, ...state.errors].filter((entry) => entry.hidden).map((entry) => entry.id))
  return Object.values(state.cards)
    .filter((stored) => isWeak(stored) && !hidden.has(stored.id.slice(2)) && now.getTime() - (stored.card.last_review?.getTime() ?? 0) > day / 3)
    .sort((a, b) => retrievability(a, now) - retrievability(b, now))
    .slice(0, count)
    .map((stored) => stored.id)
}

/** Anteil richtiger Antworten bei Karten in den letzten sieben Tagen. Fehlt bei weniger als 20 Antworten. */
export function recentAccuracy(state: State, now = new Date()): number | undefined {
  const recent = state.log.filter((entry) => !entry.kind && now.getTime() - new Date(entry.at).getTime() < 7 * day)
  const total = recent.reduce((sum, entry) => sum + entry.total, 0)
  return total < 20 ? undefined : recent.reduce((sum, entry) => sum + entry.correct, 0) / total
}

/** Fällige Karten der nächsten Tage. Der erste Tag enthält auch, was liegen geblieben ist. */
export function dueForecast(state: State, days: number, now = new Date()): number[] {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const counts = Array.from({ length: days }, () => 0)
  const hidden = new Set([...state.own, ...state.errors].filter((entry) => entry.hidden).map((entry) => entry.id))
  for (const stored of Object.values(state.cards)) {
    if (hidden.has(stored.id.slice(2))) continue
    const index = Math.max(0, Math.floor((stored.card.due.getTime() - start) / day))
    if (index < days) counts[index]++
  }
  return counts
}

/** Fehler aus eigenen Texten und Diktaten als Karten, das Wackligste zuerst. Fehler aus Karten kommen über die Karte selbst wieder. */
export function mistakeCards(state: State, count: number): string[] {
  const now = new Date()
  return state.errors
    .flatMap((entry) => (!entry.hidden && state.cards[`e:${entry.id}`] ? [state.cards[`e:${entry.id}`]] : []))
    .sort((a, b) => retrievability(a, now) - retrievability(b, now))
    .slice(0, count)
    .map((stored) => stored.id)
}
