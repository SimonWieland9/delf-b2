import { Bone, Footprints, HeartHandshake, Stethoscope, type LucideIcon } from 'lucide-react'
import { illnessNames, lifeScenes } from '../content/life'
import { t, type Text } from '../i18n'
import { dogMood, happiness, healthOf, mostNeeded, needsOf, type DogMood, type NeedId } from '../lib/cerise'
import { useStore } from '../lib/store'
import { Meter } from './look'

export const dogWords: Record<DogMood, Text> = {
  super: 'Cerise ist überglücklich',
  gut: 'Cerise ist zufrieden',
  mau: 'Cerise langweilt sich ein wenig',
  traurig: 'Cerise ist traurig',
  krank: 'Cerise ist krank',
}

const needLook: Record<NeedId, { icon: LucideIcon; title: Text; wish: Text }> = {
  futter: { icon: Bone, title: 'Futter', wish: 'Sie hat Hunger: Gib ihr die Tagesportion oder einen Snack.' },
  auslauf: { icon: Footprints, title: 'Auslauf', wish: 'Sie will raus: Geh mit ihr spazieren oder wirf ihr etwas.' },
  naehe: { icon: HeartHandshake, title: 'Nähe', wish: 'Sie vermisst dich: Lern mit ihr, spiel mit ihr oder streichle sie.' },
}

/** Glück und Bedürfnisse von Cerise. Ist sie krank, steht zuoberst der Weg in die Praxis. */
export function Wellbeing() {
  const state = useStore()
  const needs = needsOf(state)
  const { ill, recovering } = healthOf(state)
  const level = happiness(state)
  const wish = mostNeeded(needs)
  const visit = ill && lifeScenes.find((scene) => scene.ill === ill)
  return (
    <>
      <h2>{t(dogWords[dogMood(state)])}</h2>
      {ill && visit && (
        <div className="notice sick">
          <p>
            <strong>{t(illnessNames[ill].text)}.</strong> {t('In der Praxis bekommt sie Hilfe. Das Gespräch führst du auf Französisch.')}
          </p>
          <a className="button primary" href={`#/leben/${visit.id}`}>
            <Stethoscope aria-hidden="true" />
            {t('Zur Tierärztin')}
          </a>
        </div>
      )}
      <div className="joy">
        <span>{t('Glück')}</span>
        <Meter share={level / 100} label={t('Glück von Cerise')} />
        <b>{level}</b>
      </div>
      <ul className="needs">
        {(Object.keys(needLook) as NeedId[]).map((id) => {
          const { icon: Icon, title } = needLook[id]
          return (
            <li key={id} className={needs[id] < 30 ? 'low' : ''}>
              <Icon aria-hidden="true" />
              <span>{t(title)}</span>
              <Meter share={needs[id] / 100} label={t(title)} />
            </li>
          )
        })}
      </ul>
      <p className="hint">
        {ill
          ? t('Lange Spaziergänge müssen warten, bis sie gesund ist. Von selbst dauert das ein paar Tage.')
          : recovering ? t('Sie ist behandelt und erholt sich, morgen ist sie wieder fit.') : wish ? t(needLook[wish].wish) : t('Ihr fehlt gerade nichts.')}
      </p>
    </>
  )
}
