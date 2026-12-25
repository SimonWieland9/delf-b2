import type { Purchase } from './purse'
import { trimSamples } from './tempo'
import type { LogEntry, PlacementResult, State } from './store'

const newer = (a: string | undefined, b: string | undefined) => (a ?? '') >= (b ?? '')

function mergeById<T extends { id: string; at: string }>(local: T[], remote: T[]): T[] {
  const merged = new Map(remote.map((entry) => [entry.id, entry]))
  for (const entry of local) merged.set(entry.id, { ...merged.get(entry.id), ...entry })
  return [...merged.values()].sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id))
}

/** Dasselbe auf zwei Geräten gekauft: Es zählt der frühere Kauf, und gefüttert bleibt gefüttert. */
function mergePurse(local: Purchase[], remote: Purchase[]): Purchase[] {
  const merged = new Map(remote.map((entry) => [entry.id, entry]))
  for (const entry of local) {
    const other = merged.get(entry.id)
    if (!other) merged.set(entry.id, entry)
    else {
      const first = other.at < entry.at || (other.at === entry.at && other.price <= entry.price) ? other : entry
      const used = [entry.used, other.used].filter((time) => time !== undefined).sort()[0]
      merged.set(entry.id, used ? { ...first, used } : first)
    }
  }
  return [...merged.values()].sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id))
}

/** Ein festgelegter Hund geht vor, von zweien der neu gewählte, sonst der frühere. Das Halstuch kommt immer von der neueren Fassung. */
function mergeDog(local: State['dog'], remote: State['dog']): State['dog'] {
  if (!local || !remote) return local ?? remote
  const recent = newer(local.at, remote.at) ? local : remote
  const [first] = [local, remote].filter((dog) => dog.fixed).sort((a, b) => Number(!!b.again) - Number(!!a.again) || a.fixed!.localeCompare(b.fixed!))
  return first ? { ...first, scarf: recent.scarf, at: recent.at } : recent
}

const logKey = (entry: LogEntry) => [entry.at, entry.skill, entry.kind, entry.ref].join(' ')

/** Führt zwei Lernstände zusammen, ohne dass auf einem Gerät Gelerntes verloren geht. */
export function mergeStates(local: State, remote: State): State {
  const cards = { ...remote.cards }
  for (const [id, stored] of Object.entries(local.cards)) {
    const other = cards[id]
    if (!other || (stored.card.last_review?.getTime() ?? 0) >= (other.card.last_review?.getTime() ?? 0)) cards[id] = stored
  }

  const placement: Record<string, { at: string } | undefined> = { ...remote.placement }
  for (const [id, result] of Object.entries(local.placement)) {
    if (result && newer(result.at, placement[id]?.at)) placement[id] = result
  }

  const drafts = { ...remote.drafts }
  const draftTimes = { ...remote.draftTimes }
  for (const [id, text] of Object.entries(local.drafts)) {
    if (id in drafts && !newer(local.draftTimes[id], draftTimes[id])) continue
    drafts[id] = text
    if (local.draftTimes[id]) draftTimes[id] = local.draftTimes[id]
  }

  // Karteneinträge wachsen während einer Sitzung, deshalb zählt der grössere.
  const log = new Map(remote.log.map((entry) => [logKey(entry), entry]))
  for (const entry of local.log) if (entry.total >= (log.get(logKey(entry))?.total ?? 0)) log.set(logKey(entry), entry)

  const avatar = newer(local.avatar?.at, remote.avatar?.at) ? local.avatar : remote.avatar
  const dog = mergeDog(local.dog, remote.dog)
  const tour = remote.tour === 'done' ? remote.tour : (local.tour ?? remote.tour)
  const settings = newer(local.settings?.at, remote.settings?.at) ? local.settings : remote.settings

  return {
    // Felder, die diese Fassung der Seite noch nicht kennt, bleiben erhalten.
    ...remote,
    ...local,
    version: 1,
    cards,
    placement: placement as PlacementResult,
    errors: mergeById(local.errors, remote.errors),
    writings: mergeById(local.writings, remote.writings),
    drafts,
    draftTimes,
    log: [...log.values()].sort((a, b) => a.at.localeCompare(b.at) || logKey(a).localeCompare(logKey(b))),
    own: mergeById(local.own, remote.own),
    ...(settings && { settings }),
    // Von einem Gerät mit älterer Fassung kann das Feld fehlen.
    tempo: trimSamples(mergeById(local.tempo ?? [], remote.tempo ?? [])),
    purse: mergePurse(local.purse, remote.purse),
    ...(avatar && { avatar }),
    ...(dog && { dog }),
    ...(tour && { tour }),
  }
}

/** Vergleicht unabhängig von der Reihenfolge der Schlüssel, denn Postgres sortiert sie um. */
export function sameState(a: State, b: State): boolean {
  const stable = (state: State) =>
    JSON.stringify(state, (_, value: unknown) =>
      value && typeof value === 'object' && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).sort(([x], [y]) => (x < y ? -1 : 1))) : value,
    )
  return stable(a) === stable(b)
}
