import { X } from 'lucide-react'
import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { locale, setLanguage, t, useLanguage, type Text } from './i18n'
import { outingById } from './content/outings'
import { stopAudio } from './lib/audio'
import { totalKilometres } from './lib/journey'
import { isWork } from './lib/life'
import { areaOf, enter, origin, positionOf, useRoute, useRuns } from './lib/route'
import { useDay, useNewVersion } from './lib/version'
import { openPage } from './lib/stopwatch'
import { hasSaveFailed, useStore } from './lib/store'
import { balance } from './lib/purse'
import { Cherries } from './scenes/Friends'
import { AgainList, AgainTopic } from './views/Again'
import { BlitzRun, HuntRun, OrderRun } from './views/Games'
import { Experience } from './views/Experience'
import { Journey, journeyTabs, MissionRun } from './views/Journey'
import { JobPage, Life } from './views/Life'
import { LifeRun, WalkRun } from './views/LifeRun'
import { OutingPage } from './views/Outing'
import { ListeningRun } from './views/Listening'
import { Mock, MockList } from './views/Mock'
import { MistakeRun, Notebook } from './views/Notebook'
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
  SpellingList,
  VocabList,
  VocabRun,
} from './views/Practice'
import { Programme, TopicPage, WordPage } from './views/Programme'
import { Privacy } from './views/Privacy'
import { Profile, ProfileLink } from './views/Profile'
import { daysToExam } from './lib/goal'
import { useMailLink } from './lib/sync'
import { countdown, Progress } from './views/Progress'
import { Guard } from './views/Rescue'
import { ReadingRun } from './views/Reading'
import { PhraseList, SoundRun, TalkRun, WheelRun } from './views/Speaking'
import { Price, Room } from './views/Room'
import { Today } from './views/Today'
import { Arriving, Tour, useArrival } from './views/Tour'
import { WeakRun } from './views/Weak'
import { DiceRun, FormsRun, TimeRun, VerbHub, VerbPage } from './views/Verbs'
import { atelier, atelierExit, WritingHome } from './views/atelier'
import { ModelPage, WritingPage, WritingRun } from './views/Writing'
import { ChartNoAxesColumn, Compass, Dumbbell, GraduationCap, House, type Sign } from './scenes/signs'

const pages: { id: string; label: Text; icon: Sign }[] = [
  { id: 'heute', label: 'Heute', icon: House },
  { id: 'ueben', label: 'Üben', icon: Dumbbell },
  { id: 'pruefung', label: 'Prüfung', icon: GraduationCap },
  { id: 'erleben', label: 'Erleben', icon: Compass },
  { id: 'stand', label: 'Stand', icon: ChartNoAxesColumn },
]

const practice: Record<string, (id: string) => ReactNode> = {
  ...atelier,
  hoeren: (id) => (id ? <ListeningRun id={id} /> : <ListeningList />),
  lesen: (id) => (id ? <ReadingRun id={id} /> : <ReadingList />),
  thema: (id) => <TalkRun id={id} />,
  rad: () => <WheelRun />,
  aussprache: (id) => <SoundRun id={id} />,
  wendungen: (id) => <PhraseList id={id} />,
  schreiben: (id) => (id ? <WritingRun id={id} /> : <WritingHome />),
  text: (id) => <WritingPage id={id} />,
  muster: (id) => <ModelPage id={id} />,
  ordnen: () => <OrderRun />,
  grammatik: (id) => (id ? <GrammarRun id={id} /> : <GrammarList />),
  verben: (id) => (id ? <VerbPage id={id} /> : <VerbHub />),
  wuerfel: () => <DiceRun />,
  zeitreise: () => <TimeRun />,
  formen: () => <FormsRun />,
  wortschatz: (id) => (id ? <VocabRun id={id} /> : <VocabList />),
  rechtschreibung: () => <SpellingList />,
  diktat: (id) => <DictationPage id={id} />,
  karten: () => <OwnCards />,
  fehler: () => <Notebook />,
  schwach: () => <WeakRun />,
  erledigt: (id) => <AgainList area={id} />,
  nochmals: (id) => <AgainTopic id={id} />,
  fehlerrunde: () => <MistakeRun />,
  jagd: () => <HuntRun />,
  blitz: () => <BlitzRun />,
  programm: (id) => <Programme id={id} />,
  stoff: (id) => <TopicPage id={id} />,
  woerter: (id) => <WordPage id={id} />,
  lektionen: () => <LessonList />,
  lektion: (id) => <LessonPage id={id} />,
}

const isJourney = (tab: string) => journeyTabs.some(({ id }) => id === tab)

function view([page, first = '', second = '']: string[]): ReactNode {
  switch (page) {
    case 'ueben':
      return practice[first]?.(second) ?? <PracticeHub />
    case 'reise':
      return isJourney(first) ? <Journey tab={first} /> : <MissionRun id={first} />
    case 'ausflug':
      return first ? <OutingPage id={first} /> : <Journey tab="" />
    case 'erleben':
      return <Experience />
    case 'beruf':
      return <JobPage />
    case 'leben':
      return first === 'balade' ? <WalkRun /> : first ? <LifeRun id={first} /> : <Life />
    case 'pruefung':
      return first ? <Mock number={first} part={second} /> : <MockList />
    case 'stand':
      return first === 'geraete' ? <Profile /> : <Progress tab={first} />
    case 'profil':
      return <Profile />
    case 'datenschutz':
      return <Privacy />
    case 'zimmer':
      return <Room tab={first} place={second} />
    case 'einstufung':
      return <Placement />
    case 'rundgang':
      return <Tour step={first} />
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
  fehlerrunde: 'fehler',
  lektion: 'lektionen',
  nochmals: 'erledigt',
  wuerfel: 'verben',
  zeitreise: 'verben',
  formen: 'verben',
}

/** Während einer Übung tritt die Navigation zurück. Liefert, wohin das Schliessen führt, sonst null. */
function exitOf([page, first = '', second]: string[]): string | null {
  if (page === 'einstufung' || page === 'rundgang') return 'heute'
  if (page === 'reise') return isJourney(first) ? null : 'reise'
  if (page === 'leben') return first ? (isWork(first) ? 'beruf' : 'leben') : null
  if (page === 'heute') return first ? page : null
  // Die Auswahl einer Stadt ist noch keine Übung.
  if (page === 'ausflug') return outingById.has(first) ? `ausflug/${outingById.get(first)!.station}` : null
  if (page === 'pruefung') return second ? `pruefung/${first}` : null
  if (page !== 'ueben' || !first) return null
  const list = atelierExit(first, second)
  if (list) return list
  if (first === 'programm' || first === 'stoff' || first === 'woerter' || first === 'erledigt') return null
  if (parents[first]) return `ueben/${parents[first]}`
  if (first === 'jagd' || first === 'blitz' || first === 'schwach') return 'ueben'
  return second ? `ueben/${first}` : null
}

export function App() {
  const route = useRoute()
  const path = route.join('/')
  const runs = useRuns()
  const state = useStore()
  const { log } = state
  const cherries = balance(state)
  const usual = exitOf(route)
  enter(path, usual !== null)
  const exit = usual && (origin() ?? usual)
  const area = areaOf(route)
  const overview = !exit && (['reise', 'beruf'].includes(route[0]) || (!route[1] && pages.some(({ id }) => id === route[0])))
  const room = route[0] === 'zimmer'
  const standing = route[0] === 'stand'
  const days = daysToExam(state)
  const chosen = useLanguage()
  const today = useDay()
  const touring = route[0] === 'rundgang'
  // Wer über einen Link kommt, der woanders hinführt, sieht zuerst das.
  const elsewhere = useMailLink() !== null || route[0] === 'datenschutz'
  const arriving = useArrival(route, elsewhere || (!!exit && !touring))
  const outdated = useNewVersion()
  useLayoutEffect(() => {
    scrollTo(0, positionOf(path))
  }, [path, runs])
  useEffect(() => {
    openPage(path)
    return stopAudio
  }, [path, runs])
  useEffect(() => {
    document.documentElement.lang = locale()
  }, [chosen])

  return (
    <div className={`app ${exit ? 'focus' : ''} ${overview || standing || room || touring || route[0] === 'profil' ? 'overview' : ''}`}>
      <header className="side">
        <a className="brand" href="#/heute">
          <Cherries />
          <span>
            DELF <b>B2</b>
          </span>
        </a>
        <a className="purse" href="#/zimmer" aria-current={room ? 'page' : undefined}>
          <em>{t('Mein Zimmer')}</em>
          <span key={cherries}>
            <Price value={cherries} />
          </span>
        </a>
        <div className="language" role="group" aria-label="Sprache, langue">
          <button type="button" lang="de" aria-label="DE, Deutsch" aria-pressed={chosen === 'de'} onClick={() => void setLanguage('de')}>
            DE
          </button>
          <button type="button" lang="fr" aria-label="FR, Français" aria-pressed={chosen === 'fr'} onClick={() => void setLanguage('fr')}>
            FR
          </button>
        </div>
        <ProfileLink current={route[0] === 'profil'} />
        {exit && (
          <a className="close" href={`#/${exit}`} aria-label={touring ? t('Rundgang schliessen') : t('Übung verlassen')}>
            <X aria-hidden="true" />
          </a>
        )}
        <nav aria-label={t('Bereiche')}>
          {pages.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`#/${id}`} aria-current={area === id ? 'page' : undefined}>
              <span className="pill">
                <Icon aria-hidden="true" />
              </span>
              {t(label)}
            </a>
          ))}
        </nav>
        <p className="side-note">
          {days === Infinity ? null : days > 0 ? (
            <>
              <strong>{days}</strong> {t('Tag bis zur Prüfung | Tage bis zur Prüfung', { n: days })}
            </>
          ) : (
            countdown(state)
          )}
          {days !== Infinity && <br />}
          <strong>{totalKilometres(log).toLocaleString(locale())}</strong> {t('km gereist')}
        </p>
      </header>
      <div className="content">
        {hasSaveFailed() && (
          <p className="notice" role="alert">
            {t('Der Lernstand konnte nicht gespeichert werden. Prüfe, ob der Speicher des Browsers voll ist.')}
          </p>
        )}
        {outdated && !exit && (
          <p className="notice update" role="status">
            {t('Es gibt eine neue Fassung der Seite.')}{' '}
            <button type="button" onClick={() => location.reload()}>
              {t('Jetzt laden')}
            </button>
          </p>
        )}
        <main key={standing ? `stand ${today}` : overview ? `${path} ${today}` : room || touring ? route[0] : `${path} ${runs}`}>
          <Guard>{arriving ? <Arriving /> : view(route)}</Guard>
        </main>
      </div>
    </div>
  )
}
