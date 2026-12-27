import type { ReactNode } from 'react'
import { jobs, jobTitle } from '../content/life'
import { t } from '../i18n'
import { dogMood, healthOf } from '../lib/cerise'
import { careerOf, jobOf, jobScene, playedToday, sceneOfDay } from '../lib/life'
import { useStore } from '../lib/store'
import { Avatar } from '../scenes/Avatar'
import { Dog } from '../scenes/Friends'
import { Scene } from '../scenes/Scene'
import { journeyNews } from './Journey'
import { LifeStage } from './LifeRun'
import { dogWords } from './Wellbeing'

/** Übersicht über alles, worin sie ihr Französisch anwendet: je Bereich ein Bild, was es dort gibt und was gerade ansteht */
export function Experience() {
  const state = useStore()
  const { ill } = healthOf(state)
  const scene = sceneOfDay(state)
  const played = playedToday(state)
  const job = jobs.find(({ id }) => id === jobOf(state))
  const journey = journeyNews(state)
  const places: { href: string; title: string; text: string; news: ReactNode; picture: ReactNode }[] = [
    {
      href: 'leben',
      title: t('Alltag'),
      text: t('Situationen lösen, mit Cerise spazieren, Tagebuch'),
      news: played ? t('Heute schon geschafft') : <span lang="fr">{scene.title}</span>,
      picture: <LifeStage scene={scene} />,
    },
    {
      href: 'beruf',
      title: t('Beruf'),
      text: t('Gespräche und Texte aus der Arbeitswelt'),
      news: job ? (
        <>
          <span lang="fr">{jobTitle(job, state.avatar?.body).fr}</span>, {t('{correct} von {total}', { correct: careerOf(state, job.id).done, total: careerOf(state, job.id).total })}
        </>
      ) : (
        t('Wähle deinen Beruf')
      ),
      picture: <LifeStage scene={jobScene(state, job?.id ?? 'manager')} />,
    },
    {
      href: 'reise',
      title: t('Reise'),
      text: t('Gespräche und Ausflüge in zwölf Städten, Andenken, Abzeichen'),
      news: journey.text,
      picture: <Scene id={journey.scene} />,
    },
    {
      href: 'zimmer',
      title: t('Mein Zimmer'),
      text: t('Cerise füttern, Kleider, Boutiquen, Aussehen'),
      news: state.avatar ? t(dogWords[dogMood(state)]) : t('Mach dir deine eigene Figur'),
      picture: (
        <Scene id="maison" className="life-stage">
          <div className="actors">
            {state.avatar && <Avatar />}
            <Dog mood={ill ? 'sick' : 'sit'} />
          </div>
        </Scene>
      ),
    },
  ]
  return (
    <>
      <h1>{t('Erleben')}</h1>
      <p className="lead">{t('Hier brauchst du dein Französisch: im Alltag, im Beruf und auf Reisen.')}</p>
      <div className="places-hub">
        {places.map(({ href, title, text, news, picture }) => (
          <a key={href} href={`#/${href}`}>
            {picture}
            <strong>{title}</strong>
            <em>{news}</em>
            <span>{text}</span>
          </a>
        ))}
      </div>
    </>
  )
}
