import { language, t } from '../i18n'
import type { AuthError, SupabaseClient, User } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { changeOwner, forgetOwner, getOwner, ownerChanged, shelve } from './account'
import { CorrectionError, setAsk, type Ask } from './ai'
import { dropBackups } from './backup'
import { mergeStates, sameState } from './merge'
import { buildReport } from './report'
import { closeStore, getState, isEmptyState, onUpdate, parseState, replaceState } from './store'

const url: string = import.meta.env.VITE_SUPABASE_URL ?? ''
const publishableKey: string = import.meta.env.VITE_SUPABASE_KEY ?? ''

export type SyncStatus = 'off' | 'signed-out' | 'syncing' | 'synced' | 'failed'

let client: SupabaseClient | null = null
let status: SyncStatus = 'off'
let signedIn = false
let running: Promise<void> | null = null
let again = false
/** Beim Abmelden bleibt die Anzeige stehen, bis die Seite neu lädt. */
let leaving = false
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

/** `user` steht in jeder Abfrage: Meldet sich in einem anderen Fenster jemand anderes an, lehnt der Server ab, statt zu mischen. */
async function exchange(db: SupabaseClient, user: string): Promise<void> {
  // Schreibt das andere Gerät gleichzeitig, passt die Revision nicht: neu lesen und erneut versuchen.
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data, error } = await db.from('learning_state').select('state, revision').eq('user_id', user).maybeSingle()
    if (error) throw error
    if (!signedIn || ownerChanged()) return

    const remote = data ? parseState(JSON.stringify(data.state)) : null
    const merged = remote ? mergeStates(getState(), remote) : getState()
    if (!sameState(merged, getState())) replaceState(merged)
    if (remote && sameState(merged, remote)) return

    if (data) {
      const saved = await db
        .from('learning_state')
        .update({ state: merged, revision: data.revision + 1, updated_at: new Date().toISOString() })
        .eq('user_id', user)
        .eq('revision', data.revision)
        .select('revision')
      if (saved.error) throw saved.error
      if (saved.data.length > 0) return
    } else {
      const saved = await db.from('learning_state').insert({ user_id: user, state: merged })
      if (!saved.error) return
      if (saved.error.code !== '23505') throw saved.error
    }
  }
  throw new Error(t('Der Lernstand ändert sich gerade auf einem anderen Gerät.'))
}

async function run(db: SupabaseClient, user: string) {
  setStatus('syncing')
  try {
    do {
      again = false
      await exchange(db, user)
    } while (again && signedIn)
    if (signedIn) setStatus('synced')
    void uploadReport(db, user)
  } catch {
    if (signedIn) setStatus('failed')
  }
}

/** Endet erst, wenn auch ein schon laufender Abgleich fertig ist. */
export async function syncNow(): Promise<void> {
  const user = getOwner()?.id
  if (!client || !signedIn || !user) return
  clearTimeout(timer)
  if (running) again = true
  else running = run(client, user).finally(() => (running = null))
  return running
}

// Wochenbericht --------------------------------------------------------------

/** Eintrag auf dem Server. Er allein entscheidet, ob geteilt wird, deshalb steht im Lernstand nichts davon. */
export interface Sharing {
  code: string
  seit: string
  gelesen: string | null
}
const sharingFields = 'code, seit, gelesen'
/** null: ausgeschaltet. `failed`: Der Server hat nicht geantwortet. */
let sharing: Sharing | null | 'loading' | 'failed' = 'loading'
let uploaded = 0

function setSharing(next: typeof sharing) {
  sharing = next
  listeners.forEach((listener) => listener())
}

export function useSharing() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => sharing,
  )
}

export async function loadSharing() {
  const user = getOwner()?.id
  if (!client || !signedIn || !user) return
  const { data, error } = await client.from('wochenbericht').select(sharingFields).eq('user_id', user).maybeSingle()
  if (!error) setSharing(data)
  else if (sharing === 'loading') setSharing('failed')
}

/** Bringt die geteilten Zahlen auf den neusten Stand, höchstens alle fünf Minuten und beim Verlassen der Seite. */
async function uploadReport(db: SupabaseClient, user: string) {
  if (sharing === 'loading' || sharing === 'failed') await loadSharing()
  if (!sharing || typeof sharing === 'string' || !signedIn || ownerChanged()) return
  if (document.visibilityState === 'visible' && Date.now() - uploaded < 5 * 60_000) return
  // Auf einem anderen Gerät ausgeschaltet: Dann gibt es keine Zeile mehr, und nichts wird gespeichert.
  const { data, error } = await db.from('wochenbericht').update({ zahlen: buildReport(getState()) }).eq('user_id', user).select(sharingFields)
  if (error) return
  uploaded = Date.now()
  setSharing(data[0] ?? null)
}

/** Schaltet den Wochenbericht ein oder aus. Beim Ausschalten sind Zahlen und Code sofort gelöscht. */
export async function setReportShared(on: boolean): Promise<boolean> {
  const user = getOwner()?.id
  if (!client || !signedIn || !user) return false
  const table = client.from('wochenbericht')
  const { error } = on ? await table.insert({ zahlen: buildReport(getState()) }) : await table.delete().eq('user_id', user)
  // 23505: schon auf einem anderen Gerät eingeschaltet
  if (error && error.code !== '23505') return false
  uploaded = 0
  if (!on) setSharing(null)
  else await loadSharing()
  return true
}

/** Merkt sich bis zum Klick auf die Bestätigungsmail, wer den Lernstand ohne Konto mitnimmt. Gehört zum Gerät, deshalb ohne «delf-b2» am Anfang. */
const carryKey = 'konto-uebernahme-delf-b2'
const takesAlong = (user: User) => localStorage.getItem(carryKey) === user.email?.toLowerCase()

// Links aus Mails -------------------------------------------------------------

/** Übersteht das Neuladen, wenn der Link zu einem anderen Konto wechselt. */
const recoveryKey = 'passwort-neu'
export type MailLink = 'new-password' | 'expired' | null
let mailLink: MailLink = null

function setMailLink(next: MailLink) {
  mailLink = next
  if (next === 'new-password') sessionStorage.setItem(recoveryKey, '1')
  else sessionStorage.removeItem(recoveryKey)
  listeners.forEach((listener) => listener())
}

/** Liest den Link, bevor Supabase ihn aus der Adresse entfernt. */
function readMailLink() {
  if (/^#error/.test(location.hash)) setMailLink('expired')
  else if (/[#&]type=recovery(&|$)/.test(location.hash) || sessionStorage.getItem(recoveryKey)) setMailLink('new-password')
}

export const endMailLink = () => setMailLink(null)

/** Kam die Person über einen Link aus einer Mail, der sie zum Profil führt? */
export function useMailLink(): MailLink {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => mailLink,
  )
}

/** Ab hier gehört der Speicher einer anderen Person, deshalb beginnt die Seite von vorn. */
function startOver() {
  signedIn = false
  closeStore()
  location.reload()
}

/** Lädt die Bibliothek erst nach dem Start, damit die Seite nicht darauf wartet. */
export async function startSync() {
  if (!url || !publishableKey) return
  readMailLink()
  const { createClient } = await import('@supabase/supabase-js')
  const db = createClient(url, publishableKey)
  client = db
  setStatus('signed-out')
  client.auth.onAuthStateChange((event, session) => {
    if (leaving) return
    const before = signedIn
    const user = session?.user
    signedIn = user !== undefined && user.id === getOwner()?.id
    if (signedIn !== before) setAsk(signedIn ? askServer(db) : null)
    if (event === 'INITIAL_SESSION' && mailLink) {
      if (!user) setMailLink('expired')
      location.replace('#/profil')
    }
    if (user && !signedIn) {
      // Beim Start ist das ein unterbrochener Wechsel oder der Link aus der Bestätigungsmail. Sonst regelt es signIn, auch für andere Fenster.
      if (event !== 'INITIAL_SESSION') return
      try {
        changeOwner({ id: user.id, email: user.email ?? '' }, !getOwner() && (isEmptyState(getState()) || takesAlong(user)))
        localStorage.removeItem(carryKey)
        startOver()
      } catch {
        setStatus('signed-out')
      }
    } else if (!signedIn) setStatus('signed-out')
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

function correctionProblem(code: unknown): string {
  switch (code) {
    case 'eigenes-limit':
      return t('Für heute sind deine Korrekturen aufgebraucht. Morgen geht es weiter.')
    case 'limit':
      return t('Für heute sind alle Korrekturen aufgebraucht. Morgen geht es weiter.')
    case 'warten':
      return t('Gerade ist viel los. Versuche es in einer Minute noch einmal.')
    case 'zu-lang':
      return t('Der Text ist zu lang für die direkte Korrektur.')
    default:
      return t('Die Korrektur ist gerade nicht erreichbar.')
  }
}

/** Fragt die Funktion «korrektur» bei Supabase. Sie kennt den Schlüssel der KI und zählt die Korrekturen pro Tag. */
const askServer =
  (db: SupabaseClient): Ask =>
  async (submission, signal) => {
    const { data, error } = await db.functions.invoke('korrektur', { body: { ...submission, language: language() }, signal, timeout: 90_000 })
    if (!error && typeof data?.answer === 'string') return data.answer
    throw new CorrectionError(correctionProblem(data?.problem))
  }

/** Liegt auf dem Gerät ein Lernstand ohne Konto, muss die Person sagen, ob er ihr gehört. */
export const hasGuestState = () => !getOwner() && !isEmptyState(getState())

/** `carry`: Der Lernstand ohne Konto kommt ins Konto. Sonst bleibt er für sich und ist nach dem Abmelden wieder da. */
export async function signIn(email: string, password: string, carry: boolean): Promise<string | null> {
  if (!client) return t('Der Abgleich ist nicht eingerichtet.')
  const { data, error } = await client.auth.signInWithPassword({ email, password })
  if (error) {
    if (error.code === 'invalid_credentials') return t('E-Mail oder Passwort stimmt nicht.')
    if (error.code === 'email_not_confirmed')
      return t('Bestätige zuerst deine E-Mail-Adresse. Der Link dazu steht in der Mail, die du beim Erstellen des Kontos bekommen hast.')
    return t('Die Anmeldung ist gerade nicht möglich. Prüfe die Internetverbindung.')
  }
  return open(client, data.user, carry)
}

/** Öffnet den Lernstand der eben angemeldeten Person. */
async function open(db: SupabaseClient, user: User, carry: boolean): Promise<string | null> {
  if (user.id === getOwner()?.id) return null
  try {
    changeOwner({ id: user.id, email: user.email ?? '' }, !getOwner() && (carry || isEmptyState(getState())))
    localStorage.removeItem(carryKey)
  } catch {
    await db.auth.signOut({ scope: 'local' })
    return t('Der Speicher des Browsers ist voll. Es wurde nichts verändert.')
  }
  startOver()
  return null
}

export const minPassword = 8

function signUpProblem(error: AuthError): string {
  switch (error.code) {
    case 'user_already_exists':
    case 'email_exists':
      return t('Für diese E-Mail-Adresse gibt es schon ein Konto. Melde dich damit an.')
    case 'weak_password':
      return t('Dieses Passwort ist zu einfach. Nimm ein längeres, am besten aus mehreren Wörtern.')
    case 'email_address_invalid':
    case 'validation_failed':
      return t('Diese E-Mail-Adresse ist ungültig.')
    case 'signup_disabled':
    case 'email_provider_disabled':
      return t('Neue Konten sind im Moment gesperrt.')
    case 'email_address_not_authorized':
      return t('An diese Adresse kann die Seite keine Bestätigungsmail schicken. Das Konto wurde nicht erstellt.')
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return t('Gerade wurden zu viele Konten erstellt. Versuche es in einer Stunde noch einmal.')
    default:
      return t('Das Konto konnte nicht erstellt werden. Prüfe die Internetverbindung.')
  }
}

/**
 * Erstellt ein Konto und meldet gleich an. Verlangt Supabase eine Bestätigung per Mail, ist die Antwort «confirm»:
 * Dann meldet erst der Link aus der Mail an, `carry` bleibt bis dahin gemerkt.
 */
export async function signUp(email: string, password: string, carry: boolean): Promise<{ confirm: true } | { problem: string | null }> {
  if (!client) return { problem: t('Der Abgleich ist nicht eingerichtet.') }
  const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
  if (error) return { problem: signUpProblem(error) }
  if (data.user && data.session) return { problem: await open(client, data.user, carry) }
  // Mit Bestätigung verrät Supabase ein vorhandenes Konto nur dadurch, dass die Identitäten fehlen.
  if (data.user?.identities?.length === 0) return { problem: t('Für diese E-Mail-Adresse gibt es schon ein Konto. Melde dich damit an.') }
  try {
    if (carry && hasGuestState()) localStorage.setItem(carryKey, email.toLowerCase())
    else localStorage.removeItem(carryKey)
  } catch {
    // Ohne Speicher bleibt der Lernstand ohne Konto einfach für sich.
  }
  return { confirm: true }
}

/** Schickt einen Link, mit dem man ein neues Passwort setzt. Ob es zur Adresse ein Konto gibt, verrät die Antwort nicht. */
export async function requestPassword(email: string): Promise<string | null> {
  if (!client) return t('Der Abgleich ist nicht eingerichtet.')
  const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })
  switch (error?.code) {
    case undefined:
      return error ? t('Das hat nicht geklappt. Prüfe die Internetverbindung.') : null
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return t('Gerade wurden zu viele Mails verschickt. Versuche es in einer Stunde noch einmal.')
    case 'email_address_invalid':
    case 'validation_failed':
      return t('Diese E-Mail-Adresse ist ungültig.')
    default:
      return t('Die Seite kann dir gerade keine Mail schicken. Melde dich bei der Person, von der du den Link zur Seite hast.')
  }
}

export async function changePassword(password: string): Promise<string | null> {
  if (!client) return t('Der Abgleich ist nicht eingerichtet.')
  const { error } = await client.auth.updateUser({ password })
  switch (error?.code) {
    case undefined:
      if (error) return t('Das hat nicht geklappt. Prüfe die Internetverbindung.')
      endMailLink()
      return null
    case 'same_password':
      return t('Das ist schon dein Passwort. Nimm ein anderes.')
    case 'weak_password':
      return t('Dieses Passwort ist zu einfach. Nimm ein längeres, am besten aus mehreren Wörtern.')
    default:
      return t('Das Passwort konnte nicht geändert werden. Melde dich ab und wieder an und versuche es noch einmal.')
  }
}

/** Alles, was der Server über die angemeldete Person weiss, als lesbares JSON. */
export async function myData(): Promise<string | null> {
  if (!client || !signedIn) return null
  await syncNow()
  const { data, error } = await client.rpc('meine_daten')
  return error || !data ? null : JSON.stringify(data, null, 2)
}

/** Löscht das Konto auf dem Server und alles, was auf diesem Gerät dazugehört. */
export async function deleteAccount(): Promise<string | null> {
  if (!client || !signedIn) return t('Der Abgleich ist nicht eingerichtet.')
  clearTimeout(timer)
  await running
  const { error } = await client.rpc('konto_loeschen')
  if (error) return t('Das Konto konnte nicht gelöscht werden. Es wurde nichts verändert.')
  leaving = true
  signedIn = false
  closeStore()
  await dropBackups()
  await Promise.race([client.auth.signOut({ scope: 'local' }), new Promise((resolve) => setTimeout(resolve, 3000))]).catch(() => undefined)
  forgetOwner()
  startOver()
  return null
}

/**
 * Meldet ab und legt den Lernstand weg. Liefert «unsynced», wenn etwas noch nicht hochgeladen ist.
 * Mit `force` geht es trotzdem, der Rest wird bei der nächsten Anmeldung auf diesem Gerät abgeglichen.
 */
export async function signOut(force = false): Promise<'unsynced' | 'full' | null> {
  if (!client) return null
  if (!force) {
    await syncNow()
    if (status !== 'synced') return 'unsynced'
  }
  try {
    shelve()
  } catch {
    return 'full'
  }
  leaving = true
  signedIn = false
  // Das Gerät ist sofort abgemeldet, nur die Meldung an den Server kann ohne Netz hängen.
  await Promise.race([client.auth.signOut({ scope: 'local' }), new Promise((resolve) => setTimeout(resolve, 3000))]).catch(() => undefined)
  changeOwner(null)
  startOver()
  return null
}
