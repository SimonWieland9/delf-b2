import { useState } from 'react'
import { trainingListening, trainingReading, trainingSpeaking, trainingWriting } from '../content'
import { grammarTopics } from '../content/grammar'
import { lifeScenes } from '../content/life'
import { missions } from '../content/missions'
import { pronunciation } from '../content/pronunciation'
import { dictations } from '../content/texts'
import { vocabThemes } from '../content/vocab'
import { locale, t, type Text } from '../i18n'
import { groupIds, groups } from '../lib/atelier'
import { payFor, topPay, perMinute, type Pay as Worth } from '../lib/pay'
import { useStore } from '../lib/store'
import { Cherries } from '../scenes/Friends'

const amount = ({ cherries, fixed, every }: Worth) =>
  cherries === 0
    ? t('schon abgeholt')
    : every
      ? t('1 Kirsche je {n} Richtige', { n: every })
      : fixed
        ? t('{n} Kirsche | {n} Kirschen', { n: cherries })
        : t('bis {n} Kirsche | bis {n} Kirschen', { n: cherries })

/** Verdienst einer Übung in einer Liste */
export function Pay({ href }: { href: string }) {
  const pay = payFor(href, useStore())
  if (!pay) return null
  return (
    <span className="pay">
      <Cherries />
      {amount(pay)}
      {pay.speech && ' ' + t('+ Sprechzeit')}
    </span>
  )
}

/** Höchster Verdienst je Übung einer Gruppe */
export function GroupPay({ hrefs }: { hrefs: string[] }) {
  const pay = topPay(hrefs, useStore())
  if (!pay) return null
  return (
    <span className="pay">
      <Cherries />
      {pay.fixed ? t('je {n} Kirsche | je {n} Kirschen', { n: pay.cherries }) : t('je bis {n} Kirsche | je bis {n} Kirschen', { n: pay.cherries })}
      {pay.speech && ' ' + t('+ Sprechzeit')}
    </span>
  )
}

/** Verdienst am Anfang einer Übung, mit allem, was dazukommt. Er bleibt stehen, auch wenn sich der Vorrat an Karten leert. */
export function PayLine({ href }: { href: string }) {
  const state = useStore()
  const [pay] = useState(() => payFor(href, state))
  if (!pay) return null
  const extras = [
    pay.speech && t('{n} je Minute, die du sprichst', { n: perMinute.toLocaleString(locale()) }),
    pay.words && t('5 für jedes Wort, das neu sitzt'),
    pay.revision && t('{n} fürs Überarbeiten', { n: pay.revision }),
  ].filter(Boolean)
  return (
    <p className="pay pay-line">
      <Cherries />
      <span>
        <strong>{pay.cherries === 0 ? t('Kirschen schon abgeholt') : amount(pay)}</strong>
        {extras.length > 0 && `, ${t('dazu')} ${extras.join(', ')}`}
      </span>
    </p>
  )
}

const at = (path: string, list: { id: string }[]) => list.map(({ id }) => `ueben/${path}/${id}`)

const workshop = (area: 'schreiben' | 'sprechen') => groupIds.flatMap((id) => (groups[id].area === area ? groups[id].units.map(({ href }) => href) : []))

const offers: { title: Text; hrefs: string[] }[] = [
  { title: 'Hören', hrefs: at('hoeren', trainingListening) },
  { title: 'Lesen', hrefs: at('lesen', trainingReading) },
  { title: 'Ganzer Text', hrefs: at('schreiben', trainingWriting).slice(0, 1) },
  { title: 'Vortrag und Debatte', hrefs: at('thema', trainingSpeaking).slice(0, 1) },
  { title: 'Schreibwerkstatt', hrefs: workshop('schreiben') },
  { title: 'Sprechwerkstatt', hrefs: workshop('sprechen') },
  { title: 'Aussprache', hrefs: at('aussprache', pronunciation) },
  { title: 'Sprechrad', hrefs: ['ueben/rad'] },
  { title: 'Situation im Alltag', hrefs: [`leben/${lifeScenes[0].id}`] },
  { title: 'Spaziergang mit Cerise', hrefs: ['leben/balade'] },
  { title: 'Szene auf der Reise', hrefs: [`reise/${missions[0].id}`] },
  { title: 'Grammatik', hrefs: at('grammatik', grammarTopics) },
  { title: 'Wortschatz', hrefs: at('wortschatz', vocabThemes) },
  { title: 'Diktat', hrefs: at('diktat', dictations).slice(0, 1) },
  { title: 'Verbwürfel', hrefs: ['ueben/wuerfel'] },
  { title: 'Zeitreise', hrefs: ['ueben/zeitreise'] },
  { title: 'Fehlerjagd', hrefs: ['ueben/jagd'] },
  { title: 'Blitzrunde', hrefs: ['ueben/blitz'] },
  { title: 'Formen-Blitz', hrefs: ['ueben/formen'] },
  { title: 'Probeprüfung, alle vier Teile', hrefs: ['pruefung/1'] },
]

/** Alle Arten von Übungen auf einen Blick */
export const PayTable = () => (
  <details>
    <summary>{t('Verdienst je Übung')}</summary>
    <ul className="pay-table">
      {offers.map(({ title, hrefs }) => (
        <li key={title}>
          <span>{t(title)}</span>
          {hrefs.length > 1 ? <GroupPay hrefs={hrefs} /> : <Pay href={hrefs[0]} />}
        </li>
      ))}
    </ul>
    <p className="hint">{t('Eine Minute laut sprechen bringt {n} Kirschen dazu.', { n: perMinute.toLocaleString(locale()) })}</p>
  </details>
)
