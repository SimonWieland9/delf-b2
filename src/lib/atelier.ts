import { trainingSpeaking } from '../content'
import { speakDecks } from '../content/atelier/cards'
import { gradedSets } from '../content/atelier/graded'
import { modelDebates, modelTalks } from '../content/atelier/models'
import { paragraphTasks } from '../content/atelier/paragraphs'
import { writingPlans } from '../content/atelier/plans'
import { reflexUnits } from '../content/atelier/reflexes'
import { sentenceUnits } from '../content/atelier/sentences'
import { theoryBlocks } from '../content/atelier/theory'
import type { Text } from '../i18n'
import type { LogEntry } from './store'

/** Eine Übung der Werkstatt. Unter ihrer Kennung steht sie im Protokoll. */
export interface Unit {
  id: string
  title: string
  minutes: number
  href: string
}

export interface Group {
  area: 'schreiben' | 'sprechen'
  title: Text
  text: Text
  units: Unit[]
}

/** Bei Vorträgen reicht es für Etappen erst, wenn der Plan alle Teile nennt. */
const stagedTalks = trainingSpeaking.filter((prompt) => (prompt.plan?.length ?? 0) >= 4)

const theory = (skill: 'writing' | 'speaking'): Unit[] =>
  theoryBlocks.filter((block) => block.skill === skill).map(({ id, title, minutes }) => ({ id, title, minutes, href: `ueben/theorie/${id}` }))

const units = (list: { id: string; title: string }[], path: string, minutes: number): Unit[] => list.map(({ id, title }) => ({ id, title, minutes, href: `ueben/${path}/${id}` }))

export const groups = {
  'theorie-schreiben': {
    area: 'schreiben',
    title: 'Theorie zum Mitmachen',
    text: 'Kurze Erklärungen, nach jeder gibt es sofort etwas zu tun.',
    units: theory('writing'),
  },
  saetze: {
    area: 'schreiben',
    title: 'Satzwerkstatt',
    text: 'Aus einfachen Sätzen werden Sätze auf Prüfungsniveau.',
    units: units(sentenceUnits, 'satz', 8),
  },
  absaetze: {
    area: 'schreiben',
    title: 'Absatzwerkstatt',
    text: 'Ein Absatz, Schritt für Schritt: Einleitung, Argument, Gegenargument, Schluss.',
    units: units(paragraphTasks, 'absatz', 10),
  },
  urteil: {
    area: 'schreiben',
    title: 'Du bist die Jury',
    text: 'Bewerte drei Texte zur selben Aufgabe und vergleiche dein Urteil. So siehst du, wofür es Punkte gibt.',
    units: units(gradedSets, 'urteil', 15),
  },
  geruest: {
    area: 'schreiben',
    title: 'Ganzer Text mit Gerüst',
    text: 'Sieben kleine Schritte statt einer leeren Seite. Am Schluss hast du einen vollständigen Entwurf.',
    units: writingPlans.map(({ id, question }) => ({ id: `gf-${id}`, title: question, minutes: 40, href: `ueben/geruest/${id}` })),
  },
  'theorie-sprechen': {
    area: 'sprechen',
    title: 'Theorie zum Mitmachen',
    text: 'Kurze Erklärungen, nach jeder gibt es sofort etwas zu tun.',
    units: theory('speaking'),
  },
  reflexe: {
    area: 'sprechen',
    title: 'Sprechreflexe',
    text: 'Hören, umbauen, laut sagen. Läuft von selbst weiter, auch beim Kochen oder Gehen.',
    units: units(reflexUnits, 'reflex', 6),
  },
  sprechkarten: {
    area: 'sprechen',
    title: 'Sprechkarten',
    text: 'Eine Karte, eine kurze Antwort, dann vergleichen. Fünf Karten pro Runde.',
    units: units(speakDecks, 'sprechkarte', 8),
  },
  etappen: {
    area: 'sprechen',
    title: 'Vortrag in Etappen',
    text: 'Zuerst jeden Teil einzeln, dann alles am Stück.',
    units: stagedTalks.map(({ id, title }) => ({ id: `et-${id}`, title, minutes: 15, href: `ueben/etappen/${id}` })),
  },
  modelle: {
    area: 'sprechen',
    title: 'Vorbilder zum Mitsprechen',
    text: 'Ganze Vorträge und Debatten auf Prüfungsniveau: hören, verstehen, mitsprechen.',
    units: units([...modelTalks, ...modelDebates], 'vorbild', 12),
  },
} satisfies Record<string, Group>

export type GroupId = keyof typeof groups

export const groupIds = Object.keys(groups) as GroupId[]

export const isGroup = (id: string): id is GroupId => id in groups

export const groupOf = (unitId: string): GroupId | undefined => groupIds.find((id) => groups[id].units.some((unit) => unit.id === unitId))

export const allUnits: Unit[] = groupIds.flatMap((id) => groups[id].units)

export const timesDone = (log: LogEntry[], id: string) => log.filter((entry) => (entry.kind === 'atelier' || entry.kind === 'oral') && entry.ref === id).length

/** Übungen für den Tagesplan. Ganze Texte und Vorträge plant er selbst ein. */
export const dailyWriting = [groups['theorie-schreiben'].units, groups.saetze.units, groups.absaetze.units, groups.urteil.units]
export const dailySpeaking = [groups['theorie-sprechen'].units, groups.reflexe.units, groups.sprechkarten.units, groups.modelle.units, groups.etappen.units]
