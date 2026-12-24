import { t } from '../i18n'
import { weakCards } from '../lib/mastery'
import { perWeak } from '../lib/rounds'
import { useStore } from '../lib/store'
import { Empty } from './look'
import { CardSession } from './Practice'
import { Back } from './ui'

/** Eine kurze Einheit nur mit dem, was am schlechtesten sitzt */
export function WeakRun() {
  const state = useStore()
  const ids = weakCards(state, perWeak)
  return (
    <>
      <Back to="ueben">{t('Üben')}</Back>
      <CardSession ids={ids} back="ueben" empty={<Empty>{t('Gerade wackelt nichts. Hier landen Karten, die du mehrmals vergessen hast.')}</Empty>} />
    </>
  )
}
