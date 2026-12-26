import { useSyncExternalStore } from 'react'
import type { Avatar } from './avatar'
import type { Correction } from './correction'
import type { SpellingError } from './dictation'
import { canRechoose, type DogLook } from './dog'
import type { Purchase } from './purse'
import { examOf, goalOf, retentionFor, type Aim } from './goal'
import { trimSamples, type Sample } from './tempo'
import { newCard, Rating, revive, review, type StoredCard } from './schedule'
import type { Grade } from 'ts-fsrs'
import type { Level, Skill } from './types'

export interface ErrorEntry {
  id: string
  at: string
  source: Skill
  wrong: string
  right: string
  rule: string
  /** eigener Beispielsatz der Lernenden */
  example?: string
  /** aus dem Heft genommen */
  hidden?: true
}

export interface Writing {
  id: string
  promptId: string
  at: string
  text: string
  correction?: Correction
  /** Punkte je Kriterium, von ihr selbst oder einer anderen Person vergeben */
  self?: Record<string, number>
  revision?: string
}

/** Eigene Lernkarte aus Texten, Wendungen oder selbst erfasst */
export interface OwnWord {
  id: string
  at: string
  fr: string
  de: string
  hidden?: true
}

/**
 * Was gemacht wurde. Ohne Angabe sind es Aufgaben mit Karten. Bei «checklist»
 * und «mock» sind «correct» und «total» Prüfungspunkte.
 */
export type LogKind =
  | 'exercise'
  | 'assisted'
  | 'dictation'
  | 'mission'
  | 'speech'
  | 'talk'
  | 'checklist'
  | 'wheel'
  | 'sound'
  | 'hunt'
  | 'blitz'
  | 'order'
  | 'lesson'
  | 'text'
  | 'revision'
  | 'mock'
  | 'theory'
  | 'verbs'
  /** Werkstatt: kurze Übungen zum Schreiben und zum Sprechen */
  | 'atelier'
  | 'oral'
  /** Situation aus dem Alltag und Begegnungen beim Spaziergang */
  | 'life'
  | 'walk'
  /** Ausflug an einer Station der Reise */
  | 'outing'

export interface LogEntry {
  at: string
  skill: Skill
  correct: number
  total: number
  kind?: LogKind
  /** Kennung der Übung */
  ref?: string
  /** gesprochene Sekunden */
  seconds?: number
  /** gesprochen an einem Tag mit dem 20-Minuten-Plan, dort gilt ein kleineres Sprechziel */
  short?: true
}

export interface PlacementResult {
  self?: { confidence: Partial<Record<Skill, number>>; minutes: number; at: string }
  vocab?: { known: Record<Level, number>; falseAlarms: number; at: string }
  grammar?: { answers: { id: string; correct: boolean }[]; at: string }
  spelling?: { accuracy: number; errors: Partial<Record<SpellingError, number>>; at: string }
  reading?: { correct: Record<string, boolean[]>; at: string }
  listening?: { correct: Record<string, boolean[]>; at: string }
  writing?: { writingId: string; at: string }
  speaking?: { points: Record<string, number>; at: string }
}

/** Persönliche Angaben. Beim Abgleich gilt die zuletzt geänderte Fassung. */
export interface Settings {
  at: string
  /** Tag der mündlichen Prüfung, «JJJJ-MM-TT» */
  oral?: string
  /** auf eine Prüfung hin lernen oder einfach besser werden */
  aim?: Aim
  /** Tag der schriftlichen Prüfung, «JJJJ-MM-TT» */
  exam?: string
  /** angestrebte Punkte in der Prüfung, siehe goal.ts */
  goal?: number
  /** Zeitpunkt, seit dem Texte zur direkten Korrektur an die KI gehen dürfen. Fehlt ohne Einwilligung. */
  aiConsent?: string
  /** was Cerise trägt */
  outfit?: string
  /** Beruf in den Alltagssituationen, siehe content/life */
  job?: string
}

export interface State {
  version: 1
  cards: Record<string, StoredCard>
  placement: PlacementResult
  errors: ErrorEntry[]
  writings: Writing[]
  drafts: Record<string, string>
  /** letzte Änderung je Entwurf, für den Abgleich zwischen Geräten */
  draftTimes: Record<string, string>
  log: LogEntry[]
  own: OwnWord[]
  settings?: Settings
  /** Einkäufe, Futter und Spiele, siehe purse.ts */
  purse: Purchase[]
  /** gemessene Dauer von Übungen, siehe tempo.ts */
  tempo: Sample[]
  /** eigene Figur, solange sie eine gemacht hat */
  avatar?: Avatar
  /** Rasse und Aussehen von Cerise. Seit `fixed` lässt sich nur noch das Halstuch ändern, `again` heisst: einmal neu gewählt. */
  dog?: DogLook & { at: string; fixed?: string; again?: true }
  /** Rundgang beim ersten Mal, fehlt bis zum Beginn */
  tour?: 'begun' | 'done'
}

export const emptyState = (): State => ({
  version: 1,
  cards: {},
  placement: {},
  errors: [],
  writings: [],
  drafts: {},
  draftTimes: {},
  log: [],
  own: [],
  purse: [],
  tempo: [],
})

/** Speicherort auf diesem Gerät. Den Abgleich mit dem Server macht sync.ts. */
export interface Storage {
  load(): State | null
  save(state: State): void
}

export const stateKey = 'delf-b2'

/** Legt den unlesbaren Stand beiseite und beginnt mit einem lesbaren. */
export function restore(state: State, now = new Date()) {
  const broken = localStorage.getItem(stateKey)
  if (broken) localStorage.setItem(`${stateKey}-unlesbar-${now.toISOString().slice(0, 10)}`, broken)
  localStorage.setItem(stateKey, JSON.stringify(state))
}

export const localStorageAdapter: Storage = {
  load() {
    const raw = localStorage.getItem(stateKey)
    return raw ? parseState(raw) : null
  },
  save(state) {
    localStorage.setItem(stateKey, JSON.stringify(state))
  },
}

/** Die erste Fassung schrieb Diktate und Bewertungen ohne Art ins Protokoll. */
function withKind(entry: LogEntry): LogEntry {
  if (entry.kind) return entry
  if (entry.skill === 'spelling' && entry.total === 100) return { ...entry, kind: 'dictation' }
  if ((entry.skill === 'writing' || entry.skill === 'speaking') && entry.total === 25) return { ...entry, kind: 'checklist' }
  return entry
}

export function parseState(raw: string): State {
  const data = JSON.parse(raw) as State
  if (data.version !== 1 || typeof data.cards !== 'object') throw new Error('Unbekanntes Format')
  return {
    ...emptyState(),
    ...data,
    log: (data.log ?? []).map(withKind),
    cards: Object.fromEntries(Object.entries(data.cards).map(([id, card]) => [id, revive(card)])),
  }
}

let state = emptyState()
let storage: Storage | null = null
let saveFailed = false
const listeners = new Set<() => void>()

export function initStore(adapter: Storage) {
  state = adapter.load() ?? emptyState()
  storage = adapter
}

/** Ab jetzt schreibt diese Seite nichts mehr, weil der Speicher einer anderen Person gehört. */
export function closeStore() {
  storage = null
}

export const isEmptyState = (state: State) =>
  !state.avatar &&
  !state.dog &&
  !state.settings &&
  [state.log, state.errors, state.writings, state.own, state.purse].every((list) => list.length === 0) &&
  [state.cards, state.placement, state.drafts].every((entries) => Object.keys(entries).length === 0)

/** Übernimmt einen Stand, ohne einen neuen Abgleich auszulösen. Ohne `write` steht er schon im Speicher. */
export function replaceState(next: State, write = true) {
  state = next
  if (write) {
    try {
      storage?.save(state)
      saveFailed = false
    } catch {
      saveFailed = true
    }
  }
  listeners.forEach((listener) => listener())
}

const updateListeners = new Set<() => void>()
export const onUpdate = (listener: () => void) => void updateListeners.add(listener)

export function update(change: (current: State) => State) {
  replaceState(change(state))
  updateListeners.forEach((listener) => listener())
}

export function setDraft(promptId: string, text: string, now = new Date()) {
  update((current) => ({
    ...current,
    drafts: { ...current.drafts, [promptId]: text },
    draftTimes: { ...current.draftTimes, [promptId]: now.toISOString() },
  }))
}

export function setSettings(change: Partial<Omit<Settings, 'at'>>, now = new Date()) {
  update((current) => ({ ...current, settings: { ...current.settings, ...change, at: now.toISOString() } }))
}

/** Ändert die Figur. Beim ersten Mal entsteht sie aus `base`. */
export function setAvatar(change: Partial<Omit<Avatar, 'at'>>, base: Omit<Avatar, 'at'>, now = new Date()) {
  update((current) => ({ ...current, avatar: { ...base, ...current.avatar, ...change, at: now.toISOString() } }))
}

/** Mit `fix` legt sie den Hund fest. Danach bleibt es derselbe, nur das Halstuch wechselt noch. */
export function setDog(look: DogLook, fix = false, now = new Date()) {
  const at = now.toISOString()
  update((current) => ({
    ...current,
    dog: current.dog?.fixed ? { ...current.dog, scarf: look.scarf, at } : { ...look, at, ...(fix && { fixed: at }) },
  }))
}

/** Die einmalige Neuwahl eines schon festgelegten Hundes */
export function rechooseDog(look: DogLook, now = new Date()) {
  const at = now.toISOString()
  update((current) => (canRechoose(current) ? { ...current, dog: { ...look, at, fixed: at, again: true } } : current))
}

export function setTour(tour: 'begun' | 'done') {
  const { tour: before } = state
  if (before !== tour && before !== 'done') update((current) => ({ ...current, tour }))
}

export const getState = () => state
export const hasSaveFailed = () => saveFailed

export function useStore(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}

/** Was am Ziel hängt, wenn eine Karte ihren nächsten Termin bekommt */
const pacing = (current: State) => [retentionFor(goalOf(current)), examOf(current)] as const

export function gradeCard(id: string, grade: Grade, now = new Date()) {
  update((current) => ({
    ...current,
    cards: { ...current.cards, [id]: review(current.cards[id] ?? newCard(id, now), grade, now, ...pacing(current)) },
  }))
}

export function logResult(skill: Skill, correct: number, total: number, extra: Pick<LogEntry, 'kind' | 'ref' | 'seconds' | 'short'> = {}, now = new Date()) {
  update((current) => ({ ...current, log: [...current.log, { at: now.toISOString(), skill, correct, total, ...extra }] }))
}

export function addSample(sample: Omit<Sample, 'id' | 'at'>, now = new Date()) {
  update((current) => ({ ...current, tempo: trimSamples([{ ...sample, id: crypto.randomUUID(), at: now.toISOString() }, ...current.tempo]) }))
}

const sameSession = 10 * 60 * 1000

/** Zählt eine Karte. Karten desselben Bereichs kurz nacheinander teilen sich einen Eintrag, damit das Protokoll klein bleibt. */
export function logCard(skill: Skill, correct: boolean, now = new Date()) {
  const { log } = getState()
  const index = log.findLastIndex((entry) => !entry.kind && entry.skill === skill)
  const open = log[index]
  const fits = open && now.getTime() - new Date(open.at).getTime() < sameSession && new Date(open.at).toDateString() === now.toDateString()
  if (!fits) return logResult(skill, correct ? 1 : 0, 1, {}, now)
  const next = { ...open, correct: open.correct + (correct ? 1 : 0), total: open.total + 1 }
  update((current) => ({ ...current, log: current.log.with(index, next) }))
}

export function addErrors(entries: Omit<ErrorEntry, 'id' | 'at'>[], now = new Date()) {
  update((current) => {
    const fresh = entries
      .filter((entry) => !current.errors.some((known) => !known.hidden && known.wrong === entry.wrong && known.right === entry.right))
      .map((entry) => ({ ...entry, id: crypto.randomUUID(), at: now.toISOString() }))
    // Fehler aus Karten kommen über die Karte selbst wieder. Fehler aus eigenen Texten brauchen eine eigene.
    const cards = fresh
      .filter((entry) => entry.source === 'writing' || entry.source === 'speaking' || entry.source === 'spelling')
      .map((entry) => newCard(`e:${entry.id}`, now))
    return {
      ...current,
      errors: [...fresh, ...current.errors],
      cards: { ...current.cards, ...Object.fromEntries(cards.map((card) => [card.id, card])) },
    }
  })
}

/** Nimmt einen Fehler aus dem Heft. Er bleibt markiert gespeichert, sonst brächte ihn der Abgleich zurück. */
export function hideError(id: string) {
  update((current) => ({ ...current, errors: current.errors.map((entry) => (entry.id === id ? { ...entry, hidden: true } : entry)) }))
}

/** Die letzte Antwort war nur ein Tippfehler: Die Karte zählt als mühsam gewusst, nicht als vergessen. */
export function forgiveTypo(before: State, cardId: string, skill: Skill, now = new Date()) {
  update((current) => {
    const known = new Set(before.errors.map((entry) => entry.id))
    const index = current.log.findLastIndex((entry) => !entry.kind && entry.skill === skill)
    const entry = current.log[index]
    return {
      ...current,
      cards: { ...current.cards, [cardId]: review(before.cards[cardId] ?? newCard(cardId, now), Rating.Hard, now, ...pacing(current)) },
      errors: current.errors.map((error) => (known.has(error.id) ? error : { ...error, hidden: true })),
      log: entry ? current.log.with(index, { ...entry, correct: Math.min(entry.total, entry.correct + 1) }) : current.log,
    }
  })
}

export function addOwn(entries: { fr: string; de: string }[], now = new Date()) {
  update((current) => {
    const fresh = entries
      .filter((entry) => !current.own.some((known) => known.fr === entry.fr && !known.hidden))
      .map((entry) => ({ fr: entry.fr, de: entry.de, id: crypto.randomUUID(), at: now.toISOString() }))
    return {
      ...current,
      own: [...fresh, ...current.own],
      cards: { ...current.cards, ...Object.fromEntries(fresh.map((entry) => [`o:${entry.id}`, newCard(`o:${entry.id}`, now)])) },
    }
  })
}
