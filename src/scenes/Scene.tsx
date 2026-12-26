import type { ReactNode } from 'react'
import { landmarks, moods } from './landmarks'
import { placeMoods, places } from './places'
import { sightMoods, sights } from './sights'

const pictures = { ...landmarks, ...places, ...sights }
const allMoods: Record<string, string> = { ...moods, ...placeMoods, ...sightMoods }

const Cloud = ({ x, y, size = 1, className }: { x: number; y: number; size?: number; className: string }) => (
  <g className={className}>
    <path className="cloud" transform={`translate(${x} ${y}) scale(${size})`} d="M0 0a7 7 0 0 1 7-7a11 11 0 0 1 21-3a8 8 0 0 1 13 4a6 6 0 0 1 3 6z" />
  </g>
)

/**
 * Gezeichneter Ort der Reise, der Ausflüge oder des Alltags. Die Farben kommen aus der Stimmung des Ortes, nachts aus deren dunkler Fassung.
 * Der Himmel ist der Hintergrund des umgebenden Elements.
 */
export function Scene({ id, className = '', children }: { id: string; className?: string; children?: ReactNode }) {
  const mood = allMoods[id] ?? 'mer'
  return (
    <div className={`scene ${mood} ${className}`}>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g className="sun">
          <circle cx="250" cy="52" r="21" />
        </g>
        <Cloud x={36} y={62} className="drift" />
        <Cloud x={272} y={34} size={0.7} className="drift late" />
        <Cloud x={-190} y={46} size={1.2} className="drift late" />
        <Cloud x={470} y={58} className="drift" />
        {(pictures as Record<string, ReactNode>)[id]}
      </svg>
      {children}
    </div>
  )
}
