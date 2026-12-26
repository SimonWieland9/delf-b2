import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { loadLanguage } from './i18n'
import { initOwner, ownerChanged } from './lib/account'
import { backUp, keepStorage, lastBackup } from './lib/backup'
import { getState, initStore, localStorageAdapter } from './lib/store'
import { startStopwatch } from './lib/stopwatch'
import { watchOtherTabs } from './lib/tabs'
import { Rescue } from './views/Rescue'
import { startSync } from './lib/sync'
import './styles/base.css'
import './styles/parts.css'
import './styles/pages.css'
import './styles/scenes.css'
import './styles/learn.css'
import './styles/atelier.css'
import './styles/friends.css'
import './styles/room.css'
import './styles/outings.css'
import './styles/motion.css'

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  void navigator.serviceWorker
    .register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then((registration) => registration.active?.postMessage('gestartet'))
    .catch(() => undefined)
}

const root = createRoot(document.getElementById('root')!)

function readable(): boolean {
  try {
    initOwner()
    initStore({
      ...localStorageAdapter,
      // Hat im anderen Fenster die Person gewechselt, gehört der Speicher nicht mehr hierher.
      save: (state) => ownerChanged() || localStorageAdapter.save(state),
    })
    return true
  } catch {
    return false
  }
}

const ready = readable()
await loadLanguage()
if (ready) {
  watchOtherTabs()
  startStopwatch()
  void startSync().catch(() => undefined)
  // Sichert beim Start und jedes Mal, wenn die Seite in den Hintergrund geht.
  void backUp(getState())
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && void backUp(getState()))
  if (getState().log.length > 0) keepStorage()
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} else {
  root.render(<Rescue backup={await lastBackup()} />)
}
