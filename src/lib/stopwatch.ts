import { ownerChanged } from './account'
import { finishedMinutes, underExamRules, type Run } from './duration'
import { addSample, getState, onUpdate } from './store'
import { isPlausible, paceType } from './tempo'
import { writeLocal } from './use'

/**
 * Misst unsichtbar, wie lange eine Übung dauert. Pausen und Zeit im Hintergrund zählen nicht.
 * Angefangenes bleibt liegen, damit es nach einer Unterbrechung am selben Ort weiterläuft.
 */

const key = 'delf-b2-uhr'
const minute = 60_000
const oldest = 14 * 24 * 60 * minute

interface Watch extends Run {
  /** aktive Zeit in Millisekunden */
  ms: number
  /** aktive Zeit bis zum Abgeben, falls unter Prüfungsbedingungen */
  exam?: number
}

/** So lange kann sie lesen, zuhören oder frei sprechen, ohne etwas zu berühren. */
const stillness: Partial<Record<string, number>> = { hoeren: 4, lesen: 4, schreiben: 4, theorie: 4, thema: 10, sprechen: 10 }
/** Was von einer längeren Pause zählt */
const beforePause = 0.5 * minute

let href = ''
let watch: Watch | null = null
let last = 0
let saved = 0

function stored(): Record<string, Watch> {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, Watch> | null) ?? {}
  } catch {
    return {}
  }
}

function save(watches: Record<string, Watch>) {
  if (!ownerChanged()) writeLocal(key, JSON.stringify(watches))
}

const tenths = (value: number) => Math.round(value * 10) / 10

/** Zählt die Zeit seit der letzten Regung dazu. */
function settle(now: number) {
  if (!watch || !last) return
  const gap = now - last
  watch.ms += gap <= (stillness[paceType(href)!] ?? 2) * minute ? gap : beforePause
  last = now
}

/** Hält fest, was fertig ist, und gibt den Rest zurück. */
function collect(watches: Record<string, Watch>, now: number): Record<string, Watch> {
  const open: Record<string, Watch> = {}
  for (const [path, entry] of Object.entries(watches)) {
    const type = paceType(path)
    const base = type ? finishedMinutes(path, getState(), entry) : 0
    const took = entry.ms / minute
    if (type && base) {
      const sample = { type, base: tenths(base), took: tenths(took), ...(entry.exam && { exam: tenths(entry.exam / minute) }) }
      if (isPlausible(sample)) addSample(sample, new Date(now))
    } else if (type && now - new Date(entry.since).getTime() < oldest) open[path] = entry
  }
  return open
}

/** Eine andere Seite ist offen. */
export function openPage(path: string, now = Date.now()) {
  settle(now)
  const watches = stored()
  if (watch) watches[href] = watch
  const open = collect(watches, now)
  href = path
  watch = paceType(path) ? (open[path] ?? { since: new Date(now).toISOString(), known: Object.keys(getState().cards).length, ms: 0 }) : null
  last = document.visibilityState === 'visible' ? now : 0
  if (watch) open[path] = watch
  save(open)
}

function keep(now: number) {
  saved = now
  if (watch) save({ ...stored(), [href]: watch })
}

function active() {
  const now = Date.now()
  // Viele Regungen pro Sekunde ändern nichts am Ergebnis.
  if (!watch || now - last < 1000) return
  settle(now)
  if (now - saved > 10_000) keep(now)
}

/** Merkt sich die Zeit beim Abgeben. Das Durchsehen danach gehört nicht zur Prüfungszeit. */
function noteSubmission() {
  if (!watch || watch.exam || !/^ueben\/(lesen|schreiben)\//.test(href) || !underExamRules(href, getState(), watch.since)) return
  settle(Date.now())
  watch.exam = watch.ms
}

export function startStopwatch() {
  onUpdate(noteSubmission)
  for (const event of ['pointerdown', 'pointermove', 'keydown', 'input', 'scroll'] as const) addEventListener(event, active, { passive: true, capture: true })
  document.addEventListener('visibilitychange', () => {
    const now = Date.now()
    if (document.visibilityState === 'visible') last = now
    else {
      settle(now)
      last = 0
      keep(now)
    }
  })
}
