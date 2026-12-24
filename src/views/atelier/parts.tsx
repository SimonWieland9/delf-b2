import type { ReactNode } from 'react'
import { t, tc } from '../../i18n'
import { groupOf, groups } from '../../lib/atelier'
import { Back } from '../ui'

/** Rückweg zur Liste, in die eine Übung gehört */
export const listOf = (unitId: string) => {
  const group = groupOf(unitId)
  return group ? `ueben/werkstatt/${group}` : 'ueben'
}

/** Kopf einer Übung mit Rückweg, Titel und Fortschritt */
export function UnitHead({ id, title, at, of, children }: { id: string; title: string; at?: number; of?: number; children?: ReactNode }) {
  const group = groupOf(id)
  return (
    <>
      <Back to={listOf(id)}>{group ? t(groups[group].title) : t('Üben')}</Back>
      <h1>{tc(title)}</h1>
      {at !== undefined && of && (
        <div className="bar" role="progressbar" aria-label={t('Fortschritt')} aria-valuemin={0} aria-valuemax={of} aria-valuenow={at}>
          <span style={{ inlineSize: `${(at / of) * 100}%` }} />
        </div>
      )}
      {children}
    </>
  )
}

export const Unknown = () => <p>{t('Diese Übung gibt es nicht.')}</p>
