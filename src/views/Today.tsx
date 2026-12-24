import { useMemo, useState } from 'react'
import { grammarTopics } from '../content/grammar'
import { dictations, speakingPrompts, writingPrompts } from '../content/texts'
import { buildPlan, type Budget, type Step } from '../lib/plan'
import { logResult, useStore } from '../lib/store'
import { useSync } from '../lib/sync'
import { ExerciseRun } from './Exercises'
import { Notebook } from './Notebook'
import { sections } from './Placement'
import { DictationSession } from './Practice'
import { daysToExam } from './Progress'
import { SpeakingRun } from './SpeakingRun'
import { Editor, saveWriting, WritingDetail } from './WritingView'

const examTitles = { writing: 'Schreiben', speaking: 'Sprechen', spelling: 'Diktat', reading: 'Lesen', listening: 'Hören' }

function stepTitle(step: Step): string {
  if (step.kind === 'review') return `Wiederholen: ${step.cardIds.length} ${step.cardIds.length === 1 ? 'Aufgabe' : 'Aufgaben'}`
  if (step.kind === 'new') return `Neu: ${grammarTopics.find((topic) => topic.id === step.topic)?.title ?? 'Wortschatz'}`
  if (step.kind === 'exam') return `Prüfungsteil: ${examTitles[step.skill]}`
  return 'Fehlerheft: eigene Beispielsätze'
}

function ExamStep({ skill }: { skill: keyof typeof examTitles }) {
  const state = useStore()
  const [writingId, setWritingId] = useState('')
  const [saved, setSaved] = useState(false)
  const count = (kind: string) => state.log.filter((entry) => entry.skill === kind).length
  // Beim Öffnen festlegen, sonst wechselt das Thema nach dem Speichern.
  const [pick] = useState(() => ({
    writing: writingPrompts.filter((entry) => entry.id !== 'w-placement')[count('writing') % (writingPrompts.length - 1)],
    speaking: speakingPrompts.filter((entry) => entry.id !== 's-placement')[count('speaking') % (speakingPrompts.length - 1)],
    dictation: dictations[count('spelling') % dictations.length],
  }))

  if (skill === 'writing') {
    const writing = state.writings.find((entry) => entry.id === writingId)
    return writing ? <WritingDetail writing={writing} prompt={pick.writing} /> : <Editor prompt={pick.writing} withHelp onSubmit={(text) => setWritingId(saveWriting(pick.writing.id, text))} />
  }
  if (skill === 'speaking') {
    if (saved) return <p>Gespeichert. Hör dir die Aufnahme später noch einmal an und halte den Vortrag erneut, diesmal kürzer.</p>
    return (
      <SpeakingRun
        prompt={pick.speaking}
        onDone={(points) => {
          logResult('speaking', Object.values(points).reduce((sum, value) => sum + value, 0), 25)
          setSaved(true)
        }}
      />
    )
  }
  return <DictationSession dictation={pick.dictation} />
}

function Session({ steps, onClose }: { steps: Step[]; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false)
  const step = steps[index]
  if (!step) {
    return (
      <>
        <h1>Für heute geschafft</h1>
        <p className="lead">Morgen wartet, was dein Gedächtnis dann braucht.</p>
        <button className="primary" type="button" onClick={onClose}>
          Zur Übersicht
        </button>
      </>
    )
  }
  const next = () => {
    setStarted(false)
    setIndex(index + 1)
    scrollTo(0, 0)
  }
  const topic = step.kind === 'new' ? grammarTopics.find((candidate) => candidate.id === step.topic) : undefined
  return (
    <>
      <p className="meta">
        Schritt {index + 1} von {steps.length}
      </p>
      <h1>{stepTitle(step)}</h1>
      {topic && !started ? (
        <>
          <p>{topic.rule}</p>
          <ul className="examples" lang="fr">
            {topic.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          <button className="primary" type="button" onClick={() => setStarted(true)}>
            Üben
          </button>
        </>
      ) : step.kind === 'review' || step.kind === 'new' ? (
        <ExerciseRun key={index} cardIds={step.cardIds} onDone={next} />
      ) : (
        <>
          {step.kind === 'exam' ? <ExamStep skill={step.skill} /> : <Notebook />}
          <div className="row end">
            <button type="button" onClick={next}>
              Schritt abschliessen
            </button>
          </div>
        </>
      )}
    </>
  )
}

export function Today() {
  const state = useStore()
  const sync = useSync()
  const minutes = state.placement.self?.minutes ?? 90
  const [budget, setBudget] = useState<Budget>(minutes >= 75 ? 90 : minutes >= 35 ? 45 : 20)
  const [session, setSession] = useState<Step[] | null>(null)
  const plan = useMemo(() => buildPlan(state, budget), [state, budget])
  const tested = sections.filter((section) => state.placement[section.id]).length

  if (session) return <Session steps={session} onClose={() => setSession(null)} />

  return (
    <>
      <h1>Noch {daysToExam()} Tage bis zur Prüfung</h1>
      {sync === 'signed-out' && (
        <p>
          <a href="#/stand">Anmelden</a>, damit dein Lernstand auf Handy und Laptop gleich ist.
        </p>
      )}
      {tested < sections.length && (
        <section className="panel">
          <h2>{tested === 0 ? 'Zuerst: Wo stehst du?' : `Einstufung: ${tested} von ${sections.length} Teilen erledigt`}</h2>
          <p>Der Test misst acht Bereiche einzeln. Je mehr davon erledigt sind, desto besser passt dein Tagesplan.</p>
          <a className={tested === 0 ? 'button primary' : 'button'} href="#/einstufung">
            {tested === 0 ? 'Einstufung beginnen' : 'Einstufung fortsetzen'}
          </a>
        </section>
      )}
      <section>
        <div className="row spread">
          <h2>Heutige Einheit</h2>
          <div className="segments" role="group" aria-label="Dauer">
            {([20, 45, 90] as const).map((value) => (
              <button key={value} type="button" aria-pressed={budget === value} onClick={() => setBudget(value)}>
                {value} Min.
              </button>
            ))}
          </div>
        </div>
        <ol className="plan">
          {plan.map((step) => (
            <li key={step.kind}>
              <strong>{stepTitle(step)}</strong>
              <span>{step.minutes} Min.</span>
            </li>
          ))}
        </ol>
        {plan.length === 0 ? (
          <p>Heute ist nichts fällig. Du kannst frei üben.</p>
        ) : (
          <button className={tested === 0 ? '' : 'primary'} type="button" onClick={() => setSession(plan)}>
            Heutige Einheit starten
          </button>
        )}
      </section>
    </>
  )
}
