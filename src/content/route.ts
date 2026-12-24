import { missions } from './missions'

/** Reisekilometer, ab denen eine Station offen ist */
const thresholds = [0, 400, 1000, 1700, 2400, 3200, 4000, 4900, 5800, 6800, 7800, 8900]

/** Ab Februar öffnet sich alle zwei Tage eine Station von selbst, damit vor der Prüfung keine verschlossen bleibt. */
const opensAt = (index: number) => new Date(2027, 1, 1 + index * 2)

export const stations = missions.map((mission, index) => ({ mission, km: thresholds[index], opens: opensAt(index) }))
