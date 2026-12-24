import type { ReactNode } from 'react'

/** Wellige Linie über die ganze Breite, unten geschlossen. Reicht weit über das Bild hinaus, damit breite Flächen gefüllt sind. */
export function hills(base: number, height: number, period: number, shift = 0): string {
  const points: string[] = []
  for (let x = -1500; x <= 1600; x += 20) {
    const y = base - height * (0.5 + 0.32 * Math.sin((x + shift) / period) + 0.18 * Math.sin((x + shift) / (period * 0.43) + 1))
    points.push(`${x} ${y.toFixed(1)}`)
  }
  return `M-1500 240L${points.join('L')}L1600 240Z`
}

export const wide = (y: number, height = 240 - y) => <rect x="-1500" y={y} width="3100" height={height} />

export const Row = ({ from, to, step, children }: { from: number; to: number; step: number; children: (x: number, index: number) => ReactNode }) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => <g key={index}>{children(from + index * step, index)}</g>)
