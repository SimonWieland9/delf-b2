import { useState } from 'react'
import { t } from '../i18n'
import { allListening } from '../content'
import { encounters, lifeScenes } from '../content/life'
import { missions } from '../content/missions'
import { prefetch } from '../lib/audio'
import { fit, ownLine } from '../lib/forms'
import { linesOf, walkLines } from '../lib/life'
import type { Line } from '../lib/types'

/** Hörübungen und Reiseszenen, die ohne Netz am ehesten gebraucht werden */
const lines = (): Line[] => [
  ...allListening.filter((exercise) => !exercise.mock).flatMap((exercise) => exercise.docs.flatMap((doc) => doc.lines)),
  ...fit(missions).flatMap((mission) =>
    mission.turns.flatMap((turn): Line[] => [
      { voice: mission.voice, text: turn.partner },
      ownLine(turn.model),
    ]),
  ),
  ...fit(lifeScenes).flatMap(linesOf),
  ...walkLines(fit(encounters)),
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
      <h2>{t('Als App und unterwegs')}</h2>
      <p>
        {t(
          'Lege die Seite auf den Startbildschirm: auf dem iPhone über «Teilen» und «Zum Home-Bildschirm», auf Android über das Menü und «App installieren». Einmal geöffnet, läuft sie auch ohne Netz.',
        )}
      </p>
      <p>{t('Lade Hörtexte und Reiseszenen im WLAN herunter, dann hast du sie auch im Zug.')}</p>
      <div className="row">
        <button type="button" disabled={running} onClick={() => void load()}>
          {running ? t('{done} von {total} geladen', { done: progress.done, total: progress.total }) : progress && !failed ? t('Alles geladen') : t('Ton herunterladen')}
        </button>
        {failed && <span role="alert">{t('Das Laden wurde unterbrochen. Versuche es noch einmal.')}</span>}
      </div>
    </section>
  )
}
