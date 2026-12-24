import type { ReactNode } from 'react'
import { t, tc } from '../i18n'
import type { Question } from '../lib/types'

export type Answers = Record<string, number>

export const answerKey = (group: string, question: Question) => `${group} ${question.id}`

export const countCorrect = (groups: { id: string; questions: Question[] }[], answers: Answers) =>
  groups.reduce((sum, group) => sum + group.questions.filter((question) => answers[answerKey(group.id, question)] === question.answer).length, 0)

interface Props {
  group: string
  questions: Question[]
  answers: Answers
  /** fehlt nach der Abgabe, dann erscheinen Lösung und Erklärung */
  onAnswer?: (key: string, option: number) => void
  extra?: (question: Question) => ReactNode
  /** Nummer der ersten Frage */
  from?: number
}

export function Questions({ group, questions, answers, onAnswer, extra, from = 1 }: Props) {
  return questions.map((question, index) => {
    const key = answerKey(group, question)
    const given = answers[key]
    return (
      <fieldset key={key} className="question">
        <legend lang="fr">
          <span className="number">{from + index}</span> {question.prompt}
        </legend>
        {question.options.map((option, position) => {
          const mark = onAnswer ? '' : position === question.answer ? 'right' : position === given ? 'wrong' : ''
          return (
            <label key={option} lang="fr" className={mark}>
              <input type="radio" name={key} disabled={!onAnswer} checked={given === position} onChange={() => onAnswer?.(key, position)} />
              {option}
            </label>
          )
        })}
        {!onAnswer && (
          <div className={given === question.answer ? 'explain ok' : 'explain'}>
            <p>
              <strong>{given === question.answer ? t('Richtig.') : given === undefined ? t('Nicht beantwortet.') : t('Falsch.')}</strong> {tc(question.explain ?? '')}
            </p>
            {extra?.(question)}
          </div>
        )}
      </fieldset>
    )
  })
}
