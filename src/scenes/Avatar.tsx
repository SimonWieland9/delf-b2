import type { ReactNode } from 'react'
import { garmentById, type Slot } from '../content/boutique'
import { figures, lookOf, type HairId, type Look } from '../lib/avatar'
import { useStore } from '../lib/store'
import { Both, clothes, type Drawing } from './clothes'

/** Die eigene Figur. Kleider stehen in clothes.tsx, Bewegungen in room.css. */

interface Hair {
  /** hinter Kopf und Körper */
  back?: ReactNode
  /** über der Stirn */
  front: ReactNode
  /** steht oben ab und verschwindet unter einem Hut */
  high?: ReactNode
}

const fringe = 'M49 62Q42 22 80 21T111 62Q108 46 98 40Q88 47 72 46Q56 46 49 62z'
const side = 'M49 62Q42 22 80 21T111 62Q109 50 100 43Q86 42 74 34Q66 48 54 50Q50 54 49 62z'
const curls = (list: [number, number, number][]) => list.map(([x, y, r]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />)

const hairs: Record<HairId, Hair> = {
  lang: { back: <path d="M46 60Q40 18 80 18T114 60L118 128Q100 136 80 134T42 128z" />, front: <path d={side} /> },
  wellen: {
    back: <path d="M46 58Q40 18 80 18T114 58Q124 72 116 84Q128 98 118 110Q126 126 110 134Q96 128 80 134Q64 128 50 134Q34 126 42 110Q32 98 44 84Q36 72 46 58z" />,
    front: <path d={side} />,
  },
  pony: {
    back: <path d="M46 60Q40 18 80 18T114 60L116 118Q100 124 80 122T44 118z" />,
    front: <path d="M48 66Q40 21 80 20T112 66Q110 58 106 53Q80 47 54 53Q50 58 48 66z" />,
  },
  bob: { back: <path d="M45 60Q38 18 80 18T115 60L117 90Q108 100 98 96H62Q52 100 43 90z" />, front: <path d={fringe} /> },
  kurz: {
    back: <path d="M47 60Q42 20 80 19T113 60L111 74H49z" />,
    front: <path d="M48 64Q40 26 66 20Q92 10 108 26Q118 40 112 64L108 50Q90 48 78 38Q68 50 54 50z" />,
  },
  raspel: { front: <path opacity="0.88" d="M50 56Q46 25 80 24.500T110 56Q106 44 98 39Q80 33 62 39Q54 44 50 56z" /> },
  locken: {
    back: <>{curls([[50, 38, 13], [66, 26, 13], [84, 23, 13], [102, 30, 13], [112, 46, 12], [116, 64, 12], [116, 82, 12], [110, 98, 12], [44, 56, 12], [42, 74, 12], [44, 92, 12], [54, 102, 11], [104, 106, 9]])}</>,
    front: <>{curls([[56, 42, 8.5], [68, 36, 9], [82, 34, 9], [96, 37, 9], [106, 46, 7.5]])}</>,
  },
  afro: {
    back: <>{curls([[80, 48, 44], [46, 34, 14], [60, 14, 14], [82, 6, 14], [102, 14, 14], [116, 34, 14], [120, 56, 13], [40, 56, 13], [46, 76, 12], [114, 76, 12]])}</>,
    front: <path d="M50 58Q47 26 80 25T110 58Q106 46 96 41Q80 36 64 41Q54 46 50 58z" />,
  },
  dutt: {
    front: <path d="M49 60Q44 22 80 21T111 60Q106 42 80 33Q54 42 49 60z" />,
    high: (
      <>
        <circle cx="80" cy="12" r="13" />
        <path d="M70 12Q80 4 90 11M72 18Q80 12 88 18" fill="none" stroke="rgb(20 10 30 / 0.22)" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  zopf: {
    back: <path className="swing" d="M96 26Q126 22 128 56Q132 88 116 112Q110 88 112 70Q112 44 94 40z" />,
    front: <path d="M49 60Q44 22 80 21T111 60Q106 42 88 34Q62 38 49 60z" />,
  },
  zoepfe: { back: <path d="M48 60Q42 20 80 19T112 60L108 76H52z" />, front: <path d="M49 62Q42 22 80 21T111 62Q108 44 80 29Q52 44 49 62z" /> },
}

/** Geflochtene Zöpfe liegen vor den Schultern. */
const Plaits = () => (
  <Both>
    <g>
      {[80, 91, 102, 113].map((y) => (
        <ellipse key={y} cx={50 - (y - 80) / 16} cy={y} rx="7" ry="7.5" />
      ))}
      <path d="M43 119H53L51 131H44z" />
    </g>
    <rect x="43" y="117" width="10" height="4" rx="2" fill="#d0123f" />
  </Both>
)

const under: Drawing = { body: <path d="M66 101L70 100Q72 114 80 115T90 100L94 101Q97 116 103 120V138Q102 150 105 164V184Q80 190 55 184V164Q58 150 57 138V120Q63 116 66 101z" fill="#d9d5e3" /> }
const underLeg = <path d="M55 178H80V196H56z" fill="#d9d5e3" />

const layers: Slot[] = ['unten', 'oben', 'jacke', 'tasche', 'schmuck', 'hals']

/** Ausschnitt je Stück für die Vorschau im Schrank */
const crops: Record<Slot, string> = {
  kopf: '14 -14 132 118',
  gesicht: '34 18 92 82',
  schmuck: '26 14 108 96',
  hals: '30 82 100 90',
  oben: '26 88 108 96',
  jacke: '24 84 112 100',
  unten: '32 152 96 86',
  schuhe: '42 198 76 60',
  tasche: '20 90 120 120',
}

export function cropOf(id: string): string {
  const garment = garmentById.get(id)
  if (id === 'montre') return '20 128 60 53'
  if (id === 'flechee') return '30 130 100 90'
  if (garment?.whole) return '10 86 140 156'
  return garment ? crops[garment.slot] : full
}

const full = '0 -16 160 276'
const face = '32 -6 96 104'

export type AvatarMood = 'ruhig' | 'winkt' | 'jubelt' | 'wirft'

/** Ohne `look` erscheint die eigene Figur, so wie sie gerade angezogen ist. */
export function Avatar({ look, mood = 'ruhig', className = '', view }: { look?: Look; mood?: AvatarMood; className?: string; view?: string }) {
  const own = lookOf(useStore())
  const { skin, hair, hairColor, eyes, figure, freckles, wear } = look ?? own
  const top = garmentById.get(wear.oben ?? '')
  const shown = (slot: Slot): Drawing | undefined => (slot === 'unten' && top?.whole ? undefined : clothes[wear[slot] ?? ''])
  const drawings = layers.map((slot) => ({ slot, drawing: shown(slot) })).filter((entry): entry is { slot: Slot; drawing: Drawing } => !!entry.drawing)
  // Röcke sitzen über dem Oberteil, Hosen darunter.
  const skirt = drawings.find(({ slot, drawing }) => slot === 'unten' && !drawing.leg)
  const order = skirt ? [...drawings.filter(({ slot }) => slot === 'oben'), skirt, ...drawings.filter((entry) => entry !== skirt && entry.slot !== 'oben')] : drawings
  const style = hairs[hair]
  const hat = shown('kopf')
  const shoes = shown('schuhe')
  const trousers = shown('unten')
  const width = figures[figure]
  const wide = `translate(${80 - 80 * width} 0) scale(${width} 1)`

  const arm = (left: boolean) => (
    <g className={left ? 'arm left' : 'arm right'}>
      <path d="M60 110Q48 134 46 162" fill="none" stroke={skin} strokeWidth="11.5" strokeLinecap="round" />
      <circle cx="46" cy="166" r="6.8" fill={skin} />
      {order.map(({ slot, drawing }) => (
        <g key={slot}>
          {drawing.sleeve}
          {left && drawing.held}
        </g>
      ))}
    </g>
  )

  return (
    <svg className={`avatar ${mood} ${className}`} viewBox={view === 'face' ? face : (view ?? full)} overflow={view ? 'hidden' : 'visible'} aria-hidden="true">
      <ellipse className="ground" cx="80" cy="249" rx="42" ry="6" />
      <g className="figure">
        <g className="hover">
          <g fill={hairColor} className="hair-back">
            {style.back}
          </g>
          <g transform={wide}>{order.map(({ slot, drawing }) => drawing.back && <g key={slot}>{drawing.back}</g>)}</g>
        </g>
        <g transform={wide}>
          <Both>
            <path d="M56 174H80L76 238H63z" fill={skin} />
            <path d="M62 234H76Q79 240 78 246Q77 249 70 249H59Q56 247 58 243Q61 240 62 234z" fill={skin} />
            {!trousers && !top?.whole && underLeg}
            {/* Weite Hosen fallen über die Schuhe, Stiefel gehören darüber. */}
            {trousers?.leg}
            {shoes?.leg}
          </Both>
        </g>
        <g className="hover">
          <g transform={wide}>
            <path d="M62 102Q80 98 98 102Q106 104 106 114L102 140Q101 148 104 160L105 182Q80 190 55 182L56 160Q59 148 58 140L54 114Q54 104 62 102z" fill={skin} />
            {!clothes[wear.oben ?? ''] && under.body}
          </g>
          <path d="M71 80H89V100Q89 108 80 109T71 100z" fill={skin} />
          <path d="M71 88Q80 96 89 88V93Q80 101 71 93z" fill="rgb(60 20 30 / 0.14)" />
          <g transform={wide}>
            {order
              .filter(({ slot }) => slot === 'oben' || slot === 'unten')
              .map(({ slot, drawing }) => (
                <g key={slot} className="piece-of-cloth">
                  {drawing.body}
                </g>
              ))}
            {order
              .filter(({ slot }) => slot !== 'oben' && slot !== 'unten')
              .map(({ slot, drawing }) => (
                <g key={slot} className="piece-of-cloth">
                  {drawing.body}
                </g>
              ))}
            <g transform="matrix(-1 0 0 1 160 0)">{arm(false)}</g>
            {arm(true)}
          </g>
          <g className="face">
            <Both>
              <circle cx="50" cy="63" r="6" fill={skin} />
            </Both>
            <path d="M50 56Q50 26 80 26T110 56Q110 92 80 92T50 56z" fill={skin} />
            <g fill="#ff6f7d" opacity="0.32">
              <ellipse cx="60" cy="72" rx="6" ry="4" />
              <ellipse cx="100" cy="72" rx="6" ry="4" />
            </g>
            {freckles && (
              <g fill="rgb(120 60 30 / 0.5)">
                {[
                  [60, 69],
                  [64, 72],
                  [68, 69],
                  [92, 69],
                  [96, 72],
                  [100, 69],
                ].map(([x, y]) => (
                  <circle key={x} cx={x} cy={y} r="1.1" />
                ))}
              </g>
            )}
            <Both>
              <path d="M62 50Q68 46.5 74 49.5" fill="none" stroke={hairColor} strokeWidth="2.6" strokeLinecap="round" style={{ filter: 'brightness(0.7)' }} />
            </Both>
            {mood === 'jubelt' ? (
              <path d="M62 63Q68 54 74 63M86 63Q92 54 98 63" fill="none" stroke="#2b2030" strokeWidth="2.8" strokeLinecap="round" />
            ) : (
              <g className="eyes">
                <Both>
                  <ellipse cx="68" cy="61" rx="4.6" ry="5.8" fill="#2b2030" />
                  <circle cx="68" cy="61.5" r="3.2" fill={eyes} />
                  <circle cx="68" cy="61.5" r="1.7" fill="#1b1220" />
                  <path d="M62.5 58Q67 52.5 73 57" fill="none" stroke="#2b2030" strokeWidth="2" strokeLinecap="round" />
                </Both>
                <circle cx="69.5" cy="59" r="1.5" fill="#ffffff" />
                <circle cx="93.5" cy="59" r="1.5" fill="#ffffff" />
              </g>
            )}
            <path d="M79 68Q81 70 82.5 68" fill="none" stroke="rgb(80 30 30 / 0.45)" strokeWidth="1.8" strokeLinecap="round" />
            {mood === 'ruhig' ? (
              <path d="M72 77Q80 84 88 77" fill="none" stroke="#8c2f3c" strokeWidth="2.4" strokeLinecap="round" />
            ) : (
              <path d="M70 75.500H90Q89 87 80 87T70 75.500z" fill="#8c2f3c" />
            )}
          </g>
          <g fill={hairColor} className="hair">
            {!hat?.flat && style.high}
            {style.front}
            {hair === 'zoepfe' && <Plaits />}
          </g>
          {(['gesicht', 'schmuck', 'kopf'] as const).map((slot) => {
            const head = shown(slot)?.head
            return head && <g key={slot}>{head}</g>
          })}
        </g>
      </g>
    </svg>
  )
}
