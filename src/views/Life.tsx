import { BookHeart, ChartNoAxesCombined, ConciergeBell, Footprints, House, Newspaper, Play, Presentation, RefreshCw, Scale, ShoppingBag, Stethoscope, type LucideIcon } from 'lucide-react'
import { Briefcase as BriefcaseSign, Check as CheckSign, PawPrint as PawSign, ShoppingBasket as BasketSign, Stethoscope as CaseSign, type Sign } from '../scenes/signs'
import { useState } from 'react'
import { goals, jobs, jobTitle, lifeScenes, type JobId, type LifeScene } from '../content/life'
import { locale, t, type Text } from '../i18n'
import { healthOf } from '../lib/cerise'
import { fit } from '../lib/forms'
import { careerOf, diary, jobOf, playedToday, sceneOfDay, timesPlayed } from '../lib/life'
import { isDone, storedPlan } from '../lib/plan'
import { setSettings, useStore } from '../lib/store'
import { Avatar } from '../scenes/Avatar'
import { workers } from '../scenes/places'
import { Meter, skillLook, Tile } from './look'
import { LifeStage } from './LifeRun'
import { OutingHint } from './Outing'
import { Pay } from './Pay'
import { Back } from './ui'
import { Wellbeing } from './Wellbeing'

/** Dieselbe Situation wie im Tagesplan, solange sie dort noch offen ist */
function Today() {
  const state = useStore()
  const [skip, setSkip] = useState<string>()
  const planned = storedPlan()?.steps.find((step) => step.kind === 'life' && !isDone(step, state))
  const done = playedToday(state)
  const scene = (!skip && !healthOf(state).ill && lifeScenes.find(({ id }) => id === planned?.ref)) || sceneOfDay(state, new Date(), skip)
  return (
    <section className="panel life-today">
      <LifeStage scene={scene} className="wide" />
      <div>
        <p className="meta">{done ? t('Heute schon geschafft: {title}', { title: done.title }) : t('Deine Situation für heute')}</p>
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
          <button type="button" className="quiet" onClick={() => setSkip(scene.id)}>
            <RefreshCw aria-hidden="true" />
            {t('Etwas anderes vorschlagen')}
          </button>
        </div>
      </div>
    </section>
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

function Job() {
  const state = useStore()
  const job = jobOf(state)
  const [choosing, setChoosing] = useState(!job)
  const chosen = jobs.find(({ id }) => id === job)
  const title = chosen && jobTitle(chosen, state.avatar?.body)
  const career = job && careerOf(state, job)
  return (
    <section className="panel">
      <h2>{t('Dein Beruf')}</h2>
      {title && career && !choosing ? (
        <>
          <p className="job-now">
            <strong lang="fr">{title.fr}</strong> <span lang="de">{title.de}</span>
          </p>
          <Meter share={career.done / career.total} />
          <p className="hint">
            {career.done === career.total ? t('Alle Situationen gemeistert, du gehörst fest zum Team.') : t('{done} von {total} Situationen gemeistert', career)}
          </p>
          <button type="button" onClick={() => setChoosing(true)}>
            {t('Beruf wechseln')}
          </button>
        </>
      ) : (
        <>
          <p>{t('Womit verdient deine Figur ihr Geld? Jeder Beruf hat eigene Situationen, wechseln kannst du jederzeit.')}</p>
          <div className="shelf jobs" role="group" aria-label={t('Dein Beruf')}>
            {jobs.map((entry) => ({ ...entry, titles: [jobTitle(entry), jobTitle(entry, 'mann')], Sign: signs[entry.id] })).map(({ id, titles, text, Sign }) => (
              <button
                key={id}
                type="button"
                aria-pressed={job === id}
                onClick={() => {
                  setSettings({ job: id })
                  setChoosing(false)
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
        </>
      )}
    </section>
  )
}

function Entries({ title, icon: Icon, scenes }: { title: string; icon: Sign; scenes: LifeScene[] }) {
  const { log } = useStore()
  return (
    <>
      <h3 className="strand">
        <Icon aria-hidden="true" /> {title}
      </h3>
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
    </>
  )
}

function Catalogue() {
  const state = useStore()
  const job = jobOf(state)
  const { ill } = healthOf(state)
  // Krank wird sie von selbst. Die Praxis steht erst in der Liste, wenn es so weit ist oder schon einmal war.
  const listed = lifeScenes.filter((scene) => !scene.ill || scene.ill === ill || timesPlayed(state.log, scene.id) > 0)
  const done = listed.filter((scene) => timesPlayed(state.log, scene.id) > 0).length
  const chosen = jobs.find(({ id }) => id === job)
  const strands: { id: LifeScene['strand']; title: string; icon: Sign }[] = [
    { id: 'hund', title: t('Mit Cerise'), icon: PawSign },
    { id: 'alltag', title: t('Einkaufen, Wohnen, Unterwegs'), icon: BasketSign },
    ...(chosen ? [{ id: chosen.id, title: `${t('Im Beruf')}: ${jobTitle(chosen, state.avatar?.body).fr}`, icon: BriefcaseSign }] : []),
  ]
  return (
    <details className="catalogue">
      <summary>{t('Alle Situationen, {n} gespielt', { n: done })}</summary>
      {strands.map(({ id, title, icon }) => (
        <Entries key={id} title={title} icon={icon} scenes={listed.filter((scene) => scene.strand === id)} />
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
      <Back to="heute">{t('Heute')}</Back>
      <h1>{t('Alltag mit Cerise')}</h1>
      <p className="lead">{t('Jeden Tag passiert etwas, das du auf Französisch lösen musst. Alles davon hilft dir in der Prüfung.')}</p>
      <Today />
      <OutingHint />
      <div className="board">
        <div>
          <Job />
          <Catalogue />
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
          <Diary />
        </div>
      </div>
    </>
  )
}

/** Einstieg von anderen Seiten aus */
export function LifeCard() {
  const state = useStore()
  const { ill } = healthOf(state)
  const scene = sceneOfDay(state)
  const text: Text = ill ? 'Cerise ist krank' : 'Alltag mit Cerise'
  return (
    <a className="panel callout" href="#/leben">
      <Tile icon={ill ? CaseSign : PawSign} tone="speaking" />
      <span>
        <strong>{t(text)}</strong>
        <span lang="fr">{scene.title}</span>
        <Pay href={`leben/${scene.id}`} />
      </span>
    </a>
  )
}
