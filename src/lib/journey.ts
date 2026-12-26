import { mockExams, trainingSpeaking } from '../content'
import { outings } from '../content/outings'
import { stations } from '../content/route'
import { daysToExam } from './goal'
import { mockResult } from './forecast'
import type { Text } from '../i18n'
import type { LogEntry, State } from './store'

/**
 * Alles Spielerische wird aus dem Protokoll berechnet, nichts davon gespeichert.
 * Kilometer gibt es nur für Leistung: richtige Antworten, fertige Übungen und am
 * meisten für laut gesprochene Zeit.
 */
export function kilometres(entry: LogEntry): number {
  switch (entry.kind) {
    case undefined:
      return entry.correct * 2
    case 'speech':
      return Math.min(entry.seconds ?? 0, 1200) / 4
    case 'exercise':
    case 'assisted':
      return 10 + entry.correct * 5
    case 'dictation':
      return entry.correct / 4
    case 'mission':
    case 'life':
    case 'outing':
      return 40
    case 'talk':
    case 'revision':
      return 30
    // Anteil an der verlangten Länge, damit zwanzig Wörter nicht so viel bringen wie ein ganzer Text
    case 'text':
      return 60 * Math.min(1, entry.correct / entry.total)
    // Unabhängig von der Punktzahl, sonst lohnte es sich, sich selbst zu gut zu bewerten. Leer abgegeben zählt nicht.
    case 'mock':
      return entry.correct > 0 ? 80 : 0
    case 'lesson':
      return 10
    case 'wheel':
      return 15
    case 'sound':
    case 'hunt':
    case 'blitz':
    case 'order':
    case 'theory':
    case 'verbs':
    // Die gesprochene Zeit zählt eigens.
    case 'oral':
      return entry.correct
    case 'atelier':
    case 'walk':
      return entry.correct * 2
    // Eine Bewertung ist keine eigene Leistung, sie gehört zum Vortrag.
    case 'checklist':
      return 0
  }
}


export const spokenSeconds = (log: LogEntry[]) => log.reduce((sum, entry) => sum + (entry.seconds ?? 0), 0)

export const dayKey = (value: string | Date) => {
  const date = new Date(value)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

/** Ab diesem Tag gilt `counted`. Was vorher verdient wurde, bleibt unverändert. */
const countedFrom = '2026-12-26'
/** So viele Blitzrunden zählen am Tag, je für Wörter und Formen. */
export const quickRounds = 3

const isQuick = ({ kind, ref }: LogEntry) => kind === 'blitz' || (kind === 'verbs' && ref === 'blitz')

/** Was am selben Tag nur einmal zählt. Karten, Sprechzeit, Spaziergänge und Runden mit immer neuem Inhalt zählen jedes Mal. */
function sameWork(entry: LogEntry): string | null {
  const { kind, ref, skill } = entry
  if (isQuick(entry)) return kind!
  if (!kind || !ref || kind === 'speech' || kind === 'checklist' || kind === 'verbs') return null
  return [kind === 'assisted' ? 'exercise' : kind, ref, skill].join(' ')
}

/**
 * Einträge, die Kilometer und Kirschen bringen: dieselbe Übung einmal am Tag mit dem besten Ergebnis,
 * von den Blitzrunden die drei besten. So lohnt sich Neues mehr als das Wiederholen bekannter Lösungen.
 */
export function counted(log: LogEntry[]): LogEntry[] {
  const groups = new Map<string, LogEntry[]>()
  const list: LogEntry[] = []
  for (const entry of log) {
    const work = sameWork(entry)
    const day = work && dayKey(entry.at)
    if (!day || day < countedFrom) list.push(entry)
    else groups.set(`${day} ${work}`, [...(groups.get(`${day} ${work}`) ?? []), entry])
  }
  for (const entries of groups.values()) list.push(...entries.sort((a, b) => kilometres(b) - kilometres(a)).slice(0, isQuick(entries[0]) ? quickRounds : 1))
  return list
}

export const totalKilometres = (log: LogEntry[]) => Math.round(counted(log).reduce((sum, entry) => sum + kilometres(entry), 0))

/**
 * Offene Stationen, nach Kilometern. Vor einer Prüfung öffnet sich zuletzt alle zwei Tage eine von selbst, damit keine
 * verschlossen bleibt. Was sie schon besucht hat, bleibt offen, auch wenn sich das Ziel ändert.
 */
export function openStations({ log, settings }: Pick<State, 'log' | 'settings'>, now = new Date()): number {
  const total = totalKilometres(log)
  const days = daysToExam({ settings }, now)
  const visited = stations.findLastIndex((station) => missionDone(log, station.mission.id)) + 1
  return Math.max(visited, stations.filter((station) => station.km <= total || days <= station.daysBefore).length)
}

export const missionDone = (log: LogEntry[], id: string) => log.find((entry) => entry.kind === 'mission' && entry.ref === id)

/** So viele Tage lang lohnt es sich noch, einen Vortrag zu wiederholen. */
const repeatWithin = 7

/** Hat sie über dieses Thema an genau einem früheren Tag gesprochen, und zwar vor Kurzem? */
export function isSecondTalk(log: LogEntry[], ref: string, now = new Date()): boolean {
  const today = dayKey(now)
  const days = new Set(log.filter((entry) => entry.kind === 'talk' && entry.ref === ref).map((entry) => dayKey(entry.at)))
  days.delete(today)
  const [day] = days
  return days.size === 1 && day < today && today <= dayAfter(day, repeatWithin)
}

/** Der letzte Vortrag, wenn er auf den zweiten Durchgang wartet. Dasselbe Thema nochmals macht flüssiger, auch bei späteren Themen. */
export function talkToRepeat({ log }: Pick<State, 'log'>, now = new Date()): string | undefined {
  const last = log.findLast((entry) => entry.kind === 'talk' && trainingSpeaking.some(({ id }) => id === entry.ref))
  return last && dayKey(last.at) !== dayKey(now) && isSecondTalk(log, last.ref!, now) ? last.ref : undefined
}

export const dailySpeech = 300
/** Sprechziel beim 20-Minuten-Plan: etwa drei freie Antworten in der Situation des Tages */
export const shortSpeech = 90

export interface Goals {
  cards: { value: number; target: number }
  exam: { value: number; target: number }
  speech: { value: number; target: number }
}

const examKinds: LogEntry['kind'][] = ['exercise', 'assisted', 'dictation', 'talk', 'text', 'revision', 'mock']

/** Leer Abgegebenes ist kein Prüfungsteil, ein Text zählt ab der halben Länge. */
const isRealWork = ({ kind, correct, total }: LogEntry) => (kind === 'text' ? correct / total >= 0.5 : correct > 0)

/** `short`: Heute gilt der 20-Minuten-Plan. Ein damit erreichtes Ziel bleibt erreicht, auch wenn sie danach mehr Zeit wählt. */
export function goalsOf(entries: LogEntry[], short = false): Goals {
  const less = short || spokenSeconds(entries.filter((entry) => entry.short)) >= shortSpeech
  return {
    cards: { value: entries.filter((entry) => !entry.kind).reduce((sum, entry) => sum + entry.total, 0), target: 15 },
    exam: { value: entries.filter((entry) => examKinds.includes(entry.kind) && isRealWork(entry)).length, target: 1 },
    speech: { value: spokenSeconds(entries), target: less ? shortSpeech : dailySpeech },
  }
}

export const reached = (goals: Goals) => Object.values(goals).filter((goal) => goal.value >= goal.target).length

export function byDay(log: LogEntry[]): Map<string, LogEntry[]> {
  const days = new Map<string, LogEntry[]>()
  for (const entry of log) {
    const key = dayKey(entry.at)
    days.set(key, [...(days.get(key) ?? []), entry])
  }
  return days
}

/** Ein Lerntag zählt, sobald ein Tagesziel erreicht ist. */
export function learningDays(log: LogEntry[]): Set<string> {
  return new Set([...byDay(log)].filter(([, entries]) => reached(goalsOf(entries)) > 0).map(([key]) => key))
}

const dayAfter = (key: string, days = 1) => {
  const [year, month, day] = key.split('-').map(Number)
  return dayKey(new Date(year, month - 1, day + days))
}

/** So viele Tage pro Kalenderwoche darf sie aussetzen, ohne dass die Serie neu beginnt. */
export const restDays = 2

/** Zählt die Pausen einer Serie je Woche. `skip` liefert false, sobald eine Woche zu viele hat. */
function restCounter() {
  const weeks = new Map<string, number>()
  return {
    skip(from: string, until: string): boolean {
      for (let key = dayAfter(from); key < until; key = dayAfter(key)) {
        const [year, month, day] = key.split('-').map(Number)
        const [monday] = weekDays(new Date(year, month - 1, day))
        const count = (weeks.get(monday) ?? 0) + 1
        if (count > restDays) return false
        weeks.set(monday, count)
      }
      return true
    },
  }
}

function runStreaks(log: LogEntry[]) {
  const streaks = new Map<string, number>()
  let rests = restCounter()
  let last = ''
  for (const key of [...learningDays(log)].sort()) {
    const goesOn = last !== '' && rests.skip(last, key)
    if (!goesOn) rests = restCounter()
    streaks.set(key, goesOn ? streaks.get(last)! + 1 : 1)
    last = key
  }
  return { streaks, last, rests }
}

/** Zu jedem Lerntag, der wievielte der Serie er ist. Zwei Pausentage pro Woche halten sie an, erst mehr beginnt sie neu. */
export const dayStreaks = (log: LogEntry[]): Map<string, number> => runStreaks(log).streaks

/** Laufende Serie. Solange heute noch nicht gelernt ist, gilt der Stand des letzten Lerntags. */
export function dayStreak(log: LogEntry[], now = new Date()): { days: number; today: boolean } {
  const { streaks, last, rests } = runStreaks(log)
  const key = dayKey(now)
  if (streaks.has(key)) return { days: streaks.get(key)!, today: true }
  return { days: last && last < key && rests.skip(last, key) ? streaks.get(last)! : 0, today: false }
}

export function weekDays(now: Date): string[] {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7))
  return Array.from({ length: 7 }, (_, index) => dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index)))
}

export const weeklyDays = 5

/** Wochen in Folge mit fünf Lerntagen. Die laufende Woche zählt erst, wenn sie geschafft ist, und bricht nichts ab. */
export function weekStreak(log: LogEntry[], now = new Date()): number {
  const days = learningDays(log)
  const full = (offset: number) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7 * offset)
    return weekDays(date).filter((key) => days.has(key)).length >= weeklyDays
  }
  let streak = full(0) ? 1 : 0
  for (let offset = 1; full(offset); offset++) streak++
  return streak
}

export interface Badge {
  id: string
  title: string
  text: Text
  value: number
  target: number
}

export function badges(state: State, now = new Date()): Badge[] {
  const { log } = state
  const man = state.avatar?.body === 'mann'
  const count = (...kinds: LogEntry['kind'][]) => log.filter((entry) => kinds.includes(entry.kind)).length
  const best = (test: (entry: LogEntry) => boolean) => log.filter(test).reduce((top, entry) => Math.max(top, entry.correct / entry.total), 0)
  const minutes = Math.floor(spokenSeconds(log) / 60)
  const stamps = new Set(log.filter((entry) => entry.kind === 'mission').map((entry) => entry.ref)).size
  const souvenirs = new Set(log.filter((entry) => entry.kind === 'outing').map((entry) => entry.ref)).size
  // Ab drei Wochen Abstand gilt eine Karte als gefestigt.
  const strong = Object.values(state.cards).filter((stored) => stored.card.scheduled_days >= 21).length
  const fullDays = [...byDay(log).values()].filter((entries) => reached(goalsOf(entries)) === 3).length
  return [
    { id: 'voice-1', title: 'Première voix', text: 'Zehn Minuten laut Französisch gesprochen', value: minutes, target: 10 },
    { id: 'voice-2', title: man ? 'Bavard' : 'Bavarde', text: 'Eine Stunde laut gesprochen', value: minutes, target: 60 },
    { id: 'voice-3', title: 'Intarissable', text: 'Fünf Stunden laut gesprochen', value: minutes, target: 300 },
    { id: 'stamps-3', title: man ? 'Voyageur' : 'Voyageuse', text: 'Drei Stempel gesammelt', value: stamps, target: 3 },
    { id: 'stamps-12', title: 'Tour complet', text: 'Alle zwölf Stationen besucht', value: stamps, target: 12 },
    { id: 'day', title: 'Carton plein', text: 'Alle drei Tagesziele an einem Tag', value: Math.min(fullDays, 1), target: 1 },
    { id: 'day-20', title: 'Vingt sur vingt', text: 'Zwanzig Tage mit allen drei Tageszielen', value: fullDays, target: 20 },
    { id: 'week-3', title: 'Sur les rails', text: 'Drei Wochen in Folge mit fünf Lerntagen', value: weekStreak(log, now), target: 3 },
    { id: 'texts', title: 'Belle plume', text: 'Fünf Texte abgegeben', value: count('text'), target: 5 },
    { id: 'atelier', title: 'Main sûre', text: 'Zwölf Übungen der Schreibwerkstatt', value: count('atelier'), target: 12 },
    { id: 'oral', title: 'Du tac au tac', text: 'Zwölf Übungen der Sprechwerkstatt', value: count('oral'), target: 12 },
    { id: 'life', title: 'La vie est belle', text: 'Zwölf Situationen aus dem Alltag gemeistert', value: new Set(log.filter((entry) => entry.kind === 'life').map((entry) => entry.ref)).size, target: 12 },
    { id: 'walk', title: 'Au grand air', text: 'Zwanzigmal mit Cerise spazieren', value: count('walk'), target: 20 },
    { id: 'outings-6', title: 'Les poches pleines', text: 'Sechs Andenken von Ausflügen mitgebracht', value: souvenirs, target: 6 },
    { id: 'outings-24', title: 'Le grand tour', text: 'Alle Ausflüge gemacht, mit Cerise und allein', value: souvenirs, target: outings.length },
    { id: 'revision', title: 'Cent fois sur le métier', text: 'Drei Texte selbst überarbeitet', value: count('revision'), target: 3 },
    {
      id: 'ear',
      title: 'Oreille fine',
      text: 'Eine Hörübung mit mindestens 80 %',
      value: Math.round(best((entry) => entry.kind === 'exercise' && entry.skill === 'listening') * 100),
      target: 80,
    },
    {
      id: 'reader',
      title: 'Fin limier',
      text: 'Eine Leseübung mit mindestens 80 %',
      value: Math.round(best((entry) => entry.kind === 'exercise' && entry.skill === 'reading') * 100),
      target: 80,
    },
    { id: 'memory', title: 'Mémoire d’éléphant', text: 'Hundert Karten gefestigt', value: strong, target: 100 },
    { id: 'dictation', title: 'Zéro faute', text: 'Ein Diktat mit mindestens 98 %', value: Math.round(best((entry) => entry.kind === 'dictation') * 100), target: 98 },
    {
      id: 'mock',
      title: 'Soixante-quinze',
      text: '75 Punkte in einer Probeprüfung',
      value: Math.max(0, ...mockExams.map(({ id }) => mockResult(state, id).total ?? 0)),
      target: 75,
    },
  ]
}

export const earned = (badge: Badge) => badge.value >= badge.target
