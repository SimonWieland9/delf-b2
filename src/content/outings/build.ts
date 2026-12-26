import { fork, pick, protectAll, say, words } from '../life/build'
import type { CastId } from '../life/types'
import type { VoiceId } from '../../lib/types'
import type { Air, Company, Outing, OutingBeat, Spot, Stop } from './types'

/** Kurzschreibweise für die Ausflüge. Bei `pick` steht die richtige Antwort zuerst, ein Stern kennzeichnet falsches Französisch. */
export { words }
export const ask = pick as (...args: Parameters<typeof pick>) => OutingBeat
export const choose = fork as (...args: Parameters<typeof fork>) => OutingBeat
export const talk = say as (...args: Parameters<typeof say>) => OutingBeat

type Mark = [x: number, y: number, name: string, text: string]

export const stop = (scene: string, name: string, arrive: string, marks: [Mark, Mark, Mark], [who, cast, voice]: [string, CastId, VoiceId], beats: OutingBeat[], air?: Air): Stop => ({
  scene,
  name,
  arrive,
  air,
  spots: marks.map(([x, y, label, text]): Spot => ({ x, y, name: label, text })),
  who,
  cast,
  voice,
  beats,
})

export const outing = (station: string, company: Company, rest: Omit<Outing, 'id' | 'station' | 'company'>): Outing => protectAll({ id: `${station}-${company}`, station, company, ...rest })
