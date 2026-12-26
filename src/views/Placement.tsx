import { useMemo, useState, type ReactNode } from 'react'
import { t, type Text } from '../i18n'
import { grammarTopics } from '../content/grammar'
import { placementDictation, placementTexts, speakingPrompts, writingPrompts } from '../content/texts'
import { wordCheck } from '../content/vocab'
import { checkAnswer } from '../lib/answer'
import { stopAudio } from '../lib/audio'
import { voiceFor } from '../lib/audio-key'
import { nextPlacementItem, type Answered } from '../lib/placement'
import { shuffle } from '../lib/shuffle'
import { skillLabels } from '../lib/profile'
import { logResult, update, useStore, type PlacementResult } from '../lib/store'
import type { Level, Skill, TextExercise } from '../lib/types'
import { usePlayer } from '../lib/use'
import { DictationRun } from './DictationRun'
import { AccentKeys, Prompt } from './Exercises'
import { skillLook, Tile } from './look'
import { Pay } from './Pay'
import { Checklist, Debate, sumPoints } from './Speaking'
import { PlayerError, Recorder } from './ui'
import { Editor, saveWriting, WritingDetail } from './Writing'
import { Smile } from '../scenes/signs'

type SectionId = keyof PlacementResult

export const sections: { id: SectionId; title: Text; minutes: number }[] = [
  { id: 'self', title: 'Selbsteinschätzung', minutes: 5 },
  { id: 'vocab', title: 'Wortschatz', minutes: 10 },
  { id: 'grammar', title: 'Grammatik', minutes: 15 },
  { id: 'spelling', title: 'Rechtschreibung', minutes: 10 },
  { id: 'reading', title: 'Lesen', minutes: 20 },
  { id: 'listening', title: 'Hören', minutes: 15 },
  { id: 'writing', title: 'Schreiben', minutes: 45 },
  { id: 'speaking', title: 'Sprechen', minutes: 10 },
]

const now = () => new Date().toISOString()

function save<K extends SectionId>(id: K, value: PlacementResult[K]) {
  update((current) => ({ ...current, placement: { ...current.placement, [id]: value } }))
}

function SelfRating({ onDone }: { onDone: () => void }) {
  const [confidence, setConfidence] = useState<Partial<Record<Skill, number>>>({})
  const [minutes, setMinutes] = useState(90)
  const skills = Object.keys(skillLabels) as Skill[]
  const words = [t('sehr unsicher'), t('eher unsicher'), t('eher sicher'), t('sehr sicher')]
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        save('self', { confidence, minutes, at: now() })
        onDone()
      }}
    >
      <p>{t('Wie sicher fühlst du dich auf Französisch?')}</p>
      {skills.map((skill) => (
        <fieldset key={skill} className="inline">
          <legend>{t(skillLabels[skill])}</legend>
          {words.map((word, index) => (
            <label key={word}>
              <input type="radio" required name={skill} checked={confidence[skill] === index} onChange={() => setConfidence({ ...confidence, [skill]: index })} />
              {word}
            </label>
          ))}
        </fieldset>
      ))}
      <label>
        {t('Wie viele Minuten kannst du an einem normalen Tag lernen?')}
        <input type="number" min={10} max={300} step={5} required value={minutes} onChange={(event) => setMinutes(Number(event.target.value))} />
      </label>
      <button className="primary">{t('Speichern')}</button>
    </form>
  )
}

function WordCheck({ onDone }: { onDone: () => void }) {
  const words = useMemo(
    // Alphabetisch gemischt, damit Niveau und erfundene Wörter nicht erkennbar sind.
    () =>
      (Object.entries(wordCheck) as [Level | 'fake', string[]][])
        .flatMap(([level, list]) => list.map((word) => ({ level, word })))
        .sort((a, b) => a.word.localeCompare(b.word, 'fr')),
    [],
  )
  const [known, setKnown] = useState<Set<string>>(new Set())
  function finish() {
    const share = (level: Level | 'fake') => {
      const list = wordCheck[level]
      return list.filter((word) => known.has(word)).length / list.length
    }
    save('vocab', { known: { A2: share('A2'), B1: share('B1'), B2: share('B2'), C1: share('C1') }, falseAlarms: share('fake'), at: now() })
    onDone()
  }
  return (
    <>
      <p>{t('Tippe alle Wörter an, die du übersetzen könntest. Einige Wörter gibt es nicht. Rate also nicht.')}</p>
      <div className="words" lang="fr">
        {words.map(({ word }) => (
          <button
            key={word}
            type="button"
            aria-pressed={known.has(word)}
            onClick={() =>
              setKnown((current) => {
                const next = new Set(current)
                if (!next.delete(word)) next.add(word)
                return next
              })
            }
          >
            {word}
          </button>
        ))}
      </div>
      <button className="primary" type="button" onClick={finish}>
        {t('Fertig')}
      </button>
    </>
  )
}

function nextItem(answered: Answered[]) {
  // Reihum durch die Themen, damit nicht drei Aufgaben zur selben Regel folgen.
  const count = (id: string) => answered.filter((entry) => entry.item.topic === id).length
  return [...grammarTopics]
    .sort((a, b) => count(a.id) - count(b.id))
    .reduce<ReturnType<typeof nextPlacementItem>>((found, topic) => found ?? nextPlacementItem(topic, answered), null)
}

function GrammarTest({ onDone }: { onDone: () => void }) {
  const [answered, setAnswered] = useState<Answered[]>([])
  const [value, setValue] = useState('')
  const item = nextItem(answered)
  const options = useMemo(() => item?.options && shuffle(item.options), [item])
  if (!item) return null

  function answer(given: string) {
    const correct = item!.options ? item!.answers.includes(given) : checkAnswer(given, item!.answers) !== 'wrong'
    const all = [...answered, { item: item!, correct }]
    setAnswered(all)
    setValue('')
    if (!nextItem(all)) {
      save('grammar', { answers: all.map((entry) => ({ id: entry.item.id, correct: entry.correct })), at: now() })
      onDone()
    }
  }

  return (
    <section className="exercise">
      <p className="meta">{t('Aufgabe {number}, höchstens 36', { number: answered.length + 1 })}</p>
      <Prompt text={item.prompt} filled={value} />
      {options ? (
        <div className="options">
          {options.map((option) => (
            <button key={option} type="button" lang="fr" onClick={() => answer(option)}>
              {option}
            </button>
          ))}
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (value.trim()) answer(value)
          }}
        >
          <input
            key={item.id}
            autoFocus
            aria-label={t('Antwort')}
            lang="fr"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          <AccentKeys onInsert={(letter) => setValue(value + letter)} />
          <button className="primary" disabled={!value.trim()}>
            {t('Weiter')}
          </button>
        </form>
      )}
      <button className="quiet" type="button" onClick={() => answer('')}>
        {t('Weiss ich nicht')}
      </button>
    </section>
  )
}

function Listen({ exercise }: { exercise: TextExercise }) {
  const [left, setLeft] = useState(exercise.plays ?? 1)
  const player = usePlayer()
  const playing = player.active !== null
  return (
    <>
      <button
        className="primary"
        type="button"
        disabled={left === 0 || playing}
        onClick={async () => {
          setLeft(left - 1)
          // Ein Tonfehler soll keinen Durchgang kosten.
          if (!(await player.play(exercise.id, [{ voice: voiceFor(exercise.text), text: exercise.text }]))) setLeft(left)
        }}
      >
        {playing ? t('Läuft …') : left === 0 ? t('Keine Durchgänge mehr') : t('Anhören, noch {left}-mal', { left })}
      </button>
      <PlayerError player={player} />
    </>
  )
}

function TextTest({ skill, onDone }: { skill: 'reading' | 'listening'; onDone: () => void }) {
  const exercises = placementTexts.filter((text) => text.skill === skill)
  const [index, setIndex] = useState(0)
  const [choices, setChoices] = useState<Record<string, number>>({})
  const [correct, setCorrect] = useState<Record<string, boolean[]>>({})
  const exercise = exercises[index]

  function finish() {
    stopAudio()
    const all = { ...correct, [exercise.id]: exercise.questions.map((question) => choices[question.id] === question.answer) }
    if (index + 1 < exercises.length) {
      setCorrect(all)
      setChoices({})
      setIndex(index + 1)
      scrollTo(0, 0)
    } else {
      save(skill, { correct: all, at: now() })
      onDone()
    }
  }

  return (
    <section key={exercise.id}>
      <p className="meta">{t('Text {number} von {total}', { number: index + 1, total: exercises.length })}</p>
      <h2 lang="fr">{exercise.title}</h2>
      {skill === 'reading' ? (
        <div className="reading" lang="fr">
          {exercise.text.split('\n\n').map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <>
          <p>{t('Lies zuerst die Fragen. Der Ton stoppt nicht, wie in der Prüfung.')}</p>
          <Listen exercise={exercise} />
        </>
      )}
      {exercise.questions.map((question) => (
        <fieldset key={question.id} lang="fr">
          <legend>{question.prompt}</legend>
          {question.options.map((option, position) => (
            <label key={option}>
              <input type="radio" name={question.id} checked={choices[question.id] === position} onChange={() => setChoices({ ...choices, [question.id]: position })} />
              {option}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="primary" type="button" disabled={exercise.questions.some((question) => !(question.id in choices))} onClick={finish}>
        {index + 1 < exercises.length ? t('Nächster Text') : t('Fertig')}
      </button>
    </section>
  )
}

function SpeakingTest({ onDone }: { onDone: (points: Record<string, number>) => void }) {
  const prompt = speakingPrompts.find((entry) => entry.id === 's-placement')!
  const [asked, setAsked] = useState(false)
  return (
    <section>
      <h2 lang="fr">{prompt.title}</h2>
      <p className="task" lang="fr">
        {prompt.text}
      </p>
      <h3>{t('1. Vortragen')}</h3>
      <p>{t('Bereite dich kurz vor und sprich dann etwa drei Minuten. Nenne deinen Standpunkt, Argumente und Beispiele.')}</p>
      <Recorder label={t('Vortrag aufnehmen')} reference={prompt.id} limit={300} />
      <h3>{t('2. Fragen beantworten')}</h3>
      {asked ? <p className="hint">{t('Alle Fragen beantwortet.')}</p> : <Debate prompt={prompt} onDone={() => setAsked(true)} />}
      <h3>{t('3. Checkliste')}</h3>
      <Checklist onSave={onDone} />
    </section>
  )
}

function WritingTest() {
  const state = useStore()
  const prompt = writingPrompts.find((entry) => entry.id === 'w-placement')!
  const writing = state.writings.find((entry) => entry.id === state.placement.writing?.writingId)
  if (writing) return <WritingDetail writing={writing} prompt={prompt} />
  return (
    <>
      <p>{t('Schreib ohne Wörterbuch und ohne Hilfe, sonst stimmt das Ergebnis nicht.')}</p>
      <Editor prompt={prompt} withHelp={false} onSubmit={(text) => save('writing', { writingId: saveWriting(prompt.id, text), at: now() })} />
    </>
  )
}

export function Placement() {
  const { placement } = useStore()
  const [open, setOpen] = useState<SectionId | null>(null)
  const close = () => {
    stopAudio()
    setOpen(null)
    scrollTo(0, 0)
  }

  if (open) {
    const bodies: Record<SectionId, ReactNode> = {
      self: <SelfRating onDone={close} />,
      vocab: <WordCheck onDone={close} />,
      grammar: <GrammarTest onDone={close} />,
      spelling: (
        <DictationRun
          dictation={placementDictation}
          onDone={({ accuracy, errors }) => {
            save('spelling', { accuracy, errors, at: now() })
            close()
          }}
        />
      ),
      reading: <TextTest skill="reading" onDone={close} />,
      listening: <TextTest skill="listening" onDone={close} />,
      writing: <WritingTest />,
      speaking: (
        <SpeakingTest
          onDone={(points) => {
            save('speaking', { points, at: now() })
            logResult('speaking', sumPoints(points), 25, { kind: 'checklist', ref: 's-placement' })
            close()
          }}
        />
      ),
    }
    return (
      <>
        <button className="back" type="button" onClick={close}>
          {t('Alle Teile')}
        </button>
        <h1>{t(sections.find((section) => section.id === open)!.title)}</h1>
        {bodies[open]}
      </>
    )
  }

  const done = sections.filter((section) => placement[section.id]).length
  return (
    <>
      <h1>{t('Einstufung')}</h1>
      <p className="lead">
        {t('Acht Teile, zusammen gut zwei Stunden. Du kannst sie auf mehrere Tage verteilen. Einen angefangenen Teil solltest du am Stück fertig machen.')}
      </p>
      <ol className="list">
        {sections.map((section) => (
          <li key={section.id}>
            <button type="button" onClick={() => setOpen(section.id)}>
              <Tile {...(section.id === 'self' ? { icon: Smile, tone: 'sun' } : skillLook[section.id])} />
              <strong>{t(section.title)}</strong>
              <span>{t('{minutes} Minuten', { minutes: section.minutes })}</span>
              {section.id === 'writing' && <Pay href="ueben/schreiben/w-placement" time={false} />}
              {placement[section.id] && <em>{t('Erledigt')}</em>}
            </button>
          </li>
        ))}
      </ol>
      {done > 1 && (
        <a className="button primary" href="#/stand/themen">
          {t('Profil ansehen')}
        </a>
      )}
    </>
  )
}
