import { BookHeart, ChartNoAxesCombined, ConciergeBell, Footprints, House, Newspaper, Play, Presentation, RefreshCw, Scale, ShoppingBag, Stethoscope, type LucideIcon } from 'lucide-react'
import { Check as CheckSign, PawPrint as PawSign, ShoppingBasket as BasketSign, type Sign } from '../scenes/signs'
import { Fragment, useState, type ReactNode } from 'react'
import { goals, jobs, jobTitle, lifeScenes, type JobId, type LifeScene } from '../content/life'
import { locale, t } from '../i18n'
import { healthOf } from '../lib/cerise'
import { fit } from '../lib/forms'
import { careerOf, diary, jobOf, jobScene, playedToday, sceneOfDay, timesPlayed } from '../lib/life'
import { isDone, storedPlan } from '../lib/plan'
import { setSettings, useStore } from '../lib/store'
import { Avatar } from '../scenes/Avatar'
import { workers } from '../scenes/places'
import { Meter, skillLook, Tile } from './look'
import { LifeStage } from './LifeRun'
import { Pay } from './Pay'
import { Back } from './ui'
import { Wellbeing } from './Wellbeing'

/** Eine Situation mit Bild, Aufgabe und Start */
function Featured({ scene, done, onSkip, children }: { scene: LifeScene; done: boolean; onSkip: () => void; children: ReactNode }) {
  return (
    <section className="panel life-today">
      <LifeStage scene={scene} className="wide" />
      <div>
        <p className="meta">{children}</p>
        <h2 lang="fr">{scene.title}</h2>
        <p lang="fr">{fit(scene.situation)}</p>
        <p className="purpose">
          <strong>{t(goals[scene.goal].title)}.</strong> {t(goals[scene.goal].text)}
        </p>
        <Pay href={`leben/${scene.id}`} />
        <div className="row">
          <a className={done ? 'button' : 'button primary'} href={`#/leben/${scene.id}`}>
            <Play aria-hidden="true" />
            {done ? t('Noch eine spielen') : t('Situation beginnen')}
          </a>
          <button type="button" className="quiet" onClick={onSkip}>
            <RefreshCw aria-hidden="true" />
            {t('Etwas anderes vorschlagen')}
          </button>
        </div>
      </div>
    </section>
  )
}

/** Dieselbe Situation wie im Tagesplan, solange sie dort noch offen ist */
function Today() {
  const state = useStore()
  const [skip, setSkip] = useState<string>()
  const planned = storedPlan()?.steps.find((step) => step.kind === 'life' && !isDone(step, state))
  const done = playedToday(state)
  const scene = (!skip && !healthOf(state).ill && lifeScenes.find(({ id }) => id === planned?.ref)) || sceneOfDay(state, new Date(), skip)
  return (
    <Featured scene={scene} done={!!done} onSkip={() => setSkip(scene.id)}>
      {done ? t('Heute schon geschafft: {title}', { title: done.title }) : t('Deine Situation für heute')}
    </Featured>
  )
}

/** Zeichen hinter den beiden Personen auf der Berufskarte */
const signs: Record<JobId, LucideIcon> = {
  enseignante: Presentation,
  vendeuse: ShoppingBag,
  infirmiere: Stethoscope,
  journaliste: Newspaper,
  hotel: ConciergeBell,
  manager: ChartNoAxesCombined,
  juriste: Scale,
}

function JobChoice({ onChoose }: { onChoose: () => void }) {
  const job = jobOf(useStore())
  return (
    <div className="shelf jobs" role="group" aria-label={t('Dein Beruf')}>
      {jobs.map((entry) => ({ ...entry, titles: [jobTitle(entry), jobTitle(entry, 'mann')], Sign: signs[entry.id] })).map(({ id, titles, text, Sign }) => (
        <button
          key={id}
          type="button"
          aria-pressed={job === id}
          onClick={() => {
            setSettings({ job: id })
            onChoose()
            scrollTo(0, 0)
          }}
        >
          <span className="pair">
            <Sign aria-hidden="true" />
            {workers[id].map((look, index) => (
              <Avatar key={index} look={look} view="face" className="still" />
            ))}
          </span>
          {titles.map(({ fr }) => (
            <strong key={fr} lang="fr">
              {fr}
            </strong>
          ))}
          <span lang="de">{titles.map(({ de }) => de.replace(' ', '\u00a0')).join(', ')}</span>
          <span>{t(text)}</span>
        </button>
      ))}
    </div>
  )
}

/** Eigene Seite für den Beruf: wählen, spielen, vorankommen */
export function JobPage() {
  const state = useStore()
  const job = jobOf(state)
  const chosen = jobs.find(({ id }) => id === job)
  const [choosing, setChoosing] = useState(false)
  const [skip, setSkip] = useState<string>()
  if (!chosen || choosing) {
    return (
      <>
        <Back to="erleben">{t('Erleben')}</Back>
        <h1>{t('Dein Beruf')}</h1>
        <p className="lead">{t('Womit verdient deine Figur ihr Geld? Jeder Beruf hat eigene Situationen, wechseln kannst du jederzeit.')}</p>
        <JobChoice onChoose={() => setChoosing(false)} />
        {chosen && (
          <button type="button" onClick={() => setChoosing(false)}>
            {t('Zurück')}
          </button>
        )}
      </>
    )
  }
  const title = jobTitle(chosen, state.avatar?.body)
  const career = careerOf(state, chosen.id)
  const scene = jobScene(state, chosen.id, skip)
  return (
    <>
      <Back to="erleben">{t('Erleben')}</Back>
      <h1>{t('Dein Beruf')}</h1>
      <div className="job-now">
        <p>
          <strong lang="fr">{title.fr}</strong> <span lang="de">{title.de}</span>
        </p>
        <button type="button" onClick={() => setChoosing(true)}>
          {t('Beruf wechseln')}
        </button>
        <Meter share={career.done / career.total} />
        <p className="hint">
          {career.done === career.total ? t('Alle Situationen gemeistert, du gehörst fest zum Team.') : t('{done} von {total} Situationen gemeistert', career)}
        </p>
      </div>
      <Featured scene={scene} done={timesPlayed(state.log, scene.id) > 0} onSkip={() => setSkip(scene.id)}>
        {t('Dein nächster Fall')}
      </Featured>
      <h2>{t('Alle Situationen im Beruf')}</h2>
      <Entries scenes={lifeScenes.filter((entry) => entry.strand === chosen.id)} />
    </>
  )
}

function Entries({ scenes }: { scenes: LifeScene[] }) {
  const { log } = useStore()
  return (
    <ul className="list">
      {scenes.map((scene) => {
        const times = timesPlayed(log, scene.id)
        return (
          <li key={scene.id}>
            <a href={`#/leben/${scene.id}`}>
              <Tile {...(times ? { ...skillLook[scene.skill], icon: CheckSign } : skillLook[scene.skill])} />
              <strong lang="fr">{scene.title}</strong>
              <span>{t(goals[scene.goal].title)}</span>
              <Pay href={`leben/${scene.id}`} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Catalogue() {
  const state = useStore()
  const { ill } = healthOf(state)
  // Krank wird sie von selbst. Die Praxis steht erst in der Liste, wenn es so weit ist oder schon einmal war.
  const listed = lifeScenes.filter(({ strand, ill: needs, id }) => (strand === 'hund' || strand === 'alltag') && (!needs || needs === ill || timesPlayed(state.log, id) > 0))
  const done = listed.filter((scene) => timesPlayed(state.log, scene.id) > 0).length
  const strands: { id: LifeScene['strand']; title: string; icon: Sign }[] = [
    { id: 'hund', title: t('Mit Cerise'), icon: PawSign },
    { id: 'alltag', title: t('Einkaufen, Wohnen, Unterwegs'), icon: BasketSign },
  ]
  return (
    <details className="catalogue">
      <summary>{t('Alle Situationen, {n} gespielt', { n: done })}</summary>
      {strands.map(({ id, title, icon: Icon }) => (
        <Fragment key={id}>
          <h3 className="strand">
            <Icon aria-hidden="true" /> {title}
          </h3>
          <Entries scenes={listed.filter((scene) => scene.strand === id)} />
        </Fragment>
      ))}
    </details>
  )
}

function Diary() {
  const entries = diary(useStore().log)
  const [all, setAll] = useState(false)
  return (
    <section className="panel diary">
      <h2>
        <BookHeart aria-hidden="true" /> {t('Tagebuch')}
      </h2>
      {entries.length === 0 && <p className="hint">{t('Jede geschaffte Situation schreibt hier einen Satz.')}</p>}
      <ol>
        {entries.slice(0, all ? undefined : 5).map(({ at, scene }) => (
          <li key={at}>
            <time dateTime={at}>{new Date(at).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })}</time>
            <span lang="fr">{scene.end}</span>
          </li>
        ))}
      </ol>
      {entries.length > 5 && !all && (
        <button type="button" className="quiet" onClick={() => setAll(true)}>
          {t('Alle zeigen')}
        </button>
      )}
    </section>
  )
}

export function Life() {
  const { ill } = healthOf(useStore())
  return (
    <>
      <Back to="erleben">{t('Erleben')}</Back>
      <h1>{t('Alltag mit Cerise')}</h1>
      <p className="lead">{t('Jeden Tag passiert etwas, das du auf Französisch lösen musst. Alles davon hilft dir in der Prüfung.')}</p>
      <Today />
      <div className="board">
        <div>
          <Catalogue />
          <Diary />
        </div>
        <div>
          <section className="panel mood">
            <Wellbeing />
            {!ill && (
              <>
                <a className="button" href="#/leben/balade">
                  <Footprints aria-hidden="true" />
                  {t('Spazieren gehen')}
                </a>
                <Pay href="leben/balade" />
              </>
            )}
            <p>
              <a href="#/zimmer">
                <House aria-hidden="true" className="inline" /> {t('Füttern und spielen')}
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
