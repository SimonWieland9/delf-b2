import { useState } from 'react'
import { gradedSets } from '../../content/atelier/graded'
import type { GradePoints } from '../../content/atelier/types'
import { writingRubric } from '../../content/rubric'
import { t, tc } from '../../i18n'
import { criteria } from '../../lib/correction'
import { logResult } from '../../lib/store'
import { distance } from '../../lib/workshop'
import { Done, useStart } from '../ui'
import { typeLabels } from '../Writing'
import { listOf, UnitHead, Unknown } from './parts'

const values: GradePoints[] = [0, 1, 3, 5]
type Points = Partial<Record<(typeof criteria)[number]['id'], GradePoints>>
const sum = (points: Points) => Object.values(points).reduce<number>((total, value) => total + value, 0)

/** Drei Texte zur selben Aufgabe bewerten. Die Reihenfolge verrät nicht, welcher der beste ist. */
export function JudgeRun({ id }: { id: string }) {
  const set = gradedSets.find((entry) => entry.id === id)
  const start = useStart()
  const [order] = useState(() => (Number(id.at(-1)) % 2 ? [1, 0, 2] : [2, 0, 1]))
  const [index, setIndex] = useState(0)
  const [points, setPoints] = useState<Points>({})
  const [checked, setChecked] = useState(false)
  const [hits, setHits] = useState(0)
  if (!set) return <Unknown />
  const version = set.versions[order[index]]
  const total = set.versions.length * criteria.length

  if (!version) {
    return (
      <Done start={start} title={t('{hits} von {total} Urteilen genau getroffen', { hits, total })} back={listOf(id)}>
        <p className="lead">{t('Lies jetzt einen eigenen Text mit demselben Blick: Bei welchem Kriterium holst du am leichtesten zwei Punkte mehr?')}</p>
      </Done>
    )
  }

  const exact = criteria.filter((criterion) => points[criterion.id] === version.points[criterion.id]).length
  return (
    <>
      <UnitHead id={set.id} title={set.title} at={index} of={set.versions.length}>
        <p className="meta">{t(typeLabels[set.type])}</p>
      </UnitHead>
      <details open={index === 0}>
        <summary>{t('Aufgabe')}</summary>
        <p className="task" lang="fr">
          {set.task}
        </p>
      </details>
      <h2>{t('Text {number} von {total}', { number: index + 1, total: set.versions.length })}</h2>
      <p className="essay-text" lang="fr">
        {version.text}
      </p>
      {!checked ? (
        <>
          <h2>{t('Dein Urteil')}</h2>
          {criteria.map((criterion) => (
            <fieldset key={`${version.id}-${criterion.id}`}>
              <legend>{t(criterion.title)}</legend>
              {writingRubric[criterion.id].map((description, level) => (
                <label key={description}>
                  <input
                    type="radio"
                    name={`${version.id}-${criterion.id}`}
                    checked={points[criterion.id] === values[level]}
                    onChange={() => setPoints({ ...points, [criterion.id]: values[level] })}
                  />
                  {tc(description)}
                </label>
              ))}
            </fieldset>
          ))}
          <div className="submit">
            <span className="count">{t('{sum} von 25', { sum: sum(points) })}</span>
            <button
              className="primary"
              type="button"
              disabled={Object.keys(points).length < criteria.length}
              onClick={() => {
                setChecked(true)
                setHits(hits + exact)
              }}
            >
              {t('Urteil vergleichen')}
            </button>
          </div>
        </>
      ) : (
        <>
          <h2>{t('Du: {yours} Punkte, Vergleichsurteil: {ours} Punkte', { yours: sum(points), ours: sum(version.points) })}</h2>
          <p className="hint">{t('Das Vergleichsurteil stammt nicht von echten Prüfenden, sondern wurde für diese Übung nach den fünf Kriterien geschrieben.')}</p>
          <ul className="verdict">
            {criteria.map((criterion) => {
              const gap = distance(points[criterion.id]!, version.points[criterion.id])
              return (
                <li key={criterion.id} className={gap === 0 ? 'ok' : ''}>
                  <span className="score">{version.points[criterion.id]}</span>
                  <div>
                    <strong>{t(criterion.title)}</strong>{' '}
                    <span className="meta">{gap === 0 ? t('getroffen') : t('du hast {points} gegeben', { points: points[criterion.id]! })}</span>
                    <p>{tc(version.reasons[criterion.id])}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          {version.mistakes.length > 0 && (
            <>
              <h3>{t('Fehler im Text')}</h3>
              <ul className="mistakes">
                {version.mistakes.map((mistake) => (
                  <li key={mistake.wrong}>
                    <span lang="fr">
                      <del>{mistake.wrong}</del> <ins>{mistake.right}</ins>
                    </span>
                    <p>{tc(mistake.rule)}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="model">
            <h3>{t('Was am meisten bringt')}</h3>
            <p>{tc(version.step)}</p>
          </div>
          <div className="row end">
            <button
              className="primary"
              type="button"
              onClick={() => {
                if (index === set.versions.length - 1) logResult('writing', hits, total, { kind: 'atelier', ref: set.id })
                setPoints({})
                setChecked(false)
                setIndex(index + 1)
                scrollTo(0, 0)
              }}
            >
              {index === set.versions.length - 1 ? t('Abschliessen') : t('Nächster Text')}
            </button>
          </div>
        </>
      )}
    </>
  )
}
