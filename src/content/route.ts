import { missions } from './missions'

/** Reisekilometer, ab denen eine Station offen ist */
const thresholds = [0, 400, 1000, 1700, 2400, 3200, 4000, 4900, 5800, 6800, 7800, 8900]

/** So viele Tage vor der Prüfung öffnet sich eine Station von selbst. */
const daysBefore = (index: number) => 47 - index * 2

export const stations = missions.map((mission, index) => ({ mission, km: thresholds[index], daysBefore: daysBefore(index) }))
