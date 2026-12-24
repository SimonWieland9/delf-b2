import type { ReactNode } from 'react'
import { groupOf, groups, isGroup } from '../../lib/atelier'
import { BlockRun } from './BlockRun'
import { CardRun } from './CardRun'
import { JudgeRun } from './JudgeRun'
import { SpeakingHome, WorkshopList, WritingHome } from './Lists'
import { ModelRun } from './ModelRun'
import { ParagraphRun } from './ParagraphRun'
import { Unknown } from './parts'
import { ReflexRun } from './ReflexRun'
import { ScaffoldRun } from './ScaffoldRun'
import { SentenceRun } from './SentenceRun'
import { StageRun } from './StageRun'

export { WritingHome }

/** Adressen der Werkstatt unter «Üben» */
export const atelier: Record<string, (id: string) => ReactNode> = {
  sprechen: () => <SpeakingHome />,
  werkstatt: (id) => (isGroup(id) ? <WorkshopList id={id} /> : <Unknown />),
  theorie: (id) => <BlockRun id={id} key={id} />,
  satz: (id) => <SentenceRun id={id} />,
  absatz: (id) => <ParagraphRun id={id} />,
  urteil: (id) => <JudgeRun id={id} />,
  geruest: (id) => <ScaffoldRun id={id} />,
  reflex: (id) => <ReflexRun id={id} />,
  sprechkarte: (id) => <CardRun id={id} />,
  etappen: (id) => <StageRun id={id} />,
  vorbild: (id) => <ModelRun id={id} />,
}

/** Wohin das Schliessen einer Übung der Werkstatt führt */
export function atelierExit(page: string, id: string): string | null {
  if (page === 'werkstatt') return isGroup(id) ? `ueben/${groups[id].area}` : 'ueben'
  if (page === 'sprechen' || !(page in atelier)) return null
  const prefix = page === 'geruest' ? 'gf-' : page === 'etappen' ? 'et-' : ''
  const group = groupOf(prefix + id)
  return group ? `ueben/werkstatt/${group}` : 'ueben'
}
