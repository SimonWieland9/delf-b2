import { useSyncExternalStore } from 'react'
import type { Correction } from './correction'
import type { SpellingError } from './dictation'
import { newCard, revive, review, type StoredCard } from './schedule'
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
}

export interface Writing {
  id: string
  promptId: string
  at: string
  text: string
  correction?: Correction
  revision?: string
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

export interface State {
  version: 1
  cards: Record<string, StoredCard>
  placement: PlacementResult
  errors: ErrorEntry[]
  writings: Writing[]
  drafts: Record<string, string>
  /** letzte Änderung je Entwurf, für den Abgleich zwischen Geräten */
  draftTimes: Record<string, string>
  log: { at: string; skill: Skill; correct: number; total: number }[]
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
})

/** Speicherort auf diesem Gerät. Den Abgleich mit dem Server macht sync.ts. */
export interface Storage {
  load(): State | null
  save(state: State): void
}

const key = 'delf-b2'

export const localStorageAdapter: Storage = {
  load() {
    const raw = localStorage.getItem(key)
    return raw ? parseState(raw) : null
  },
  save(state) {
    localStorage.setItem(key, JSON.stringify(state))
  },
}

export function parseState(raw: string): State {
  const data = JSON.parse(raw) as State
  if (data.version !== 1 || typeof data.cards !== 'object') throw new Error('Unbekanntes Format')
  return {
    ...emptyState(),
    ...data,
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

/** Übernimmt einen Stand, ohne einen neuen Abgleich auszulösen. */
export function replaceState(next: State) {
  state = next
  try {
    storage?.save(state)
    saveFailed = false
  } catch {
    saveFailed = true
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

export function gradeCard(id: string, grade: Grade, now = new Date()) {
  update((current) => ({
    ...current,
    cards: { ...current.cards, [id]: review(current.cards[id] ?? newCard(id, now), grade, now) },
  }))
}

export function logResult(skill: Skill, correct: number, total: number, now = new Date()) {
  update((current) => ({ ...current, log: [...current.log, { at: now.toISOString(), skill, correct, total }] }))
}

export function addErrors(entries: Omit<ErrorEntry, 'id' | 'at'>[], now = new Date()) {
  update((current) => {
    const fresh = entries.filter(
      (entry) => !current.errors.some((known) => known.wrong === entry.wrong && known.right === entry.right),
    )
    return {
      ...current,
      errors: [...fresh.map((entry) => ({ ...entry, id: crypto.randomUUID(), at: now.toISOString() })), ...current.errors],
    }
  })
}
