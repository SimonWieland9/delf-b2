import { ChartNoAxesColumn, Compass, Dumbbell, GraduationCap, House, X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { stopAudio } from './lib/audio'
import { totalKilometres } from './lib/journey'
import { useRoute } from './lib/route'
import { hasSaveFailed, useStore } from './lib/store'
import { Cherries } from './scenes/Friends'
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
import { daysToExam, Progress } from './views/Progress'
import { ReadingRun } from './views/Reading'
import { PhraseList, SoundRun, TalkRun, WheelRun } from './views/Speaking'
import { Today } from './views/Today'
import { ModelPage, WritingPage, WritingRun } from './views/Writing'

const pages = [
  { id: 'heute', label: 'Heute', icon: House },
  { id: 'ueben', label: 'Üben', icon: Dumbbell },
  { id: 'reise', label: 'Reise', icon: Compass },
  { id: 'pruefung', label: 'Prüfung', icon: GraduationCap },
  { id: 'stand', label: 'Stand', icon: ChartNoAxesColumn },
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

/** Übungen, in die ein Unterpunkt des Bereichs Üben gehört */
const parents: Record<string, string> = {
  thema: 'sprechen',
  rad: 'sprechen',
  aussprache: 'sprechen',
  wendungen: 'sprechen',
  text: 'schreiben',
  muster: 'schreiben',
  ordnen: 'schreiben',
  diktat: 'rechtschreibung',
  lektion: 'lektionen',
}

/** Während einer Übung tritt die Navigation zurück. Liefert, wohin das Schliessen führt, sonst null. */
function exitOf([page, first, second]: string[]): string | null {
  if (page === 'einstufung') return 'heute'
  if (page === 'heute' || page === 'reise') return first ? page : null
  if (page === 'pruefung') return second ? `pruefung/${first}` : null
  if (page !== 'ueben' || !first) return null
  if (parents[first]) return `ueben/${parents[first]}`
  if (first === 'jagd' || first === 'blitz') return 'ueben'
  return second ? `ueben/${first}` : null
}

export function App() {
  const route = useRoute()
  const path = route.join('/')
  const { log } = useStore()
  const exit = exitOf(route)
  const overview = !route[1] && pages.some(({ id }) => id === route[0])
  const days = daysToExam()
  useEffect(() => {
    scrollTo(0, 0)
    return stopAudio
  }, [path])

  return (
    <div className={`app ${exit ? 'focus' : ''} ${overview ? 'overview' : ''}`}>
      <header className="side">
        <a className="brand" href="#/heute">
          <Cherries />
          <span>
            DELF <b>B2</b>
          </span>
        </a>
        {exit && (
          <a className="close" href={`#/${exit}`} aria-label="Übung verlassen">
            <X aria-hidden="true" />
          </a>
        )}
        <nav aria-label="Bereiche">
          {pages.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`#/${id}`} aria-current={route[0] === id ? 'page' : undefined}>
              <span className="pill">
                <Icon aria-hidden="true" />
              </span>
              {label}
            </a>
          ))}
        </nav>
        <p className="side-note">
          <strong>{days}</strong> {days === 1 ? 'Tag' : 'Tage'} bis zur Prüfung
          <br />
          <strong>{totalKilometres(log).toLocaleString('de-CH')}</strong> km gereist
        </p>
      </header>
      <div className="content">
        {hasSaveFailed() && (
          <p className="notice" role="alert">
            Der Lernstand konnte nicht gespeichert werden. Prüfe, ob der Speicher des Browsers voll ist.
          </p>
        )}
        <main key={path}>{view(route)}</main>
      </div>
    </div>
  )
}
