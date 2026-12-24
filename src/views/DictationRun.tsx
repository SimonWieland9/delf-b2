import { useEffect, useRef, useState } from 'react'
import { compareDictation, dictationAccuracy, spellingErrorLabels, type DictationToken, type SpellingError } from '../lib/dictation'
import { hasFrenchVoice, speak } from '../lib/speech'
import type { Dictation } from '../lib/types'
import { AccentKeys } from './Exercises'

export interface DictationResult {
  accuracy: number
  errors: Partial<Record<SpellingError, number>>
  tokens: DictationToken[]
}

export function useFrenchVoice(): boolean | null {
  const [available, setAvailable] = useState<boolean | null>(null)
  useEffect(() => {
    void hasFrenchVoice().then(setAvailable)
  }, [])
  return available
}

export function NoVoice() {
  return (
    <p className="notice">
      Auf diesem Gerät fehlt eine französische Stimme. Installiere sie in den Einstellungen unter «Sprachausgabe» oder öffne die Seite auf einem
      anderen Gerät.
    </p>
  )
}

export function DictationRun({ dictation, onDone }: { dictation: Dictation; onDone: (result: DictationResult) => void }) {
  const [index, setIndex] = useState(0)
  const [texts, setTexts] = useState<string[]>(() => dictation.sentences.map(() => ''))
  const field = useRef<HTMLTextAreaElement>(null)
  const voice = useFrenchVoice()
  const last = index === dictation.sentences.length - 1

  if (voice === false) return <NoVoice />

  function change(text: string) {
    setTexts((current) => current.map((entry, position) => (position === index ? text : entry)))
  }

  function finish() {
    const tokens = dictation.sentences.flatMap((sentence, position) => compareDictation(sentence, texts[position]))
    const errors: DictationResult['errors'] = {}
    for (const token of tokens) if (token.error) errors[token.error] = (errors[token.error] ?? 0) + 1
    onDone({ accuracy: dictationAccuracy(tokens), errors, tokens })
  }

  return (
    <section>
      <p className="meta">
        Satz {index + 1} von {dictation.sentences.length}
      </p>
      <div className="row">
        <button type="button" disabled={!voice} onClick={() => void speak(dictation.sentences[index], 0.9)}>
          Satz anhören
        </button>
        <button type="button" disabled={!voice} onClick={() => void speak(dictation.sentences[index], 0.65)}>
          Langsam
        </button>
      </div>
      <textarea
        ref={field}
        rows={3}
        lang="fr"
        aria-label={`Satz ${index + 1} schreiben`}
        autoCapitalize="sentences"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value={texts[index]}
        onChange={(event) => change(event.target.value)}
      />
      <AccentKeys onInsert={(letter) => change(texts[index] + letter)} />
      <div className="row">
        {index > 0 && (
          <button type="button" onClick={() => setIndex(index - 1)}>
            Zurück
          </button>
        )}
        <button className="primary" type="button" onClick={() => (last ? finish() : setIndex(index + 1))}>
          {last ? 'Auswerten' : 'Nächster Satz'}
        </button>
      </div>
    </section>
  )
}

export function DictationReview({ result }: { result: DictationResult }) {
  const kinds = Object.entries(result.errors) as [SpellingError, number][]
  return (
    <section>
      <h3>{Math.round(result.accuracy * 100)} % richtig</h3>
      <p className="corrected" lang="fr">
        {result.tokens.map((token, index) => (
          <span key={index}>
            {token.error ? (
              <>
                {token.given && <del>{token.given}</del>}
                {token.expected && <ins>{token.expected}</ins>}
              </>
            ) : (
              token.expected
            )}
            {token.expected?.endsWith('’') ? '' : ' '}
          </span>
        ))}
      </p>
      {kinds.length > 0 && (
        <ul className="plain">
          {kinds.map(([kind, count]) => (
            <li key={kind}>
              {spellingErrorLabels[kind]}: {count}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
