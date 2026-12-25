import { createEmptyCard, fsrs, generatorParameters, Rating, type Card, type Grade } from 'ts-fsrs'

/** Prüfungstermin für alle, die keinen eigenen gewählt haben. Welcher gilt, sagt `examOf` in goal.ts. */
export const defaultExam = new Date('2027-03-20T08:00:00+01:00')

const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()

/** Kalendertage bis zu einem Termin, danach negativ */
export const daysUntil = (date: Date, now = new Date()) => Math.round((dayStart(date) - dayStart(now)) / 86_400_000)

const day = 24 * 60 * 60 * 1000

export interface StoredCard {
  id: string
  card: Card
}

export function newCard(id: string, now = new Date()): StoredCard {
  return { id, card: createEmptyCard(now) }
}

/** Vor einer Prüfung reicht kein Abstand über den Vortag hinaus. Ohne Prüfung (`exam` ist null) kommt jede Karte spätestens nach einem Jahr wieder. */
export function review(stored: StoredCard, grade: Grade, now = new Date(), retention = 0.9, exam: Date | null = defaultExam): StoredCard {
  const daysLeft = exam ? Math.floor((exam.getTime() - day - now.getTime()) / day) : 0
  const scheduler = fsrs(generatorParameters({ request_retention: retention, enable_fuzz: false, maximum_interval: Math.max(1, daysLeft > 0 ? daysLeft : 365) }))
  return { ...stored, card: scheduler.next(stored.card, now, grade).card }
}

/** Wahrscheinlichkeit, dass die Karte jetzt noch sitzt */
export const retrievability = (stored: StoredCard, now = new Date()) => fsrs().get_retrievability(stored.card, now, false)

/** Nach dem Laden aus JSON sind Daten Zeichenketten. */
export function revive(stored: StoredCard): StoredCard {
  const { due, last_review: last } = stored.card
  return { ...stored, card: { ...stored.card, due: new Date(due), last_review: last ? new Date(last) : undefined } }
}

/**
 * Wann eine Karte wieder drankommt. Wer erst nachträglich eine Prüfung wählt oder sie vorverlegt, hat Karten,
 * die erst danach fällig wären. Sie kommen eine gute Woche vor der Prüfung noch einmal.
 */
export function dueAt({ card }: StoredCard, exam: Date | null = defaultExam): number {
  const due = card.due.getTime()
  if (!exam || due < exam.getTime()) return due
  const last = exam.getTime() - 8 * day
  return card.last_review && card.last_review.getTime() < last ? last : due
}

export function dueCards(cards: StoredCard[], now = new Date(), exam: Date | null = defaultExam): StoredCard[] {
  return cards.filter((stored) => dueAt(stored, exam) <= now.getTime()).sort((a, b) => a.card.due.getTime() - b.card.due.getTime())
}

export { Rating }
