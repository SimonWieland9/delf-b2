import type { PlacementResult, State } from './store'

const newer = (a: string | undefined, b: string | undefined) => (a ?? '') >= (b ?? '')

function mergeById<T extends { id: string; at: string }>(local: T[], remote: T[]): T[] {
  const merged = new Map(remote.map((entry) => [entry.id, entry]))
  for (const entry of local) merged.set(entry.id, { ...merged.get(entry.id), ...entry })
  return [...merged.values()].sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id))
}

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

  const log = new Map([...remote.log, ...local.log].map((entry) => [`${entry.at} ${entry.skill}`, entry]))

  return {
    version: 1,
    cards,
    placement: placement as PlacementResult,
    errors: mergeById(local.errors, remote.errors),
    writings: mergeById(local.writings, remote.writings),
    drafts,
    draftTimes,
    log: [...log.values()].sort((a, b) => a.at.localeCompare(b.at) || a.skill.localeCompare(b.skill)),
  }
}

/** Vergleicht unabhängig von der Reihenfolge der Schlüssel, denn Postgres sortiert sie um. */
export function sameState(a: State, b: State): boolean {
  const stable = (state: State) =>
    JSON.stringify(state, (_, value: unknown) =>
      value && typeof value === 'object' && !Array.isArray(value)
        ? Object.fromEntries(Object.entries(value).sort(([x], [y]) => (x < y ? -1 : 1)))
        : value,
    )
  return stable(a) === stable(b)
}
