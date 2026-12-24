import { useEffect, type ReactNode } from 'react'
import { stopAudio } from './lib/audio'
import { useRoute } from './lib/route'
import { hasSaveFailed, useStore } from './lib/store'
import { BlitzRun, HuntRun, OrderRun } from './views/Games'
import { Journey, MissionRun } from './views/Journey'
import { ListeningRun } from './views/Listening'
import { Mock, MockList } from './views/Mock'
import { Notebook } from './views/Notebook'
import { Placement } from './views/Placement'
import {
  DictationPage,
  GrammarList,
  GrammarRun,
  LessonList,
  LessonPage,
  ListeningList,
  OwnCards,
  PlanCards,
  PracticeHub,
  ReadingList,
  SpeakingList,
  SpellingList,
  VocabList,
  VocabRun,
  WritingList,
} from './views/Practice'
import { Progress } from './views/Progress'
import { ReadingRun } from './views/Reading'
import { PhraseList, SoundRun, TalkRun, WheelRun } from './views/Speaking'
import { Today } from './views/Today'
import { ModelPage, WritingPage, WritingRun } from './views/Writing'

const pages = [
  { id: 'heute', label: 'Heute' },
  { id: 'ueben', label: 'Üben' },
  { id: 'reise', label: 'Reise' },
  { id: 'pruefung', label: 'Prüfung' },
  { id: 'stand', label: 'Stand' },
]

const practice: Record<string, (id: string) => ReactNode> = {
  hoeren: (id) => (id ? <ListeningRun id={id} /> : <ListeningList />),
  lesen: (id) => (id ? <ReadingRun id={id} /> : <ReadingList />),
  sprechen: () => <SpeakingList />,
  thema: (id) => <TalkRun id={id} />,
  rad: () => <WheelRun />,
  aussprache: (id) => <SoundRun id={id} />,
  wendungen: (id) => <PhraseList id={id} />,
  schreiben: (id) => (id ? <WritingRun id={id} /> : <WritingList />),
  text: (id) => <WritingPage id={id} />,
  muster: (id) => <ModelPage id={id} />,
  ordnen: () => <OrderRun />,
  grammatik: (id) => (id ? <GrammarRun id={id} /> : <GrammarList />),
  wortschatz: (id) => (id ? <VocabRun id={id} /> : <VocabList />),
  rechtschreibung: () => <SpellingList />,
  diktat: (id) => <DictationPage id={id} />,
  karten: () => <OwnCards />,
  fehler: () => <Notebook />,
  jagd: () => <HuntRun />,
  blitz: () => <BlitzRun />,
  lektionen: () => <LessonList />,
  lektion: (id) => <LessonPage id={id} />,
}

function view([page, first = '', second = '']: string[]): ReactNode {
  switch (page) {
    case 'ueben':
      return practice[first]?.(second) ?? <PracticeHub />
    case 'reise':
      return first ? <MissionRun id={first} /> : <Journey />
    case 'pruefung':
      return first ? <Mock number={first} part={second} /> : <MockList />
    case 'stand':
      return <Progress />
    case 'einstufung':
      return <Placement />
    default:
      if (first === 'wiederholen') return <PlanCards kind="review" />
      if (first === 'neu') return <PlanCards kind="new" />
      return <Today />
  }
}

export function App() {
  const route = useRoute()
  const path = route.join('/')
  useStore()
  useEffect(() => {
    scrollTo(0, 0)
    return stopAudio
  }, [path])

  return (
    <div className="shell">
      <header className="top">
        <a className="brand" href="#/heute">
          DELF <b>B2</b>
        </a>
        <nav aria-label="Bereiche">
          {pages.map(({ id, label }) => (
            <a key={id} href={`#/${id}`} aria-current={route[0] === id ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      {hasSaveFailed() && (
        <p className="notice" role="alert">
          Der Lernstand konnte nicht gespeichert werden. Prüfe, ob der Speicher des Browsers voll ist.
        </p>
      )}
      <main key={path}>{view(route)}</main>
    </div>
  )
}
