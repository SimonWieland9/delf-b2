import { useRef, useState } from 'react'
import { t } from '../i18n'
import { voiceFor } from '../lib/audio-key'
import { compareDictation, dictationAccuracy, spellingErrorLabels, type DictationToken, type SpellingError } from '../lib/dictation'
import type { Dictation } from '../lib/types'
import { usePlayer } from '../lib/use'
import { AccentKeys, insertAt } from './Exercises'
import { PlayButton, PlayerError } from './ui'

export interface DictationResult {
  accuracy: number
  errors: Partial<Record<SpellingError, number>>
  tokens: DictationToken[]
}

export function DictationRun({ dictation, onDone }: { dictation: Dictation; onDone: (result: DictationResult) => void }) {
  const [index, setIndex] = useState(0)
  const [texts, setTexts] = useState<string[]>(() => dictation.sentences.map(() => ''))
  const field = useRef<HTMLTextAreaElement>(null)
  const player = usePlayer()
  const line = [{ voice: voiceFor(dictation.sentences[index]), text: dictation.sentences[index] }]
  const last = index === dictation.sentences.length - 1

  function change(text: string) {
    setTexts((current) => current.map((entry, position) => (position === index ? text : entry)))
  }

  function move(to: number) {
    player.stop()
    setIndex(to)
  }

  function finish() {
    const tokens = dictation.sentences.flatMap((sentence, position) => compareDictation(sentence, texts[position]))
    const errors: DictationResult['errors'] = {}
    for (const token of tokens) if (token.error) errors[token.error] = (errors[token.error] ?? 0) + 1
    onDone({ accuracy: dictationAccuracy(tokens), errors, tokens })
  }

  return (
    <section>
      <p className="meta">{t('Satz {number} von {total}', { number: index + 1, total: dictation.sentences.length })}</p>
      <div className="row">
        <PlayButton player={player} id="normal" lines={line}>
          {t('Satz anhören')}
        </PlayButton>
        <PlayButton player={player} id="slow" lines={line} rate={0.7}>
          {t('Langsam')}
        </PlayButton>
      </div>
      <PlayerError player={player} />
      <textarea
        ref={field}
        rows={3}
        lang="fr"
        aria-label={t('Satz {number} schreiben', { number: index + 1 })}
        autoCapitalize="sentences"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        value={texts[index]}
        onChange={(event) => change(event.target.value)}
      />
      <AccentKeys onInsert={(letter) => insertAt(field.current, texts[index], letter, change)} />
      <div className="row">
        {index > 0 && (
          <button type="button" onClick={() => move(index - 1)}>
            {t('Zurück')}
          </button>
        )}
        <button className="primary" type="button" onClick={() => (last ? finish() : move(index + 1))}>
          {last ? t('Auswerten') : t('Nächster Satz')}
        </button>
      </div>
    </section>
  )
}

export function DictationReview({ result }: { result: DictationResult }) {
  const kinds = Object.entries(result.errors) as [SpellingError, number][]
  return (
    <section>
      <h3>{t('{points} % richtig', { points: Math.round(result.accuracy * 100) })}</h3>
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
            <li key={kind}>{t('{kind}: {count}', { kind: t(spellingErrorLabels[kind]), count })}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
