import type { Text } from '../i18n'
import { learningDays } from './journey'
import type { State } from './store'

export type OutfitId = 'schleife' | 'beret' | 'brille' | 'kopfhoerer' | 'kirschen' | 'blumen' | 'krone' | 'doktorhut'

/** Kleider für Cerise. Jeder Lerntag bringt Kirschen, und damit öffnet sich eines nach dem anderen. */
export const outfits: { id: OutfitId; title: Text; days: number }[] = [
  { id: 'schleife', title: 'Schleife', days: 2 },
  { id: 'beret', title: 'Béret', days: 5 },
  { id: 'brille', title: 'Sonnenbrille', days: 9 },
  { id: 'kopfhoerer', title: 'Kopfhörer', days: 14 },
  { id: 'kirschen', title: 'Kirschohrringe', days: 20 },
  { id: 'blumen', title: 'Blumenkranz', days: 28 },
  { id: 'krone', title: 'Krone', days: 38 },
  { id: 'doktorhut', title: 'Doktorhut', days: 50 },
]

export const unlocked = (state: State) => {
  const days = learningDays(state.log).size
  return outfits.filter((outfit) => outfit.days <= days)
}

/** Was Cerise trägt. Gewählt gilt nur, was offen ist. */
export const worn = (state: State): OutfitId | undefined => unlocked(state).find((outfit) => outfit.id === state.settings?.outfit)?.id
