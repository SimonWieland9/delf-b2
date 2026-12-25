import { allListening, allReading, allSpeaking, allWriting, mockExams } from '../content'
import { speakDecks } from '../content/atelier/cards'
import { gradedSets } from '../content/atelier/graded'
import { modelDebates, modelTalks } from '../content/atelier/models'
import { paragraphTasks } from '../content/atelier/paragraphs'
import { writingPlans } from '../content/atelier/plans'
import { reflexUnits } from '../content/atelier/reflexes'
import { scaffolds } from '../content/atelier/scaffold'
import { sentenceUnits } from '../content/atelier/sentences'
import { theoryBlocks } from '../content/atelier/theory'
import { grammarTopics } from '../content/grammar'
import { lessons } from '../content/lessons'
import { sceneById } from '../content/life'
import { allUnits } from './atelier'
import { missions } from '../content/missions'
import { outingById } from '../content/outings'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { theory } from '../content/theory'
import { vocabThemes } from '../content/vocab'
import { criteria } from './correction'
import { mistakeCards, weakCards } from './mastery'
import { minutesOf, newMinutes, reviewMinutes } from './duration'
import { walkLength } from './life'
import { cardsOfTopic } from './past'
import { remaining, storedPlan } from './plan'
import { dayKey, quickRounds } from './journey'
import { cherriesFor } from './purse'
import { nextOrder, perDeck, perDice, perHunt, perMistakes, perPairs, perWeak, pickCards, pickSeen, travelStops } from './rounds'
import type { LogEntry, State } from './store'

/** Was eine Übung an Kirschen bringt */
export interface Pay {
  /** Höchstens so viele, bei `fixed` genau so viele. 0 heisst: schon abgeholt. */
  cherries: number
  fixed?: boolean
  /** Heute schon gemacht, morgen zählt es wieder. */
  today?: true
  /** Dazu kommt die laut gesprochene Zeit. */
  speech?: boolean
  /** Dazu kommt jedes Wort, das neu sitzt. */
  words?: boolean
  /** Blitzrunden haben kein Ende: So viele Richtige braucht es für eine Kirsche. */
  every?: number
  /** Dazu kommt das Überarbeiten des Textes. */
  revision?: number
}

const entry = (kind: LogEntry['kind'], correct = 1, seconds?: number): LogEntry => ({ at: '', skill: 'speaking', correct, total: correct, kind, seconds })
const worth = (kind: LogEntry['kind'], correct = 1) => cherriesFor(entry(kind, correct))

/** Kirschen je Minute, die laut gesprochen wird */
export const perMinute = cherriesFor(entry('speech', 1, 60))

/** Halbe Kirschen werden abgerundet, damit nie zu viel versprochen wird. */
const upTo = (kind: LogEntry['kind'], correct: number, more: Omit<Pay, 'cherries'> = {}): Pay => ({ cherries: Math.floor(worth(kind, correct)), ...more })
const exactly = (kind: LogEntry['kind'], more: Omit<Pay, 'cherries'> = {}): Pay => ({ cherries: Math.floor(worth(kind)), fixed: true, ...more })

const find = <T extends { id: string }>(list: T[], id: string) => list.find((item) => item.id === id)
const cardPay = (ids: string[], more = 0): Pay => ({ cherries: Math.floor(ids.length * worth(undefined) + more), words: ids.some((id) => /^[vo]:/.test(id)) })

type Rule = (id: string, state: State) => Pay | undefined | false | 0

const practice: Record<string, Rule> = {
  hoeren: (id) => {
    const found = find(allListening, id)
    return (
      found &&
      upTo(
        'exercise',
        found.docs.reduce((sum, doc) => sum + doc.questions.length, 0),
      )
    )
  },
  lesen: (id) => {
    const found = find(allReading, id)
    return found && upTo('exercise', found.questions.length)
  },
  schreiben: (id) => find(allWriting, id) && upTo('text', 1, { revision: Math.floor(worth('revision')) }),
  thema: (id) => find(allSpeaking, id) && exactly('talk', { speech: true }),
  rad: () => exactly('wheel', { speech: true }),
  aussprache: (id) => {
    const unit = find(pronunciation, id)
    return unit && upTo('sound', Math.min(perPairs, unit.pairs.length * 2) + unit.sentences.length, { speech: true })
  },
  grammatik: (id, { cards, log }) => {
    const topic = find(grammarTopics, id)
    if (!topic) return
    const ids = topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`)
    // Wer das Thema schon kennt, landet direkt bei den Karten.
    const known = ids.some((card) => cards[card]) || log.some(({ kind, ref }) => kind === 'theory' && ref === id)
    return cardPay(pickCards(ids, cards), known ? 0 : worth('theory', theory[id].length))
  },
  wortschatz: (id, { cards }) => {
    const theme = find(vocabThemes, id)
    return (
      theme &&
      cardPay(
        pickCards(
          theme.items.map((item) => `v:${item.id}`),
          cards,
        ),
      )
    )
  },
  diktat: (id) => find(dictations, id) && upTo('dictation', 100),
  nochmals: (id, { cards }) => nonEmpty(pickSeen(cardsOfTopic(id), cards)),
  schwach: (_, state) => nonEmpty(weakCards(state, perWeak)),
  fehlerrunde: (_, state) => nonEmpty(mistakeCards(state, perMistakes)),
  jagd: () => upTo('hunt', perHunt * 2),
  ordnen: (_, { log }) => upTo('order', nextOrder(log).body.length),
  blitz: () => ({ cherries: 1, every: 1 / worth('blitz') }),
  formen: () => ({ cherries: 1, every: 1 / worth('verbs') }),
  wuerfel: () => upTo('verbs', perDice),
  zeitreise: () => upTo('verbs', travelStops.length),
  lektion: (id, { log }) => find(lessons, id) && (log.some(({ kind, ref }) => kind === 'lesson' && ref === id) ? { cherries: 0 } : exactly('lesson')),
  // Werkstatt
  theorie: (id) => {
    const block = find(theoryBlocks, id)
    const answers = block?.cards.reduce((sum, card) => sum + (card.kind === 'read' ? 0 : card.kind === 'sort' ? card.items.length : 1), 0)
    return block && upTo(block.skill === 'writing' ? 'atelier' : 'oral', answers!)
  },
  satz: (id) => {
    const unit = find(sentenceUnits, id)
    return unit && upTo('atelier', unit.tasks.length)
  },
  absatz: (id) => {
    const task = find(paragraphTasks, id)
    return task && upTo('atelier', task.moves.length)
  },
  urteil: (id) => {
    const set = find(gradedSets, id)
    return set && upTo('atelier', set.versions.length * criteria.length)
  },
  geruest: (id) => {
    const prompt = find(writingPlans, id) && find(allWriting, id)
    return prompt && upTo('atelier', scaffolds[prompt.type].length)
  },
  reflex: (id) => {
    const unit = find(reflexUnits, id)
    return unit && upTo('oral', unit.items.length)
  },
  sprechkarte: (id) => {
    const deck = find(speakDecks, id)
    return deck && upTo('oral', Math.min(perDeck, deck.cards.length), { speech: true })
  },
  etappen: (id) => {
    const plan = find(allSpeaking, id)?.plan
    return plan && { ...upTo('oral', plan.length), fixed: true, speech: true }
  },
  vorbild: (id) => {
    const parts =
      find(modelTalks, id)?.parts.length ??
      find(modelDebates, id)?.turns.filter((turn, index, turns) => turn.who === 'jury' && turns[index + 1]?.who === 'candidate').length
    return parts && upTo('oral', parts, { speech: true })
  },
}

const nonEmpty = (ids: string[]) => ids.length > 0 && cardPay(ids)

const mockParts: Record<string, Pay> = {
  hoeren: exactly('mock'),
  lesen: exactly('mock'),
  schreiben: upTo('text', 1, { revision: Math.floor(worth('revision')) }),
  sprechen: exactly('mock', { speech: true }),
}

/**
 * Verdienst einer Übung nach ihrer Adresse, ohne «#/». Übersichten und Seiten ohne Verdienst liefern undefined.
 * Neue Übungen brauchen hier einen Eintrag, ein Test vergleicht mit dem Protokoll.
 */
export function payFor(href: string, state: State): Pay | undefined {
  const pay = fullPay(href, state)
  return pay && pay.cherries > 0 && fetchedToday(href, state) ? { ...pay, cherries: 0, revision: undefined, today: true } : pay
}

const unitIds = new Map(allUnits.map(({ href, id }) => [href, id]))
const mockSkills: Record<string, LogEntry['skill']> = { hoeren: 'listening', lesen: 'reading', sprechen: 'speaking' }

/** Dieselbe Übung zählt nur einmal am Tag, siehe `counted` in journey.ts. */
function fetchedToday(href: string, { log }: State): boolean {
  const [page, first, second] = href.split('/')
  const today = dayKey(new Date())
  const done = (test: (entry: LogEntry) => boolean) => log.filter((entry) => test(entry) && dayKey(entry.at) === today).length
  if (page === 'reise') return done(({ kind, ref }) => kind === 'mission' && ref === first) > 0
  if (page === 'ausflug') return done(({ kind, ref }) => kind === 'outing' && ref === first) > 0
  if (page === 'leben') return done(({ kind, ref }) => kind === 'life' && ref === first) > 0
  if (page === 'pruefung') {
    const exam = second && mockExams.find(({ number }) => String(number) === first)
    if (!exam) return false
    return done(({ kind, ref, skill }) => (second === 'schreiben' ? kind === 'text' && ref === exam.writing.id : kind === 'mock' && ref === exam.id && skill === mockSkills[second])) > 0
  }
  if (first === 'blitz') return done(({ kind }) => kind === 'blitz') >= quickRounds
  if (first === 'formen') return done(({ kind, ref }) => kind === 'verbs' && ref === 'blitz') >= quickRounds
  const id = unitIds.get(href) ?? second
  // Karten bringen immer etwas, auch wenn die Theorie des Themas heute schon gelesen ist.
  return !!id && done(({ kind, ref }) => ref === id && kind !== 'speech' && kind !== 'checklist' && kind !== 'theory' && kind !== 'revision') > 0
}

function fullPay(href: string, state: State): Pay | undefined {
  const [page, first = '', second = ''] = href.split('/')
  if (page === 'ueben') return (Object.hasOwn(practice, first) && practice[first](second, state)) || undefined
  if (page === 'reise') return find(missions, first) && exactly('mission', { speech: true })
  if (page === 'ausflug') return outingById.has(first) ? exactly('outing', { speech: true }) : undefined
  if (page === 'leben') return first === 'balade' ? upTo('walk', walkLength) : sceneById.has(first) ? exactly('life', { speech: true }) : undefined
  if (page === 'pruefung' && mockExams.some(({ number }) => String(number) === first)) {
    if (second) return mockParts[second]
    return { cherries: Object.values(mockParts).reduce((sum, part) => sum + part.cherries, 0), fixed: true, speech: true }
  }
  if (page === 'heute' && (first === 'wiederholen' || first === 'neu')) {
    const step = storedPlan()?.steps.find(({ kind }) => kind === (first === 'neu' ? 'new' : 'review'))
    return (step && nonEmpty(remaining(step, state))) || undefined
  }
}

/** Dauer einer Übung in Minuten. Bei den Karten des Tages zählen nur die, die noch offen sind. */
export function minutesFor(href: string, state: State): number | undefined {
  if (href !== 'heute/wiederholen' && href !== 'heute/neu') return minutesOf(href, state)
  const step = storedPlan()?.steps.find((entry) => entry.href === href)
  if (!step) return
  const left = remaining(step, state).length
  return left ? (step.kind === 'new' ? newMinutes(left, state) : reviewMinutes(left, state)) : undefined
}

/** Höchster Verdienst je Übung in einer Gruppe, für Übersichten */
export function topPay(hrefs: string[], state: State): Pay | undefined {
  const list = hrefs.flatMap((href) => payFor(href, state) ?? [])
  const cherries = Math.max(0, ...list.map((pay) => pay.cherries))
  if (!cherries) return
  return { cherries, fixed: list.every((pay) => pay.fixed && pay.cherries === cherries), speech: list.some((pay) => pay.speech) }
}
