import { useState } from 'react'
import { allListening } from '../content'
import { missions } from '../content/missions'
import { prefetch } from '../lib/audio'
import type { Line } from '../lib/types'

/** Hörübungen und Reiseszenen, die ohne Netz am ehesten gebraucht werden */
const lines = (): Line[] => [
  ...allListening.filter((exercise) => !exercise.mock).flatMap((exercise) => exercise.docs.flatMap((doc) => doc.lines)),
  ...missions.flatMap((mission) =>
    mission.turns.flatMap((turn): Line[] => [
      { voice: mission.voice, text: turn.partner },
      { voice: 'claire', text: turn.model },
    ]),
  ),
]

export function Offline() {
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [failed, setFailed] = useState(false)
  if (!('serviceWorker' in navigator)) return null
  const running = progress !== null && progress.done < progress.total && !failed

  async function load() {
    setFailed(false)
    try {
      await prefetch(lines(), (done, total) => setProgress({ done, total }))
    } catch {
      setFailed(true)
    }
  }

  return (
    <section className="panel">
      <h2>Als App und unterwegs</h2>
      <p>
        Lege die Seite auf den Startbildschirm: auf dem iPhone über «Teilen» und «Zum Home-Bildschirm», auf Android über das Menü und «App installieren». Einmal geöffnet,
        läuft sie auch ohne Netz.
      </p>
      <p>Lade Hörtexte und Reiseszenen im WLAN herunter, dann hast du sie auch im Zug.</p>
      <div className="row">
        <button type="button" disabled={running} onClick={() => void load()}>
          {running ? `${progress.done} von ${progress.total} geladen` : progress && !failed ? 'Alles geladen' : 'Ton herunterladen'}
        </button>
        {failed && <span role="alert">Das Laden wurde unterbrochen. Versuche es noch einmal.</span>}
      </div>
    </section>
  )
}
