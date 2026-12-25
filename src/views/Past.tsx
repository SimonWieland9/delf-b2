import { History } from 'lucide-react'
import { useState } from 'react'
import { locale, t } from '../i18n'
import { pastOf, type Past, type Score } from '../lib/past'
import { useStore } from '../lib/store'

const number = (value: number) => value.toLocaleString(locale(), { maximumFractionDigits: 1 })

/** Diktate rechnen in Prozent. */
export const scoreText = ({ correct, total }: Score) =>
  total === 100 ? t('{correct} % richtig', { correct: number(correct) }) : t('{correct} von {total}', { correct: number(correct), total })

export const pastDay = (at: string) => new Date(at).toLocaleDateString(locale(), { day: 'numeric', month: 'long' })

const isBetter = (best: Score, last: Score) => best.correct / best.total > last.correct / last.total

/** Was sie beim letzten Mal erreicht hat, in einem Satz */
export const pastText = ({ last, best, at, times = 0 }: Past) =>
  [
    t('Einmal gemacht | {n}-mal gemacht', { n: times }),
    last ? t('zuletzt {score} am {date}', { score: scoreText(last), date: pastDay(at) }) : t('zuletzt am {date}', { date: pastDay(at) }),
    ...(last && best && isBetter(best, last) ? [t('am besten {score}', { score: scoreText(best) })] : []),
  ].join(', ')

/** Steht am Anfang einer Übung, die sie schon kennt. Bleibt während der Übung stehen. */
export function PastLine({ href }: { href: string }) {
  const state = useStore()
  const [past] = useState(() => pastOf(href, state))
  if (!past) return null
  return (
    <p className="past-line">
      <History aria-hidden="true" />
      <span>{pastText(past)}.</span>
    </p>
  )
}
