import { dailyScenes } from './daily'
import { dogScenes } from './dog'
import { jobScenesA } from './jobs-a'
import { jobScenesB } from './jobs-b'
import { jobScenesC } from './jobs-c'
import type { Text } from '../../i18n'
import type { GoalId, LifeScene } from './types'

export * from './people'
export * from './types'
export * from './walks'

export const lifeScenes: LifeScene[] = [...dogScenes, ...dailyScenes, ...jobScenesA, ...jobScenesB, ...jobScenesC]
export const sceneById = new Map(lifeScenes.map((scene) => [scene.id, scene]))

/** Wozu die Situation in der Prüfung nützt */
export const goals: Record<GoalId, { title: Text; text: Text }> = {
  reklamieren: { title: 'Reklamieren', text: 'Problem schildern, Forderung stellen, höflich bleiben: So ist der formelle Brief in der Prüfung aufgebaut.' },
  verhandeln: { title: 'Verhandeln', text: 'Auf Einwände antworten und standhaft bleiben: Das verlangt die Debatte im mündlichen Teil.' },
  ueberzeugen: { title: 'Überzeugen', text: 'Meinung, Argument, Beispiel: Daraus bestehen dein Vortrag und dein Text in der Prüfung.' },
  erzaehlen: { title: 'Genau erzählen', text: 'Der Reihe nach und in den richtigen Zeiten: Damit werden deine Beispiele in Text und Vortrag lebendig.' },
  zuhoeren: { title: 'Genau hinhören', text: 'Einzelheiten in Meldungen und Gesprächen erfassen: Das prüft das Hörverstehen.' },
  lesen: { title: 'Genau lesen', text: 'Bedingungen, Ausnahmen und Standpunkte finden: Das prüft das Leseverstehen.' },
  schreiben: { title: 'Passend schreiben', text: 'Ton, Aufbau und Grussformel treffen: Dafür gibt es im schriftlichen Teil eigene Punkte.' },
  vermitteln: { title: 'Vermitteln', text: 'Zwei Seiten verstehen und abwägen: Das macht deine Debatte und deinen Text ausgewogen.' },
}
