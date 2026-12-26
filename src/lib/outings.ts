import { outings, outingsAt, type Outing } from '../content/outings'
import { stations } from '../content/route'
import { healthOf } from './cerise'
import { openStations } from './journey'
import type { LogEntry, State } from './store'

/** Ausflüge an den Stationen der Reise. Gespeichert wird nur der Eintrag im Protokoll, die Andenken ergeben sich daraus. */

export const outingDone = (log: LogEntry[], id: string) => log.find((entry) => entry.kind === 'outing' && entry.ref === id)

export const souvenirs = (log: LogEntry[]) => outings.filter(({ id }) => outingDone(log, id))

export const isOpen = (state: State, station: string) => stations.slice(0, openStations(state)).some(({ mission }) => mission.id === station)

/** Krank bleibt Cerise zu Hause. */
export const isResting = (state: State, { company }: Outing) => company === 'hund' && !!healthOf(state).ill

/** Der nächste neue Ausflug: von der jüngsten offenen Station rückwärts, denn dort ist sie gerade. */
export const nextOuting = (state: State): Outing | undefined =>
  stations
    .slice(0, openStations(state))
    .reverse()
    .flatMap(({ mission }) => outingsAt(mission.id))
    .find((outing) => !outingDone(state.log, outing.id) && !isResting(state, outing))
