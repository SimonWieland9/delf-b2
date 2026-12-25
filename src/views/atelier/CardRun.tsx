import { useState } from 'react'
import { speakDecks } from '../../content/atelier/cards'
import { t, tc } from '../../i18n'
import { fit, ownLine } from '../../lib/forms'
import { perDeck } from '../../lib/rounds'
import { getState, logResult } from '../../lib/store'
import { usePlayer } from '../../lib/use'
import { SpeechReview, usePassages } from '../Transcript'
import { Done, PlayButton, PlayerError, Recorder, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'

/** Die Karten, zu denen am seltensten gesprochen wurde */
function pick(deckId: string): string[] {
  const deck = speakDecks.find((entry) => entry.id === deckId)
  const { log } = getState()
  const times = (id: string) => log.filter((entry) => entry.kind === 'speech' && entry.ref === id).length
  return (deck?.cards ?? [])
    .map(({ id }) => ({ id, times: times(id) }))
    .sort((a, b) => a.times - b.times)
    .slice(0, perDeck)
    .map(({ id }) => id)
}

export function CardRun({ id }: { id: string }) {
  const deck = fit(speakDecks.find((entry) => entry.id === id))
  const start = useStart()
  const player = usePlayer()
  const [chosen] = useState(() => pick(id))
  const [index, setIndex] = useState(0)
  const [spoken, setSpoken] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const heard = usePassages(`karte-${id}`)
  if (!deck) return <Unknown />
  const card = deck.cards.find((entry) => entry.id === chosen[index])

  if (!card) {
    return (
      <Done start={start} title={t('{n} Antwort gegeben | {n} Antworten gegeben', { n: spoken.length })} back={listOf(id)} cheer={spoken.length > 0}>
        <p className="lead">{t('Beim zweiten Versuch wird es fast immer besser. Genau das trainiert die Prüfung.')}</p>
        <SpeechReview task={tc(deck.title)} passages={heard.passages} />
      </Done>
    )
  }

  const forward = () => {
    player.stop()
    if (index === chosen.length - 1 && spoken.length > 0) logResult('speaking', spoken.length, chosen.length, { kind: 'oral', ref: deck.id })
    setOpen(false)
    setIndex(index + 1)
    scrollTo(0, 0)
  }
  const told = spoken.includes(card.id)

  return (
    <>
      <UnitHead id={deck.id} title={deck.title} at={index} of={chosen.length} />
      <section className="turn" key={card.id}>
        <div className="cue" lang="fr">
          <p>{card.cue}</p>
          {card.de && <span lang="de">{card.de}</span>}
        </div>
        <div className="row">
          <PlayButton player={player} id="cue" lines={[{ voice: 'julie', text: card.cue }]}>
            {t('Anhören')}
          </PlayButton>
        </div>
        <ol className="frame">
          {deck.frame.map((part) => (
            <li key={part}>{tc(part)}</li>
          ))}
        </ol>
        <details>
          <summary>{t('Satzanfänge')}</summary>
          <ul className="plain" lang="fr">
            {deck.starters.map((starter) => (
              <li key={starter}>{starter}</li>
            ))}
          </ul>
        </details>
        <Recorder
          label={t('Antworten')}
          reference={card.id}
          limit={deck.seconds}
          speech={heard.at(card.id, card.cue)}
          onDone={() => {
            if (!told) setSpoken([...spoken, card.id])
            setOpen(true)
          }}
        />
        {open && (
          <div className="model">
            <h3>{t('Mögliche Antwort')}</h3>
            <p lang="fr">{card.model}</p>
            <PlayButton player={player} id="model" lines={[ownLine(card.model)]}>
              {t('Anhören')}
            </PlayButton>
            <p className="hint">{t('Übernimm eine Wendung daraus und antworte noch einmal.')}</p>
          </div>
        )}
        <PlayerError player={player} />
      </section>
      <div className="row end">
        {!open && (
          <button type="button" className="quiet" onClick={() => setOpen(true)}>
            {t('Mögliche Antwort zeigen')}
          </button>
        )}
        <button className={told ? 'primary' : ''} type="button" onClick={forward}>
          {index === chosen.length - 1 ? t('Abschliessen') : told ? t('Nächste Karte') : t('Überspringen')}
        </button>
      </div>
    </>
  )
}
