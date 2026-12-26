import type { IllnessId } from '../content/life/types'
import { sceneById } from '../content/life'
import { outingById } from '../content/outings'
import { dailyMeal, foods } from '../content/boutique'
import { daysToExam } from './goal'
import { dayKey, kilometres } from './journey'
import type { State } from './store'

/**
 * Wie es Cerise geht. Alles wird aus Futter, Spielen und Protokoll berechnet und nirgends gespeichert,
 * so stimmt es auf zwei Geräten überein. Regeln: Sie wird immer wieder gesund, auch von selbst, sie stirbt nie,
 * und nach einer Lernpause genügt ein guter Tag, damit sie wieder zufrieden ist.
 */
export type NeedId = 'futter' | 'auslauf' | 'naehe'
export type Needs = Record<NeedId, number>

const hour = 3_600_000
const day = 24 * hour
const start = 60
const floor = 15
/** Punkte je Stunde, die ein Balken sinkt. Wer sich täglich kümmert, findet sie am nächsten Tag noch zufrieden vor. */
const fading: Needs = { futter: 1.5, auslauf: 1.4, naehe: 1.2 }
const weight: Needs = { futter: 0.35, auslauf: 0.35, naehe: 0.3 }
/** Mehr Nähe bringt das Lernen an einem Tag nicht, damit die übrigen Bedürfnisse zählen. */
const studyMost = 45

export const walkGain = 55

const foodJoy = new Map([dailyMeal, ...foods].map(({ id, joy }) => [id, joy]))

interface Gain {
  time: number
  needs: Partial<Needs>
}

function gainsOf(state: State): Gain[] {
  const gains: Gain[] = []
  for (const { item, used } of state.purse) {
    if (!used) continue
    const time = new Date(used).getTime()
    const joy = foodJoy.get(item)
    if (joy) gains.push({ time, needs: { futter: joy } })
    else if (item === 'kuscheln') gains.push({ time, needs: { naehe: 15 } })
    else if (item.startsWith('spiel-')) gains.push({ time, needs: { auslauf: 15, naehe: 15 } })
  }
  const studied = new Map<string, number>()
  for (const entry of state.log) {
    const time = new Date(entry.at).getTime()
    if (entry.kind === 'walk') gains.push({ time, needs: { auslauf: walkGain } })
    if (entry.kind === 'life') gains.push({ time, needs: sceneById.get(entry.ref ?? '')?.strand === 'hund' ? { auslauf: 40, naehe: 20 } : { naehe: 10 } })
    if (entry.kind === 'outing' && outingById.get(entry.ref ?? '')?.company === 'hund') gains.push({ time, needs: { auslauf: 40, naehe: 20 } })
    const key = dayKey(entry.at)
    const before = studied.get(key) ?? 0
    const more = Math.min(studyMost - before, kilometres(entry) / 2)
    if (more <= 0) continue
    studied.set(key, before + more)
    gains.push({ time, needs: { naehe: more } })
  }
  return gains.sort((a, b) => a.time - b.time)
}

export function needsOf(state: State, now = new Date()): Needs {
  const level: Needs = { futter: start, auslauf: start, naehe: start }
  const ids = Object.keys(level) as NeedId[]
  const gains = gainsOf(state).filter(({ time }) => time <= now.getTime())
  let last = gains[0]?.time ?? now.getTime()
  const fade = (time: number) => {
    for (const id of ids) level[id] = Math.max(floor, level[id] - ((time - last) / hour) * fading[id])
    last = time
  }
  for (const { time, needs } of gains) {
    fade(time)
    for (const id of ids) level[id] = Math.min(100, level[id] + (needs[id] ?? 0))
  }
  fade(now.getTime())
  return { futter: Math.round(level.futter), auslauf: Math.round(level.auslauf), naehe: Math.round(level.naehe) }
}

// Gesundheit -----------------------------------------------------------------

/** Tage, an denen Cerise krank wird. Danach geht es alle elf Tage weiter. */
const calendar: [Date, IllnessId][] = [
  [new Date(2026, 11, 29, 6), 'ventre'],
  [new Date(2027, 0, 8, 6), 'patte'],
  [new Date(2027, 0, 19, 6), 'oreille'],
  [new Date(2027, 0, 31, 6), 'ventre'],
  [new Date(2027, 1, 10, 6), 'patte'],
  [new Date(2027, 1, 21, 6), 'oreille'],
  [new Date(2027, 2, 4, 6), 'ventre'],
]
const cycle: IllnessId[] = ['patte', 'oreille', 'ventre']

/** Was von allein kommt. In den letzten zwei Wochen vor der Prüfung bleibt sie gesund. */
function onsetsUntil(state: State, now: Date): { time: number; ill: IllnessId }[] {
  const list = calendar.map(([date, ill]) => ({ time: date.getTime(), ill }))
  for (let round = 0; ; round++) {
    const time = new Date(2027, 2, 4 + 11 * (round + 1), 6).getTime()
    if (time > now.getTime()) break
    list.push({ time, ill: cycle[round % cycle.length] })
  }
  return list.filter(({ time }) => {
    const days = daysToExam(state, new Date(time))
    return days < 0 || days > 14
  })
}
/** So lange dauert es, bis sie ohne Tierärztin gesund wird */
const healsAfter = 4 * day
const stuffed = 150
const digestion = 3 * hour

const meals = (state: State) =>
  state.purse
    .flatMap(({ item, used }) => (used && foodJoy.has(item) ? [{ time: new Date(used).getTime(), joy: foodJoy.get(item)! }] : []))
    .sort((a, b) => a.time - b.time)

const eatenBefore = (list: { time: number; joy: number }[], time: number) =>
  list.reduce((sum, meal) => sum + (meal.time <= time && time - meal.time < digestion ? meal.joy : 0), 0)

/** Noch eine Portion davon, und ihr wird schlecht. */
export const wouldOvereat = (state: State, food: string, now = new Date()) => eatenBefore(meals(state), now.getTime()) + (foodJoy.get(food) ?? 0) >= stuffed

export interface Health {
  /** krank, bis die passende Situation gespielt ist */
  ill?: IllnessId
  /** seit weniger als einem Tag behandelt */
  recovering?: IllnessId
}

export function healthOf(state: State, now = new Date()): Health {
  const time = now.getTime()
  const list = meals(state)
  const onsets = [
    ...onsetsUntil(state, now),
    ...list.filter((meal) => eatenBefore(list, meal.time) >= stuffed).map((meal) => ({ time: meal.time, ill: 'ventre' as const })),
  ].filter((onset) => onset.time <= time && time - onset.time < healsAfter)
  let recovering: IllnessId | undefined
  for (const onset of onsets.sort((a, b) => b.time - a.time)) {
    const visit = state.log.find((entry) => entry.kind === 'life' && sceneById.get(entry.ref ?? '')?.ill === onset.ill && new Date(entry.at).getTime() >= onset.time)
    if (!visit) return { ill: onset.ill }
    if (time - new Date(visit.at).getTime() < day) recovering ??= onset.ill
  }
  return { recovering }
}

// Glück ----------------------------------------------------------------------

/** Von 15 bis 100. Ist sie krank, freut sie sich über Zuwendung, ganz glücklich ist sie erst wieder gesund. */
export function happiness(state: State, now = new Date()): number {
  const needs = needsOf(state, now)
  const level = Math.round((Object.keys(weight) as NeedId[]).reduce((sum, id) => sum + needs[id] * weight[id], 0))
  return healthOf(state, now).ill ? Math.max(floor, Math.min(35, level)) : level
}

export type DogMood = 'super' | 'gut' | 'mau' | 'traurig' | 'krank'

export function dogMood(state: State, now = new Date()): DogMood {
  if (healthOf(state, now).ill) return 'krank'
  const level = happiness(state, now)
  return level >= 75 ? 'super' : level >= 50 ? 'gut' : level >= 30 ? 'mau' : 'traurig'
}

/** Haltung der Zeichnung in Ruhe */
export const poseOf = (mood: DogMood) => (mood === 'super' ? 'happy' : mood === 'krank' ? 'sick' : mood === 'traurig' ? 'sad' : 'sit') as 'happy' | 'sick' | 'sad' | 'sit'

/** Was ihr am meisten fehlt, solange etwas fehlt */
export function mostNeeded(needs: Needs): NeedId | null {
  const [id, level] = (Object.entries(needs) as [NeedId, number][]).sort((a, b) => a[1] - b[1])[0]
  return level < 50 ? id : null
}
