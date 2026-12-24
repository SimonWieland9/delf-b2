import { useEffect, useRef, useState } from 'react'
import { checklistPoints, speakingChecklist } from '../content/texts'
import type { SpeakingPrompt } from '../lib/types'

function Recorder({ label }: { label: string }) {
  const [url, setUrl] = useState('')
  const [recording, setRecording] = useState(false)
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(0)
  const recorder = useRef<MediaRecorder | null>(null)

  useEffect(() => {
    if (!recording) return
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(timer)
  }, [recording])
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url])
  useEffect(() => () => recorder.current?.stream.getTracks().forEach((track) => track.stop()), [])

  async function start() {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const active = new MediaRecorder(stream)
      const chunks: Blob[] = []
      active.ondataavailable = (event) => chunks.push(event.data)
      active.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: active.mimeType })))
      }
      recorder.current = active
      active.start()
      setSeconds(0)
      setRecording(true)
    } catch {
      setError('Kein Zugriff auf das Mikrofon. Erlaube ihn im Browser oder nimm mit einer anderen App auf.')
    }
  }

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  return (
    <div className="recorder">
      <div className="row">
        {recording ? (
          <button
            className="primary"
            type="button"
            onClick={() => {
              recorder.current?.stop()
              setRecording(false)
            }}
          >
            Stopp, {time}
          </button>
        ) : (
          <button className={url ? '' : 'primary'} type="button" onClick={() => void start()}>
            {url ? 'Neu aufnehmen' : label}
          </button>
        )}
        {url && !recording && (
          <a href={url} download="aufnahme-delf">
            Aufnahme sichern
          </a>
        )}
      </div>
      {url && !recording && <audio controls src={url} />}
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function SpeakingRun({ prompt, onDone }: { prompt: SpeakingPrompt; onDone: (points: Record<string, number>) => void }) {
  const [points, setPoints] = useState<Record<string, number>>({})
  const complete = speakingChecklist.every((criterion) => criterion.id in points)
  return (
    <section>
      <h2 lang="fr">{prompt.title}</h2>
      <p className="task" lang="fr">
        {prompt.text}
      </p>
      <h3>1. Vortragen</h3>
      <p>Bereite dich kurz vor und sprich dann etwa drei Minuten. Nenne deinen Standpunkt, Argumente und Beispiele.</p>
      <Recorder label="Vortrag aufnehmen" />
      <h3>2. Fragen beantworten</h3>
      <ul lang="fr">
        {prompt.debate.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
      <Recorder label="Antworten aufnehmen" />
      <h3>3. Checkliste</h3>
      <p>Eine Person mit gutem Französisch hört zu und wählt bei jedem Punkt, was am besten passt. Die Aufnahme bleibt nur bis zum Schliessen dieser Seite erhalten.</p>
      {speakingChecklist.map((criterion) => (
        <fieldset key={criterion.id}>
          <legend>{criterion.title}</legend>
          {criterion.levels.map((text, index) => (
            <label key={text}>
              <input type="radio" name={criterion.id} checked={points[criterion.id] === checklistPoints[index]} onChange={() => setPoints({ ...points, [criterion.id]: checklistPoints[index] })} />
              {text}
            </label>
          ))}
        </fieldset>
      ))}
      <button className="primary" type="button" disabled={!complete} onClick={() => onDone(points)}>
        Checkliste speichern
      </button>
    </section>
  )
}
