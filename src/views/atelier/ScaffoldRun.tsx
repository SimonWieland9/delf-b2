import { useState } from 'react'
import { allWriting } from '../../content'
import { writingPlans } from '../../content/atelier/plans'
import { scaffolds, type PlanPart } from '../../content/atelier/scaffold'
import type { WritingPlan } from '../../content/atelier/types'
import { spaced, t, tc } from '../../i18n'
import { countWords } from '../../lib/correction'
import { fit } from '../../lib/forms'
import { go } from '../../lib/route'
import { logResult, setDraft, useStore } from '../../lib/store'
import { useSaved } from '../../lib/use'
import { typeLabels } from '../Writing'
import { Glosses } from '../ui'
import { MoveField } from './ParagraphRun'
import { UnitHead, Unknown } from './parts'
import { ShortCheck } from './text'

/** Stichworte aus dem Schreibplan, die zu einem Schritt gehören */
function ideasFor(plan: WritingPlan, part: PlanPart): string[] {
  const reason = (index: number) => (plan.reasons[index] ? [plan.reasons[index].idea, plan.reasons[index].example] : [])
  switch (part) {
    case 'question':
      return [plan.question]
    case 'position':
      return [plan.position]
    case 'first':
      return reason(0)
    case 'second':
      return [...reason(1), ...reason(2)]
    case 'objection':
      return [plan.objection, plan.reply]
    case 'proposals':
      return plan.proposals
    case 'none':
      return []
  }
}

/** Führt in sieben Schritten zu einem ganzen Entwurf, der danach unter der Aufgabe weiterlebt. */
export function ScaffoldRun({ id }: { id: string }) {
  const { drafts } = useStore()
  const prompt = allWriting.find((entry) => entry.id === id)
  const plan = writingPlans.find((entry) => entry.id === id)
  const [saved, setSaved, clear] = useSaved<{ at: number; texts: string[] }>(`geruest-${id}`, { at: 0, texts: [] })
  const [asked, setAsked] = useState(false)
  if (!prompt || !plan) return <Unknown />
  const steps = fit(scaffolds[prompt.type])
  const step = steps[saved.at]
  const texts = steps.map((_, index) => (saved.texts[index] ?? '').trim())
  const whole = texts.filter(Boolean).join('\n\n')
  const jump = (at: number) => {
    setSaved((current) => ({ ...current, at }))
    setAsked(false)
    scrollTo(0, 0)
  }
  const finish = () => {
    if (drafts[prompt.id]?.trim() && !asked) return setAsked(true)
    setDraft(prompt.id, whole)
    logResult('writing', texts.filter(Boolean).length, steps.length, { kind: 'atelier', ref: `gf-${prompt.id}` })
    clear()
    go(`ueben/schreiben/${prompt.id}`)
  }

  return (
    <>
      <UnitHead id={`gf-${id}`} title={prompt.title} at={saved.at} of={steps.length}>
        <p className="meta">{t(typeLabels[prompt.type])}</p>
      </UnitHead>
      <details open={saved.at === 0}>
        <summary>{t('Aufgabe')}</summary>
        <p className="task" lang="fr">
          {prompt.task}
        </p>
      </details>
      {step ? (
        <>
          <MoveField
            key={saved.at}
            number={saved.at + 1}
            move={{ label: step.title, tip: step.tip, starters: step.starters }}
            rows={Math.max(3, Math.round(step.words / 7))}
            value={saved.texts[saved.at] ?? ''}
            onChange={(value) => setSaved((current) => ({ ...current, texts: steps.map((_, index) => (index === current.at ? value : (current.texts[index] ?? ''))) }))}
          />
          {step.ideas !== 'none' && (
            <details>
              <summary>{t('Ideen für diesen Schritt')}</summary>
              <ul className="plain" lang="fr">
                {ideasFor(plan, step.ideas).map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </details>
          )}
          <details>
            <summary>{t('Wörter zum Thema')}</summary>
            <Glosses words={plan.words} />
          </details>
          <div className="submit">
            <span className={countWords(texts[saved.at]) >= step.words ? 'count ok' : 'count'}>
              {t('{words} von etwa {target} Wörtern', { words: countWords(texts[saved.at]), target: step.words })}
            </span>
            <div className="row">
              {saved.at > 0 && (
                <button type="button" onClick={() => jump(saved.at - 1)}>
                  {t('Zurück')}
                </button>
              )}
              <button className="primary" type="button" disabled={!texts[saved.at]} onClick={() => jump(saved.at + 1)}>
                {saved.at === steps.length - 1 ? t('Zusammensetzen') : t('Weiter')}
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <h2>{t('Dein ganzer Text')}</h2>
          <p className="meta">{t('{words} von {target} Wörtern', { words: countWords(whole), target: 250 })}</p>
          <p className="essay-text" lang="fr">
            {spaced(whole)}
          </p>
          <ShortCheck text={whole} />
          <h2>{t('Einen Schritt nachbessern')}</h2>
          <div className="chips">
            {steps.map((entry, index) => (
              <button key={entry.title} type="button" onClick={() => jump(index)}>
                {tc(entry.title)}
              </button>
            ))}
          </div>
          {asked && (
            <p className="notice" role="alert">
              {t('Zu dieser Aufgabe gibt es schon einen Entwurf. Wenn du fortfährst, wird er durch diesen Text ersetzt.')}
            </p>
          )}
          <button className="primary" type="button" disabled={countWords(whole) < 20} onClick={finish}>
            {asked ? t('Alten Entwurf ersetzen') : t('Als Entwurf übernehmen und abgeben')}
          </button>
        </>
      )}
    </>
  )
}
