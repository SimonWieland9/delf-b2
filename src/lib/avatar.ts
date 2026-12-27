import { garmentById, garments, type Slot } from '../content/boutique'
import { owns } from './purse'
import type { State } from './store'

/** Die eigene Figur. Beim Abgleich gilt die zuletzt geänderte Fassung. */
export interface Avatar {
  at: string
  name: string
  skin: string
  hair: HairId
  hairColor: string
  eyes: string
  figure: FigureId
  /** Ohne Angabe ist es die weibliche Figur, die es zuerst gab. */
  body?: BodyId
  beard?: BeardId
  freckles?: boolean
  wear: Partial<Record<Slot, string>>
}

/** `child` zeichnet ein Kind: kleiner, mit grösserem Kopf. Nur für Leute, denen man begegnet. */
export type Look = Omit<Avatar, 'at' | 'name'> & { child?: boolean }

export const hairStyles = ['lang', 'wellen', 'pony', 'bob', 'kurz', 'raspel', 'locken', 'afro', 'dutt', 'zopf', 'zoepfe', 'scheitel', 'strubbel', 'tolle', 'undercut', 'kurzlocken', 'glatze'] as const
export type HairId = (typeof hairStyles)[number]

export type BodyId = 'frau' | 'mann'
export const bodies: BodyId[] = ['frau', 'mann']

export const beards = ['stoppeln', 'schnauz', 'kinnbart', 'vollbart'] as const
export type BeardId = (typeof beards)[number]

/** Alle Frisuren stehen allen offen. Zuerst kommen die, die zur gewählten Figur gezeichnet wurden. */
const forMen: HairId[] = ['scheitel', 'strubbel', 'tolle', 'undercut', 'kurzlocken', 'kurz', 'raspel', 'glatze', 'afro', 'dutt']
export const hairFor = (body: BodyId = 'frau'): HairId[] =>
  body === 'mann' ? [...forMen, ...hairStyles.filter((hair) => !forMen.includes(hair))] : [...hairStyles]

export const figures = { schmal: 0.9, mittel: 1, kraeftig: 1.13 }
export type FigureId = keyof typeof figures

export const skins = ['#fde3d0', '#f8d0b0', '#eebb92', '#d99a6c', '#b97a4f', '#95592f', '#6f3f22', '#4d2b19']
export const hairColors = ['#241a1c', '#4a2d20', '#7b4a2b', '#a86d3a', '#d9a45b', '#f0cf86', '#b8452a', '#c4123f', '#7e4bc0', '#a9a5ad']
export const eyeColors = ['#5a3825', '#8a5a2b', '#4c7d4a', '#3f7fb5', '#6d7a86']

export const startLook: Look = {
  skin: skins[1],
  hair: 'lang',
  hairColor: hairColors[2],
  eyes: eyeColors[0],
  figure: 'mittel',
  // Angezogen wird sie von Hand, bis dahin trägt sie Unterwäsche.
  wear: {},
}

const firstHair: Record<BodyId, HairId> = { frau: startLook.hair, mann: 'scheitel' }

/** Wechselt die Figur. Eine selbst gewählte Frisur bleibt, die vorgegebene wechselt mit, und der Bart fällt weg. */
export function changeBody({ hair, body = 'frau' }: Look, next: BodyId): Partial<Look> {
  return { body: next, beard: undefined, hair: hair === firstHair[body] ? firstHair[next] : hair }
}

/** Ohne Oberteil und Hose geht niemand aus dem Haus. */
const basics: Partial<Record<Slot, string>> = { oben: 'tshirt', unten: 'jean' }

const oneOf = <T,>(list: readonly T[], value: unknown, fallback: T): T => (list.includes(value as T) ? (value as T) : fallback)

/** Prüft Aussehen und Kleider, denn der Stand kann von einer anderen Fassung der Seite kommen. */
export function lookOf(state: State): Look {
  const avatar = state.avatar
  if (!avatar) return startLook
  const wear: Look['wear'] = { ...basics }
  for (const { id, slot } of garments) if (avatar.wear?.[slot] === id && owns(state, id)) wear[slot] = id
  return {
    skin: oneOf(skins, avatar.skin, startLook.skin),
    hair: oneOf(hairStyles, avatar.hair, startLook.hair),
    hairColor: oneOf(hairColors, avatar.hairColor, startLook.hairColor),
    eyes: oneOf(eyeColors, avatar.eyes, startLook.eyes),
    figure: oneOf(Object.keys(figures) as FigureId[], avatar.figure, startLook.figure),
    body: oneOf(bodies, avatar.body, 'frau'),
    beard: oneOf<BeardId | undefined>(beards, avatar.beard, undefined),
    freckles: avatar.freckles === true,
    wear,
  }
}

/** Zieht ein Stück an. Trägt sie es schon, kommt es weg. */
export function putOn(wear: Look['wear'], id: string): Look['wear'] {
  const garment = garmentById.get(id)
  if (!garment) return wear
  const { [garment.slot]: current, ...rest } = wear
  // Unter einem Kleid wäre die Hose nicht zu sehen.
  if (garment.slot === 'unten' && garmentById.get(wear.oben ?? '')?.whole) return { ...rest, unten: id, oben: basics.oben }
  if (current !== id) return { ...rest, [garment.slot]: id }
  return garment.slot in basics ? { ...rest, [garment.slot]: basics[garment.slot] } : rest
}
