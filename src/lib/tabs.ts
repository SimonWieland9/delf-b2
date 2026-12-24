import { ownerChanged, ownerKey } from './account'
import { mergeStates, sameState } from './merge'
import { getState, parseState, replaceState, stateKey } from './store'

/** Zwei offene Fenster teilen sich den Speicher. Was das andere schreibt, kommt hier dazu, statt überschrieben zu werden. */
export function watchOtherTabs() {
  addEventListener('storage', ({ key, newValue }) => {
    // Im anderen Fenster hat sich jemand an- oder abgemeldet.
    if (key === ownerKey && ownerChanged()) return location.reload()
    if (key !== stateKey || !newValue || ownerChanged()) return
    try {
      const theirs = parseState(newValue)
      const merged = mergeStates(getState(), theirs)
      // Geschrieben wird nur, wenn dieses Fenster etwas beiträgt. Sonst schrieben sich beide endlos an.
      replaceState(merged, !sameState(merged, theirs))
    } catch {
      // Unlesbares aus dem anderen Fenster ändert hier nichts.
    }
  })
}
