import { useEffect, useState } from 'react'
import { stopSpeaking } from './lib/speech'
import { hasSaveFailed, useStore } from './lib/store'
import { Notebook } from './views/Notebook'
import { Placement } from './views/Placement'
import { Practice } from './views/Practice'
import { Progress } from './views/Progress'
import { Today } from './views/Today'
import { WritingView } from './views/WritingView'

const pages = {
  heute: { label: 'Heute', view: Today },
  ueben: { label: 'Üben', view: Practice },
  schreiben: { label: 'Schreiben', view: WritingView },
  fehler: { label: 'Fehlerheft', view: Notebook },
  stand: { label: 'Stand', view: Progress },
} as const

type Page = keyof typeof pages

function readHash(): string {
  return location.hash.replace(/^#\/?/, '') || 'heute'
}

export function App() {
  const [hash, setHash] = useState(readHash)
  useStore()
  useEffect(() => {
    const onChange = () => {
      stopSpeaking()
      setHash(readHash())
      scrollTo(0, 0)
    }
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])

  const [name] = hash.split('/')
  const page = name in pages ? (name as Page) : null
  const View = name === 'einstufung' ? Placement : pages[page ?? 'heute'].view

  return (
    <div className="shell">
      <header className="top">
        <a className="brand" href="#/heute">
          DELF <b>B2</b>
        </a>
        <nav aria-label="Bereiche">
          {(Object.keys(pages) as Page[]).map((key) => (
            <a key={key} href={`#/${key}`} aria-current={key === page ? 'page' : undefined}>
              {pages[key].label}
            </a>
          ))}
        </nav>
      </header>
      {hasSaveFailed() && (
        <p className="notice" role="alert">
          Der Lernstand konnte nicht gespeichert werden. Prüfe, ob der Speicher des Browsers voll ist.
        </p>
      )}
      <main key={hash}>
        <View />
      </main>
    </div>
  )
}
