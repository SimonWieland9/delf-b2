import { encounters, jobIds, lifeScenes, sceneById, type Encounter, type JobId, type LifeScene, type Strand } from '../content/life'
import { healthOf } from './cerise'
import { fit, ownLine } from './forms'
import { dayKey } from './journey'
import type { LogEntry, State } from './store'
import type { Line } from './types'

/** Auswahl der täglichen Situation. Wie bei der Reise steht nichts davon im Lernstand, nur was gespielt wurde. */

const played = (log: LogEntry[]) => log.filter((entry) => entry.kind === 'life')

export const timesPlayed = (log: LogEntry[], id: string) => played(log).filter((entry) => entry.ref === id).length

export const jobOf = (state: State): JobId | undefined => jobIds.find((id) => id === state.settings?.job)

/** Situationen aus dem Beruf stehen auf dessen Seite, die übrigen im Alltag. */
export const isWork = (id: string) => jobIds.some((job) => job === sceneById.get(id)?.strand)

const inStrand = (strand: Strand) => lifeScenes.filter((scene) => scene.strand === strand && !scene.ill)

/** Reihum Hund, Alltag und Beruf, darin das am seltensten Gespielte. Ist Cerise krank, geht das vor. */
export function sceneOfDay(state: State, now = new Date(), skip?: string): LifeScene {
  const { ill } = healthOf(state, now)
  const visit = ill && lifeScenes.find((scene) => scene.ill === ill)
  if (visit && visit.id !== skip) return visit
  const log = played(state.log)
  const lastOf = (test: (scene: LifeScene) => boolean) => log.findLastIndex((entry) => lifeScenes.some((scene) => scene.id === entry.ref && test(scene)))
  const job = jobOf(state)
  const strands: Strand[] = ['hund', 'alltag', ...(job ? [job] : [])]
  const skipped = lifeScenes.find((scene) => scene.id === skip)?.strand
  const order = strands.sort((a, b) => Number(a === skipped) - Number(b === skipped) || lastOf((scene) => scene.strand === a) - lastOf((scene) => scene.strand === b))
  const rank = (scene: LifeScene) => [timesPlayed(log, scene.id), lastOf(({ id }) => id === scene.id)]
  return inStrand(order[0])
    .filter((scene) => scene.id !== skip)
    .sort((a, b) => rank(a)[0] - rank(b)[0] || rank(a)[1] - rank(b)[1])[0]
}

/** Der nächste Fall im Beruf: das am seltensten Gespielte, darunter das am längsten Zurückliegende */
export function jobScene(state: State, job: JobId, skip?: string): LifeScene {
  const last = (id: string) => state.log.findLastIndex((entry) => entry.kind === 'life' && entry.ref === id)
  return inStrand(job)
    .filter(({ id }) => id !== skip)
    .sort((a, b) => timesPlayed(state.log, a.id) - timesPlayed(state.log, b.id) || last(a.id) - last(b.id))[0]
}

/** Zuletzt heute gespielte Situation */
export const playedToday = (state: State, now = new Date()) => {
  const last = played(state.log).findLast((entry) => dayKey(entry.at) === dayKey(now))
  return last && lifeScenes.find((scene) => scene.id === last.ref)
}

/** Laufbahn im Beruf: Jede neue Situation bringt sie weiter. */
export function careerOf(state: State, job: JobId): { done: number; total: number } {
  const list = inStrand(job)
  return { done: list.filter((scene) => timesPlayed(state.log, scene.id) > 0).length, total: list.length }
}

/** Tagebuch, das Neueste zuerst */
export const diary = (log: LogEntry[]) =>
  played(log)
    .flatMap((entry) => {
      const scene = lifeScenes.find(({ id }) => id === entry.ref)
      return scene ? [{ at: entry.at, scene }] : []
    })
    .reverse()

export const walkLength = 3

/** Die nächsten drei Begegnungen, reihum durch alle */
export function nextWalk(log: LogEntry[]): Encounter[] {
  const from = log.filter((entry) => entry.kind === 'walk').length * walkLength
  return Array.from({ length: walkLength }, (_, index) => fit(encounters[(from + index) % encounters.length]))
}

/** So viele freie Antworten braucht es, damit die Situation zählt */
export const needed = (scene: LifeScene) => Math.max(1, Math.ceil(scene.beats.filter(({ kind }) => kind === 'say' || kind === 'write').length / 2))

/** Alles, was in einer Situation gesprochen wird, samt Beispielantworten */
export const linesOf = ({ beats, voice }: Pick<LifeScene, 'beats' | 'voice'>): Line[] =>
  beats.flatMap((beat): Line[] => {
    const partner = 'partner' in beat ? [{ voice, text: beat.partner }] : []
    if (beat.kind === 'say') return [...partner, ownLine(beat.model)]
    if (beat.kind === 'pick') return [...partner, ownLine(beat.options[0])]
    if (beat.kind === 'fork') return [...partner, ...beat.ways.map(({ reply }) => ({ voice, text: reply }))]
    return beat.kind === 'hear' ? beat.lines : []
  })

export const walkLines = (list: Encounter[]): Line[] => list.flatMap(({ voice, line, options }) => [{ voice, text: line }, ownLine(options[0])])

const hash = (text: string) => [...text].reduce((sum, letter) => (Math.imul(sum, 31) + letter.charCodeAt(0)) >>> 0, 7)

export interface Choice {
  text: string
  right: boolean
  /** falsches Französisch, nicht nur unpassend */
  faulty: boolean
}

/** Mischt immer gleich, damit nach einem Neuladen nichts springt. In den Inhalten steht die richtige Antwort zuerst. */
export function choicesOf(options: string[], seed: string): Choice[] {
  const turn = hash(seed)
  const list = options.map((option, index) => ({ text: option.replace(/^\*/, ''), right: index === 0, faulty: option.startsWith('*') }))
  const first = turn % list.length
  const rotated = [...list.slice(first), ...list.slice(0, first)]
  return (turn >> 4) % 2 ? rotated.reverse() : rotated
}
