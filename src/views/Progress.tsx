import { useState } from 'react'
import { grammarTopics } from '../content/grammar'
import { topicStatus } from '../lib/placement'
import { buildProfile, placementAnswers, scale, skillLabels, topicsByNeed } from '../lib/profile'
import { examDate } from '../lib/schedule'
import { getState, parseState, update, useStore } from '../lib/store'
import type { Skill } from '../lib/types'

export const daysToExam = (now = new Date()) => Math.max(0, Math.ceil((examDate.getTime() - now.getTime()) / 86_400_000))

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
      if (!confirm('Der Lernstand auf diesem Gerät wird durch die Datei ersetzt. Fortfahren?')) return
      update(() => loaded)
      setMessage('Lernstand geladen.')
    } catch {
      setMessage('Diese Datei enthält keinen lesbaren Lernstand.')
    }
  }

  return (
    <>
      <h1>Dein Stand</h1>
      <p className="lead">Noch {daysToExam()} Tage bis zur Prüfung. Das Ziel ist B2 in jedem Bereich, für 75 Punkte in einigen darüber.</p>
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
          Einstufung fortsetzen
        </a>
      )}
      {answered.length > 0 && (
        <>
          <h2>Daran arbeitest du zuerst</h2>
          <ol className="plain">
            {gaps.map((id) => (
              <li key={id}>
                {grammarTopics.find((topic) => topic.id === id)?.title}: {topicStatus(id, answered)}
              </li>
            ))}
          </ol>
        </>
      )}
      <h2>Lernstand sichern</h2>
      <p>Der Lernstand liegt nur auf diesem Gerät. Mit einer Datei kannst du ihn sichern oder auf ein anderes Gerät mitnehmen.</p>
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
    </>
  )
}
