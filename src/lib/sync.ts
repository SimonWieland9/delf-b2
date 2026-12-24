import { t } from '../i18n'
import type { SupabaseClient } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { mergeStates, sameState } from './merge'
import { getState, onUpdate, parseState, replaceState } from './store'

const url: string = import.meta.env.VITE_SUPABASE_URL ?? ''
const publishableKey: string = import.meta.env.VITE_SUPABASE_KEY ?? ''

export type SyncStatus = 'off' | 'signed-out' | 'syncing' | 'synced' | 'failed'

let client: SupabaseClient | null = null
let status: SyncStatus = 'off'
let signedIn = false
let running = false
let again = false
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()

function setStatus(next: SyncStatus) {
  status = next
  listeners.forEach((listener) => listener())
}

export function useSync(): SyncStatus {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => status,
  )
}

async function exchange(db: SupabaseClient): Promise<void> {
  // Schreibt das andere Gerät gleichzeitig, passt die Revision nicht: neu lesen und erneut versuchen.
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data, error } = await db.from('learning_state').select('state, revision').maybeSingle()
    if (error) throw error
    if (!signedIn) return

    const remote = data ? parseState(JSON.stringify(data.state)) : null
    const merged = remote ? mergeStates(getState(), remote) : getState()
    if (!sameState(merged, getState())) replaceState(merged)
    if (remote && sameState(merged, remote)) return

    if (data) {
      const saved = await db
        .from('learning_state')
        .update({ state: merged, revision: data.revision + 1, updated_at: new Date().toISOString() })
        .eq('revision', data.revision)
        .select('revision')
      if (saved.error) throw saved.error
      if (saved.data.length > 0) return
    } else {
      const saved = await db.from('learning_state').insert({ state: merged })
      if (!saved.error) return
      if (saved.error.code !== '23505') throw saved.error
    }
  }
  throw new Error(t('Der Lernstand ändert sich gerade auf einem anderen Gerät.'))
}

export async function syncNow(): Promise<void> {
  if (!client || !signedIn) return
  clearTimeout(timer)
  if (running) {
    again = true
    return
  }
  running = true
  setStatus('syncing')
  try {
    do {
      again = false
      await exchange(client)
    } while (again && signedIn)
    if (signedIn) setStatus('synced')
  } catch {
    if (signedIn) setStatus('failed')
  } finally {
    running = false
  }
}

/** Lädt die Bibliothek erst nach dem Start, damit die Seite nicht darauf wartet. */
export async function startSync() {
  if (!url || !publishableKey) return
  const { createClient } = await import('@supabase/supabase-js')
  client = createClient(url, publishableKey)
  setStatus('signed-out')
  client.auth.onAuthStateChange((_, session) => {
    const before = signedIn
    signedIn = session !== null
    if (!signedIn) setStatus('signed-out')
    // Supabase sperrt den Client während dieses Rückrufs, deshalb erst danach abgleichen.
    else if (!before) setTimeout(() => void syncNow())
  })
  onUpdate(() => {
    clearTimeout(timer)
    timer = setTimeout(() => void syncNow(), 2000)
  })
  document.addEventListener('visibilitychange', () => void syncNow())
  addEventListener('online', () => void syncNow())
}

export async function signIn(email: string, password: string): Promise<string | null> {
  if (!client) return t('Der Abgleich ist nicht eingerichtet.')
  const { error } = await client.auth.signInWithPassword({ email, password })
  if (!error) return null
  return error.code === 'invalid_credentials' ? t('E-Mail oder Passwort stimmt nicht.') : t('Die Anmeldung ist gerade nicht möglich. Prüfe die Internetverbindung.')
}

export async function signOut() {
  await syncNow()
  await client?.auth.signOut({ scope: 'local' })
}
