import {
  BookOpen,
  Bookmark,
  Briefcase,
  ChevronRight,
  Compass,
  Dices,
  Footprints,
  GraduationCap,
  Headphones,
  House,
  Languages,
  Layers,
  ListChecks,
  Mic,
  PawPrint,
  PenLine,
  Play,
  RefreshCw,
  RotateCcw,
  Ruler,
  Shirt,
  Stamp as StampIcon,
  Target,
  Timer,
  TrendingUp,
  type LucideIcon,
  Map as MapIcon,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { stations } from '../content/route'
import { t, type Text } from '../i18n'
import { getOwner } from '../lib/account'
import { lookOf } from '../lib/avatar'
import { examOf } from '../lib/goal'
import { go } from '../lib/route'
import { setTour, useStore, type State } from '../lib/store'
import { useSync } from '../lib/sync'
import { Avatar } from '../scenes/Avatar'
import { Cherries, Dog } from '../scenes/Friends'
import { Scene } from '../scenes/Scene'
import { Account } from './Account'
import { GoalPicker } from './Goal'
import { Confetti, Tile, type Tone } from './look'
import { sections } from './Placement'
import { Create, OwnDog, Stage, useScenes } from './Room'

interface Page {
  id: string
  title: Text
  lead: Text
  items: { icon: LucideIcon; tone: Tone; title: Text; text: Text }[]
}

/** Je Bereich eine Seite: was man dort lernt und wie man es braucht */
const pages: Page[] = [
  {
    id: 'heute',
    title: 'Heute: dein Tagesplan',
    lead: 'Hier beginnst du jeden Tag. Der Plan stellt zusammen, was du gerade am meisten brauchst.',
    items: [
      { icon: Play, tone: 'speaking', title: 'Schritt für Schritt', text: 'Starte die heutige Einheit und mach einen Schritt nach dem anderen, von oben nach unten.' },
      { icon: Timer, tone: 'listening', title: '20, 45 oder 90 Minuten', text: 'Wähle, wie viel Zeit du heute hast. Der Plan passt sich an.' },
      { icon: RefreshCw, tone: 'plain', title: 'Etwas passt dir nicht?', text: 'Die zwei Pfeile neben einem Schritt schlagen dir eine andere Übung vor.' },
      { icon: Layers, tone: 'sun', title: 'Karten', text: 'Wörter und Regeln kommen wieder, kurz bevor du sie vergisst. Darum lohnt es sich, fast jeden Tag kurz zu wiederholen.' },
      { icon: Target, tone: 'reading', title: 'Drei Tagesziele', text: 'Karten, ein Prüfungsteil und laut sprechen. Wer alle drei schafft, verdient am meisten Kirschen.' },
    ],
  },
  {
    id: 'pruefungsteile',
    title: 'Üben: die vier Prüfungsteile',
    lead: 'Unter «Üben» wählst du selbst. Oben stehen die vier Teile, aus denen die Prüfung besteht.',
    items: [
      { icon: Headphones, tone: 'listening', title: 'Hören', text: 'Lange und kurze Tondokumente mit Fragen wie in der Prüfung.' },
      { icon: BookOpen, tone: 'reading', title: 'Lesen', text: 'Artikel mit Fragen und Meinungen, die du den richtigen Personen zuordnest.' },
      { icon: PenLine, tone: 'writing', title: 'Schreiben', text: 'In der Werkstatt übst du Sätze, Absätze und Schreibpläne. Danach schreibst du ganze Texte und lässt sie korrigieren.' },
      { icon: Mic, tone: 'speaking', title: 'Sprechen', text: 'Aussprache, Wendungen, Vortrag und Debatte. Sprich immer laut, du kannst dich aufnehmen und anhören.' },
    ],
  },
  {
    id: 'grundlagen',
    title: 'Üben: Grundlagen und Spiele',
    lead: 'Weiter unten auf derselben Seite findest du alles, was du für die vier Teile brauchst.',
    items: [
      { icon: ListChecks, tone: 'sun', title: 'Prüfungsstoff', text: 'Alle Themen zum Nachlesen: Grammatik, Rechtschreibung und Wortschatz.' },
      { icon: Ruler, tone: 'plain', title: 'Grammatik und Verben', text: 'Zuerst Beispiele und die Regel, dann Übungen. Verben trainierst du in elf Zeiten.' },
      { icon: Languages, tone: 'plain', title: 'Wortschatz und Rechtschreibung', text: 'Neue Wörter nach Themen, dazu Regeln und Diktate.' },
      { icon: Bookmark, tone: 'plain', title: 'Fehlerheft und eigene Karten', text: 'Deine Fehler sammeln sich mit der Regel dazu. Wörter, die du dir merken willst, werden zu Karten.' },
      { icon: Dices, tone: 'sun', title: 'Zwischendurch spielen', text: 'Blitzrunde, Verbwürfel, Fehlerjagd und Sprechrad dauern nur wenige Minuten.' },
      { icon: RotateCcw, tone: 'speaking', title: 'Nochmals lösen', text: 'Erledigte Übungen kannst du wiederholen und mit deinem letzten Ergebnis vergleichen.' },
    ],
  },
  {
    id: 'reise',
    title: 'Reise: Französisch im Gespräch',
    lead: 'Mit jeder Übung reist du mit Cerise ein Stück weiter durch die Länder, in denen man Französisch spricht.',
    items: [
      { icon: Compass, tone: 'reading', title: 'Kilometer sammeln', text: 'Jede richtige Antwort bringt euch weiter, am meisten aber jede Minute, in der du laut sprichst.' },
      { icon: StampIcon, tone: 'speaking', title: '{n} Station mit Stempel | {n} Stationen mit Stempel', text: 'An jeder Station wartet eine Szene, in der du auf Französisch antwortest. Dafür gibt es einen Stempel.' },
      { icon: MapIcon, tone: 'sun', title: 'Ausflüge', text: 'In jeder Stadt schaust du dir Sehenswürdigkeiten an, mit Cerise oder allein, und bringst ein Andenken mit.' },
    ],
  },
  {
    id: 'pruefung',
    title: 'Prüfung: der Ernstfall zur Probe',
    lead: 'Hier übst du unter echten Bedingungen, mit Uhr und Punkten.',
    items: [
      { icon: GraduationCap, tone: 'writing', title: 'Sechs Probeprüfungen', text: 'Jede hat alle vier Teile. Mach sie am besten am selben Wochenende und ohne Wörterbuch.' },
      { icon: Timer, tone: 'listening', title: 'Nicht zu früh', text: 'Heb sie dir auf. Der Tagesplan sagt dir, wann es Zeit für die nächste ist.' },
    ],
  },
  {
    id: 'stand',
    title: 'Stand: wie weit du bist',
    lead: 'Hier siehst du, was schon sitzt und was noch Übung braucht.',
    items: [
      { icon: TrendingUp, tone: 'reading', title: 'Niveau und Prognose', text: 'Dein Niveau in jedem Bereich und die Punktzahl, mit der du heute rechnen könntest.' },
      { icon: Target, tone: 'speaking', title: 'Dein eigenes Ziel', text: 'Hier siehst du, wie weit es noch bis zu deiner Punktzahl ist. Du kannst sie jederzeit ändern, und der Plan passt sich an.' },
    ],
  },
  {
    id: 'zimmer',
    title: 'Zimmer und Alltag mit Cerise',
    lead: 'Für jede Übung bekommst du Kirschen. Damit kaufst du ein, und Cerise freut sich über deine Zeit.',
    items: [
      { icon: Shirt, tone: 'writing', title: 'Kleider und Boutiquen', text: 'Tippe auf deine Kirschen, dann bist du im Zimmer. Neue Boutiquen öffnen mit jeder Station der Reise.' },
      { icon: PawPrint, tone: 'speaking', title: 'Cerise versorgen', text: 'Füttere sie, spiel mit ihr und streichle sie. Eine Tagesportion Futter ist gratis.' },
      { icon: Footprints, tone: 'reading', title: 'Alltag auf Französisch', text: 'Jeden Tag passiert etwas: beim Einkaufen, auf dem Spaziergang oder in der Tierarztpraxis. Du löst es auf Französisch.' },
      { icon: Briefcase, tone: 'listening', title: 'Dein Beruf', text: 'Such dir im Alltag einen Beruf aus. Er bringt eigene Situationen mit und lässt sich wechseln.' },
    ],
  },
]

/** Ohne Prüfung entfällt die Seite dazu, und beim Stand geht es nicht um Punkte. */
const freeStand: Page = {
  id: 'stand',
  title: 'Stand: wie weit du bist',
  lead: 'Hier siehst du, was schon sitzt und was noch Übung braucht.',
  items: [
    { icon: TrendingUp, tone: 'reading', title: 'Niveau und Woche', text: 'Dein Niveau in jedem Bereich, dein Pensum der Woche und deine Sprechzeit.' },
    { icon: Target, tone: 'speaking', title: 'Doch noch eine Prüfung?', text: 'Unter «Mein Ziel» wechselst du jederzeit, zum Beispiel zur Prüfung mit deinem Datum. Dein Lernstand bleibt.' },
  ],
}
const pagesOf = (state: State) => (examOf(state) ? pages : pages.filter(({ id }) => id !== 'pruefung').map((page) => (page.id === 'stand' ? freeStand : page)))

/** Figur und Hund kommen nur vor, solange sie noch fehlen. */
const stepsOf = (state: State) => ['start', ...(!state.avatar ? ['figur'] : !state.dog?.fixed ? ['hund'] : []), 'ziel', ...pagesOf(state).map(({ id }) => id), 'los']

// Ankommen -------------------------------------------------------------------

/** Links aus der Bestätigungsmail liest erst die Anmeldung, sie dürfen nicht verschwinden. */
const fromMail = (page: string) => /^(access_token|error)/.test(page)

/**
 * Führt beim ersten Mal zum Rundgang und liefert so lange `true`, wie noch unklar ist, wohin es geht.
 * Wer sich auf einem neuen Gerät anmeldet, hat vielleicht schon gelernt. Deshalb wartet die Seite dann den Abgleich ab.
 */
export function useArrival([page, step]: string[], busy: boolean): boolean {
  const { tour, log } = useStore()
  const status = useSync()
  const [offered, setOffered] = useState(false)
  const [late, setLate] = useState(false)
  const owner = getOwner()
  const fresh = !tour && log.length === 0
  const atDoor = page === 'rundgang' && step === 'konto'
  const waiting = !!owner && fresh && !late && (status === 'off' || status === 'signed-out' || status === 'syncing')
  const touring = page === 'rundgang' && !(atDoor && owner)

  let target: string | null = null
  if (!busy && !touring && !fromMail(page) && !waiting) {
    if (fresh && !offered && (!owner || status === 'synced')) target = owner ? 'rundgang' : 'rundgang/konto'
    else if (atDoor) target = 'heute'
  }
  useEffect(() => {
    if (touring) setOffered(true)
  }, [touring])
  useEffect(() => {
    if (target) location.replace(`#/${target}`)
  }, [target])
  useEffect(() => {
    if (!waiting) return
    const timer = setTimeout(() => setLate(true), 6000)
    return () => clearTimeout(timer)
  }, [waiting])
  return !!target || (waiting && !busy && !touring && !offered)
}

export const Arriving = () => (
  <div className="tour-wait" role="status">
    <Dog />
    <p>{t('Einen Moment …')}</p>
  </div>
)

// Seiten ---------------------------------------------------------------------

function Friends({ scene, cheer }: { scene: string; cheer?: boolean }) {
  const state = useStore()
  return (
    <Scene id={scene} className="tour-scene">
      <div className="actors">
        {state.avatar && <Avatar look={lookOf(state)} mood={cheer ? 'jubelt' : 'winkt'} />}
        <Dog mood={cheer ? 'happy' : 'sit'} />
      </div>
      {cheer && <Confetti />}
    </Scene>
  )
}

/** Erster Besuch ohne Konto */
const Door = () => (
  <div className="tour">
    <Friends scene="m-1" />
    <h1>{t('Willkommen bei DELF B2')}</h1>
    <p className="lead">{t('Hier lernst du Französisch auf dem Niveau B2, mit oder ohne Prüfung, begleitet von der Hündin Cerise.')}</p>
    <p>{t('Du brauchst Vorkenntnisse, etwa Niveau B1: Du verstehst einfache Artikel und kannst von deinem Alltag erzählen.')}</p>
    <Account newcomer />
    <div className="row">
      <button type="button" onClick={() => go('rundgang/start')}>
        {t('Ohne Konto weiter')}
      </button>
    </div>
    <p className="hint">{t('Ohne Konto liegt dein Lernstand nur auf diesem Gerät. Ein Konto kannst du später unter «Profil» erstellen und alles mitnehmen.')}</p>
  </div>
)

function Start({ next }: { next: string }) {
  const { avatar, dog } = useStore()
  return (
    <div className="tour">
      <Friends scene="m-1" />
      <h1>{t('Schön, dass du da bist')}</h1>
      <p className="lead">
        {!avatar
          ? t('Zuerst machst du deine Figur und suchst dir deinen Hund aus. Danach zeigen wir dir in wenigen Minuten, was du wo lernst.')
          : dog?.fixed
            ? t('In wenigen Minuten siehst du, was du wo lernst und wie du die Werkzeuge brauchst.')
            : t('Zuerst legst du fest, welcher Hund Cerise ist. Danach zeigen wir dir in wenigen Minuten, was du wo lernst.')}
      </p>
      <p>{t('Mit dem Knopf für DE und FR stellst du Menü und Erklärungen um. Die Aufgaben sind immer auf Französisch.')}</p>
      <div className="row">
        <a className="button primary" href={`#/rundgang/${next}`}>
          {t('Los geht’s')}
        </a>
        <button
          type="button"
          className="quiet"
          onClick={() => {
            setTour('done')
            go('heute')
          }}
        >
          {t('Überspringen')}
        </button>
      </div>
      <p className="hint">{t('Den Rundgang findest du später jederzeit unter «Profil».')}</p>
    </div>
  )
}

/** Für alle, die schon eine Figur haben: Cerise einmal bewusst festlegen */
function ChooseDog({ next }: { next: string }) {
  const state = useStore()
  const { action, show } = useScenes()
  return (
    <div className="room">
      <div className="room-stage">
        <Stage scene="m-1" look={lookOf(state)} action={action} />
      </div>
      <div className="room-tools">
        <h1>{t('Dein Hund')}</h1>
        <OwnDog onLove={() => show([{ kind: 'love' }, 1200])} onFix={() => go(`rundgang/${next}`)}>
          <a className="button" href={`#/rundgang/${next}`}>
            {t('Später entscheiden')}
          </a>
        </OwnDog>
      </div>
    </div>
  )
}

function ChooseGoal({ back, next }: { back: string; next: string }) {
  return (
    <div className="tour">
      <h1>{t('Was ist dein Ziel?')}</h1>
      <p className="lead">{t('Lernst du auf eine Prüfung hin oder für dich? Danach richtet sich, was und wie viel du übst.')}</p>
      <GoalPicker label="Weiter" onSave={() => go(`rundgang/${next}`)}>
        <a className="button" href={`#/rundgang/${back}`}>
          {t('Zurück')}
        </a>
      </GoalPicker>
    </div>
  )
}

function Explain({ page, back, next }: { page: Page; back: string; next: string }) {
  const pages = pagesOf(useStore())
  const index = pages.indexOf(page)
  return (
    <div className="tour">
      <p className="meta">{t('{value} von {target}', { value: index + 1, target: pages.length })}</p>
      <div className="tour-steps" aria-hidden="true">
        {pages.map(({ id }, position) => (
          <span key={id} className={position <= index ? 'on' : ''} />
        ))}
      </div>
      <h1>{t(page.title)}</h1>
      <p className="lead">{t(page.lead)}</p>
      <ul className="tour-list">
        {page.items.map(({ icon, tone, title, text }) => (
          <li key={title}>
            <Tile icon={icon} tone={tone} />
            <div>
              <strong>{t(title, { n: stations.length })}</strong>
              <p>{t(text)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="row tour-turn">
        <a className="button" href={`#/rundgang/${back}`}>
          {t('Zurück')}
        </a>
        <a className="button primary" href={`#/rundgang/${next}`}>
          {t('Weiter')}
          <ChevronRight aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

function Finish() {
  const { placement } = useStore()
  const open = sections.some(({ id }) => !placement[id])
  useEffect(() => setTour('done'), [])
  return (
    <div className="tour">
      <Friends scene="m-1" cheer />
      <h1>{t('Jetzt kennst du dich aus')}</h1>
      <p className="lead">
        {open
          ? t('Beginne am besten mit der Einstufung: acht Teile, die du auf mehrere Tage verteilen kannst. Danach passt dein Tagesplan genau zu dir.')
          : t('Dein Tagesplan wartet schon auf dich.')}
      </p>
      <p>
        <Cherries className="inline" /> {t('Neben jeder Übung steht, wie lange sie dauert und wie viele Kirschen sie bringt.')}
      </p>
      <div className="row">
        {open && (
          <a className="button primary" href="#/einstufung">
            <Target aria-hidden="true" />
            {t('Einstufung beginnen')}
          </a>
        )}
        <a className={open ? 'button' : 'button primary'} href="#/heute">
          <House aria-hidden="true" />
          {t('Zum Tagesplan')}
        </a>
      </div>
    </div>
  )
}

/** Rundgang beim ersten Mal, später unter «Profil» wieder zu sehen */
export function Tour({ step }: { step: string }) {
  const state = useStore()
  const door = step === 'konto'
  useEffect(() => {
    if (!door) setTour('begun')
  }, [door])
  if (door) return <Door />
  const steps = stepsOf(state)
  // Figur und Hund verschwinden, sobald sie gewählt sind. Wer dorthin zurückblättert, landet beim Ziel.
  const id = steps.includes(step) ? step : step ? 'ziel' : 'start'
  const at = steps.indexOf(id)
  const next = steps[at + 1]
  const page = pagesOf(state).find((entry) => entry.id === id)
  if (page) return <Explain key={id} page={page} back={steps[at - 1]} next={next} />
  if (id === 'figur') return <Create onDone={() => go(`rundgang/${next}`)} />
  if (id === 'hund') return <ChooseDog next={next} />
  if (id === 'ziel') return <ChooseGoal back={steps[at - 1]} next={next} />
  if (id === 'los') return <Finish />
  return <Start next={next} />
}

/** Auf der Startseite, bis der Rundgang gemacht oder übersprungen ist */
export function TourCard() {
  const { tour } = useStore()
  if (tour === 'done') return null
  return (
    <a className="panel callout" href="#/rundgang">
      <Tile icon={Compass} tone="reading" />
      <span>
        <strong>{tour ? t('Rundgang fortsetzen') : t('Lern die Seite kennen')}</strong>
        <span>{t('Was du wo lernst, in wenigen Minuten erklärt.')}</span>
      </span>
      <ChevronRight aria-hidden="true" />
    </a>
  )
}
