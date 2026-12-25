import type { State } from './store'

/** Wie Cerise aussieht. Beim Abgleich gilt die zuletzt geänderte Fassung. */
export interface DogLook {
  breed: BreedId
  /** Nummer der Fellfarbe innerhalb der Rasse */
  coat: number
  eyes: string
  scarf: string
}

export interface Coat {
  fur: string
  /** Brust und Schnauze */
  light: string
  /** Schwanz und Schatten */
  dark: string
  /** Flecken, Brauen, Backen */
  patch: string
  ear: string
  /** Schnauze, wenn sie anders ist als die Brust */
  muzzle?: string
  /** Nase, sonst schwarz */
  nose?: string
  /** dunkles Fell: Augenlinien und Pfoten hell zeichnen */
  deep?: true
}

export interface Breed {
  id: BreedId
  fr: string
  de: string
  ears: 'schlapp' | 'lang' | 'spitz' | 'gross' | 'kipp' | 'puschel' | 'locken' | 'feder'
  tail: 'normal' | 'ring' | 'stummel' | 'busch' | 'pompon' | 'fahne'
  mark?: 'fleck' | 'maske' | 'backen' | 'blesse' | 'dreifarbig' | 'punkte' | 'brauen' | 'harlekin' | 'toller' | 'glanz'
  /** Locken oder langes Fell am Kopf */
  fluff?: 'krone' | 'rundum' | 'wuschel'
  flat?: true
  /** schmaler Kopf mit langer Schnauze */
  slim?: true
  size?: number
  coats: Coat[]
}

export type BreedId = 'croise' | 'labrador' | 'bouvier' | 'husky' | 'caniche' | 'teckel' | 'bouledogue' | 'corgi' | 'dalmatien' | 'shiba' | 'collie' | 'bichon' | 'arlequin-noir' | 'arlequin-argent' | 'toller' | 'flat'

const cream = '#fff6e4'
const white = '#ffffff'
const black = '#39343f'

export const breeds: Breed[] = [
  {
    id: 'croise',
    fr: 'le chien croisé',
    de: 'der Mischling',
    ears: 'schlapp',
    tail: 'normal',
    mark: 'fleck',
    coats: [
      { fur: '#f6dfb8', light: cream, dark: '#e7c48f', patch: '#c98046', ear: '#a9642f' },
      { fur: '#fbf6ee', light: white, dark: '#e2d8ca', patch: '#5a5360', ear: '#46404d' },
      { fur: '#b9b3bd', light: '#f1eef3', dark: '#98919e', patch: '#7a7382', ear: '#6a6372' },
      { fur: '#a8683a', light: '#f3dcc0', dark: '#8a5129', patch: '#6d3d1e', ear: '#5d3218' },
    ],
  },
  {
    id: 'labrador',
    fr: 'le labrador',
    de: 'der Labrador',
    ears: 'schlapp',
    tail: 'normal',
    coats: [
      { fur: '#f2d79f', light: '#fdf0d2', dark: '#ddb974', patch: '#ddb974', ear: '#d9b06a' },
      { fur: '#7b4a2e', light: '#a87552', dark: '#613820', patch: '#613820', ear: '#5c341d', deep: true },
      { fur: black, light: '#6b6472', dark: '#28242d', patch: '#28242d', ear: '#28242d', deep: true },
    ],
  },
  {
    id: 'bouvier',
    fr: 'le bouvier bernois',
    de: 'der Berner Sennenhund',
    ears: 'schlapp',
    tail: 'busch',
    mark: 'dreifarbig',
    coats: [{ fur: black, light: white, dark: '#28242d', patch: '#b9612c', ear: '#28242d', deep: true }],
  },
  {
    id: 'husky',
    fr: 'le husky',
    de: 'der Husky',
    ears: 'spitz',
    tail: 'ring',
    mark: 'maske',
    coats: [
      { fur: '#7f8797', light: white, dark: '#676e7e', patch: '#676e7e', ear: '#5d6474' },
      { fur: black, light: white, dark: '#28242d', patch: '#28242d', ear: '#28242d' },
      { fur: '#c2703c', light: white, dark: '#a2582a', patch: '#a2582a', ear: '#96502a' },
    ],
  },
  {
    id: 'caniche',
    fr: 'le caniche',
    de: 'der Pudel',
    ears: 'puschel',
    tail: 'pompon',
    fluff: 'krone',
    size: 0.95,
    coats: [
      { fur: '#e3a876', light: '#f8dcc0', dark: '#cf8f5a', patch: '#cf8f5a', ear: '#cf8f5a' },
      { fur: '#faf7f2', light: white, dark: '#e2dbd1', patch: '#e2dbd1', ear: '#e9e3da' },
      { fur: '#4a4450', light: '#7d7584', dark: '#37323c', patch: '#37323c', ear: '#37323c', deep: true },
      { fur: '#7d4e35', light: '#b38467', dark: '#643b26', patch: '#643b26', ear: '#643b26', deep: true },
    ],
  },
  {
    id: 'teckel',
    fr: 'le teckel',
    de: 'der Dackel',
    ears: 'lang',
    tail: 'normal',
    mark: 'brauen',
    size: 0.86,
    coats: [
      { fur: '#a4542b', light: '#d98d55', dark: '#86411f', patch: '#d98d55', ear: '#7a3a1b' },
      { fur: black, light: '#c97a3e', dark: '#28242d', patch: '#c97a3e', ear: '#28242d', deep: true },
      { fur: '#dcb06c', light: '#f6dfb2', dark: '#c0924c', patch: '#f6dfb2', ear: '#b58540' },
    ],
  },
  {
    id: 'bouledogue',
    fr: 'le bouledogue français',
    de: 'die Französische Bulldogge',
    ears: 'gross',
    tail: 'stummel',
    flat: true,
    size: 0.9,
    coats: [
      { fur: '#e2bd8c', light: '#f7e6cc', dark: '#c99f68', patch: '#5b4a48', ear: '#c99f68' },
      { fur: '#8d93a3', light: '#e6e8ee', dark: '#727888', patch: '#5b6170', ear: '#727888' },
      { fur: '#fbf6ee', light: white, dark: '#e2d8ca', patch: '#cfc4b4', ear: '#e6dccf' },
      { fur: black, light: '#f3f0f5', dark: '#28242d', patch: '#746c7c', ear: '#28242d', deep: true },
    ],
  },
  {
    id: 'corgi',
    fr: 'le corgi',
    de: 'der Corgi',
    ears: 'gross',
    tail: 'stummel',
    mark: 'blesse',
    size: 0.88,
    coats: [
      { fur: '#e59a4e', light: white, dark: '#cc7f35', patch: '#cc7f35', ear: '#d5873b' },
      { fur: black, light: white, dark: '#28242d', patch: '#c97a3e', ear: '#c97a3e', deep: true },
    ],
  },
  {
    id: 'dalmatien',
    fr: 'le dalmatien',
    de: 'der Dalmatiner',
    ears: 'schlapp',
    tail: 'normal',
    mark: 'punkte',
    coats: [
      { fur: '#fbfafc', light: white, dark: '#e4e0e8', patch: '#322d38', ear: '#322d38' },
      { fur: '#fbfafc', light: white, dark: '#e4e0e8', patch: '#80492c', ear: '#80492c' },
    ],
  },
  {
    id: 'shiba',
    fr: 'le shiba',
    de: 'der Shiba',
    ears: 'spitz',
    tail: 'ring',
    mark: 'backen',
    size: 0.94,
    coats: [
      { fur: '#dd8b45', light: '#fff4e2', dark: '#c67530', patch: '#fff4e2', ear: '#c67530' },
      { fur: '#f3e4c8', light: white, dark: '#ddc9a3', patch: white, ear: '#dcc69c' },
      { fur: black, light: '#f7dfc0', dark: '#28242d', patch: '#f7dfc0', ear: '#28242d', deep: true },
    ],
  },
  {
    id: 'collie',
    fr: 'le border collie',
    de: 'der Border Collie',
    ears: 'kipp',
    tail: 'busch',
    mark: 'blesse',
    coats: [
      { fur: black, light: white, dark: '#28242d', patch: '#28242d', ear: '#28242d', deep: true },
      { fur: '#8a4b2c', light: white, dark: '#6d3820', patch: '#6d3820', ear: '#6d3820', deep: true },
      { fur: '#8b94a8', light: white, dark: '#6d768a', patch: '#6d768a', ear: '#636c80' },
    ],
  },
  {
    id: 'bichon',
    fr: 'le bichon',
    de: 'der Bichon',
    ears: 'puschel',
    tail: 'pompon',
    fluff: 'rundum',
    size: 0.88,
    coats: [
      { fur: '#fdfbf8', light: white, dark: '#e9e3da', patch: '#e9e3da', ear: '#eee8df' },
      { fur: '#f3dfc0', light: '#fff8ea', dark: '#dfc59d', patch: '#dfc59d', ear: '#e4cca6' },
    ],
  },
  {
    id: 'arlequin-noir',
    fr: 'le caniche arlequin noir et blanc',
    de: 'der Harlekin-Pudel, schwarz-weiss',
    ears: 'locken',
    tail: 'pompon',
    mark: 'harlekin',
    fluff: 'wuschel',
    size: 0.9,
    coats: [{ fur: '#f3f1f2', light: white, dark: '#d3d0d6', patch: '#55535d', ear: '#35333b', muzzle: '#8d8a94', deep: true }],
  },
  {
    id: 'arlequin-argent',
    fr: 'le caniche arlequin argent et blanc',
    de: 'der Harlekin-Pudel, silber-weiss',
    ears: 'locken',
    tail: 'fahne',
    mark: 'harlekin',
    fluff: 'wuschel',
    size: 0.95,
    coats: [{ fur: '#faf8f6', light: white, dark: '#ebe7e6', patch: '#cbc9cf', ear: '#9b99a2', muzzle: '#f4f2f3' }],
  },
  {
    id: 'toller',
    fr: 'le retriever de la Nouvelle-Écosse',
    de: 'der Toller',
    ears: 'schlapp',
    tail: 'busch',
    mark: 'toller',
    coats: [{ fur: '#bd6430', light: white, dark: '#a04f22', patch: '#d3854d', ear: '#96481f', muzzle: '#d3854d', nose: '#e09a98' }],
  },
  {
    id: 'flat',
    fr: 'le retriever à poil plat',
    de: 'der Flat Coated Retriever',
    ears: 'feder',
    tail: 'busch',
    mark: 'glanz',
    slim: true,
    size: 1.2,
    coats: [
      { fur: '#322e39', light: '#3f3a48', dark: '#24212a', patch: '#625c70', ear: '#25222b', muzzle: '#4c4756', deep: true },
      { fur: '#5f3826', light: '#70452f', dark: '#472818', patch: '#96664a', ear: '#4a2a1a', muzzle: '#80523a', deep: true },
    ],
  },
]

export const dogEyes = ['#3a2a35', '#8f5628', '#d09032', '#4f9fdc', '#5d9a55']
export const scarves = ['#d0123f', '#1f6fd0', '#0b8a7a', '#7e4bc0', '#f0a818', '#ff7fa8', '#37324a']

export const startDog: DogLook = { breed: 'croise', coat: 0, eyes: dogEyes[0], scarf: scarves[0] }

export const breedOf = (id: BreedId) => breeds.find((breed) => breed.id === id) ?? breeds[0]

/** Prüft die Wahl, denn der Stand kann von einer anderen Fassung der Seite kommen. */
export function dogOf(state: State): DogLook {
  const { dog } = state
  if (!dog) return startDog
  const breed = breedOf(dog.breed)
  return {
    breed: breed.id,
    coat: breed.coats[dog.coat] ? dog.coat : 0,
    eyes: dogEyes.includes(dog.eyes) ? dog.eyes : startDog.eyes,
    scarf: scarves.includes(dog.scarf) ? dog.scarf : startDog.scarf,
  }
}

/** Am 26.12.2026 kamen vier Hunde dazu. Wer sich vorher festgelegt hat, darf einmal neu wählen. */
const newDogs = '2026-12-28T00:00:00.000Z'
export const canRechoose = ({ dog }: State) => !!dog?.fixed && !dog.again && dog.fixed < newDogs

/** Dunkle Augen gingen in dunklem Fell unter, deshalb bringt jede Rasse eine passende Augenfarbe mit. */
export function choose(look: DogLook, breed: BreedId, coat = 0): DogLook {
  const { deep } = breedOf(breed).coats[coat]
  // Das Blau des Huskys bleibt beim Husky.
  const own = look.breed === 'husky' && breed !== 'husky' && look.eyes === dogEyes[3] ? dogEyes[0] : look.eyes
  const eyes = breed === 'husky' && look.breed !== 'husky' ? dogEyes[3] : deep && own === dogEyes[0] ? dogEyes[1] : own
  return { ...look, breed, coat, eyes }
}
