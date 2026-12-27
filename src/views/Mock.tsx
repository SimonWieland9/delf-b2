import { ChevronRight, ExternalLink } from 'lucide-react'
import { useCallback, useState } from 'react'
import { locale, t, type Text } from '../i18n'
import { exercisePoints, mockExams, type MockExam } from '../content'
import { forecast, mockResult, parts, type Part } from '../lib/forecast'
import { pastOf } from '../lib/past'
import { examOf, goalOf } from '../lib/goal'
import { mocksOf, mockTarget, officialMock } from '../lib/plan'
import { skillLabels } from '../lib/profile'
import { go } from '../lib/route'
import { logResult, useStore } from '../lib/store'
import type { Recording } from '../lib/recorder'
import type { SpeakingPrompt } from '../lib/types'
import { useSaved } from '../lib/use'
import { Thumb } from '../scenes/Friends'
import { ListeningReview, ListeningSheet } from './Listening'
import { areas, skillLook, Tile } from './look'
import { Pay } from './Pay'
import { countCorrect, type Answers } from './Questions'
import { ReadingSheet } from './Reading'
import { Checklist, Debate, Ideas, Notes, sumPoints } from './Speaking'
import { SpeechReview, usePassages } from './Transcript'
import { Back, Countdown, Done, Recorder, Restart, SubmitButton, useStart } from './ui'
import { Editor, saveWriting } from './Writing'
import { FileDown } from '../scenes/signs'

const slugs: Record<Part, string> = { listening: 'hoeren', reading: 'lesen', writing: 'schreiben', speaking: 'sprechen' }
const partInfo: Record<Part, Text> = {
  listening: 'Etwa 30 Minuten, drei Übungen',
  reading: '60 Minuten, drei Übungen',
  writing: '60 Minuten, mindestens 250 Wörter',
  speaking: '30 Minuten Vorbereitung, 20 Minuten Prüfung',
}

const format = (points: number) => points.toLocaleString(locale(), { maximumFractionDigits: 1 })

export function MockList() {
  const state = useStore()
  const { total } = forecast(state)
  const goal = goalOf(state)
  const goalExam = examOf(state)
  const planned = mocksOf(state)
  const formatDate = (date: Date) => date.toLocaleDateString(locale(), { day: 'numeric', month: 'long' })
  return (
    <>
      <h1>{t('Prüfung')}</h1>
      <div className="pair-row">
        {(
          [
            { id: 'programm', text: t('Was du können musst: alle Themen zum Nachlesen') },
            { id: 'lektionen', text: t('Wie die Prüfung abläuft und wofür es Punkte gibt') },
          ] as const
        ).map(({ id, text }) => (
          <a key={id} className="panel callout" href={`#/ueben/${id}`}>
            <Tile icon={areas[id].icon} tone="plain" />
            <span>
              <strong>{t(areas[id].title)}</strong>
              <span>{text}</span>
            </span>
            <ChevronRight aria-hidden="true" />
          </a>
        ))}
      </div>
      <h2>{t('Probeprüfungen')}</h2>
      <p className="lead">{t('Sechs vollständige Prüfungen mit Uhr und Punkten. Mach die vier Teile am selben Wochenende, das Handy lautlos und ohne Wörterbuch.')}</p>
      <ul className="exams">
        {mockExams.map((exam) => {
          const result = mockResult(state, exam.id)
          const plan = planned.find((entry) => entry.id === exam.id)
          const target = plan && mockTarget(plan, goal)
          const done = Object.keys(result.points).length
          return (
            <li key={exam.id}>
              <a href={`#/pruefung/${exam.number}`}>
                <span className="exam-number" aria-hidden="true">
                  {exam.number}
                </span>
                <strong>{t('Probeprüfung {number}', { number: exam.number })}</strong>
                <span>
                  {result.total !== undefined
                    ? t('{points} Punkte', { points: format(result.total) })
                    : done
                      ? t('{done} von 4 Teilen', { done })
                      : !plan
                        ? t('Freiwillig, wann du willst')
                        : t('Vorschlag: {value}, {value2}', {
                          value: formatDate(plan.date),
                          value2: target ? t('Richtwert {target} Punkte', { target }) : t('zum Einschätzen, ohne Richtwert'),
                        })}
                </span>
                <Pay href={`pruefung/${exam.number}`} />
                <span className="exam-dots" aria-hidden="true">
                  {parts.map((part) => {
                    const { icon: Icon, tone } = skillLook[part]
                    return (
                      <span key={part} className={`tone-${tone} ${result.points[part] !== undefined ? 'on' : ''}`}>
                        <Icon />
                      </span>
                    )
                  })}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <a
        className="panel callout"
        href="https://www.fondation-esprit-francophonie.ch/de/zusatzmaterialien/zusatzmaterialien-delf-dalf/translate-to-deutsch-les-exemples-dexamens-delf-niveau-b2"
        target="_blank"
        rel="noreferrer"
      >
        <Tile icon={FileDown} tone="sun" />
        <span>
          <strong>{t('Offizielle Beispielprüfungen')}</strong>
          <span>{goalExam ? t('PDF und Ton zum Herunterladen, Vorschlag: {date}, Richtwert {goal} Punkte', { goal, date: formatDate(officialMock(goalExam)) }) : t('PDF und Ton zum Herunterladen')}</span>
        </span>
        <ExternalLink aria-hidden="true" />
      </a>
      {goalExam && total && (
        <p>
          {t('Nach deinen letzten Ergebnissen lägst du heute bei etwa {points} Punkten. Mehr dazu unter', { points: Math.round(total[1]) })}{' '}
          <a href="#/stand">{t('Stand')}</a>.
        </p>
      )}
    </>
  )
}

function Overview({ exam }: { exam: MockExam }) {
  const state = useStore()
  const goal = goalOf(state)
  const { points, total, passed } = mockResult(state, exam.id)
  const text = state.writings.find((entry) => entry.promptId === exam.writing.id)
  return (
    <>
      <Back to="pruefung">{t('Probeprüfungen')}</Back>
      <h1>{t('Probeprüfung {number}', { number: exam.number })}</h1>
      {total !== undefined && (
        <section className={passed ? 'panel result ok' : 'panel result'}>
          {passed && <Thumb />}
          <p className="big">{t('{total} von 100', { total: format(total) })}</p>
          <p>
            {passed
              ? t('Bestanden.')
              : total < 50
                ? t('Noch nicht bestanden: Es braucht 50 Punkte.')
                : t('Noch nicht bestanden: In jedem Teil braucht es mindestens 5 Punkte.')}{' '}
            {!examOf(state) ? null : total >= goal
              ? passed && t('Dein Ziel von {goal} Punkten ist erreicht.', { goal })
              : passed && t('Bis zu deinem Ziel fehlen {points} Punkte.', { points: format(goal - total) })}
          </p>
        </section>
      )}
      <ul className="list">
        {parts.map((part) => {
          const open = part === 'writing' && text && points.writing === undefined
          const past = pastOf(`pruefung/${exam.number}/${slugs[part]}`, state)
          return (
            <li key={part}>
              <a href={part === 'writing' && text ? `#/ueben/text/${text.id}` : `#/pruefung/${exam.number}/${slugs[part]}`}>
                <Tile icon={skillLook[part].icon} tone={skillLook[part].tone} />
                <strong>{t(skillLabels[part])}</strong>
                <span>
                  {points[part] !== undefined ? t('{points} von 25', { points: format(points[part]) }) : open ? t('Abgegeben, noch bewerten') : t(partInfo[part])}
                  {past?.first && past.times! > 1 && `, ${t('beim ersten Mal {points}', { points: format(past.first.correct) })}`}
                </span>
                {points[part] === undefined && !open && <Pay href={`pruefung/${exam.number}/${slugs[part]}`} time={false} />}
              </a>
            </li>
          )
        })}
      </ul>
    </>
  )
}

function ListeningPart({ exam }: { exam: MockExam }) {
  const start = useStart()
  const [saved, setSaved, clear] = useSaved<{ index: number; answers: Answers }>(`${exam.id}-hoeren`, { index: 0, answers: {} })
  const [result, setResult] = useState<{ points: number; answers: Answers } | null>(null)
  if (result) {
    return (
      <>
        <Done start={start} title={t('Hören: {points} von 25', { points: format(result.points) })} back={`pruefung/${exam.number}`} cheer={result.points >= 12.5} />
        {exam.listening.map((exercise) => (
          <ListeningReview key={exercise.id} exercise={exercise} answers={result.answers} />
        ))}
      </>
    )
  }
  const exercise = exam.listening[saved.index]
  return (
    <>
      <h1>{t('Hören, Übung {number} von {total}', { number: saved.index + 1, total: exam.listening.length })}</h1>
      <p className="clue">{exercise.format === 'long' ? t('Du hörst das Dokument zweimal.') : t('Du hörst jedes Dokument nur einmal.')}</p>
      <ListeningSheet
        key={exercise.id}
        exercise={exercise}
        strict
        name={`${exam.id}-${exercise.id}`}
        onSubmit={(given) => {
          const answers = { ...saved.answers, ...given }
          scrollTo(0, 0)
          if (saved.index < exam.listening.length - 1) return setSaved({ index: saved.index + 1, answers })
          const points = exam.listening.reduce((sum, entry) => {
            const total = entry.docs.reduce((count, doc) => count + doc.questions.length, 0)
            return sum + (countCorrect(entry.docs, answers) / total) * exercisePoints(entry)
          }, 0)
          logResult('listening', points, 25, { kind: 'mock', ref: exam.id })
          clear()
          setResult({ points, answers })
        }}
      />
    </>
  )
}

function ReadingPart({ exam }: { exam: MockExam }) {
  const start = useStart()
  const [saved, setSaved, clear] = useSaved<{ since: number; tab: number; answers: Answers }>(`${exam.id}-lesen`, { since: 0, tab: 0, answers: {} })
  const [result, setResult] = useState<{ points: number; answers: Answers } | null>(null)
  const submit = useCallback(() => {
    const points = exam.reading.reduce((sum, entry) => sum + (countCorrect([entry], saved.answers) / entry.questions.length) * exercisePoints(entry), 0)
    logResult('reading', points, 25, { kind: 'mock', ref: exam.id })
    clear()
    setResult({ points, answers: saved.answers })
    scrollTo(0, 0)
  }, [exam, saved.answers, clear])

  const exercise = exam.reading[saved.tab]
  const tabs = (
    <div className="chips" role="group" aria-label={t('Übungen')}>
      {exam.reading.map((entry, index) => {
        const done = entry.questions.filter((question) => `${entry.id} ${question.id}` in saved.answers).length
        return (
          <button key={entry.id} type="button" aria-pressed={index === saved.tab} onClick={() => setSaved((current) => ({ ...current, tab: index }))}>
            {t('Übung {number}', { number: index + 1 })}
            {!result && `, ${done}/${entry.questions.length}`}
          </button>
        )
      })}
    </div>
  )

  if (result) {
    return (
      <>
        <Done start={start} title={t('Lesen: {points} von 25', { points: format(result.points) })} back={`pruefung/${exam.number}`} cheer={result.points >= 12.5} />
        {tabs}
        <ReadingSheet exercise={exercise} answers={result.answers} />
      </>
    )
  }
  if (!saved.since) {
    return (
      <>
        <Back to={`pruefung/${exam.number}`}>{t('Probeprüfung {number}', { number: exam.number })}</Back>
        <h1>{t('Lesen')}</h1>
        <p className="lead">{t('Du hast 60 Minuten für drei Übungen. Plane 20 Minuten pro Übung ein. Nach Ablauf der Zeit wird automatisch abgegeben.')}</p>
        <button className="primary" type="button" onClick={() => setSaved((current) => ({ ...current, since: Date.now() }))}>
          {t('Zeit starten')}
        </button>
      </>
    )
  }
  return (
    <>
      <h1>{t('Lesen')}</h1>
      <Countdown since={saved.since} minutes={60} onEnd={submit} />
      {tabs}
      <ReadingSheet
        key={exercise.id}
        exercise={exercise}
        answers={saved.answers}
        onAnswer={(key, option) => setSaved((current) => ({ ...current, answers: { ...current.answers, [key]: option } }))}
      />
      <div className="submit">
        <span>{t('{total} von 19 beantwortet', { total: Object.keys(saved.answers).length })}</span>
        <SubmitButton open={exam.reading.reduce((sum, entry) => sum + entry.questions.length, 0) - Object.keys(saved.answers).length} onSubmit={submit}>
          {t('Lesen abgeben')}
        </SubmitButton>
      </div>
      <Restart onRestart={() => setSaved({ since: 0, tab: 0, answers: {} })} />
    </>
  )
}

function WritingPart({ exam }: { exam: MockExam }) {
  const [since, setSince, clear] = useSaved(`${exam.id}-schreiben`, 0)
  if (!since) {
    return (
      <>
        <Back to={`pruefung/${exam.number}`}>{t('Probeprüfung {number}', { number: exam.number })}</Back>
        <h1>{t('Schreiben')}</h1>
        <p className="lead">{t('60 Minuten für einen Text mit mindestens 250 Wörtern. Plane 10 Minuten, schreibe 40 und lies 10 Minuten durch.')}</p>
        <button className="primary" type="button" onClick={() => setSince(Date.now())}>
          {t('Zeit starten')}
        </button>
      </>
    )
  }
  return (
    <>
      <h1>{t('Schreiben')}</h1>
      <Countdown since={since} minutes={60} />
      <Restart onRestart={() => setSince(0)} />
      <Editor
        prompt={exam.writing}
        withHelp={false}
        onSubmit={(text) => {
          clear()
          go(`ueben/text/${saveWriting(exam.writing.id, text)}`)
        }}
      />
    </>
  )
}

function SpeakingPart({ exam }: { exam: MockExam }) {
  const start = useStart()
  const [saved, setSaved, clear] = useSaved<{ topic: string; since: number; stage: number }>(`${exam.id}-sprechen`, { topic: '', since: 0, stage: 0 })
  const [points, setPoints] = useState<number | null>(null)
  const [talk, setTalk] = useState<Recording | null>(null)
  const heard = usePassages(exam.id)
  const prompt = exam.speaking.find((entry) => entry.id === saved.topic)
  const stage = (value: number) => {
    setSaved((current) => ({ ...current, stage: value }))
    scrollTo(0, 0)
  }
  if (points !== null)
    return <Done start={start} title={t('Sprechen: {points} von 25', { points: format(points) })} back={`pruefung/${exam.number}`} cheer={points >= 12.5} />
  if (!prompt) {
    const choose = (entry: SpeakingPrompt) => {
      heard.reset()
      setSaved({ topic: entry.id, since: Date.now(), stage: 0 })
    }
    return (
      <>
        <Back to={`pruefung/${exam.number}`}>{t('Probeprüfung {number}', { number: exam.number })}</Back>
        <h1>{t('Sprechen')}</h1>
        <p className="lead">{t('In der Prüfung ziehst du zwei Themen und wählst eines. Danach laufen 30 Minuten Vorbereitung.')}</p>
        <div className="choices">
          {exam.speaking.map((entry) => (
            <button key={entry.id} type="button" onClick={() => choose(entry)}>
              <strong lang="fr">{entry.title}</strong>
              <span lang="fr">{entry.text.split(/(?<=[.!?…»])\s/)[0]}</span>
            </button>
          ))}
        </div>
      </>
    )
  }
  return (
    <>
      <h1 lang="fr">{prompt.title}</h1>
      {saved.stage < 2 && (
        <p className="task" lang="fr">
          {prompt.text}
        </p>
      )}
      {saved.stage === 0 && (
        <>
          <Countdown since={saved.since} minutes={30} />
          <Notes id={`n-${prompt.id}`} placeholder="Problématique, arguments, exemples, conclusion" />
          <button className="primary" type="button" onClick={() => stage(1)}>
            {t('Bereit zum Vortrag')}
          </button>
          <br />
          <Restart onRestart={() => setSaved({ topic: '', since: 0, stage: 0 })} />
        </>
      )}
      {saved.stage === 1 && (
        <>
          <p>{t('Sprich fünf bis sieben Minuten am Stück. Sichere die Aufnahme, wenn jemand anderes sie beurteilen soll.')}</p>
          <Notes id={`n-${prompt.id}`} placeholder="" />
          <Recorder label={t('Vortrag aufnehmen')} reference={prompt.id} limit={420} keep speech={heard.at('vortrag', '')} onDone={setTalk} />
          <div className="row end">
            <button className="primary" type="button" onClick={() => stage(2)}>
              {t('Zur Debatte')}
            </button>
          </div>
        </>
      )}
      {saved.stage === 2 && <Debate prompt={prompt} heard={heard} onDone={() => stage(3)} />}
      {saved.stage === 3 && (
        <>
          <SpeechReview task={`${prompt.title}\n${prompt.text}`} passages={heard.passages} />
          <h2>{t('Checkliste')}</h2>
          <Checklist
            recording={talk}
            name={prompt.id}
            onSave={(value) => {
              logResult('speaking', sumPoints(value), 25, { kind: 'mock', ref: exam.id })
              clear()
              heard.clear()
              setPoints(sumPoints(value))
              scrollTo(0, 0)
            }}
          />
          <h2>{t('Ideen zum Vergleichen')}</h2>
          <Ideas prompt={prompt} />
        </>
      )}
    </>
  )
}

const partViews = { hoeren: ListeningPart, lesen: ReadingPart, schreiben: WritingPart, sprechen: SpeakingPart }

export function Mock({ number, part }: { number: string; part?: string }) {
  const exam = mockExams.find((entry) => String(entry.number) === number)
  if (!exam) return <MockList />
  const View = part && part in partViews ? partViews[part as keyof typeof partViews] : Overview
  return <View exam={exam} />
}
