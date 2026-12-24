import { dayKey } from './journey'
import { parseState, type State } from './store'

/** Tägliche Sicherungen des Lernstands neben dem eigentlichen Speicher, falls dieser einmal unlesbar ist. */
const keep = 7

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('delf-b2-sicherung', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('tage')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open()
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = work(db.transaction('tage', mode).objectStore('tage'))
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } finally {
    db.close()
  }
}

const isEmpty = (state: State) => state.log.length === 0 && Object.keys(state.cards).length === 0 && Object.keys(state.placement).length === 0

/** Legt den Stand von heute ab und räumt alte weg. Fehlt IndexedDB, geht es ohne. */
export async function backUp(state: State, now = new Date()): Promise<void> {
  if (isEmpty(state)) return
  try {
    await run('readwrite', (store) => store.put(JSON.stringify(state), dayKey(now)))
    const days = (await run('readonly', (store) => store.getAllKeys())) as string[]
    for (const day of days.sort().slice(0, -keep)) await run('readwrite', (store) => store.delete(day))
  } catch {
    // Die Sicherung ist ein zusätzliches Netz, ihr Fehlen stört das Lernen nicht.
  }
}

/** Jüngste lesbare Sicherung */
export async function lastBackup(): Promise<{ day: string; state: State } | null> {
  try {
    const days = (await run('readonly', (store) => store.getAllKeys())) as string[]
    for (const day of days.sort().reverse()) {
      try {
        return { day, state: parseState((await run('readonly', (store) => store.get(day))) as string) }
      } catch {
        // Diese Sicherung ist unlesbar, vielleicht ist es die davor nicht.
      }
    }
  } catch {
    // Ohne IndexedDB gibt es keine Sicherung.
  }
  return null
}

/** Bittet den Browser, den Lernstand bei knappem Speicher nicht zu löschen. */
export function keepStorage() {
  void navigator.storage?.persist?.().catch(() => undefined)
}
