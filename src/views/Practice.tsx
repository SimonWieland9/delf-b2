import { useState } from 'react'
import { grammarTopics } from '../content/grammar'
import { dictations } from '../content/texts'
import { vocabThemes } from '../content/vocab'
import { logResult, useStore } from '../lib/store'
import type { Dictation, GrammarTopic } from '../lib/types'
import { DictationReview, DictationRun, type DictationResult } from './DictationRun'
import { ExerciseRun } from './Exercises'

type Open = { kind: 'grammar'; topic: GrammarTopic } | { kind: 'cards'; title: string; ids: string[] } | { kind: 'dictation'; dictation: Dictation }

export function DictationSession({ dictation }: { dictation: Dictation }) {
  const [result, setResult] = useState<DictationResult | null>(null)
  if (result) return <DictationReview result={result} />
  return (
    <DictationRun
      dictation={dictation}
      onDone={(done) => {
        logResult('spelling', Math.round(done.accuracy * 100), 100)
        setResult(done)
      }}
    />
  )
}

export function Practice() {
  const state = useStore()
  const [open, setOpen] = useState<Open | null>(null)
  const [summary, setSummary] = useState<{ correct: number; total: number } | null>(null)
  const seen = (prefix: string, ids: string[]) => ids.filter((id) => state.cards[`${prefix}:${id}`]).length
  const close = () => {
    setOpen(null)
    setSummary(null)
  }

  if (open) {
    return (
      <>
        <button className="back" type="button" onClick={close}>
          Alle Übungen
        </button>
        {summary ? (
          <>
            <h1>
              {summary.correct} von {summary.total} richtig
            </h1>
            <p className="lead">Die Aufgaben kommen wieder, kurz bevor du sie vergisst.</p>
            <button className="primary" type="button" onClick={close}>
              Fertig
            </button>
          </>
        ) : open.kind === 'grammar' ? (
          <>
            <h1>{open.topic.title}</h1>
            <p>{open.topic.rule}</p>
            <ul className="examples" lang="fr">
              {open.topic.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
            <button
              className="primary"
              type="button"
              onClick={() => setOpen({ kind: 'cards', title: open.topic.title, ids: open.topic.items.filter((item) => !item.placement).map((item) => `g:${item.id}`) })}
            >
              Üben
            </button>
          </>
        ) : open.kind === 'cards' ? (
          <>
            <h1>{open.title}</h1>
            <ExerciseRun cardIds={open.ids} onDone={setSummary} />
          </>
        ) : (
          <>
            <h1>{open.dictation.title}</h1>
            <DictationSession dictation={open.dictation} />
          </>
        )}
      </>
    )
  }

  return (
    <>
      <h1>Üben</h1>
      <h2>Grammatik</h2>
      <ul className="list">
        {grammarTopics.map((topic) => {
          const ids = topic.items.filter((item) => !item.placement).map((item) => item.id)
          return (
            <li key={topic.id}>
              <button type="button" onClick={() => setOpen({ kind: 'grammar', topic })}>
                <strong>{topic.title}</strong>
                <span>
                  {seen('g', ids)} von {ids.length} begonnen
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <h2>Wortschatz</h2>
      <ul className="list">
        {vocabThemes.map((theme) => {
          const fresh = theme.items.filter((item) => !state.cards[`v:${item.id}`])
          const ids = (fresh.length ? fresh : theme.items).slice(0, 10).map((item) => `v:${item.id}`)
          return (
            <li key={theme.id}>
              <button type="button" onClick={() => setOpen({ kind: 'cards', title: theme.title, ids })}>
                <strong>{theme.title}</strong>
                <span>
                  {seen('v', theme.items.map((item) => item.id))} von {theme.items.length} begonnen
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <h2>Diktate</h2>
      <ul className="list">
        {dictations.map((dictation) => (
          <li key={dictation.id}>
            <button type="button" onClick={() => setOpen({ kind: 'dictation', dictation })}>
              <strong lang="fr">{dictation.title}</strong>
              <span>{dictation.level}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
