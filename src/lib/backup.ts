import { getOwner } from './account'
import { dayKey } from './journey'
import { isEmptyState, parseState, type State } from './store'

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

/** Jede Person hat eigene Sicherungen. Die ersten hatten noch keine Kennung davor. */
const prefix = () => `${getOwner()?.id ?? 'gast'} `

async function ownDays(): Promise<string[]> {
  const keys = (await run('readonly', (store) => store.getAllKeys())) as string[]
  return keys.filter((key) => key.startsWith(prefix())).sort()
}

/** Nach dem Löschen des Kontos darf beim Verlassen der Seite keine neue Sicherung entstehen. */
let dropped = false

/** Löscht alle Sicherungen der offenen Person. */
export async function dropBackups(): Promise<void> {
  dropped = true
  try {
    for (const key of await ownDays()) await run('readwrite', (store) => store.delete(key))
  } catch {
    // Ohne IndexedDB gibt es nichts zu löschen.
  }
}

/** Legt den Stand von heute ab und räumt alte weg. Fehlt IndexedDB, geht es ohne. */
export async function backUp(state: State, now = new Date()): Promise<void> {
  if (dropped || isEmptyState(state)) return
  try {
    await run('readwrite', (store) => store.put(JSON.stringify(state), prefix() + dayKey(now)))
    for (const key of (await ownDays()).slice(0, -keep)) await run('readwrite', (store) => store.delete(key))
  } catch {
    // Die Sicherung ist ein zusätzliches Netz, ihr Fehlen stört das Lernen nicht.
  }
}

/** Jüngste lesbare Sicherung */
export async function lastBackup(): Promise<{ day: string; state: State } | null> {
  try {
    for (const key of (await ownDays()).reverse()) {
      try {
        return { day: key.slice(prefix().length), state: parseState((await run('readonly', (store) => store.get(key))) as string) }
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
