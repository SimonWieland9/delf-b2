import { useState } from 'react'
import { grammarTopics } from '../content/grammar'
import { forecast, goalPoints } from '../lib/forecast'
import { dayKey, spokenSeconds, weekDays } from '../lib/journey'
import { mergeStates } from '../lib/merge'
import { topicStatus } from '../lib/placement'
import { currentPhase, phases, weekCounts, type ExamKind } from '../lib/plan'
import { buildProfile, placementAnswers, scale, skillLabels, topicsByNeed } from '../lib/profile'
import { examDate } from '../lib/schedule'
import { getState, parseState, update, useStore } from '../lib/store'
import type { Skill } from '../lib/types'
import { Cherries } from '../scenes/Friends'
import { Account } from './Account'
import { skillLook } from './look'
import { Offline } from './Offline'

export const daysToExam = (now = new Date()) => Math.max(0, Math.ceil((examDate.getTime() - now.getTime()) / 86_400_000))

const round = (value: number) => Math.round(value)

const arc = 'M20 110A90 90 0 0 1 200 110'

/** Halbkreis von 0 bis 100 Punkten mit der Bandbreite und einer Kirsche beim Ziel */
function Gauge({ range }: { range?: number[] }) {
  const angle = Math.PI * (1 - goalPoints / 100)
  return (
    <div className="gauge">
      <svg viewBox="0 0 220 122" aria-hidden="true">
        <path d={arc} pathLength="100" />
        {range && <path className="arc" d={arc} pathLength="100" strokeDasharray={`${Math.max(1, range[2] - range[0])} 200`} strokeDashoffset={-range[0]} />}
        <g transform={`translate(${110 + 90 * Math.cos(angle)} ${110 - 90 * Math.sin(angle)})`}>
          <circle className="goal-dot" r="13" />
          <svg x="-10" y="-11" width="20" height="20">
            <Cherries />
          </svg>
        </g>
      </svg>
      <p>
        <strong>{range ? `${round(range[0])} bis ${round(range[2])}` : 'Noch offen'}</strong>
        <span>{range ? `Punkte, Ziel ${goalPoints}` : `Ziel ${goalPoints} Punkte`}</span>
      </p>
    </div>
  )
}

/** Punkteprognose als Bandbreite. Der Strich markiert das Ziel. */
function Forecast() {
  const state = useStore()
  const { parts, total } = forecast(state)
  const missing = parts.filter((entry) => !entry.range)
  return (
    <section className="panel">
      <h2>Prognose</h2>
      <Gauge range={total} />
      {!total && (
        <p>
          Sobald jeder Teil einmal unter Prüfungsbedingungen geübt und bewertet ist, steht hier deine Punktzahl. Es fehlt noch:{' '}
          {missing.map((entry) => skillLabels[entry.part]).join(', ')}.
        </p>
      )}
      <div className="forecast">
        {parts.map(({ part, range, results, rough }) => (
          <div key={part} className={`tone-${skillLook[part].tone}`}>
            <strong>{skillLabels[part]}</strong>
            <span>
              {range ? `${round(range[0])} bis ${round(range[2])} von 25` : 'offen'}
              {range && rough && `, unsicher (${results} ${results === 1 ? 'Ergebnis' : 'Ergebnisse'})`}
            </span>
            <div className="scale" role="img" aria-label={range ? `${round(range[0])} bis ${round(range[2])} von 25 Punkten` : 'noch keine Ergebnisse'}>
              {range && <span className="range" style={{ insetInlineStart: `${range[0] * 4}%`, inlineSize: `${(range[2] - range[0]) * 4}%` }} />}
              <span className="goal" />
            </div>
          </div>
        ))}
      </div>
      <p className="hint">
        Eine Schätzung aus deinen letzten Ergebnissen, keine Garantie. Der Strich zeigt 18,75 Punkte, so viel brauchst du im Schnitt pro Teil für {goalPoints}.
      </p>
    </section>
  )
}

const weeklyLabels: Record<ExamKind, string> = { listening: 'Hören', reading: 'Lesen', writing: 'Schreiben', talk: 'Vortrag und Debatte', dictation: 'Diktat' }
const formatDay = (date: Date) => date.toLocaleDateString('de-CH', { day: 'numeric', month: 'short' })

function Roadmap() {
  const { log } = useStore()
  const now = new Date()
  const phase = currentPhase(now)
  const counts = weekCounts(log, now)
  return (
    <section className="panel">
      <h2>Weg bis zur Prüfung</h2>
      <ol className="phases">
        {phases.map((entry) => (
          <li key={entry.id} aria-current={entry === phase ? 'step' : undefined}>
            <strong>{entry.title}</strong>
            <span>
              {formatDay(entry.from)} bis {formatDay(entry.until)}
            </span>
            {entry === phase && <p>{entry.text}</p>}
          </li>
        ))}
      </ol>
      <h3>Diese Woche</h3>
      <ul className="checks">
        {(Object.keys(phase.weekly) as ExamKind[]).map((kind) => (
          <li key={kind} className={counts[kind] >= phase.weekly[kind] ? 'ok' : ''}>
            {weeklyLabels[kind]}: {counts[kind]} von {phase.weekly[kind]}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Gesprochene Minuten der letzten sechs Wochen */
function Voice() {
  const { log } = useStore()
  const now = new Date()
  const weeks = Array.from({ length: 6 }, (_, index) => {
    const days = weekDays(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7 * (5 - index)))
    return { from: new Date(`${days[0]}T12:00`), minutes: Math.round(spokenSeconds(log.filter((entry) => days.includes(dayKey(entry.at)))) / 60) }
  })
  const most = Math.max(35, ...weeks.map((week) => week.minutes))
  return (
    <section className="panel">
      <h2>Minuten laut gesprochen, pro Woche</h2>
      <ol className="columns-chart">
        {weeks.map((week) => (
          <li key={week.from.getTime()}>
            <span>{week.minutes}</span>
            <span className="column" style={{ blockSize: `${(week.minutes / most) * 6}rem` }} />
            <small>{formatDay(week.from)}</small>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Progress() {
  const state = useStore()
  const [message, setMessage] = useState('')
  const profile = buildProfile(state)
  const answered = placementAnswers(state)
  const gaps = topicsByNeed(state).slice(0, 5)

  function exportState() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(getState())], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `delf-b2-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importState(file: File | undefined) {
    if (!file) return
    try {
      const loaded = parseState(await file.text())
      update((current) => mergeStates(current, loaded))
      setMessage('Lernstand geladen.')
    } catch {
      setMessage('Diese Datei enthält keinen lesbaren Lernstand.')
    }
  }

  return (
    <>
      <h1>Dein Stand</h1>
      <p className="lead">Noch {daysToExam()} Tage bis zur Prüfung. Das Ziel ist B2 in jedem Bereich, für 75 Punkte in einigen darüber.</p>
      <div className="board even">
        <div>
          <Forecast />
          <Voice />
          <section className="panel">
            <h2>Niveau je Bereich</h2>
            <div className="profile" role="table" aria-label="Niveau je Bereich">
              {(Object.keys(skillLabels) as Skill[]).map((skill) => {
                const entry = profile.find((candidate) => candidate.skill === skill)
                return (
                  <div role="row" key={skill}>
                    <strong role="rowheader">{skillLabels[skill]}</strong>
                    <div role="cell" className="steps" aria-label={entry?.level ?? 'offen'}>
                      {scale.map((level) => (
                        <span key={level} className={`${entry && scale.indexOf(level) <= scale.indexOf(entry.level) ? 'on' : ''} ${level === 'B2' ? 'goal' : ''}`}>
                          {level}
                        </span>
                      ))}
                    </div>
                    <span role="cell">{entry ? `${entry.detail}${entry.rough ? ', noch unsicher' : ''}` : 'Noch nicht getestet'}</span>
                  </div>
                )
              })}
            </div>
            {profile.length < 7 && (
              <a className="button" href="#/einstufung">
                {profile.length ? 'Einstufung fortsetzen' : 'Einstufung beginnen'}
              </a>
            )}
            {answered.length > 0 && (
              <>
                <h3>Daran arbeitest du zuerst</h3>
                <ol className="plain">
                  {gaps.map((id) => (
                    <li key={id}>
                      {grammarTopics.find((topic) => topic.id === id)?.title}: {topicStatus(id, answered)}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </section>
        </div>
        <div>
          <Roadmap />
          <Account />
          <Offline />
          <section className="panel">
            <h2>Lernstand sichern</h2>
            <p>Speichere ab und zu eine Datei als Sicherung. Beim Laden kommt ihr Inhalt zum Lernstand auf diesem Gerät dazu.</p>
            <div className="row">
              <button type="button" onClick={exportState}>
                Datei speichern
              </button>
              <label className="button">
                Datei laden
                <input
                  className="hidden"
                  type="file"
                  accept="application/json"
                  onChange={(event) => {
                    void importState(event.target.files?.[0])
                    event.target.value = ''
                  }}
                />
              </label>
            </div>
            {message && <p role="status">{message}</p>}
          </section>
        </div>
      </div>
      <p className="hint credits">
        Stimmen: <a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro</a> (Apache 2.0) und{' '}
        <a href="https://huggingface.co/rhasspy/piper-voices">Piper, Stimme UPMC</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de">CC BY-SA 4.0</a>).
        Wortliste: <a href="https://grammalecte.net">Grammalecte</a> (MPL 2.0). Alle Aufgaben sind eigens geschrieben und keine offiziellen Prüfungsaufgaben.
      </p>
    </>
  )
}
