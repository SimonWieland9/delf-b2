import type { Beat, CastId } from '../life/types'
import type { Gloss, VoiceId } from '../../lib/types'

/** Gezeichnete Sehenswürdigkeiten, siehe scenes/sights.tsx */
export type SightId =
  | 'chaumont'
  | 'automates'
  | 'latenium'
  | 'bastions'
  | 'cern'
  | 'escalade'
  | 'tetedor'
  | 'traboule'
  | 'lumieres'
  | 'calanque'
  | 'if'
  | 'vieuxport'
  | 'canal'
  | 'minotaure'
  | 'espace'
  | 'dune'
  | 'citeduvin'
  | 'cannele'
  | 'ligneverte'
  | 'pommeraye'
  | 'lu'
  | 'zinneke'
  | 'bd'
  | 'grandplace'
  | 'montroyal'
  | 'reso'
  | 'bagel'
  | 'ngor'
  | 'goree'
  | 'ceebu'
  | 'orangerie'
  | 'horloge'
  | 'noel'
  | 'bouquinistes'
  | 'louvre'
  | 'montmartre'

/** Was durch das Bild schwebt */
export type Air = 'schnee' | 'blaetter' | 'gischt' | 'funken' | 'blueten' | 'papier'

/** Stelle im Bild, die sich antippen lässt. Masse wie in der Zeichnung: 320 × 200. */
export interface Spot {
  x: number
  y: number
  name: string
  text: string
}

/** Nur diese Schritte kommen auf Ausflügen vor. */
export type OutingBeat = Extract<Beat, { kind: 'say' | 'pick' | 'fork' }>

export interface Stop {
  /** Kennung der Zeichnung: eine Sehenswürdigkeit oder das Bild der Station */
  scene: string
  name: string
  arrive: string
  air?: Air
  spots: Spot[]
  who: string
  cast: CastId
  voice: VoiceId
  beats: OutingBeat[]
}

export type Company = 'hund' | 'allein'

export interface Outing {
  /** Station und Begleitung, etwa «m-3-hund». Nie ändern, daran hängen Protokoll und Andenken. */
  id: string
  station: string
  company: Company
  title: string
  intro: string
  stops: Stop[]
  /** Andenken, gezeichnet in scenes/souvenirs.tsx */
  souvenir: { name: string; text: string }
  words: Gloss[]
  /** Eintrag im Reisetagebuch */
  end: string
}
