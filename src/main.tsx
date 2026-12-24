import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { initStore, localStorageAdapter } from './lib/store'
import './styles.css'

const root = createRoot(document.getElementById('root')!)

try {
  initStore(localStorageAdapter)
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
