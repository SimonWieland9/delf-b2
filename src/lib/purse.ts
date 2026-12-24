import { dailyMeal, foods, garmentById, garments, toys } from '../content/boutique'
import { stations } from '../content/route'
import { byDay, dayKey, dayStreaks, goalsOf, kilometres, learningDays, openStations, reached } from './journey'
import { getState, update, type LogEntry, type State } from './store'
import { outfits } from './wardrobe'

/**
 * Kirschen sind die Währung der App. Verdient werden sie nur durch Lernen, und das Guthaben steht nirgends:
 * Es ergibt sich aus Protokoll und Karten minus der Einkäufe. So passt es auch nach dem Abgleich zweier Geräte.
 */
export interface Purchase {
  /** Bei Kleidern und Spielzeug die Kennung selbst: Zweimal gekauft zählt einmal. */
  id: string
  at: string
  item: string
  price: number
  /** Zeitpunkt, zu dem Cerise es bekommen hat */
  used?: string
}

export const reward = { word: 5, day: 10, fullDay: 15, welcome: 60 }

/** Eine Kirsche je zwei Kilometer */
export const cherriesFor = (entry: LogEntry) => kilometres(entry) / 2

/** Wörter, die mindestens einmal bis ins Wiederholen gekommen sind. Vergessen nimmt nichts weg. */
export const learnedWords = (state: State) =>
  Object.entries(state.cards).filter(([id, { card }]) => /^[vo]:/.test(id) && (card.state >= 2 || card.lapses > 0)).length

export interface Income {
  practice: number
  words: number
  days: number
  /** Am dritten Lerntag in Folge drei Kirschen dazu, am zehnten zehn */
  streak: number
  welcome: number
}

export function incomeOf(state: State): Income {
  const perDay = [...byDay(state.log).values()].map((entries) => reached(goalsOf(entries)))
  return {
    practice: Math.floor(state.log.reduce((sum, entry) => sum + cherriesFor(entry), 0)),
    words: learnedWords(state) * reward.word,
    days: perDay.reduce((sum, goals) => sum + (goals > 0 ? reward.day : 0) + (goals === 3 ? reward.fullDay : 0), 0),
    streak: [...dayStreaks(state.log).values()].reduce((sum, days) => sum + days, 0),
    welcome: state.avatar ? reward.welcome : 0,
  }
}

export const earnedCherries = (state: State) => Object.values(incomeOf(state)).reduce((sum, part) => sum + part, 0)

const spent = (state: State) => state.purse.reduce((sum, entry) => sum + entry.price, 0)

/** Haben zwei Geräte ohne Netz dasselbe Guthaben ausgegeben, bleibt es bei null. */
export const balance = (state: State) => Math.max(0, earnedCherries(state) - spent(state))

export const dogItem = (outfit: string) => `cerise-${outfit}`

export const owns = (state: State, item: string) => garmentById.get(item)?.price === 0 || state.purse.some((entry) => entry.id === item)

export const stock = (state: State, food: string) => state.purse.filter((entry) => entry.item === food && !entry.used).length

/** Die Boutique eines Ortes öffnet mit seiner Station. */
export const isOpen = (state: State, station: string | undefined, now = new Date()) =>
  !station || stations.findIndex(({ mission }) => mission.id === station) < openStations(state.log, now)

/** Preis und Ort kommen aus dem Angebot, nie aus der Ansicht. */
function offer(item: string): { price: number; station?: string; once: boolean } | undefined {
  const garment = garmentById.get(item)
  if (garment) return { price: garment.price, station: garment.station, once: true }
  const food = foods.find(({ id }) => id === item)
  if (food) return { price: food.price, once: false }
  const toy = toys.find(({ id }) => id === item)
  if (toy) return { price: toy.price, once: true }
  const outfit = outfits.find(({ id, price }) => price && dogItem(id) === item)
  return outfit && { price: outfit.price!, station: outfit.station, once: true }
}

export function canBuy(state: State, item: string, now = new Date()): boolean {
  const found = offer(item)
  return !!found && isOpen(state, found.station, now) && !(found.once && owns(state, item)) && balance(state) >= found.price
}

export function buy(item: string, now = new Date()): boolean {
  if (!canBuy(getState(), item, now)) return false
  const { price, once } = offer(item)!
  const entry: Purchase = { id: once ? item : crypto.randomUUID(), at: now.toISOString(), item, price }
  update((current) => ({ ...current, purse: [entry, ...current.purse] }))
  return true
}

// Cerise ---------------------------------------------------------------------

const hour = 3_600_000
/** Unter diesen Wert fällt die Anzeige nie: Cerise wartet geduldig, sie leidet nicht. */
const floor = 15
const start = 50
/** In zwei Tagen von voll auf fast leer */
const perHour = 1.6
const studied = 15
export const playJoy = 10
const playPause = 3 * hour

const joyOf = (item: string) => (item === dailyMeal.id ? dailyMeal.joy : item.startsWith('spiel-') ? playJoy : (foods.find(({ id }) => id === item)?.joy ?? 0))

const uses = (state: State) =>
  state.purse
    .filter((entry): entry is Purchase & { used: string } => !!entry.used)
    .map((entry) => ({ item: entry.item, time: new Date(entry.used).getTime() }))
    .sort((a, b) => a.time - b.time)

/** Laune von 15 bis 100. Futter und Spiel heben sie, ein Lerntag auch, danach sinkt sie langsam. */
export function happiness(state: State, now = new Date()): number {
  const list = uses(state)
  let level = start
  let last = list[0]?.time ?? now.getTime()
  const fade = (time: number) => {
    level = Math.max(floor, level - (Math.max(0, time - last) / hour) * perHour)
    last = Math.max(last, time)
  }
  for (const { item, time } of list) {
    fade(time)
    level = Math.min(100, level + joyOf(item))
  }
  fade(now.getTime())
  return Math.round(Math.min(100, level + (learningDays(state.log).has(dayKey(now)) ? studied : 0)))
}

export type DogMood = 'super' | 'gut' | 'hunger'
export const dogMood = (level: number): DogMood => (level >= 75 ? 'super' : level >= 40 ? 'gut' : 'hunger')

const dailyId = (now: Date) => `${dailyMeal.id}-${dayKey(now)}`
export const dailyLeft = (state: State, now = new Date()) => !state.purse.some((entry) => entry.id === dailyId(now))

/** Gibt Cerise die Tagesportion oder etwas aus dem Vorrat. */
export function feed(item: string, now = new Date()): boolean {
  const state = getState()
  const used = now.toISOString()
  if (item === dailyMeal.id) {
    if (!dailyLeft(state, now)) return false
    update((current) => ({ ...current, purse: [{ id: dailyId(now), at: used, item, price: 0, used }, ...current.purse] }))
    return true
  }
  const next = state.purse.find((entry) => entry.item === item && !entry.used)
  if (!next || !foods.some(({ id }) => id === item)) return false
  update((current) => ({ ...current, purse: current.purse.map((entry) => (entry.id === next.id ? { ...entry, used } : entry)) }))
  return true
}

/** Spielen geht immer, die Laune hebt es nur alle paar Stunden. Mehr muss auch nicht gespeichert werden. */
export function play(toy: string, now = new Date()) {
  const state = getState()
  if (!owns(state, toy)) return
  if (uses(state).some(({ item, time }) => item.startsWith('spiel-') && now.getTime() - time < playPause)) return
  const at = now.toISOString()
  update((current) => ({ ...current, purse: [{ id: `spiel-${at}`, at, item: `spiel-${toy}`, price: 0, used: at }, ...current.purse] }))
}

/** Das günstigste Stück, das sie sich leisten könnte und noch nicht hat */
export const affordable = (state: State) => {
  const cherries = balance(state)
  return garments.filter((garment) => garment.price > 0 && garment.price <= cherries && !owns(state, garment.id) && isOpen(state, garment.station))
}
