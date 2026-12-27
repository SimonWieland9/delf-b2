import type { ReactNode } from 'react'
import { nameAndRole } from '../content/life'
import type { Look } from '../lib/avatar'
import { Avatar, type AvatarMood, type Extra } from '../scenes/Avatar'

/** Was man zum Lösen wissen muss, steht nie klein und grau. Hier sind die Bausteine dafür. */

/** Die Person im Bild, mit Namensschild */
export function Person({ look, extra, mood, name, children }: { look: Look; extra?: Extra; mood?: AvatarMood; name?: string; children?: ReactNode }) {
  return (
    <div className="person">
      <div className={name && 'named'}>
        {name && (
          <span className="nameplate" lang="fr">
            {name}
          </span>
        )}
        <Avatar look={look} extra={extra} mood={mood} />
      </div>
      {children}
    </div>
  )
}

/** Wer spricht: Gesicht, Name und Rolle über dem Gespräch */
export function Speaker({ who, role, look }: { who: string; role?: string; look?: Look }) {
  const person = nameAndRole(who, role)
  return (
    <div className="speaker" lang="fr">
      {look && (
        <span className="portrait">
          <Avatar look={look} view="face" className="still" />
        </span>
      )}
      <p>
        <strong>{person.name}</strong>
        {person.role && <span>{person.role}</span>}
      </p>
    </div>
  )
}

/** Angaben zur Lösung als kleine Tabelle, leere fallen weg */
export function Clues({ rows }: { rows: ([label: string, value: ReactNode] | false | undefined | null | '')[] }) {
  const shown = rows.filter((row) => !!row)
  if (!shown.length) return null
  return (
    <dl className="clues">
      {shown.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
