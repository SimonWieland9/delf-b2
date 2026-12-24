import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { initStore, localStorageAdapter } from './lib/store'
import { startSync } from './lib/sync'
import './styles/base.css'
import './styles/parts.css'
import './styles/pages.css'
import './styles/scenes.css'
import './styles/friends.css'
import './styles/motion.css'

if (import.meta.env.PROD && 'serviceWorker' in navigator) void navigator.serviceWorker.register('./sw.js').catch(() => undefined)

const root = createRoot(document.getElementById('root')!)

try {
  initStore(localStorageAdapter)
  startSync()
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch {
  root.render(
    <p className="fatal">
      Der gespeicherte Lernstand lässt sich nicht lesen. Es wurde nichts gelöscht. Bitte melde dich, bevor du weiterlernst.
    </p>,
  )
}
