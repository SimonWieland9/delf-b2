import { modelTexts, phraseGroups } from '../content/writing'
import { grammarTopics } from '../content/grammar'
import { lessons } from '../content/lessons'
import { sceneById } from '../content/life'
import { vocabThemes } from '../content/vocab'
import { allUnits } from './atelier'
import { mistakeCards, weakCards } from './mastery'
import { perMistakes, perWeak, pickCards } from './rounds'
import type { State } from './store'

/** Geschätzte Dauer in Minuten, samt Auswertung. Tagesplan und Anzeige rechnen mit denselben Zahlen. */
export const exerciseMinutes = {
  hoeren: 15,
  lesen: 20,
  schreiben: 45,
  thema: 25,
  diktat: 8,
  aussprache: 8,
  rad: 8,
  jagd: 6,
  ordnen: 4,
  blitz: 1,
  formen: 1,
  wuerfel: 4,
  zeitreise: 4,
}

export const missionMinutes = 10
const walkMinutes = 3

/** Teile einer Probeprüfung: Zeit der Prüfung, beim Sprechen mit Vorbereitung */
const mockMinutes: Record<string, number> = { hoeren: 30, lesen: 60, schreiben: 60, sprechen: 50 }

/** Bekannte Karten gehen schnell, neue brauchen gut eine halbe Minute. */
export const reviewMinutes = (cards: number) => Math.max(1, Math.round(cards / 4))
export const newMinutes = (cards: number) => Math.max(1, Math.round(cards * 0.65))

export const lifeMinutes = (id: string) => (sceneById.get(id)?.skill === 'writing' ? 12 : 8)

const unitMinutes = new Map(allUnits.map(({ href, minutes }) => [href, minutes]))

const cardMinutes = (ids: string[], { cards }: State) => {
  const picked = pickCards(ids, cards)
  return picked.some((id) => cards[id]) ? reviewMinutes(picked.length) : newMinutes(picked.length)
}

const isTimed = (id: string): id is keyof typeof exerciseMinutes => Object.hasOwn(exerciseMinutes, id)

/** Dauer einer Übung nach ihrer Adresse, ohne «#/». Karten aus dem Tagesplan kennt pay.ts. */
export function minutesOf(href: string, state: State): number | undefined {
  const [page, first = '', second = ''] = href.split('/')
  if (page === 'reise') return missionMinutes
  if (page === 'leben') return first === 'balade' ? walkMinutes : lifeMinutes(first)
  if (page === 'pruefung') return second ? mockMinutes[second] : Object.values(mockMinutes).reduce((sum, part) => sum + part, 0)
  if (page !== 'ueben') return
  if (isTimed(first)) return exerciseMinutes[first]
  switch (first) {
    case 'grammatik': {
      const topic = grammarTopics.find(({ id }) => id === second)
      if (!topic) return
      const ids = topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`)
      // Beim ersten Mal kommt die Theorie dazu.
      const known = ids.some((id) => state.cards[id]) || state.log.some(({ kind, ref }) => kind === 'theory' && ref === second)
      return cardMinutes(ids, state) + (known ? 0 : 2)
    }
    case 'wortschatz': {
      const theme = vocabThemes.find(({ id }) => id === second)
      return (
        theme &&
        cardMinutes(
          theme.items.map((item) => `v:${item.id}`),
          state,
        )
      )
    }
    case 'schwach':
      return reviewMinutes(weakCards(state, perWeak).length)
    case 'fehlerrunde':
      return reviewMinutes(mistakeCards(state, perMistakes).length)
    case 'lektion':
      return lessons.find(({ id }) => id === second)?.minutes
    case 'muster':
      return modelTexts.some(({ id }) => id === second) ? 5 : undefined
    case 'wendungen':
      return phraseGroups.some(({ id }) => id === second) ? 3 : undefined
    default:
      return unitMinutes.get(href)
  }
}
