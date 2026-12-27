import { useSyncExternalStore } from 'react'

const read = () => location.hash.replace(/^#\/?/, '') || 'heute'

export function useRoute(): string[] {
  const hash = useSyncExternalStore((listener) => {
    addEventListener('hashchange', listener)
    return () => removeEventListener('hashchange', listener)
  }, read)
  return hash.split('/').map(decodeURIComponent)
}

export const go = (path: string) => {
  location.hash = `#/${path}`
}

// Neustart ------------------------------------------------------------------

let runs = 0
const runListeners = new Set<() => void>()

/** Beginnt die offene Übung von vorn. */
export function restart() {
  runs++
  runListeners.forEach((listener) => listener())
}

export const useRuns = () =>
  useSyncExternalStore(
    (listener) => {
      runListeners.add(listener)
      return () => runListeners.delete(listener)
    },
    () => runs,
  )

// Herkunft ------------------------------------------------------------------
// Eine Übung lässt sich vom Tagesplan, aus einer Liste oder vom Prüfungsstoff aus öffnen. Zurück geht es dorthin.

let current = ''
let inExercise = false
let from: string | null = null
const positions = new Map<string, number>()

/** Meldet die gezeigte Seite. Von Übung zu Übung bleibt die Herkunft dieselbe. */
export function enter(path: string, exercise: boolean) {
  if (path === current) return
  if (current) positions.set(current, scrollY)
  // Aus einer Übung zurück in die Liste: Sie steht wieder dort, wo sie verlassen wurde.
  if (!(inExercise && !exercise && path === from)) positions.delete(path)
  from = !exercise ? null : inExercise ? from : current || null
  current = path
  inExercise = exercise
}

/** Seite, von der aus die laufende Übung geöffnet wurde. Fehlt nach einem Neuladen. */
export const origin = () => from

/** Der Tagesplan steht oben, dort beginnt die Seite immer am Anfang. */
export const positionOf = (path: string) => (path === 'heute' ? 0 : (positions.get(path) ?? 0))

// Bereiche ------------------------------------------------------------------

const experience = ['erleben', 'leben', 'beruf', 'reise', 'ausflug', 'zimmer']
const examTopics = ['programm', 'stoff', 'woerter', 'lektionen', 'lektion']

/** Menüpunkt, zu dem eine Seite gehört. Profil, Einstufung und Rundgang gehören zu keinem. */
export function areaOf([page, first = '']: string[]): string {
  if (experience.includes(page)) return 'erleben'
  if (page === 'ueben' && examTopics.includes(first)) return 'pruefung'
  return page
}
