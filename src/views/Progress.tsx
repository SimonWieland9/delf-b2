import { useEffect, useState } from 'react'
import { locale, t, type Text } from '../i18n'
import { lastBackup } from '../lib/backup'
import { forecast, goalPoints } from '../lib/forecast'
import { dayKey, spokenSeconds, weekDays } from '../lib/journey'
import { mergeStates } from '../lib/merge'
import { currentPhase, phases, weekCounts, type ExamKind } from '../lib/plan'
import { buildProfile, scale, skillLabels } from '../lib/profile'
import { examDate } from '../lib/schedule'
import { getState, parseState, update, useStore } from '../lib/store'
import type { Skill } from '../lib/types'
import { Cherries } from '../scenes/Friends'
import { Account } from './Account'
import { skillLook } from './look'
import { Offline } from './Offline'
import { CardSettings, Reminders } from './Reminders'
import { DueReview, MistakeReview, TopicMap, WeekReview } from './Review'
import { download } from './ui'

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
        <strong>{range ? t('{points} bis {high}', { points: round(range[0]), high: round(range[2]) }) : t('Noch offen')}</strong>
        <span>{range ? t('Punkte, Ziel {goalPoints}', { goalPoints }) : t('Ziel {goalPoints} Punkte', { goalPoints })}</span>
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
      <h2>{t('Prognose')}</h2>
      <Gauge range={total} />
      {!total && (
        <p>
          {t('Sobald jeder Teil einmal unter Prüfungsbedingungen geübt und bewertet ist, steht hier deine Punktzahl. Es fehlt noch:')}{' '}
          {missing.map((entry) => t(skillLabels[entry.part])).join(', ')}.
        </p>
      )}
      <div className="forecast">
        {parts.map(({ part, range, results, rough }) => (
          <div key={part} className={`tone-${skillLook[part].tone}`}>
            <strong>{t(skillLabels[part])}</strong>
            <span>
              {range ? t('{points} bis {high} von 25', { points: round(range[0]), high: round(range[2]) }) : t('offen')}
              {range && rough && t(', unsicher ({n} Ergebnis) | , unsicher ({n} Ergebnisse)', { n: results })}
            </span>
            <div
              className="scale"
              role="img"
              aria-label={range ? t('{points} bis {high} von 25 Punkten', { points: round(range[0]), high: round(range[2]) }) : t('noch keine Ergebnisse')}
            >
              {range && <span className="range" style={{ insetInlineStart: `${range[0] * 4}%`, inlineSize: `${(range[2] - range[0]) * 4}%` }} />}
              <span className="goal" />
            </div>
          </div>
        ))}
      </div>
      <p className="hint">
        {t('Eine Schätzung aus deinen letzten Ergebnissen, keine Garantie. Der Strich zeigt 18,75 Punkte, so viel brauchst du im Schnitt pro Teil für {goalPoints}.', {
          goalPoints,
        })}
      </p>
    </section>
  )
}

const weeklyLabels: Record<ExamKind, Text> = { listening: 'Hören', reading: 'Lesen', writing: 'Schreiben', talk: 'Vortrag und Debatte', dictation: 'Diktat' }
const formatDay = (date: Date) => date.toLocaleDateString(locale(), { day: 'numeric', month: 'short' })

function Roadmap() {
  const { log } = useStore()
  const now = new Date()
  const phase = currentPhase(now)
  const counts = weekCounts(log, now)
  return (
    <section className="panel">
      <h2>{t('Weg bis zur Prüfung')}</h2>
      <ol className="phases">
        {phases.map((entry) => (
          <li key={entry.id} aria-current={entry === phase ? 'step' : undefined}>
            <strong>{t(entry.title)}</strong>
            <span>{t('{date} bis {until}', { date: formatDay(entry.from), until: formatDay(entry.until) })}</span>
            {entry === phase && <p>{t(entry.text)}</p>}
          </li>
        ))}
      </ol>
      <h3>{t('Diese Woche')}</h3>
      <ul className="checks">
        {(Object.keys(phase.weekly) as ExamKind[]).map((kind) => (
          <li key={kind} className={counts[kind] >= phase.weekly[kind] ? 'ok' : ''}>
            {t('{part}: {done} von {total}', { part: t(weeklyLabels[kind]), done: counts[kind], total: phase.weekly[kind] })}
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
      <h2>{t('Minuten laut gesprochen, pro Woche')}</h2>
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

const tabs: { id: string; label: Text }[] = [
  { id: '', label: 'Überblick' },
  { id: 'themen', label: 'Was sitzt' },
  { id: 'geraete', label: 'Geräte und Termine' },
]

export function Progress({ tab }: { tab: string }) {
  const state = useStore()
  const [message, setMessage] = useState('')
  const [backup, setBackup] = useState('')
  useEffect(() => void lastBackup().then((found) => found && setBackup(found.day)), [])
  const profile = buildProfile(state)

  const exportState = () => download(`delf-b2-${dayKey(new Date())}.json`, 'application/json', JSON.stringify(getState()))

  async function importState(file: File | undefined) {
    if (!file) return
    try {
      const loaded = parseState(await file.text())
      update((current) => mergeStates(current, loaded))
      setMessage(t('Lernstand geladen.'))
    } catch {
      setMessage(t('Diese Datei enthält keinen lesbaren Lernstand.'))
    }
  }

  return (
    <>
      <h1>{t('Dein Stand')}</h1>
      <p className="lead">
        {t('Noch {n} Tag bis zur Prüfung | Noch {n} Tage bis zur Prüfung', { n: daysToExam() })}.{' '}
        {t('Das Ziel ist B2 in jedem Bereich, für 75 Punkte in einigen darüber.')}
      </p>
      <div className="chips" role="navigation" aria-label={t('Dein Stand')}>
        {tabs.map(({ id, label }) => (
          <a key={id} className="button" href={`#/stand${id && `/${id}`}`} aria-current={id === tab ? 'page' : undefined}>
            {t(label)}
          </a>
        ))}
      </div>
      {tab === '' && (
        <div className="board even">
          <div>
            <Forecast />
            <WeekReview />
          </div>
          <div>
            <Roadmap />
            <Voice />
          </div>
        </div>
      )}
      {tab === 'themen' && (
        <div className="board even">
          <div>
            <TopicMap />
          </div>
          <div>
            <section className="panel">
              <h2>{t('Niveau je Bereich')}</h2>
              <div className="profile" role="table" aria-label={t('Niveau je Bereich')}>
                {(Object.keys(skillLabels) as Skill[]).map((skill) => {
                  const entry = profile.find((candidate) => candidate.skill === skill)
                  return (
                    <div role="row" key={skill}>
                      <strong role="rowheader">{t(skillLabels[skill])}</strong>
                      <div role="cell" className="steps" aria-label={entry?.level ?? t('offen')}>
                        {scale.map((level) => (
                          <span key={level} className={`${entry && scale.indexOf(level) <= scale.indexOf(entry.level) ? 'on' : ''} ${level === 'B2' ? 'goal' : ''}`}>
                            {level}
                          </span>
                        ))}
                      </div>
                      <span role="cell">{entry ? `${entry.detail}${entry.rough ? t(', noch unsicher') : ''}` : t('Noch nicht getestet')}</span>
                    </div>
                  )
                })}
              </div>
              {profile.length < 7 && (
                <a className="button" href="#/einstufung">
                  {profile.length ? t('Einstufung fortsetzen') : t('Einstufung beginnen')}
                </a>
              )}
            </section>
            <MistakeReview />
            <DueReview />
          </div>
        </div>
      )}
      {tab === 'geraete' && (
        <div className="board even">
          <div>
            <Account />
            <Reminders />
            <CardSettings />
          </div>
          <div>
            <Offline />
            <section className="panel">
              <h2>{t('Lernstand sichern')}</h2>
              <p>{t('Speichere ab und zu eine Datei als Sicherung. Beim Laden kommt ihr Inhalt zum Lernstand auf diesem Gerät dazu.')}</p>
              <div className="row">
                <button type="button" onClick={exportState}>
                  {t('Datei speichern')}
                </button>
                <label className="button">
                  {t('Datei laden')}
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
              {backup && (
                <p className="hint">
                  {t('Zusätzlich legt die Seite jeden Lerntag eine Kopie auf diesem Gerät ab, zuletzt am {date}.', {
                    date: new Date(`${backup}T12:00`).toLocaleDateString(locale(), { day: 'numeric', month: 'long' }),
                  })}
                </p>
              )}
            </section>
          </div>
        </div>
      )}
      {tab === 'geraete' && (
        <p className="hint credits">
          {t('Stimmen:')} <a href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro</a> {t('(Apache 2.0) und')}{' '}
          <a href="https://huggingface.co/rhasspy/piper-voices">{t('Piper, Stimme UPMC')}</a> (
          <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de">CC BY-SA 4.0</a>
          {t('), einzelne Wörter:')} <a href="https://huggingface.co/Supertone/supertonic-3">Supertonic</a> {t('(OpenRAIL-M). Wortliste:')} <a href="https://grammalecte.net">Grammalecte</a>{' '}
          {t('(MPL 2.0). Alle Aufgaben sind eigens geschrieben und keine offiziellen Prüfungsaufgaben.')}
        </p>
      )}
    </>
  )
}
