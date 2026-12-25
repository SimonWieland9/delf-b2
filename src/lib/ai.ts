/**
 * Direkte Korrektur eines Textes. `sync.ts` setzt sie, solange jemand angemeldet ist.
 * Sonst zeigt die Oberfläche den Weg über Kopieren und Einfügen in der Claude-App.
 */
import { useSyncExternalStore } from 'react'

export interface Submission {
  task: string
  text: string
}

/** Wirft `CorrectionError` mit einer Meldung, die man so anzeigen kann. */
export type Ask = (submission: Submission, signal: AbortSignal) => Promise<string>

export class CorrectionError extends Error {}

let ask: Ask | null = null
const listeners = new Set<() => void>()

export const setAsk = (value: Ask | null) => {
  ask = value
  listeners.forEach((listener) => listener())
}

export const useAsk = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => ask,
  )
