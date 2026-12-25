import { modelTexts } from '../content/writing'
import type { Tense } from './conjugation'
import { countWords } from './correction'
import type { State } from './store'

/** Umfang der Runden. Übung und angezeigter Verdienst rechnen mit denselben Zahlen. */
export const perHunt = 8
export const perDice = 10
export const perDeck = 5
export const perPairs = 10
export const perWeak = 15
export const perMistakes = 12
export const travelStops: Tense[] = ['plusqueparfait', 'imparfait', 'passe', 'present', 'futur', 'conditionnel', 'subjonctif']

const seenAt = (id: string, known: State['cards']) => known[id].card.last_review?.getTime() ?? 0

/** Bekannte Karten, die am längsten nicht mehr drankamen. So geht es bei jeder Runde weiter durchs Thema. */
export const pickSeen = (ids: string[], known: State['cards']) =>
  ids
    .filter((id) => known[id])
    .sort((a, b) => seenAt(a, known) - seenAt(b, known))
    .slice(0, 10)

/** Neues zuerst, sonst alles noch einmal. Höchstens zehn aufs Mal. */
export const pickCards = (ids: string[], known: State['cards']) => {
  const fresh = ids.filter((id) => !known[id])
  return fresh.length ? fresh.slice(0, 10) : pickSeen(ids, known)
}

/** Der Mustertext, der beim Ordnen als nächster dran ist */
export function nextOrder(log: State['log']) {
  const model = modelTexts[log.filter((entry) => entry.kind === 'order').length % modelTexts.length]
  // Anrede, Betreff und Unterschrift ordnen wäre keine Übung.
  return { model, body: model.paragraphs.filter((paragraph) => countWords(paragraph.text) >= 20) }
}
