import type { Text } from '../i18n'
import { learningDays } from './journey'
import type { State } from './store'

export type OutfitId = 'schleife' | 'beret' | 'brille' | 'kopfhoerer' | 'kirschen' | 'blumen' | 'krone' | 'doktorhut' | 'faesschen' | 'toque' | 'suedwester' | 'tuque' | 'wax'

/** Kleider für Cerise. Die ersten öffnen sich nach und nach mit den Lerntagen, die übrigen verkaufen die Boutiquen an den Reiseorten. */
export const outfits: { id: OutfitId; title: Text; days?: number; price?: number; station?: string }[] = [
  { id: 'schleife', title: 'Schleife', days: 2 },
  { id: 'beret', title: 'Béret', days: 5 },
  { id: 'brille', title: 'Sonnenbrille', days: 9 },
  { id: 'kopfhoerer', title: 'Kopfhörer', days: 14 },
  { id: 'kirschen', title: 'Kirschohrringe', days: 20 },
  { id: 'blumen', title: 'Blumenkranz', days: 28 },
  { id: 'krone', title: 'Krone', days: 38 },
  { id: 'doktorhut', title: 'Doktorhut', days: 50 },
  { id: 'faesschen', title: 'Rettungsfässchen', price: 160, station: 'm-1' },
  { id: 'toque', title: 'Kochmütze', price: 140, station: 'm-3' },
  { id: 'suedwester', title: 'Regenhut', price: 150, station: 'm-7' },
  { id: 'tuque', title: 'Bommelmütze', price: 150, station: 'm-9' },
  { id: 'wax', title: 'Buntes Halstuch', price: 170, station: 'm-10' },
]

export const unlocked = (state: State) => {
  const days = learningDays(state.log).size
  return outfits.filter((outfit) => (outfit.days ? outfit.days <= days : state.purse.some((entry) => entry.id === `cerise-${outfit.id}`)))
}

/** Was Cerise trägt. Gewählt gilt nur, was offen ist. */
export const worn = (state: State): OutfitId | undefined => unlocked(state).find((outfit) => outfit.id === state.settings?.outfit)?.id
