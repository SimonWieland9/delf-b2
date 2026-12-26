import { allListening, allReading, allSpeaking, allWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { lessons } from '../content/lessons'
import { sceneById } from '../content/life'
import type { Beat } from '../content/life/types'
import { missions } from '../content/missions'
import { outingById } from '../content/outings'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { vocabThemes } from '../content/vocab'
import { modelTexts, phraseGroups } from '../content/writing'
import { allUnits } from './atelier'
import { countWords } from './correction'
import { isRepeat } from './forecast'
import { isSecondTalk } from './journey'
import { walkLength } from './life'
import { mistakeCards, weakCards } from './mastery'
import { cardsOfTopic } from './past'
import { nextOrder, perDice, perHunt, perMistakes, perPairs, perWeak, pickCards, pickSeen, travelStops } from './rounds'
import type { LogKind, State } from './store'
import { paceOf, paceType, type PaceType } from './tempo'
import type { Dictation, ListeningExercise, ReadingExercise } from './types'

/** Ungefähr so schnell liest sie Hörtexte vor und so schnell liest sie selbst, in Wörtern pro Minute. */
const spoken = 205
const read = 110

const sum = (list: number[]) => list.reduce((total, value) => total + value, 0)

/** Schätzung in Minuten aus dem Umfang: Textlänge, Tonlänge und Anzahl Fragen, samt Auswertung */
const listeningBase = ({ docs }: ListeningExercise) =>
  (2 * sum(docs.flatMap((doc) => doc.lines.map((line) => countWords(line.text))))) / spoken + 0.85 * sum(docs.map((doc) => doc.questions.length)) + 4.5

const readingBase = (exercise: ReadingExercise) => {
  const texts = exercise.format === 'text' ? [exercise.text] : exercise.people.map((person) => person.text)
  return sum(texts.map(countWords)) / read + 1.6 * exercise.questions.length + 4
}

const dictationBase = ({ sentences }: Dictation) => sum(sentences.map(countWords)) / 8 + 2

const beatMinutes: Record<Beat['kind'], number> = { say: 1.7, pick: 0.6, fork: 0.7, hear: 2.5, read: 2.5, write: 4 }

/** Sich an einem Ort umsehen und die drei Stellen im Bild antippen */
const lookAround = 0.8

const soundBase = ({ pairs, sentences }: (typeof pronunciation)[number]) => 0.5 + 0.3 * Math.min(perPairs, pairs.length * 2) + 0.75 * sentences.length

/** Probeprüfungen und Blitzrunden dauern immer gleich lang. */
const mockMinutes: Record<string, number> = { hoeren: 30, lesen: 60, schreiben: 60, sprechen: 50 }
const rounds: Record<string, number> = { blitz: 1, formen: 1 }

/** Bekannte Karten gehen schnell, neue brauchen gut eine halbe Minute. */
const perReview = 0.25
const perNew = 0.65
const theoryMinutes = 2

const unitById = new Map(allUnits.map((unit) => [unit.href, unit]))
const find = <T extends { id: string }>(list: T[], id: string) => list.find((entry) => entry.id === id)

const pickedCards = (ids: string[], { cards }: State) => {
  const picked = pickCards(ids, cards)
  return picked.length * (picked.some((id) => cards[id]) ? perReview : perNew)
}

const practice: Record<string, (id: string, state: State, now?: Date) => number | undefined | false> = {
  hoeren: (id) => {
    const found = find(allListening, id)
    return found && listeningBase(found)
  },
  lesen: (id) => {
    const found = find(allReading, id)
    return found && readingBase(found)
  },
  schreiben: (id) => find(allWriting, id) && 45,
  // Beim zweiten Mal stehen die Notizen schon.
  thema: (id, { log }, now) => find(allSpeaking, id) && (isSecondTalk(log, id, now) ? 15 : 25),
  diktat: (id) => {
    const found = find(dictations, id)
    return found && dictationBase(found)
  },
  aussprache: (id) => {
    const found = find(pronunciation, id)
    return found && soundBase(found)
  },
  rad: () => 8,
  jagd: () => 0.75 * perHunt,
  ordnen: (_, { log }) => 0.7 * nextOrder(log).body.length,
  wuerfel: () => 0.4 * perDice,
  zeitreise: () => 0.55 * travelStops.length,
  grammatik: (id, state) => {
    const topic = find(grammarTopics, id)
    if (!topic) return
    const ids = topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`)
    // Beim ersten Mal kommt die Theorie dazu.
    const known = ids.some((card) => state.cards[card]) || state.log.some(({ kind, ref }) => kind === 'theory' && ref === id)
    return pickedCards(ids, state) + (known ? 0 : theoryMinutes)
  },
  wortschatz: (id, state) => {
    const theme = find(vocabThemes, id)
    return (
      theme &&
      pickedCards(
        theme.items.map((item) => `v:${item.id}`),
        state,
      )
    )
  },
  nochmals: (id, { cards }) => perReview * pickSeen(cardsOfTopic(id), cards).length,
  schwach: (_, state) => perReview * weakCards(state, perWeak).length,
  fehlerrunde: (_, state) => perReview * mistakeCards(state, perMistakes).length,
  lektion: (id) => find(lessons, id)?.minutes,
  muster: (id) => find(modelTexts, id) && 5,
  wendungen: (id) => find(phraseGroups, id) && 3,
}

/** Geschätzte Dauer in Minuten, noch ohne ihr Tempo */
export function baseMinutes(href: string, state: State, now?: Date): number | undefined {
  const [page, first = '', second = ''] = href.split('/')
  if (page === 'reise') return find(missions, first) && 10
  if (page === 'ausflug') {
    const outing = outingById.get(first)
    return outing && 1 + sum(outing.stops.map(({ beats }) => lookAround + sum(beats.map(({ kind }) => beatMinutes[kind]))))
  }
  if (page === 'leben') {
    if (first === 'balade') return walkLength
    const scene = sceneById.get(first)
    return scene && 1 + sum(scene.beats.map(({ kind }) => beatMinutes[kind]))
  }
  if (page === 'pruefung') return second ? mockMinutes[second] : sum(Object.values(mockMinutes))
  if (page !== 'ueben') return
  return (Object.hasOwn(practice, first) && practice[first](second, state, now)) || rounds[first] || unitById.get(href)?.minutes
}

const atPace = (minutes: number, state: State, type?: PaceType) => Math.max(1, Math.round(minutes * (type ? paceOf(state.tempo, type) : 1)))

/** Dauer einer Übung nach ihrer Adresse, ohne «#/», in ihrem Tempo. Karten aus dem Tagesplan kennt pay.ts. */
export function minutesOf(href: string, state: State, now?: Date): number | undefined {
  const base = baseMinutes(href, state, now)
  return base ? atPace(base, state, paceType(href)) : undefined
}

export const reviewMinutes = (cards: number, state: State) => atPace(cards * perReview, state, 'karten')
export const newMinutes = (cards: number, state: State) => atPace(cards * perNew, state, 'karten')
/** So viele fällige Karten passen in diese Zeit. */
export const cardsWithin = (minutes: number, state: State) => Math.max(0, Math.floor(Math.floor(minutes) / (perReview * paceOf(state.tempo, 'karten'))))

// Messung --------------------------------------------------------------------

/** Welcher Eintrag im Protokoll eine Übung abschliesst */
const finished: Record<string, LogKind[]> = {
  hoeren: ['exercise', 'assisted'],
  lesen: ['exercise', 'assisted'],
  schreiben: ['text'],
  thema: ['talk'],
  diktat: ['dictation'],
  aussprache: ['sound'],
  rad: ['wheel'],
  jagd: ['hunt'],
  ordnen: ['order'],
  wuerfel: ['verbs'],
  zeitreise: ['verbs'],
  lektion: ['lesson'],
}
const cardPages = ['grammatik', 'wortschatz', 'nochmals', 'schwach', 'fehlerrunde']

export interface Run {
  /** Beginn der Übung */
  since: string
  /** Karten, die es zu Beginn schon gab */
  known: number
}

/**
 * Geschätzte Minuten für das, was seit `since` wirklich fertig wurde.
 * Bei Karten zählt jede beantwortete, bei allen anderen Übungen nur der Abschluss.
 */
export function finishedMinutes(href: string, state: State, { since, known }: Run): number {
  const [page, first = '', second = ''] = href.split('/')
  const entries = state.log.filter((entry) => entry.at >= since)
  if (page === 'heute' || cardPages.includes(first)) {
    const start = new Date(since).getTime()
    const cards = Object.entries(state.cards)
    const touched = cards.filter(([, { card }]) => card.last_review && new Date(card.last_review).getTime() >= start).length
    const fresh = Math.min(touched, Math.max(0, cards.length - known))
    return touched ? (touched - fresh) * perReview + fresh * perNew + (entries.some(({ kind }) => kind === 'theory') ? theoryMinutes : 0) : 0
  }
  const unit = unitById.get(href)
  const kinds: LogKind[] =
    page === 'reise' ? ['mission'] : page === 'ausflug' ? ['outing'] : page === 'leben' ? [first === 'balade' ? 'walk' : 'life'] : unit ? ['atelier', 'oral'] : (finished[first] ?? [])
  const ref = page === 'ueben' ? (unit?.id ?? second) : first === 'balade' ? '' : first
  const times = entries.filter((entry) => entry.kind && kinds.includes(entry.kind) && (!ref || entry.ref === ref)).length
  return times * (baseMinutes(href, state) ?? 0)
}

/** Wurde die Übung unter Prüfungsbedingungen gelöst? Texte zählen erst mit ungefähr der verlangten Länge, bekannte Lesetexte gar nicht. */
export function underExamRules(href: string, state: State, since: string): boolean {
  const [, first, id] = href.split('/')
  if (first === 'lesen') return state.log.some((entry) => entry.at >= since && entry.kind === 'exercise' && entry.ref === id && !isRepeat(state.log, entry))
  return first === 'schreiben' && state.writings.some((entry) => entry.at >= since && entry.promptId === id && countWords(entry.text) >= 230)
}
