import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import type { Drawing } from './clothes'

/**
 * Schnitt für die männliche Figur. Alle Kleider sind auf die weibliche gezeichnet. Hier wandern die Punkte
 * ihrer Umrisse nach aussen: breitere Schultern, kaum Taille, gleiche Hüfte. So passt jedes Stück beiden.
 */

/** Höhe und Streckung um die Mitte (x = 80), dazwischen linear */
const cut: [y: number, stretch: number][] = [
  [92, 1.05],
  [106, 1.13],
  [116, 1.13],
  [138, 1.19],
  [152, 1.14],
  [166, 1.07],
  [184, 1.03],
  [204, 1],
]

function stretch(y: number): number {
  if (y <= cut[0][0]) return cut[0][1]
  const next = cut.findIndex(([height]) => height >= y)
  if (next < 0) return 1
  const [y0, s0] = cut[next - 1]
  const [y1, s1] = cut[next]
  return s0 + ((s1 - s0) * (y - y0)) / (y1 - y0)
}

const round = (value: number) => Math.round(value * 100) / 100
const move = (x: number, y: number) => `${round(80 + (x - 80) * stretch(y))} ${round(y)}`

/** Verbreitert einen Pfad mit absoluten Befehlen. Einer mit relativen bleibt, wie er ist: So sind nur kleine Aufdrucke gezeichnet. */
export function broadPath(d: string): string {
  if (/[a-y]|[AST]/.test(d)) return d
  const parts = d.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? []
  const out: string[] = []
  let command = ''
  let x = 0
  let y = 0
  for (let index = 0; index < parts.length; ) {
    if (/[A-Za-z]/.test(parts[index])) {
      command = parts[index++]
      if (/z/i.test(command)) out.push('z')
      continue
    }
    const pairs = { Q: 2, C: 3 }[command] ?? 1
    const points: string[] = []
    for (let pair = 0; pair < pairs; pair++) {
      if (command !== 'V') x = Number(parts[index++])
      if (command !== 'H') y = Number(parts[index++])
      points.push(move(x, y))
    }
    // Waagrechte und senkrechte Striche werden schräg, sobald sich die Breite mit der Höhe ändert.
    out.push((/[HV]/.test(command) ? 'L' : command) + points.join(' '))
    if (command === 'M') command = 'L'
  }
  return out.join('')
}

function broadNode(node: ReactNode): ReactNode {
  if (!isValidElement(node)) return node
  const { props } = node as ReactElement<{ d?: string; children?: ReactNode }>
  const children = props.children === undefined ? undefined : Children.map(props.children, broadNode)
  if (typeof props.d === 'string') return cloneElement(node as ReactElement<{ d: string }>, { d: broadPath(props.d) })
  return children === undefined ? node : cloneElement(node, undefined, children)
}

const done = new Map<Drawing, Drawing>()

/** Dasselbe Kleidungsstück im breiteren Schnitt. Ärmel, Beine und Kopf bleiben gleich. */
export function broad(drawing: Drawing): Drawing {
  let wide = done.get(drawing)
  if (!wide) {
    wide = { ...drawing, body: broadNode(drawing.body), back: broadNode(drawing.back) }
    done.set(drawing, wide)
  }
  return wide
}
