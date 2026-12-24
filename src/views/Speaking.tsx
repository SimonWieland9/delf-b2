import { GraduationCap, Play, Timer } from 'lucide-react'
import { useState } from 'react'
import { allSpeaking } from '../content'
import { pronunciation } from '../content/pronunciation'
import { checklistPoints, speakingChecklist } from '../content/texts'
import { wheelTopics } from '../content/wheel'
import { phraseGroups } from '../content/writing'
import { voiceFor } from '../lib/audio-key'
import { addOwn, logResult, setDraft, useStore } from '../lib/store'
import type { Recording } from '../lib/recorder'
import type { SpeakingPrompt } from '../lib/types'
import { usePlayer, useSaved } from '../lib/use'
import { Tile } from './look'
import { Back, Countdown, Done, PlayButton, Playback, PlayerError, Recorder, Restart, useStart } from './ui'

// Bausteine ------------------------------------------------------------------

export function Checklist({ onSave, recording, name = '' }: { onSave: (points: Record<string, number>) => void; recording?: Recording | null; name?: string }) {
  const [points, setPoints] = useState<Record<string, number>>({})
  return (
    <>
      <p>
        Am genauesten ist es, wenn jemand mit gutem Französisch zuhört und bei jedem Punkt wählt, was am besten passt. Allein geht es auch: Hör dir die Aufnahme zuerst
        ganz an.
      </p>
      {recording && (
        <div className="recorder">
          <Playback recording={recording} name={name} />
        </div>
      )}
      {speakingChecklist.map((criterion) => (
        <fieldset key={criterion.id}>
          <legend>{criterion.title}</legend>
          {criterion.levels.map((text, index) => (
            <label key={text}>
              <input
                type="radio"
                name={criterion.id}
                checked={points[criterion.id] === checklistPoints[index]}
                onChange={() => setPoints({ ...points, [criterion.id]: checklistPoints[index] })}
              />
              {text}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="primary" type="button" disabled={!speakingChecklist.every((criterion) => criterion.id in points)} onClick={() => onSave(points)}>
        Checkliste speichern
      </button>
    </>
  )
}

export const sumPoints = (points: Record<string, number>) => Object.values(points).reduce((sum, value) => sum + value, 0)

/** Fragen der Prüferin, eine nach der anderen, zuerst nur zu hören */
export function Debate({ prompt, onDone }: { prompt: SpeakingPrompt; onDone: () => void }) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(false)
  const player = usePlayer()
  const question = prompt.debate[index]
  const last = index === prompt.debate.length - 1
  return (
    <section className="turn" key={index}>
      <p className="meta">
        Frage {index + 1} von {prompt.debate.length}
      </p>
      <div className="row">
        <PlayButton player={player} id={question} lines={[{ voice: 'julie', text: question }]}>
          Frage hören
        </PlayButton>
        {!shown && (
          <button className="quiet" type="button" onClick={() => setShown(true)}>
            Text zeigen
          </button>
        )}
      </div>
      {shown && (
        <p className="says" lang="fr">
          {question}
        </p>
      )}
      <PlayerError player={player} />
      <Recorder key={question} label="Antworten" reference={prompt.id} limit={180} />
      <div className="row end">
        <button
          type="button"
          onClick={() => {
            player.stop()
            setShown(false)
            if (last) onDone()
            else setIndex(index + 1)
          }}
        >
          {last ? 'Debatte beenden' : 'Nächste Frage'}
        </button>
      </div>
    </section>
  )
}

export function Notes({ id, placeholder }: { id: string; placeholder: string }) {
  const { drafts } = useStore()
  return <textarea rows={6} lang="fr" aria-label="Notizen" placeholder={placeholder} value={drafts[id] ?? ''} onChange={(event) => setDraft(id, event.target.value)} />
}

export function PhraseHelp({ use }: { use: 'writing' | 'speaking' }) {
  const [open, setOpen] = useState('')
  const groups = phraseGroups.filter((group) => group.use === use || group.use === 'both')
  const group = groups.find((entry) => entry.id === open)
  return (
    <details>
      <summary>Wendungen</summary>
      <div className="chips">
        {groups.map((entry) => (
          <button key={entry.id} type="button" aria-pressed={entry.id === open} onClick={() => setOpen(entry.id === open ? '' : entry.id)}>
            {entry.title}
          </button>
        ))}
      </div>
      {group && (
        <ul className="glosses two">
          {group.phrases.map((phrase) => (
            <li key={phrase.fr}>
              <span lang="fr">{phrase.fr}</span>
              <span>{phrase.de}</span>
            </li>
          ))}
        </ul>
      )}
    </details>
  )
}

// Vortrag und Debatte --------------------------------------------------------

const debatePrompt = (
  prompt: SpeakingPrompt,
) => `Du bist Prüferin in der mündlichen Prüfung DELF B2 und sprichst nur Französisch mit mir. Wir führen die Debatte zu diesem Thema:

« ${prompt.title} »
${prompt.text}

So gehst du vor:
1. Bitte mich zuerst, meinen Standpunkt in zwei Minuten vorzustellen. Unterbrich mich nicht.
2. Stelle mir danach zehn Minuten lang immer nur eine kurze Frage oder einen Einwand aufs Mal. Widersprich mir höflich, bitte um Beispiele und hake nach, wenn ich ausweiche.
3. Korrigiere mich während des Gesprächs nicht. Wenn ich ein Wort nicht finde, warte oder frage auf Französisch nach.
4. Wenn ich «Terminé» sage, wechsle ins Deutsche: Nenne zwei Dinge, die gut waren, und die drei wichtigsten Fehler mit der richtigen Form.`

export function ClaudeDebate({ prompt }: { prompt: SpeakingPrompt }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  return (
    <section className="panel">
      <h3>Mit Claude weiterdebattieren</h3>
      <p>
        In der Claude-App kannst du ein echtes Gespräch führen. Kopiere den Auftrag, füge ihn in einen neuen Chat ein und schalte dort das Mikrofon für den Sprachmodus
        ein.
      </p>
      <div className="row">
        <button
          type="button"
          onClick={() =>
            navigator.clipboard.writeText(debatePrompt(prompt)).then(
              () => setState('copied'),
              () => setState('failed'),
            )
          }
        >
          {state === 'copied' ? 'Kopiert' : 'Auftrag kopieren'}
        </button>
        <a href="https://claude.ai/new" target="_blank" rel="noreferrer">
          claude.ai öffnen
        </a>
      </div>
      {state === 'failed' && <p role="alert">Kopieren ist in diesem Browser nicht erlaubt.</p>}
    </section>
  )
}

export function Ideas({ prompt }: { prompt: SpeakingPrompt }) {
  return (
    <>
      {prompt.pro && prompt.contra && (
        <div className="columns" lang="fr">
          <div>
            <h3>Pour</h3>
            <ul>
              {prompt.pro.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contre</h3>
            <ul>
              {prompt.contra.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {prompt.plan && (
        <>
          <h3>Möglicher Plan</h3>
          <ol lang="fr">
            {prompt.plan.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ol>
        </>
      )}
    </>
  )
}

const talkStages = ['Vorbereiten', 'Vortragen', 'Debattieren', 'Auswerten'] as const

export function TalkRun({ id }: { id: string }) {
  const prompt = allSpeaking.find((entry) => entry.id === id)
  const start = useStart()
  const [saved, setSaved, clear] = useSaved<{ stage: number; since: number; minutes: number }>(`thema-${id}`, { stage: 0, since: 0, minutes: 0 })
  const [finished, setFinished] = useState(false)
  const [points, setPoints] = useState<Record<string, number> | null>(null)
  const [talk, setTalk] = useState<Recording | null>(null)
  if (!prompt) return <p>Dieses Thema gibt es nicht.</p>
  const stage = (value: number) => {
    setSaved((current) => ({ ...current, stage: value }))
    scrollTo(0, 0)
  }

  if (finished) {
    return (
      <Done start={start} title={points ? `${sumPoints(points)} von 25 Punkten` : 'Thema abgeschlossen'} back="ueben/sprechen">
        <p className="lead">Halte denselben Vortrag morgen noch einmal. Beim zweiten Mal fliesst er spürbar besser.</p>
        <ClaudeDebate prompt={prompt} />
      </Done>
    )
  }

  return (
    <>
      <Back to="ueben/sprechen">Sprechen</Back>
      <h1 lang="fr">{prompt.title}</h1>
      <ol className="stages">
        {talkStages.map((title, index) => (
          <li key={title} aria-current={index === saved.stage ? 'step' : undefined} className={index < saved.stage ? 'past' : ''}>
            {title}
          </li>
        ))}
      </ol>
      {saved.since > 0 && saved.stage < 3 && <Restart onRestart={() => setSaved({ stage: 0, since: 0, minutes: 0 })} />}
      {saved.stage < 2 && (
        <p className="task" lang="fr">
          {prompt.text}
        </p>
      )}
      {saved.stage === 0 && (
        <>
          {saved.since ? (
            <Countdown since={saved.since} minutes={saved.minutes} />
          ) : (
            <div className="choices">
              <button type="button" onClick={() => setSaved((current) => ({ ...current, since: Date.now(), minutes: 10 }))}>
                <Tile icon={Timer} tone="sun" />
                <strong>10 Minuten vorbereiten</strong>
                <span>Für den Alltag. Du lernst, schnell einen Plan zu machen.</span>
              </button>
              <button type="button" onClick={() => setSaved((current) => ({ ...current, since: Date.now(), minutes: 30 }))}>
                <Tile icon={GraduationCap} tone="speaking" />
                <strong>30 Minuten vorbereiten</strong>
                <span>Wie in der Prüfung.</span>
              </button>
            </div>
          )}
          <p>
            Welche Frage steckt im Text? Notiere deinen Standpunkt, zwei bis drei Argumente mit je einem Beispiel und einen Schluss. Nur Stichwörter, keine ganzen Sätze.
          </p>
          <Notes id={`n-${prompt.id}`} placeholder="Problématique, arguments, exemples, conclusion" />
          <PhraseHelp use="speaking" />
          <button className="primary" type="button" onClick={() => stage(1)}>
            Zum Vortrag
          </button>
        </>
      )}
      {saved.stage === 1 && (
        <>
          <p>Sprich fünf bis sieben Minuten. Am Anfang sind auch drei Minuten gut. Benutze nur deine Stichwörter.</p>
          <Notes id={`n-${prompt.id}`} placeholder="" />
          <Recorder label="Vortrag aufnehmen" reference={prompt.id} limit={420} keep onDone={setTalk} />
          <div className="row end">
            <button className="primary" type="button" onClick={() => stage(2)}>
              Zur Debatte
            </button>
          </div>
        </>
      )}
      {saved.stage === 2 && (
        <>
          <p>Höre die Frage, antworte sofort und bleib nicht bei einem Satz: Meinung, Grund, Beispiel.</p>
          <Debate
            prompt={prompt}
            onDone={() => {
              logResult('speaking', 1, 1, { kind: 'talk', ref: prompt.id })
              stage(3)
            }}
          />
        </>
      )}
      {saved.stage === 3 && (
        <>
          <h2>Ideen zum Vergleichen</h2>
          <p>Welche Argumente hattest du auch? Nimm ein neues in deinen nächsten Vortrag auf.</p>
          <Ideas prompt={prompt} />
          <h2>Checkliste</h2>
          <Checklist
            recording={talk}
            name={prompt.id}
            onSave={(value) => {
              logResult('speaking', sumPoints(value), 25, { kind: 'checklist', ref: prompt.id })
              clear()
              setPoints(value)
              setFinished(true)
              scrollTo(0, 0)
            }}
          />
          <button
            className="quiet"
            type="button"
            onClick={() => {
              clear()
              setFinished(true)
              scrollTo(0, 0)
            }}
          >
            Ohne Bewertung abschliessen
          </button>
        </>
      )}
    </>
  )
}

// Sprechrad ------------------------------------------------------------------

const rounds = [120, 90, 60]

export function WheelRun() {
  const { log } = useStore()
  const start = useStart()
  const count = log.filter((entry) => entry.kind === 'wheel').length
  const [offset, setOffset] = useState(0)
  const [first] = useState(count)
  const topic = wheelTopics[(first + offset) % wheelTopics.length]
  const [round, setRound] = useState(-1)
  const [spoken, setSpoken] = useState(false)
  const player = usePlayer()

  if (round === rounds.length) {
    return (
      <Done start={start} title="Dreimal erzählt">
        <p className="lead">Dieselbe Geschichte in immer kürzerer Zeit: So wird aus Suchen Sprechen.</p>
        <button
          type="button"
          onClick={() => {
            setOffset(offset + 1)
            setRound(-1)
          }}
        >
          Noch ein Thema
        </button>
      </Done>
    )
  }

  return (
    <>
      <Back to="ueben/sprechen">Sprechen</Back>
      <h1>Sprechrad</h1>
      <p className="says" lang="fr">
        {topic.fr}
      </p>
      <p className="hint">{topic.de}</p>
      <PlayButton player={player} id={topic.id} lines={[{ voice: voiceFor(topic.fr), text: topic.fr }]}>
        Anhören
      </PlayButton>
      <PlayerError player={player} />
      {round < 0 ? (
        <>
          <p>
            Du erzählst dreimal dasselbe: zuerst zwei Minuten, dann eineinhalb, dann eine. Versuche jedes Mal, alles Wichtige unterzubringen. Notiere vorher höchstens
            fünf Wörter.
          </p>
          <div className="row">
            <button
              className="primary"
              type="button"
              onClick={() => {
                player.stop()
                setRound(0)
              }}
            >
              Los
            </button>
            <button type="button" onClick={() => setOffset(offset + 1)}>
              Anderes Thema
            </button>
          </div>
        </>
      ) : (
        <section className="turn">
          <h2>
            Runde {round + 1}: {rounds[round]} Sekunden
          </h2>
          <Recorder key={`${topic.id}-${round}`} label="Erzählen" reference={topic.id} limit={rounds[round]} onDone={() => setSpoken(true)} />
          {spoken && (
            <div className="row end">
              <button
                className="primary"
                type="button"
                onClick={() => {
                  if (round === rounds.length - 1) logResult('speaking', 1, 1, { kind: 'wheel', ref: topic.id })
                  setSpoken(false)
                  setRound(round + 1)
                }}
              >
                {round === rounds.length - 1 ? 'Abschliessen' : 'Nächste Runde'}
              </button>
            </div>
          )}
        </section>
      )}
    </>
  )
}

// Aussprache -----------------------------------------------------------------

function PairQuiz({ pairs, onDone }: { pairs: [string, string][]; onDone: (correct: number, total: number) => void }) {
  const [tasks] = useState(() =>
    [...pairs, ...pairs]
      .map((pair) => ({ pair, side: Math.random() < 0.5 ? 0 : 1, voice: Math.random() < 0.5 ? ('claire' as const) : ('marc' as const), order: Math.random() }))
      .sort((a, b) => a.order - b.order)
      .slice(0, 10),
  )
  const [index, setIndex] = useState(0)
  const [given, setGiven] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const player = usePlayer()
  const task = tasks[index]
  const say = (side: number) => void player.play(`${index}-${side}`, [{ voice: task.voice, text: task.pair[side] }])
  return (
    <section className="turn">
      <p className="meta">
        Wort {index + 1} von {tasks.length}
      </p>
      <button className="primary" type="button" onClick={() => say(task.side)}>
        <Play aria-hidden="true" />
        Wort hören
      </button>
      <PlayerError player={player} />
      <div className="options">
        {task.pair.map((word, side) => (
          <button
            key={word}
            type="button"
            lang="fr"
            className={given === null ? '' : side === task.side ? 'right' : side === given ? 'wrong' : ''}
            onClick={() => {
              if (given !== null) return say(side)
              setGiven(side)
              if (side === task.side) setCorrect(correct + 1)
            }}
          >
            {word}
          </button>
        ))}
      </div>
      {given !== null && (
        <>
          <p className="hint">{given === task.side ? 'Richtig gehört.' : `Es war «${task.pair[task.side]}».`} Tippe auf beide Wörter und vergleiche.</p>
          <button
            className="primary"
            type="button"
            onClick={() => {
              player.stop()
              if (index === tasks.length - 1) return onDone(correct, tasks.length)
              setIndex(index + 1)
              setGiven(null)
            }}
          >
            Weiter
          </button>
        </>
      )}
    </section>
  )
}

export function SoundRun({ id }: { id: string }) {
  const unit = pronunciation.find((entry) => entry.id === id)
  const start = useStart()
  const player = usePlayer()
  const [stage, setStage] = useState<'tip' | 'quiz' | 'shadow' | 'done'>('tip')
  const [index, setIndex] = useState(0)
  const [quiz, setQuiz] = useState<{ correct: number; total: number } | null>(null)
  if (!unit) return <p>Diese Einheit gibt es nicht.</p>
  const sentence = unit.sentences[index]
  const line = [{ voice: voiceFor(sentence), text: sentence }]

  if (stage === 'done') {
    return (
      <Done start={start} title="Aussprache geübt" back="ueben/sprechen">
        {quiz && (
          <p className="lead">
            {quiz.correct} von {quiz.total} Wörtern richtig gehört und {unit.sentences.length} Sätze nachgesprochen.
          </p>
        )}
      </Done>
    )
  }
  return (
    <>
      <Back to="ueben/sprechen">Sprechen</Back>
      <h1>{unit.title}</h1>
      {stage === 'tip' && (
        <>
          <p>{unit.tip}</p>
          {unit.pairs.length > 0 && (
            <ul className="pairs" lang="fr">
              {unit.pairs.map((pair) => (
                <li key={pair.join()}>
                  <PlayButton player={player} id={pair.join()} lines={pair.map((text) => ({ voice: 'claire' as const, text }))}>
                    {pair.join(' / ')}
                  </PlayButton>
                </li>
              ))}
            </ul>
          )}
          <PlayerError player={player} />
          <button
            className="primary"
            type="button"
            onClick={() => {
              player.stop()
              setStage(unit.pairs.length ? 'quiz' : 'shadow')
            }}
          >
            {unit.pairs.length ? 'Was hörst du?' : 'Nachsprechen'}
          </button>
        </>
      )}
      {stage === 'quiz' && (
        <PairQuiz
          pairs={unit.pairs}
          onDone={(correct, total) => {
            setQuiz({ correct, total })
            setStage('shadow')
          }}
        />
      )}
      {stage === 'shadow' && (
        <section className="turn">
          <p className="meta">
            Satz {index + 1} von {unit.sentences.length}
          </p>
          <p className="says" lang="fr">
            {sentence}
          </p>
          <div className="row">
            <PlayButton player={player} id="normal" lines={line}>
              Vorsprechen
            </PlayButton>
            <PlayButton player={player} id="slow" lines={line} rate={0.75}>
              Langsam
            </PlayButton>
          </div>
          <PlayerError player={player} />
          <p className="hint">Sprich mit, bis Tempo und Melodie passen. Nimm dich dann auf und vergleiche.</p>
          <Recorder key={sentence} label="Nachsprechen" reference={unit.id} limit={30} />
          <div className="row end">
            <button
              type="button"
              onClick={() => {
                player.stop()
                if (index < unit.sentences.length - 1) return setIndex(index + 1)
                logResult('speaking', (quiz?.correct ?? 0) + unit.sentences.length, (quiz?.total ?? 0) + unit.sentences.length, { kind: 'sound', ref: unit.id })
                setStage('done')
                scrollTo(0, 0)
              }}
            >
              {index < unit.sentences.length - 1 ? 'Nächster Satz' : 'Abschliessen'}
            </button>
          </div>
        </section>
      )}
    </>
  )
}

// Wendungen ------------------------------------------------------------------

export function PhraseList({ id }: { id: string }) {
  const { own } = useStore()
  const player = usePlayer()
  const group = phraseGroups.find((entry) => entry.id === id)
  const [open, setOpen] = useState<string[]>([])
  if (!group) return <p>Diese Wendungen gibt es nicht.</p>
  const fresh = group.phrases.filter((phrase) => !own.some((entry) => entry.fr === phrase.fr && !entry.hidden))
  return (
    <>
      <Back to="ueben/sprechen">Sprechen</Back>
      <h1>{group.title}</h1>
      <p className="lead">Lies das Deutsche, sag die Wendung laut auf Französisch und decke sie erst dann auf.</p>
      <ul className="reveal">
        {group.phrases.map((phrase) => (
          <li key={phrase.fr}>
            <span>{phrase.de}</span>
            {open.includes(phrase.fr) ? (
              <>
                <span lang="fr">{phrase.fr}</span>
                {!/[…/]/.test(phrase.fr) && (
                  <PlayButton player={player} id={phrase.fr} lines={[{ voice: voiceFor(phrase.fr), text: phrase.fr }]}>
                    Anhören
                  </PlayButton>
                )}
              </>
            ) : (
              <button type="button" onClick={() => setOpen([...open, phrase.fr])}>
                Aufdecken
              </button>
            )}
          </li>
        ))}
      </ul>
      <PlayerError player={player} />
      <button className="primary" type="button" disabled={fresh.length === 0} onClick={() => addOwn(fresh)}>
        {fresh.length ? `${fresh.length} Wendungen als Karten lernen` : 'Alle sind in deinen Karten'}
      </button>
    </>
  )
}
