import { writingPlans } from '../../content/atelier/plans'
import { t } from '../../i18n'
import { Glosses } from '../ui'

/** Möglicher Schreibplan zu einer Aufgabe, zugeklappt, damit sie zuerst selbst plant */
export function PlanHelp({ id }: { id: string }) {
  const plan = writingPlans.find((entry) => entry.id === id)
  if (!plan) return null
  return (
    <>
      <details>
        <summary>{t('Möglicher Plan')}</summary>
        <p className="hint">{t('Plane zuerst selbst und vergleiche dann. Dein eigener Standpunkt ist genauso gut.')}</p>
        <dl className="outline" lang="fr">
          <dt>Problématique</dt>
          <dd>{plan.question}</dd>
          <dt>Position</dt>
          <dd>{plan.position}</dd>
          <dt>Arguments et exemples</dt>
          <dd>
            <ol>
              {plan.reasons.map(({ idea, example }) => (
                <li key={idea}>
                  {idea} <span>{example}</span>
                </li>
              ))}
            </ol>
          </dd>
          <dt>Objection et réponse</dt>
          <dd>
            {plan.objection} <span>{plan.reply}</span>
          </dd>
          <dt>Propositions</dt>
          <dd>
            <ul>
              {plan.proposals.map((proposal) => (
                <li key={proposal}>{proposal}</li>
              ))}
            </ul>
          </dd>
        </dl>
      </details>
      <details>
        <summary>{t('Wörter zum Thema')}</summary>
        <Glosses words={plan.words} />
      </details>
    </>
  )
}
