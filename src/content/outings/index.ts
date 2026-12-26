import { northern } from './north'
import { southern } from './south'
import type { Outing } from './types'

export * from './types'

/** Zu jeder Station der Reise zwei Ausflüge: einer mit Cerise, einer allein */
export const outings: Outing[] = [...southern, ...northern]
export const outingById = new Map(outings.map((outing) => [outing.id, outing]))
export const outingsAt = (station: string) => outings.filter((outing) => outing.station === station)
