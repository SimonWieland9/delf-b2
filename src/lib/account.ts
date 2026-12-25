import { mergeStates } from './merge'
import { parseState, stateKey } from './store'

/**
 * Wem der Lernstand auf diesem Gerät gehört. Immer genau einer liegt offen, die anderen liegen in der Ablage.
 * So kann sich auf demselben Gerät jemand anderes anmelden, ohne dass sich etwas vermischt.
 */
export interface Owner {
  id: string
  email: string
}

export const ownerKey = 'delf-b2-konto'
const shelfPrefix = 'delf-b2-stand:'
const shelfKey = (owner: Owner | null) => shelfPrefix + (owner?.id ?? 'gast')

/** Sprache und Beiseitegelegtes gehören zum Gerät, alles andere zur Person: Lernstand, Tagesplan, angefangene Übungen, Vorlieben. */
const isPersonal = (key: string) =>
  key.startsWith(stateKey) && key !== ownerKey && key !== 'delf-b2-sprache' && !key.startsWith(shelfPrefix) && !key.startsWith(`${stateKey}-unlesbar`)

type Items = Record<string, string>

const allKeys = () => Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index)!)
const personalItems = (): Items =>
  Object.fromEntries(
    allKeys()
      .filter(isPersonal)
      .map((key) => [key, localStorage.getItem(key)!]),
  )

let owner: Owner | null = null

/** Besitzer des Lernstands, mit dem diese Seite gestartet ist. Fehlt ohne Konto. */
export const getOwner = () => owner

const readOwner = (): Owner | null => JSON.parse(localStorage.getItem(ownerKey) ?? 'null') as Owner | null

/** Ein anderes Fenster hat inzwischen die Person gewechselt. */
export const ownerChanged = () => {
  try {
    return readOwner()?.id !== owner?.id
  } catch {
    return false
  }
}

/** Wer vor Einführung der Trennung angemeldet war, dem gehört der vorhandene Lernstand. */
function formerOwner(): Owner | null {
  const key = allKeys().find((name) => /^sb-.+-auth-token$/.test(name))
  const user = key && (JSON.parse(localStorage.getItem(key)!) as { user?: { id: string; email?: string } }).user
  return user ? { id: user.id, email: user.email ?? '' } : null
}

export function initOwner() {
  try {
    if (localStorage.getItem(ownerKey) === null) localStorage.setItem(ownerKey, JSON.stringify(formerOwner()))
    owner = readOwner()
  } catch {
    owner = null
  }
}

/** Legt eine Kopie des offenen Lernstands in die Ablage. Wirft, wenn der Speicher voll ist. */
export function shelve() {
  localStorage.setItem(shelfKey(owner), JSON.stringify(personalItems()))
}

/** Entfernt alles, was auf diesem Gerät zur offenen Person gehört. Danach muss die Seite neu laden. */
export function forgetOwner() {
  const gone = owner
  for (const key of Object.keys(personalItems())) localStorage.removeItem(key)
  changeOwner(null)
  localStorage.removeItem(shelfKey(gone))
}

/**
 * Wechselt die Person im Speicher. Danach muss die Seite neu laden.
 * Mit `carry` nimmt sie den offenen Lernstand ins neue Konto mit, sonst bleibt er in der Ablage.
 */
export function changeOwner(next: Owner | null, carry = false) {
  const current = personalItems()
  const stored = JSON.parse(localStorage.getItem(shelfKey(next)) ?? '{}') as Items
  let opened = stored
  if (carry) {
    opened = { ...stored, ...current }
    if (stored[stateKey] && current[stateKey]) opened[stateKey] = JSON.stringify(mergeStates(parseState(current[stateKey]), parseState(stored[stateKey])))
  } else shelve()
  // Zuerst der Name: Daran merken andere Fenster, dass sie nichts mehr schreiben dürfen.
  localStorage.setItem(ownerKey, JSON.stringify(next))
  for (const key of Object.keys(current)) localStorage.removeItem(key)
  localStorage.removeItem(shelfKey(next))
  for (const [key, value] of Object.entries(opened)) localStorage.setItem(key, value)
  if (carry) localStorage.removeItem(shelfKey(owner))
}
