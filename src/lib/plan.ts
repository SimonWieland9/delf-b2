import { allUnits, dailySpeaking, dailyWriting, timesDone, type Unit } from './atelier'
import { trainingListening, trainingReading, trainingSpeaking, trainingWriting, mockExams } from '../content'
import { allGrammarItems, grammarTopics } from '../content/grammar'
import { pronunciation } from '../content/pronunciation'
import { stations } from '../content/route'
import { dictations } from '../content/texts'
import { allVocab, vocabThemes } from '../content/vocab'
import { t, tc, type Text } from '../i18n'
import { sceneById } from '../content/life'
import { cardsWithin, minutesOf, newMinutes, reviewMinutes } from './duration'
import { forecastPart, nearMinimum, type Part } from './forecast'
import { ambitionOf, examOf, goalOf } from './goal'
import { dayKey, missionDone, openStations, talkToRepeat, weekDays } from './journey'
import { isWork, sceneOfDay } from './life'
import { buildProfile, scale, topicsByNeed } from './profile'
import { recentAccuracy } from './mastery'
import { daysUntil, defaultExam, dueAt, dueCards } from './schedule'
import type { LogEntry, State } from './store'
import { writeLocal } from './use'
import type { ListeningExercise, ReadingExercise } from './types'

export type Budget = 20 | 45 | 90

export type ExamKind = 'listening' | 'reading' | 'writing' | 'talk' | 'dictation'

export interface Step {
  kind: 'review' | 'new' | ExamKind | 'mission' | 'sound' | 'wheel' | 'hunt' | 'atelier' | 'oral' | 'life'
  minutes: number
  href: string
  /** Kennung der Übung, bei Karten leer */
  ref?: string
  cardIds?: string[]
  topic?: string | null
  /** Vortrag, den sie vor Kurzem zum ersten Mal gehalten hat */
  again?: true
  /** Zugabe: passt nicht mehr in die gewählte Zeit und zählt nicht zum Tagespensum */
  extra?: boolean
}

/** Überschrift eines Schritts in der Sprache der Oberfläche */
export function stepTitle({ kind, ref, topic, cardIds, again }: Step): string {
  const titleIn = (list: { id: string; title: string }[]) => tc(list.find((entry) => entry.id === ref)?.title ?? '')
  switch (kind) {
    case 'review':
      return t('Wiederholen: {n} Karte | Wiederholen: {n} Karten', { n: cardIds?.length ?? 0 })
    case 'new':
      return t('Neu: {title}', { title: tc(grammarTopics.find((entry) => entry.id === topic)?.title ?? 'Wortschatz') })
    case 'listening':
      return t('Hören: {title}', { title: titleIn(trainingListening) })
    case 'reading':
      return t('Lesen: {title}', { title: titleIn(trainingReading) })
    case 'writing':
      return t('Schreiben: {title}', { title: titleIn(trainingWriting) })
    case 'talk':
      return t(again ? 'Vortrag zum zweiten Mal: {title}' : 'Vortrag und Debatte: {title}', { title: titleIn(trainingSpeaking) })
    case 'dictation':
      return t('Diktat: {title}', { title: titleIn(dictations) })
    case 'mission':
      return t('Reise nach {city}', { city: stations.find((station) => station.mission.id === ref)?.mission.city ?? '' })
    case 'life':
      return t(isWork(ref ?? '') ? 'Im Beruf: {title}' : 'Alltag: {title}', { title: sceneById.get(ref ?? '')?.title ?? '' })
    case 'atelier':
      return t('Schreibwerkstatt: {title}', { title: titleIn(allUnits) })
    case 'oral':
      return t('Sprechwerkstatt: {title}', { title: titleIn(allUnits) })
    case 'hunt':
      return t('Fehlerjagd: Finde das falsche Wort')
    case 'sound':
      return t('Aussprache und Nachsprechen')
    case 'wheel':
      return t('Sprechrad: dreimal erzählen, jedes Mal flüssiger')
  }
}

// Lernweg --------------------------------------------------------------------

export interface Phase {
  id: 'basis' | 'training' | 'exam' | 'free'
  title: Text
  text: Text
  from: Date
  /** fehlt ohne Prüfung: Die Phase läuft weiter. */
  until?: Date
  /** Einheiten pro Woche bei einem mittleren Ziel, siehe `weeklyFor` */
  weekly: Record<ExamKind, number>
}

const midnight = (date: Date, days = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

/** Beginn des Lernwegs. Für den gemeinsamen Termin steht er fest, sonst zählt der erste Lerntag. */
const startOf = ({ log }: State, exam: Date | null, now: Date) =>
  isDefaultDay(exam) ? new Date(2026, 11, 24) : midnight(log.length ? new Date(log[0].at) : now)
const isDefaultDay = (exam: Date | null) => !!exam && dayKey(exam) === dayKey(defaultExam)

/** Der Weg bis zur Prüfung, aufgeteilt nach der Zeit, die bleibt. Unter sechs Wochen beginnt er gleich mit dem Training. */
export function phasesOf(state: State, now = new Date()): Phase[] {
  const exam = examOf(state)
  const start = startOf(state, exam, now)
  if (!exam)
    return [
      {
        id: 'free',
        title: 'Von allem etwas',
        text: 'Lesen, hören, schreiben und sprechen im Wechsel, dazu neue Wörter und Grammatik. Was dir schwerfällt, kommt öfter dran.',
        from: start,
        weekly: { listening: 2, reading: 2, writing: 1, talk: 2, dictation: 1 },
      },
    ]
  const span = Math.max(1, daysUntil(exam, start))
  const training = midnight(start, span < 42 ? 0 : Math.round((span * 25) / 86))
  const last = midnight(exam, -Math.min(26, Math.round((span * 26) / 86)))
  const phases: Phase[] = [
    {
      id: 'basis',
      title: 'Grundlagen festigen',
      text: 'Lücken in Grammatik und Wortschatz schliessen, jeden Teil der Prüfung kennenlernen, jeden Tag laut sprechen.',
      from: start,
      until: training,
      weekly: { listening: 2, reading: 2, writing: 1, talk: 1, dictation: 1 },
    },
    {
      id: 'training',
      title: 'Prüfungsteile trainieren',
      text: 'Jede Woche ganze Texte und Vorträge. Schwache Teile kommen öfter dran.',
      from: training,
      until: last,
      weekly: { listening: 3, reading: 2, writing: 2, talk: 2, dictation: 1 },
    },
    {
      id: 'exam',
      title: 'Unter Prüfungsbedingungen',
      text: 'Alles mit Uhr und ohne Hilfe. In der letzten Woche nur noch wiederholen und sprechen.',
      from: last,
      until: midnight(exam),
      weekly: { listening: 2, reading: 2, writing: 2, talk: 2, dictation: 1 },
    },
  ]
  return phases.filter((phase) => phase.id === 'exam' || phase.from < phase.until!)
}

export function currentPhase(state: State, now = new Date()): Phase {
  const phases = phasesOf(state, now)
  return phases.find((phase) => !phase.until || now < phase.until) ?? phases[phases.length - 1]
}

/** Wochenpensum nach dem Ziel: Hohe Ziele entscheiden sich beim Schreiben und Sprechen, zum Bestehen genügt weniger davon. */
export function weeklyFor({ id, weekly }: Phase, goal: number): Record<ExamKind, number> {
  if (id === 'free') return weekly
  const ambition = ambitionOf(goal)
  if (ambition === 'top') return { ...weekly, writing: weekly.writing + 1, talk: weekly.talk + 1 }
  if (ambition === 'pass') return { ...weekly, listening: Math.min(2, weekly.listening), writing: 1, talk: 1 }
  return weekly
}

/** So viele Tage vor der Prüfung ist Zeit für eine Probeprüfung. 13 Tage vorher kommt das offizielle Muster zum Ausdrucken dazu. */
const mockDays = [76, 62, 48, 34, 20, 6]
export const officialMock = (exam: Date) => midnight(exam, -13)

export interface PlannedMock {
  id: string
  date: Date
  /** so viele Punkte liegt der Richtwert noch unter dem Ziel */
  below?: number
}

/** Probeprüfungen, für die bis zum Termin Zeit bleibt. Die erste ist eine Standortbestimmung ohne Richtwert. Ohne Prüfung ist keine geplant. */
export function mocksOf(state: State, now = new Date()): PlannedMock[] {
  const exam = examOf(state)
  if (!exam) return []
  const start = startOf(state, exam, now)
  return mockDays
    .map((days) => midnight(exam, -days))
    .filter((date) => date >= start)
    .map((date, index, dates) => ({ id: mockExams[index].id, date, ...((index > 0 || dates.length === 1) && { below: 5 * (dates.length - 1 - index) }) }))
}

/** Richtwert einer Probeprüfung auf dem Weg zum Ziel */
export const mockTarget = ({ below }: { below?: number }, goal: number) => (below === undefined ? undefined : Math.max(40, goal - below))

// Karten ---------------------------------------------------------------------

const limits: Record<Budget, { review: number; grammar: number; vocab: number }> = {
  20: { review: 25, grammar: 3, vocab: 4 },
  45: { review: 40, grammar: 5, vocab: 6 },
  90: { review: 60, grammar: 8, vocab: 10 },
}

/** Entfernte eigene Karten und Fehler bleiben im Lernstand, werden aber nicht mehr abgefragt. */
const isHidden = (cardId: string, state: State) =>
  /^[oe]:/.test(cardId) && (cardId.startsWith('o:') ? state.own : state.errors).some((entry) => entry.hidden && entry.id === cardId.slice(2))

/** In der letzten Woche kommt nichts Neues mehr dazu, es wird nur noch gefestigt. */
const lastNewDay = (exam: Date | null) => exam && midnight(exam, -7)

/** Karten der Themen, die bis zur Prüfung drankommen sollen. Der Rest ist Zugabe und treibt das Tempo nicht an. */
const cardsOf = (extra: boolean) => [
  ...grammarTopics.filter((topic) => extra || !topic.extra).flatMap((topic) => topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`)),
  ...vocabThemes.filter((theme) => extra || !theme.extra).flatMap((theme) => theme.items.map((item) => `v:${item.id}`)),
]
const coreCards = cardsOf(false)
const everyCard = cardsOf(true)

/**
 * Wie viele neue Karten heute sinnvoll sind. Reicht das übliche Mass bis zur Prüfung nicht für das Wichtige,
 * steigt es um höchstens die Hälfte. Bei einem hohen Ziel gehören die Zusatzthemen zum Wichtigen, zum Bestehen genügt
 * das übliche Mass. Sitzt zu wenig, wird es halbiert.
 */
export function newCardLimits(state: State, budget: Budget, now = new Date()): { grammar: number; vocab: number } {
  const { grammar, vocab } = limits[budget]
  const last = lastNewDay(examOf(state))
  if (last && now >= last) return { grammar: 0, vocab: 0 }
  // Gerechnet mit fünf Lerntagen pro Woche.
  const days = Math.max(1, ((last ? last.getTime() - now.getTime() : Infinity) / 86_400_000) * (5 / 7))
  const ambition = last ? ambitionOf(goalOf(state)) : 'pass'
  const wantedCards = ambition === 'top' ? everyCard : coreCards
  const pace = (usual: number, left: number) => ambition === 'pass' ? usual : Math.min(Math.ceil(usual * 1.5), Math.max(usual, Math.ceil(left / days)))
  const wanted = {
    grammar: pace(grammar, wantedCards.filter((id) => id.startsWith('g:') && !state.cards[id]).length),
    vocab: pace(vocab, wantedCards.filter((id) => id.startsWith('v:') && !state.cards[id]).length),
  }
  if ((recentAccuracy(state, now) ?? 1) >= 0.7) return wanted
  return { grammar: Math.ceil(grammar / 2), vocab: Math.ceil(vocab / 2) }
}

/** Mischt die Bereiche, statt sie blockweise abzufragen. */
export function interleave<T>(...lists: T[][]): T[] {
  const longest = Math.max(0, ...lists.map((list) => list.length))
  return Array.from({ length: longest }, (_, index) => lists.flatMap((list) => (index < list.length ? [list[index]] : []))).flat()
}

export function nextNewCards(state: State, grammarCount: number, vocabCount: number) {
  const fresh = (topic: string) => allGrammarItems.filter((item) => item.topic === topic && !item.placement && !state.cards[`g:${item.id}`])
  const seen = (group?: 'spelling') =>
    grammarTopics.filter((topic) => topic.group === group).reduce((sum, topic) => sum + topic.items.filter((item) => state.cards[`g:${item.id}`]).length, 0)
  // Etwa jede vierte neue Grammatikeinheit gehört der Rechtschreibung.
  const spellingFirst = seen('spelling') * 3 < seen()
  const order = spellingFirst ? [...topicsByNeed(state, 'spelling'), ...topicsByNeed(state)] : [...topicsByNeed(state), ...topicsByNeed(state, 'spelling')]
  const topic = order.find((id) => fresh(id).length > 0)
  const grammar = topic ? fresh(topic).slice(0, grammarCount) : []
  const theme = vocabThemes.find((candidate) => candidate.items.some((item) => !state.cards[`v:${item.id}`]))
  const vocab = allVocab.filter((item) => item.theme === theme?.id && !state.cards[`v:${item.id}`]).slice(0, vocabCount)
  return { topic: topic ?? null, cardIds: [...grammar.map((item) => `g:${item.id}`), ...vocab.map((item) => `v:${item.id}`)] }
}

// Tagesplan ------------------------------------------------------------------

const examKindOf = (entry: LogEntry): ExamKind | null => {
  if (entry.kind === 'exercise' || entry.kind === 'assisted' || entry.kind === 'mock') {
    if (entry.skill === 'speaking') return 'talk'
    return entry.skill === 'listening' || entry.skill === 'reading' || entry.skill === 'writing' ? entry.skill : null
  }
  if (entry.kind === 'dictation') return 'dictation'
  if (entry.kind === 'text') return 'writing'
  if (entry.kind === 'talk') return 'talk'
  return null
}

export function weekCounts(log: LogEntry[], now = new Date()): Record<ExamKind, number> {
  const days = new Set(weekDays(now))
  const counts: Record<ExamKind, number> = { listening: 0, reading: 0, writing: 0, talk: 0, dictation: 0 }
  for (const entry of log) {
    const kind = examKindOf(entry)
    if (kind && days.has(dayKey(entry.at))) counts[kind]++
  }
  return counts
}

/**
 * Prüfungsteile nach Dringlichkeit: grösster Rückstand der Woche, bei Gleichstand der schwächere Teil.
 * Was nahe am Minimum liegt, geht vor. Was das Ziel schon erreicht, tritt zurück.
 */
export function examOrder(state: State, now = new Date()): ExamKind[] {
  // Nach der schriftlichen Prüfung zählt nur noch die mündliche.
  const exam = examOf(state)
  if (exam && now > exam) return ['talk']
  const goal = goalOf(state)
  const weekly = weeklyFor(currentPhase(state, now), goal)
  const counts = weekCounts(state.log, now)
  const profile = buildProfile(state)
  const partOf = (kind: ExamKind): Part | null => (kind === 'talk' ? 'speaking' : kind === 'dictation' ? null : kind)
  const strength = (kind: ExamKind) => {
    const part = partOf(kind)
    const range = part && forecastPart(state, part).range
    if (range) return range[1] / 25
    const level = profile.find((entry) => entry.skill === (part ?? 'spelling'))?.level
    return level ? scale.indexOf(level) / 5 : 0.5
  }
  const towardsGoal = (kind: ExamKind) => {
    const part = partOf(kind)
    const known = part && forecastPart(state, part)
    if (!exam || !known?.range || known.rough) return 0
    return nearMinimum(known) ? 0.5 : known.range[1] * 4 >= goal ? -0.4 : 0
  }
  const last = state.log.findLast((entry) => examKindOf(entry))
  const order: ExamKind[] = ['listening', 'reading', 'writing', 'talk', 'dictation']
  // Bei einem hohen Ziel gehört ein knapper Tag dem Schreiben und Sprechen, das Diktat wartet.
  const later = (kind: ExamKind) => (exam && kind === 'dictation' && ambitionOf(goal) === 'top' ? 0.55 : 0)
  const score = (kind: ExamKind) => (weekly[kind] - counts[kind]) / weekly[kind] - strength(kind) / 4 + towardsGoal(kind) - later(kind) - (last && examKindOf(last) === kind ? 0.6 : 0)
  return order.sort((a, b) => score(b) - score(a))
}

const timed = (href: string, state: State, now?: Date) => ({ minutes: minutesOf(href, state, now) ?? 1, href })

const least = <T extends { id: string }>(list: T[], uses: (id: string) => number): T => {
  const counts = list.map((entry) => uses(entry.id))
  return list[counts.indexOf(Math.min(...counts))]
}

/** Als Nächstes kommt, was am seltensten gemacht wurde, sonst die Reihenfolge der Inhalte. Ein Vortrag kommt zuerst ein zweites Mal. */
export function examStep(state: State, kind: ExamKind, now = new Date()): Step {
  const used = (kinds: LogEntry['kind'][]) => (id: string) => state.log.filter((entry) => entry.ref === id && kinds.includes(entry.kind)).length
  switch (kind) {
    case 'listening': {
      const mixed = interleave<ListeningExercise>(
        trainingListening.filter((entry) => entry.format === 'long'),
        trainingListening.filter((entry) => entry.format === 'short'),
      )
      const pick = least(mixed, used(['exercise', 'assisted']))
      return { kind, ref: pick.id, ...timed(`ueben/hoeren/${pick.id}`, state) }
    }
    case 'reading': {
      const mixed = interleave<ReadingExercise>(
        trainingReading.filter((entry) => entry.format === 'text'),
        trainingReading.filter((entry) => entry.format === 'opinions'),
      )
      const pick = least(mixed, used(['exercise', 'assisted']))
      return { kind, ref: pick.id, ...timed(`ueben/lesen/${pick.id}`, state) }
    }
    case 'writing': {
      const pick = least(trainingWriting, (id) => state.writings.filter((entry) => entry.promptId === id).length)
      return { kind, ref: pick.id, ...timed(`ueben/schreiben/${pick.id}`, state) }
    }
    case 'talk': {
      const again = talkToRepeat(state, now)
      if (again) return { kind, ref: again, again: true, ...timed(`ueben/thema/${again}`, state, now) }
      const pick = least(trainingSpeaking, used(['talk']))
      return { kind, ref: pick.id, ...timed(`ueben/thema/${pick.id}`, state) }
    }
    case 'dictation': {
      const pick = least(dictations, used(['dictation']))
      return { kind, ref: pick.id, ...timed(`ueben/diktat/${pick.id}`, state) }
    }
  }
}

const wheelStep = (state: State): Step => ({ kind: 'wheel', ...timed('ueben/rad', state) })

/** Fünf bis zehn Minuten Sprechen: Reiseszene, Aussprache oder Sprechrad im Wechsel. */
export function speakingStep(state: State, now = new Date()): Step {
  const { log } = state
  const last = log.findLast((entry) => spokenKinds.includes(entry.kind))?.kind
  const open = stations.slice(0, openStations(state, now)).map((station) => station.mission)
  const next = open.find((mission) => !missionDone(log, mission.id))
  if (next && last !== 'mission') return { kind: 'mission', ref: next.id, ...timed(`reise/${next.id}`, state) }
  const count = (kind: LogEntry['kind']) => log.filter((entry) => entry.kind === kind).length
  // Reihum, was am seltensten dran war: Aussprache, Werkstatt, Sprechrad.
  const { id } = least([{ id: 'sound' }, { id: 'oral' }, { id: 'wheel' }] as const, (kind) => count(kind as 'sound' | 'oral' | 'wheel'))
  if (id === 'oral') return oralStep(state)
  if (id === 'wheel') return wheelStep(state)
  const unit = least(pronunciation, (ref) => log.filter((entry) => entry.kind === 'sound' && entry.ref === ref).length)
  return { kind: 'sound', ref: unit.id, ...timed(`ueben/aussprache/${unit.id}`, state) }
}

const spokenKinds: LogEntry['kind'][] = ['mission', 'sound', 'wheel', 'oral']

const unitStep = (kind: 'atelier' | 'oral', lists: Unit[][], state: State, skip?: string): Step => {
  const { id, href } = least(
    interleave(...lists).filter((unit) => unit.id !== skip),
    (ref) => timesDone(state.log, ref),
  )
  return { kind, ref: id, ...timed(href, state) }
}

const oralStep = (state: State): Step => unitStep('oral', dailySpeaking, state)

/** Kurze Schreibübung: Theorie, Sätze, Absätze und Urteile wechseln sich ab. */
export const workshopStep = (state: State, skip?: string): Step => unitStep('atelier', dailyWriting, state, skip)

/** Jeden zweiten Tag, bei viel Zeit immer, wenn kein ganzer Text ansteht */
function workshopDue(state: State, budget: Budget, now: Date): boolean {
  const { log } = state
  const exam = examOf(state)
  if (exam && now > exam) return false
  const last = log.findLast((entry) => entry.kind === 'atelier' || entry.kind === 'text')
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  return budget === 90 || !last || new Date(last.at) < yesterday
}

/** Eine Situation aus dem Alltag gibt es jeden Tag, an vollen Tagen als Zugabe. Alles darin lässt sich auch schreiben statt sprechen. */
export function lifeStep(state: State, now = new Date(), skip?: string): Step {
  const { id } = sceneOfDay(state, now, skip)
  return { kind: 'life', ref: id, ...timed(`leben/${id}`, state) }
}

const huntStep = (state: State): Step => ({ kind: 'hunt', ...timed('ueben/jagd', state) })

/** So weit darf ein Tag über die gewählte Zeit hinausgehen. */
const slack = 1.2

/** Prüfungsteile pro Tag. Bei 20 Minuten jeden zweiten Tag einer, dazwischen Karten und eine Situation. */
function partsPerDay({ log }: State, budget: Budget, now: Date): number {
  if (budget !== 20) return budget === 90 ? 2 : 1
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  return log.some((entry) => examKindOf(entry) && new Date(entry.at) >= yesterday) ? 0 : 1
}

const oneDay = 86_400_000

/** Ein ganzer Text oder ein Vortrag passt nie in 20 Minuten, und in der letzten Woche kommt kein ganzer Text mehr. */
const fits = (kind: ExamKind, budget: Budget, quiet: boolean, now: Date, last: Date | null) =>
  !(quiet && kind === 'talk') && !(budget === 20 && (kind === 'writing' || kind === 'talk')) && (kind !== 'writing' || !last || now < last)

/**
 * Zuerst der Prüfungsteil, dann fällige Karten, danach Kürzeres, solange es in die gewählte Zeit passt.
 * `quiet`: Heute ist lautes Sprechen nicht möglich, etwa im Zug. `done`: heute schon erledigte Schritte.
 */
export function buildPlan(state: State, budget: Budget, now = new Date(), quiet = false, done: Step[] = []): Step[] {
  const limit = limits[budget]
  const did = (...kinds: Step['kind'][]) => done.some((step) => kinds.includes(step.kind))
  let left = budget * slack - done.reduce((sum, step) => sum + step.minutes, 0)
  const take = (step: Step | false | undefined): Step[] => {
    if (!step || step.minutes > left) return []
    left -= step.minutes
    return [step]
  }

  const exam = examOf(state)
  const last = lastNewDay(exam)
  // Am Tag davor und am Prüfungstag nur noch Kurzes.
  const rest = !!exam && exam.getTime() - now.getTime() < 1.5 * oneDay && dayKey(now) <= dayKey(exam)
  const kinds = rest ? [] : examOrder(state, now).filter((kind) => fits(kind, budget, quiet, now, last) && !did(kind))
  // Der zweite Durchgang eines Vortrags kommt zum Prüfungsteil dazu, sonst ginge er auf Kosten von Lesen und Hören.
  const second = kinds.includes('talk') && !!talkToRepeat(state, now)
  const order = kinds.filter((kind) => !second || kind !== 'talk').map((kind) => examStep(state, kind, now))
  const wanted = partsPerDay(state, budget, now) - done.filter((step) => isExamPart(step)).length
  // Der erste Prüfungsteil kommt immer, auch wenn sie dafür länger braucht. Dann fällt anderes weg.
  const parts = order.slice(0, Math.max(0, wanted)).flatMap((step, index) => {
    if (index > 0) return take(step)
    left -= step.minutes
    return [step]
  })
  // Neben einem ganzen Text hat er keinen Platz, dann kommt er am Tag danach.
  parts.push(...take(second && examStep(state, 'talk', now)))

  const cards: Step[] = []
  // Heute schon Geübtes ruht bis morgen, sonst stünden mehr Karten im Titel, als dann kommen.
  const due = dueCards(Object.values(state.cards), now, exam).filter(({ id, card }) => !isHidden(id, state) && !(card.last_review && dayKey(card.last_review) === dayKey(now)))
  const batch = due.slice(0, Math.min(limit.review, cardsWithin(left, state)))
  if (batch.length && !did('review')) {
    const group = (...kinds: string[]) => batch.filter((stored) => kinds.includes(stored.id.slice(0, 2))).map((stored) => stored.id)
    cards.push(
      ...take({
        kind: 'review',
        minutes: reviewMinutes(batch.length, state),
        href: 'heute/wiederholen',
        cardIds: interleave(group('g:', 'k:'), group('v:'), group('e:', 'o:')),
      }),
    )
  }
  // Neues kommt auch an vollen Tagen dazu, sonst fehlt bis zur Prüfung die Hälfte. Erst ein Rückstand von drei Tagen geht vor.
  if (due.length < limit.review * 3 && !did('new')) {
    const { grammar, vocab } = newCardLimits(state, budget, now)
    const fresh = nextNewCards(state, grammar, vocab)
    if (fresh.cardIds.length) cards.push(...take({ kind: 'new', minutes: newMinutes(fresh.cardIds.length, state), href: 'heute/neu', ...fresh }))
  }

  const scene = !did('life') && lifeStep(state, now)
  const life = take(scene)
  const whole = [...done, ...parts].some((step) => step.kind === 'writing')
  const sceneWrites = budget !== 90 && life.some((step) => sceneById.get(step.ref!)?.skill === 'writing')
  const workshop = take(!rest && !did('atelier') && !whole && !sceneWrites && workshopDue(state, budget, now) && workshopStep(state))
  const speaks = !done.some(isSpoken) && (budget === 90 || !parts.some((step) => step.kind === 'talk'))
  const speaking = take(speaks && (quiet ? huntStep(state) : speakingStep(state, now)))
  // Bleibt viel Zeit übrig, gehört sie der Prüfung.
  if (budget !== 20 && left > budget * (slack - 0.8)) parts.push(...take(order.find((step) => !parts.includes(step) && step.minutes <= left)))
  const extra = scene && !life.length ? [{ ...scene, extra: true }] : []
  return [...cards, ...parts, ...workshop, ...life, ...speaking, ...extra]
}

export function isDone(step: Step, state: State, now = new Date()): boolean {
  const today = dayKey(now)
  if (step.kind === 'new') return step.cardIds!.every((id) => state.cards[id])
  if (step.kind === 'review') return remaining(step, state, now).length === 0
  if (step.kind === 'writing') return state.writings.some((entry) => entry.promptId === step.ref && dayKey(entry.at) === today)
  const kinds: LogEntry['kind'][] = step.kind === 'listening' || step.kind === 'reading' ? ['exercise', 'assisted'] : [step.kind]
  return state.log.some((entry) => kinds.includes(entry.kind) && (!step.ref || entry.ref === step.ref) && dayKey(entry.at) === today)
}

/** Karten eines Schritts, die heute noch nicht abgefragt wurden. So geht es nach einer Unterbrechung am selben Ort weiter. */
export function remaining(step: Step, state: State, now = new Date()): string[] {
  const today = dayKey(now)
  return (step.cardIds ?? []).filter((id) => {
    if (isHidden(id, state)) return false
    const last = state.cards[id]?.card.last_review
    // Auf dem anderen Gerät Wiederholtes ist nicht mehr fällig.
    return step.kind === 'new' ? !state.cards[id] : state.cards[id] && (!last || (dayKey(last) !== today && dueAt(state.cards[id], examOf(state)) <= now.getTime()))
  })
}

// Der Plan des Tages bleibt auf diesem Gerät liegen, damit er sich beim Lernen nicht verschiebt.

const key = 'delf-b2-tag'

interface DayPlan {
  day: string
  budget: Budget
  steps: Step[]
  quiet?: boolean
  /** Etwas wurde getauscht: Der Plan folgt nicht mehr dem Abgleich. */
  fixed?: boolean
}

export function storedPlan(now = new Date()): DayPlan | null {
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? 'null') as DayPlan | null
    return stored?.day === dayKey(now) ? stored : null
  } catch {
    return null
  }
}

const isSpoken = (step: Step) => step.kind === 'mission' || step.kind === 'sound' || step.kind === 'wheel' || step.kind === 'oral' || step.kind === 'hunt'
const isCards = (step: Step) => step.kind === 'review' || step.kind === 'new'
const isExamPart = (step: Step) => !isCards(step) && !isSpoken(step) && step.kind !== 'atelier' && step.kind !== 'life' && !step.again

function storePlan(plan: DayPlan) {
  const next = JSON.stringify(plan)
  if (next !== localStorage.getItem(key)) writeLocal(key, next)
}

export const canSwap = (step: Step) => !isCards(step) && step.kind !== 'hunt'

/** Ersetzt einen Schritt durch den nächsten sinnvollen: denselben Bereich mit anderem Inhalt gibt es unter «Üben». */
export function swapStep(state: State, step: Step, now = new Date()) {
  const plan = storedPlan(now)
  if (!plan) return
  const kinds = plan.steps.map((entry) => entry.kind)
  const last = lastNewDay(examOf(state))
  let next: Step | undefined
  if (step.kind === 'atelier') next = workshopStep(state, step.ref)
  else if (step.kind === 'life') next = lifeStep(state, now, step.ref)
  else if (isSpoken(step)) {
    const talk = fits('talk', plan.budget, plan.quiet ?? false, now, last) ? [examStep(state, 'talk', now)] : []
    const choices: Step[] = [speakingStep(state, now), ...talk, wheelStep(state), oralStep(state), huntStep(state)]
    const position = choices.findIndex((entry) => entry.kind === step.kind)
    next = [...choices.slice(position + 1), ...choices.slice(0, position)].find((entry) => !kinds.includes(entry.kind) && !(plan.quiet && entry.kind !== 'hunt'))
  } else {
    // Reihum durch die Prüfungsteile, damit mehrmaliges Tauschen alle anbietet.
    const order = examOrder(state, now).filter((kind) => kind === step.kind || fits(kind, plan.budget, plan.quiet ?? false, now, last))
    const position = order.indexOf(step.kind as ExamKind)
    const kind = [...order.slice(position + 1), ...order.slice(0, position)].find((entry) => !kinds.includes(entry))
    next = kind && examStep(state, kind, now)
  }
  if (next) storePlan({ ...plan, fixed: true, steps: plan.steps.map((entry) => (entry.kind === step.kind ? { ...next, extra: step.extra } : entry)) })
}

export function todaysPlan(state: State, budget: Budget, now = new Date(), quiet = false): Step[] {
  const stored = storedPlan(now)
  const started = stored?.steps.some((step) => isDone(step, state, now) || (step.cardIds && remaining(step, state, now).length < step.cardIds.length))
  // Solange nichts angefangen ist, darf der Plan noch dem Abgleich mit dem anderen Gerät folgen.
  if (stored && (started || stored.fixed) && stored.budget === budget && (stored.quiet ?? false) === quiet) return stored.steps
  const done = started ? stored!.steps.filter((step) => isDone(step, state, now)) : []
  const steps = [...done, ...buildPlan(state, budget, now, quiet, done)]
  storePlan({ day: dayKey(now), budget, steps, quiet })
  return steps
}
