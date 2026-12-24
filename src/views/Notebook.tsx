import { useState } from 'react'
import { skillLabels } from '../lib/profile'
import { update, useStore, type ErrorEntry } from '../lib/store'
import { Back } from './ui'

function Entry({ entry }: { entry: ErrorEntry }) {
  const [example, setExample] = useState(entry.example ?? '')
  return (
    <li>
      <p lang="fr">
        <del>{entry.wrong}</del>
        <br />
        <ins>{entry.right}</ins>
      </p>
      <p>
        {skillLabels[entry.source]}. {entry.rule}
      </p>
      <form
        className="row"
        onSubmit={(event) => {
          event.preventDefault()
          update((current) => ({ ...current, errors: current.errors.map((item) => (item.id === entry.id ? { ...item, example: example.trim() } : item)) }))
        }}
      >
        <input lang="fr" aria-label="Eigener Beispielsatz" placeholder="Eigener Beispielsatz" value={example} onChange={(event) => setExample(event.target.value)} />
        <button disabled={!example.trim() || example.trim() === entry.example}>{entry.example && example.trim() === entry.example ? 'Gespeichert' : 'Speichern'}</button>
      </form>
    </li>
  )
}

export function Notebook() {
  const { errors } = useStore()
  return (
    <>
      <Back to="ueben">Üben</Back>
      <h1>Fehlerheft</h1>
      {errors.length === 0 ? (
        <p className="lead">Hier sammeln sich deine Fehler aus allen Übungen, jeweils mit Regel. Noch ist es leer.</p>
      ) : (
        <>
          <p className="lead">Schreib zu jedem Fehler einen eigenen Satz, der die Regel richtig anwendet.</p>
          <ul className="mistakes">
            {errors.map((entry) => (
              <Entry key={entry.id} entry={entry} />
            ))}
          </ul>
        </>
      )}
    </>
  )
}
