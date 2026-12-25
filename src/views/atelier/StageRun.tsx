import { useState } from 'react'
import { allSpeaking } from '../../content'
import { talkStages } from '../../content/atelier/stages'
import { t } from '../../i18n'
import { fit } from '../../lib/forms'
import { logResult } from '../../lib/store'
import { useSaved } from '../../lib/use'
import { SpeechReview, usePassages } from '../Transcript'
import { Done, Recorder, Restart, useStart } from '../ui'
import { listOf, UnitHead, Unknown } from './parts'

/** Den Vortrag Teil für Teil üben, dann alles am Stück halten */
export function StageRun({ id }: { id: string }) {
  const prompt = allSpeaking.find((entry) => entry.id === id)
  const start = useStart()
  const [at, setAt, clear] = useSaved(`etappen-${id}`, 0)
  const [spoken, setSpoken] = useState(false)
  const [done, setDone] = useState(false)
  const [plan, setPlan] = useState(true)
  const heard = usePassages(`etappen-${id}`)
  if (!prompt?.plan) return <Unknown />
  const parts = prompt.plan.map((line) => {
    const [label, ...rest] = line.split(/\s*:\s*/u)
    const known = fit(talkStages[label])
    return { label: known ? label : '', idea: known ? rest.join('\u00a0: ') : line, ...(known ?? { starters: [], seconds: 60 }) }
  })
  const part = parts[at]
  const forward = (to: number) => {
    setSpoken(false)
    setAt(to)
    scrollTo(0, 0)
  }

  if (done) {
    return (
      <Done start={start} title={t('Vortrag gehalten')} back={listOf(`et-${id}`)}>
        <p className="lead">
          {t('Der nächste Schritt ist die Debatte dazu:')} <a href={`#/ueben/thema/${id}`}>{prompt.title}</a>
        </p>
        <SpeechReview task={`${prompt.title}\n${prompt.text}`} passages={heard.passages} />
      </Done>
    )
  }

  return (
    <>
      <UnitHead id={`et-${id}`} title={prompt.title} at={at} of={parts.length + 1} />
      <details open={at === 0}>
        <summary>{t('Ausgangstext')}</summary>
        <p className="task" lang="fr">
          {prompt.text}
        </p>
      </details>
      {part ? (
        <section className="turn" key={at}>
          <p className="meta">{t('Teil {number} von {total}', { number: at + 1, total: parts.length })}</p>
          <div className="cue small" lang="fr">
            {part.label && <span>{part.label}</span>}
            <p>{part.idea}</p>
          </div>
          <p>{t('Sprich diesen Teil frei. Die Zeile oben ist nur eine Idee, deine eigene ist genauso gut.')}</p>
          <ul className="plain" lang="fr">
            {part.starters.map((starter) => (
              <li key={starter}>{starter}</li>
            ))}
          </ul>
          <Recorder label={t('Diesen Teil sprechen')} reference={`et-${id}`} limit={part.seconds} speech={heard.at(`teil-${at}`, part.label || part.idea)} onDone={() => setSpoken(true)} />
          <div className="row end">
            <button className={spoken ? 'primary' : ''} type="button" onClick={() => forward(at + 1)}>
              {spoken ? (at === parts.length - 1 ? t('Zum ganzen Vortrag') : t('Nächster Teil')) : t('Überspringen')}
            </button>
          </div>
        </section>
      ) : (
        <section className="turn">
          <h2>{t('Jetzt alles am Stück')}</h2>
          <p>{t('Verbinde die Teile zu einem Vortrag von vier bis sieben Minuten. Wenn du stockst, mach einfach mit dem nächsten Teil weiter.')}</p>
          <button type="button" aria-pressed={plan} onClick={() => setPlan(!plan)}>
            {plan ? t('Plan ausblenden') : t('Plan einblenden')}
          </button>
          {plan && (
            <ol className="examples" lang="fr">
              {prompt.plan.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          )}
          <Recorder label={t('Vortrag aufnehmen')} reference={`et-${id}`} limit={420} speech={heard.at('ganz', prompt.title)} onDone={() => setSpoken(true)} />
          <div className="row end">
            <button
              className="primary"
              type="button"
              disabled={!spoken}
              onClick={() => {
                logResult('speaking', parts.length, parts.length, { kind: 'oral', ref: `et-${id}` })
                clear()
                setDone(true)
                scrollTo(0, 0)
              }}
            >
              {t('Abschliessen')}
            </button>
          </div>
        </section>
      )}
      {at > 0 && (
        <Restart
          onRestart={() => {
            heard.reset()
            forward(0)
          }}
        />
      )}
    </>
  )
}
