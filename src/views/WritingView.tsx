import { useState } from 'react'
import { writingPrompts } from '../content/texts'
import { countWords, totalPoints } from '../lib/correction'
import { addErrors, logResult, update, useStore, type Writing } from '../lib/store'
import type { WritingPrompt } from '../lib/types'
import { CorrectionRequest, CorrectionView } from './CorrectionPanel'
import { AccentKeys } from './Exercises'

export function Editor({ prompt, onSubmit, withHelp }: { prompt: WritingPrompt; onSubmit: (text: string) => void; withHelp: boolean }) {
  const { drafts } = useStore()
  const text = drafts[prompt.id] ?? ''
  const words = countWords(text)
  const target = prompt.id === 'w-placement' ? 200 : 250
  const change = (value: string) => update((current) => ({ ...current, drafts: { ...current.drafts, [prompt.id]: value } }))
  return (
    <section>
      <p className="task" lang="fr">
        {prompt.task}
      </p>
      {withHelp && (
        <details>
          <summary>Ideen für den Plan</summary>
          <p lang="fr">{prompt.ideas.join(' · ')}</p>
          <p>Plane zuerst fünf Minuten: Standpunkt, zwei bis drei Argumente mit Beispiel, ein Gegenargument, Schluss.</p>
        </details>
      )}
      <textarea
        className="essay"
        rows={14}
        lang="fr"
        aria-label="Dein Text"
        autoCorrect="off"
        spellCheck={false}
        value={text}
        onChange={(event) => change(event.target.value)}
      />
      <AccentKeys onInsert={(letter) => change(text + letter)} />
      <div className="row spread">
        <span className={words >= target ? 'count ok' : 'count'}>
          {words} von {target} Wörtern
        </span>
        <button className="primary" type="button" disabled={words < 20} onClick={() => onSubmit(text)}>
          Text abgeben
        </button>
      </div>
    </section>
  )
}

export function saveWriting(promptId: string, text: string): string {
  const writing: Writing = { id: crypto.randomUUID(), promptId, at: new Date().toISOString(), text }
  update((current) => ({ ...current, writings: [writing, ...current.writings], drafts: { ...current.drafts, [promptId]: '' } }))
  return writing.id
}

const patch = (id: string, change: Partial<Writing>) =>
  update((current) => ({ ...current, writings: current.writings.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)) }))

export function WritingDetail({ writing, prompt }: { writing: Writing; prompt: WritingPrompt }) {
  const [revision, setRevision] = useState(writing.revision ?? writing.text)
  const { correction } = writing
  if (!correction) {
    return (
      <>
        <p className="essay-text" lang="fr">
          {writing.text}
        </p>
        <CorrectionRequest
          task={prompt.task}
          text={writing.text}
          onCorrected={(result) => {
            patch(writing.id, { correction: result })
            logResult('writing', totalPoints(result), 25)
          }}
        />
      </>
    )
  }
  return (
    <>
      <CorrectionView correction={correction} showSolutions={writing.revision !== undefined} />
      {writing.revision === undefined ? (
        <section>
          <h3>Verbessere deinen Text selbst</h3>
          <p>Die markierten Stellen sind falsch. Korrigiere sie, danach siehst du die Lösungen.</p>
          <textarea className="essay" rows={14} lang="fr" aria-label="Verbesserter Text" spellCheck={false} value={revision} onChange={(event) => setRevision(event.target.value)} />
          <button
            className="primary"
            type="button"
            onClick={() => {
              patch(writing.id, { revision })
              addErrors(correction.mistakes.map(({ wrong, right, rule }) => ({ source: 'writing', wrong, right, rule })))
            }}
          >
            Lösungen zeigen
          </button>
        </section>
      ) : (
        <section>
          <h3>Deine zweite Fassung</h3>
          <p className="essay-text" lang="fr">
            {writing.revision}
          </p>
        </section>
      )}
    </>
  )
}

export function WritingView() {
  const state = useStore()
  const [open, setOpen] = useState<{ prompt: WritingPrompt; writingId?: string } | null>(null)

  if (open) {
    const writing = state.writings.find((entry) => entry.id === open.writingId)
    return (
      <>
        <button className="back" type="button" onClick={() => setOpen(null)}>
          Alle Themen
        </button>
        <h1>{open.prompt.title}</h1>
        {writing ? (
          <WritingDetail writing={writing} prompt={open.prompt} />
        ) : (
          <Editor prompt={open.prompt} withHelp onSubmit={(text) => setOpen({ ...open, writingId: saveWriting(open.prompt.id, text) })} />
        )}
      </>
    )
  }

  return (
    <>
      <h1>Schreiben</h1>
      <p className="lead">Wähle ein Thema und schreibe mindestens 250 Wörter. In der Prüfung hast du dafür 60 Minuten.</p>
      <ul className="list">
        {writingPrompts
          .filter((prompt) => prompt.id !== 'w-placement')
          .map((prompt) => (
            <li key={prompt.id}>
              <button type="button" onClick={() => setOpen({ prompt })}>
                <strong>{prompt.title}</strong>
                <span lang="fr">{prompt.type}</span>
                {state.drafts[prompt.id] && <em>Entwurf vorhanden</em>}
              </button>
            </li>
          ))}
      </ul>
      {state.writings.length > 0 && (
        <>
          <h2>Deine Texte</h2>
          <ul className="list">
            {state.writings.map((writing) => {
              const prompt = writingPrompts.find((entry) => entry.id === writing.promptId)
              if (!prompt) return null
              return (
                <li key={writing.id}>
                  <button type="button" onClick={() => setOpen({ prompt, writingId: writing.id })}>
                    <strong>{prompt.title}</strong>
                    <span>{new Date(writing.at).toLocaleDateString('de-CH')}</span>
                    <em>{writing.correction ? `${totalPoints(writing.correction)} von 25` : 'Noch nicht korrigiert'}</em>
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </>
  )
}
