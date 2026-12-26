import { mockExams, trainingListening, trainingReading, trainingSpeaking, trainingWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { lessons } from '../content/lessons'
import { lifeScenes } from '../content/life'
import { missions } from '../content/missions'
import { outings } from '../content/outings'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { vocabThemes } from '../content/vocab'
import { t, tc } from '../i18n'
import { groupIds, groups } from './atelier'
import { writingPoints } from './correction'
import { topicMastery } from './mastery'
import type { LogEntry, LogKind, State } from './store'
import type { Skill } from './types'

/** Was schon gelöst ist und sich nochmals lösen lässt. Berechnet aus Protokoll, Texten und Karten, gespeichert wird nichts davon. */

export const pastAreas = ['hoeren', 'lesen', 'schreiben', 'sprechen', 'grammatik', 'wortschatz', 'rechtschreibung', 'lektionen', 'alltag', 'pruefung'] as const
export type PastArea = (typeof pastAreas)[number]

export interface Score {
  correct: number
  total: number
}

export interface Past {
  href: string
  title: string
  /** Titel aus den Inhalten, immer französisch */
  french: boolean
  area: PastArea
  /** zuletzt gelöst */
  at: string
  /** wie oft, fehlt bei Kartenthemen */
  times?: number
  first?: Score
  last?: Score
  best?: Score
  /** nur bei Kartenthemen: Karten, die sie schon kennt, und davon die wackligen */
  cards?: { seen: number; weak: number }
}

interface Offer {
  href: string
  title: () => string
  french: boolean
  area: PastArea
  ref: string
  kinds: LogKind[]
  skill?: Skill
  /** Die Punkte stehen in einem eigenen Eintrag oder bei den Texten. */
  points?: 'checklist' | 'writings'
  /** Es gibt nur «gemacht», kein Ergebnis. */
  plain?: true
}

const from = (list: { id: string; title: string }[], path: string, area: PastArea, kinds: LogKind[], more: Partial<Offer> = {}): Offer[] =>
  list.map(({ id, title }) => ({ href: `${path}/${id}`, title: () => tc(title), french: true, area, ref: id, kinds, ...more }))

const offers: Offer[] = [
  ...from(trainingListening, 'ueben/hoeren', 'hoeren', ['exercise', 'assisted']),
  ...from(trainingReading, 'ueben/lesen', 'lesen', ['exercise', 'assisted']),
  ...from(trainingWriting, 'ueben/schreiben', 'schreiben', ['text'], { points: 'writings' }),
  ...from(trainingSpeaking, 'ueben/thema', 'sprechen', ['talk'], { points: 'checklist' }),
  ...from(pronunciation, 'ueben/aussprache', 'sprechen', ['sound'], { french: false }),
  ...groupIds.flatMap((group) =>
    groups[group].units.map(
      ({ id, title, href }): Offer => ({ href, title: () => tc(title), french: false, area: groups[group].area, ref: id, kinds: ['atelier', 'oral'] }),
    ),
  ),
  ...from(dictations, 'ueben/diktat', 'rechtschreibung', ['dictation']),
  ...from(lessons, 'ueben/lektion', 'lektionen', ['lesson'], { french: false, plain: true }),
  ...from(lifeScenes, 'leben', 'alltag', ['life']),
  ...from(outings, 'ausflug', 'alltag', ['outing']),
  ...from(missions, 'reise', 'alltag', ['mission'], { plain: true }),
  ...mockExams.flatMap(({ id, number, writing }) => {
    const part = (slug: string, title: () => string, rest: Pick<Offer, 'ref' | 'kinds' | 'skill' | 'points'>): Offer => ({
      href: `pruefung/${number}/${slug}`,
      title: () => `${t('Probeprüfung {number}', { number })}: ${title()}`,
      french: false,
      area: 'pruefung',
      ...rest,
    })
    return [
      part('hoeren', () => t('Hören'), { ref: id, kinds: ['mock'], skill: 'listening' }),
      part('lesen', () => t('Lesen'), { ref: id, kinds: ['mock'], skill: 'reading' }),
      part('schreiben', () => t('Schreiben'), { ref: writing.id, kinds: ['text'], points: 'writings' }),
      part('sprechen', () => t('Sprechen'), { ref: id, kinds: ['mock'], skill: 'speaking' }),
    ]
  }),
]

const offerAt = new Map(offers.map((offer) => [offer.href, offer]))
const share = ({ correct, total }: Score) => correct / total

function pastOffer(offer: Offer, entries: LogEntry[], { writings }: State): Past | undefined {
  const { href, title, french, area, ref, kinds, skill, points, plain } = offer
  const done = entries.filter((entry) => entry.kind && kinds.includes(entry.kind) && (!skill || entry.skill === skill))
  if (done.length === 0) return
  const results: Score[] = plain
    ? []
    : points === 'writings'
      ? writings
          .filter((writing) => writing.promptId === ref)
          .toSorted((a, b) => a.at.localeCompare(b.at))
          .flatMap((writing) => writingPoints(writing) ?? [])
          .map((correct) => ({ correct, total: 25 }))
      : points === 'checklist'
        ? entries.filter((entry) => entry.kind === 'checklist')
        : done
  const scores = results.filter(({ total }) => total > 0).map(({ correct, total }) => ({ correct, total }))
  return {
    href,
    title: title(),
    french,
    area,
    at: done.reduce((latest, { at }) => (at > latest ? at : latest), ''),
    times: done.length,
    first: scores[0],
    last: scores.at(-1),
    best: scores.toSorted((a, b) => share(b) - share(a))[0],
  }
}

/** Was von einer Übung schon da ist, nach ihrer Adresse ohne «#/» */
export function pastOf(href: string, state: State): Past | undefined {
  const offer = offerAt.get(href)
  return (
    offer &&
    pastOffer(
      offer,
      state.log.filter((entry) => entry.ref === offer.ref),
      state,
    )
  )
}

const topicCards = new Map<string, string[]>([
  ...grammarTopics.map((topic) => [`g:${topic.id}`, topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`)] as const),
  ...vocabThemes.map((theme) => [`v:${theme.id}`, theme.items.map((item) => `v:${item.id}`)] as const),
])

/** Karten eines Themas. `g:` steht vor Grammatik und Rechtschreibung, `v:` vor Wortschatz, denn manche Kennung gibt es in beiden. */
export const cardsOfTopic = (key: string): string[] => topicCards.get(key) ?? []

/** Alles Gelöste, das Neueste zuerst */
export function solved(state: State): Past[] {
  const byRef = new Map<string, LogEntry[]>()
  for (const entry of state.log) if (entry.ref) byRef.set(entry.ref, [...(byRef.get(entry.ref) ?? []), entry])
  const exercises = offers.flatMap((offer) => pastOffer(offer, byRef.get(offer.ref) ?? [], state) ?? [])
  const topics = topicMastery(state)
    .filter((topic) => topic.started > 0)
    .map(({ id, title, area, started, weak }): Past => {
      const key = `${area === 'vocab' ? 'v' : 'g'}:${id}`
      const reviews = cardsOfTopic(key).map((card) => state.cards[card]?.card.last_review?.getTime() ?? 0)
      return {
        href: `ueben/nochmals/${key}`,
        title: tc(title),
        french: false,
        area: area === 'vocab' ? 'wortschatz' : area === 'spelling' ? 'rechtschreibung' : 'grammatik',
        at: new Date(Math.max(...reviews)).toISOString(),
        cards: { seen: started, weak },
      }
    })
  return [...exercises, ...topics].sort((a, b) => b.at.localeCompare(a.at))
}

const standing = ({ last, cards }: Past) => (last ? share(last) : cards ? 1 - cards.weak / cards.seen : 2)

/** Was am wenigsten sass, zuerst. Ohne Ergebnis kommt es am Schluss. */
export const weakestFirst = (list: Past[]) => list.toSorted((a, b) => standing(a) - standing(b))
