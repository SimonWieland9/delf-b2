import type { ReactNode } from 'react'
import { garmentById, type Slot } from '../content/boutique'
import { figures, lookOf, type BeardId, type HairId, type Look } from '../lib/avatar'
import { useStore } from '../lib/store'
import { broad, broadPath } from './broad'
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
  scheitel: {
    back: <path d="M48 58Q43 20 80 18T112 58L109 68H51z" />,
    front: (
      <>
        <path d="M48 62Q41 26 62 19Q90 8 106 24Q118 36 112 62L108 48Q104 41 97 40Q76 42 62 31Q59 42 52 48z" />
        <path d="M62 31Q63 24 68 20" fill="none" stroke="rgb(20 10 30 / 0.25)" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  strubbel: {
    back: <path d="M48 58Q43 20 80 18T112 58L109 68H51z" />,
    front: <path d="M48 62Q43 44 46 34L41 30L50 26L49 18L59 19L62 10L71 15L79 7L86 14L96 9L98 18L109 18L108 27L118 31L113 38Q117 48 112 62L107 47L101 50L97 41L90 47L83 39L76 47L69 40L63 49L57 44L53 50z" />,
  },
  tolle: {
    front: <path d="M49 62Q44 42 51 32Q56 35 64 33Q82 29 98 32Q106 34 109 33Q116 44 111 62L107 47Q100 40 80 40T53 47z" />,
    high: (
      <>
        <path d="M51 38Q44 14 64 9Q92-2 108 12Q118 24 109 40Q98 34 80 36T51 38z" />
        <path d="M62 30Q64 16 82 12M76 31Q80 20 98 17" fill="none" stroke="rgb(20 10 30 / 0.22)" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  undercut: {
    front: (
      <>
        <path opacity="0.55" d="M49 62Q43 27 80 25T111 62L107 46Q98 36 80 36T53 46z" />
        <path d="M54 39Q50 18 80 15T106 39Q96 31 80 32T54 39z" />
        <path d="M66 31Q70 22 80 18M80 31Q83 23 92 20" fill="none" stroke="rgb(20 10 30 / 0.22)" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  kurzlocken: {
    back: <path d="M49 58Q46 24 80 22T111 58L108 66H52z" />,
    front: <>{curls([[51, 45, 6.5], [54, 34, 8], [64, 25, 9], [78, 20, 9.5], [92, 23, 9], [103, 32, 8.5], [109, 44, 6.5], [64, 36, 7.5], [76, 34, 8], [89, 35, 8], [99, 40, 6.5], [71, 28, 7], [85, 28, 7]])}</>,
  },
  glatze: { front: null },
}

/** Der Bart liegt über dem Gesicht und unter dem Mund. */
const beardShapes: Record<BeardId, ReactNode> = {
  stoppeln: <path opacity="0.3" d="M50 62Q56 72 66 72Q80 68 94 72Q104 72 110 62Q110 78 98 88Q90 94 80 94T62 88Q50 78 50 62z" />,
  schnauz: <path d="M80 72Q85 69 90 72Q94 75 97 74Q94 80 87 78.500Q83 77.500 80 75.500Q77 77.500 73 78.500Q66 80 63 74Q66 75 70 72Q75 69 80 72z" />,
  kinnbart: (
    <>
      <path d="M80 72Q86 70 90 73L93 78Q86 75.500 80 75.500T67 78L70 73Q74 70 80 72z" />
      <path d="M66.500 77L70.500 76.500Q71 83 80 83.500T89.500 76.500L93.500 77Q95 92 80 97Q65 92 66.500 77z" />
    </>
  ),
  vollbart: (
    <path
      fillRule="evenodd"
      d="M49.500 56L54 62Q57 72 66 72Q73 69 80 71Q87 69 94 72Q103 72 106 62L110.500 56Q112 80 100 91Q92 100 80 100T60 91Q48 80 49.500 56zM71 76Q80 73 89 76Q88 84 80 84T71 76z"
    />
  ),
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
const skinBody = 'M62 102Q80 98 98 102Q106 104 106 114L102 140Q101 148 104 160L105 182Q80 190 55 182L56 160Q59 148 58 140L54 114Q54 104 62 102z'

/** Was die beiden Figuren unterscheidet. Die Kleider passt broad.ts an. */
const builds = {
  frau: {
    torso: skinBody,
    under: under.body,
    neck: 'M71 80H89V100Q89 108 80 109T71 100z',
    neckShade: 'M71 88Q80 96 89 88V93Q80 101 71 93z',
    face: 'M50 56Q50 26 80 26T110 56Q110 92 80 92T50 56z',
    brow: 'M62 50Q68 46.5 74 49.5',
    browWidth: 2.6,
    lid: 'M62.5 58Q67 52.5 73 57',
    lidWidth: 2,
    blush: 0.32,
    lips: '#8c2f3c',
    arm: undefined,
    head: undefined,
    leg: <path d="M55 178H80V196H56z" fill="#d9d5e3" />,
  },
  mann: {
    torso: broadPath(skinBody),
    under: (
      <>
        {broad(under).body}
        <path d="M54.500 166Q80 171 105.500 166L105.800 184Q80 190 54.200 184z" fill="#3d4763" />
      </>
    ),
    leg: <path d="M54.200 178H80V202H56z" fill="#3d4763" />,
    neck: 'M67 80H93V101Q92 109 80 110T67 101z',
    neckShade: 'M67 88Q80 99 93 88V93Q80 104 67 93z',
    face: 'M50 56Q50 26 80 26T110 56Q111 77 99 87Q91 94 80 94T61 87Q49 77 50 56z',
    brow: 'M61 51.500Q67 47.500 75 50.500',
    browWidth: 3.8,
    lid: 'M63.200 58.500Q67.500 54.200 72.800 58',
    lidWidth: 1.5,
    blush: 0.12,
    lips: '#7d3a3c',
    // Der Kopf ist etwas kleiner, das macht ihn grösser und erwachsener.
    head: 'translate(4.800 5.600) scale(0.940)',
    // Schulter weiter aussen, kräftigerer Arm
    arm: 'translate(-10.700 -1) scale(1.120 1.010)',
  },
}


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
const childFace = '16 -28 128 138'
const childHead = 'translate(-24 -28.500) scale(1.300)'

/** Was jemand dabeihat, gezeichnet in denselben Massen wie die Figur */
export interface Extra {
  behind?: ReactNode
  front?: ReactNode
}

export type AvatarMood = 'ruhig' | 'winkt' | 'jubelt' | 'wirft'

/** Ohne `look` erscheint die eigene Figur, so wie sie gerade angezogen ist. */
export function Avatar({ look, mood = 'ruhig', className = '', view, extra }: { look?: Look; mood?: AvatarMood; className?: string; view?: string; extra?: Extra }) {
  const own = lookOf(useStore())
  const { skin, hair, hairColor, eyes, figure, freckles, wear, body = 'frau', beard, child } = look ?? own
  const build = builds[body]
  const head = child ? childHead : build.head
  const top = garmentById.get(wear.oben ?? '')
  const shown = (slot: Slot): Drawing | undefined => {
    const drawing = slot === 'unten' && top?.whole ? undefined : clothes[wear[slot] ?? '']
    return drawing && body === 'mann' ? broad(drawing) : drawing
  }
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
    <g transform={build.arm}>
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
    </g>
  )

  return (
    <svg className={`avatar ${mood} ${child ? 'child' : ''} ${className}`} viewBox={view === 'face' ? (child ? childFace : face) : (view ?? full)} overflow={view ? 'hidden' : 'visible'} aria-hidden="true">
      <ellipse className="ground" cx="80" cy="249" rx="42" ry="6" />
      {extra?.behind}
      <g className="figure">
        <g className="hover">
          <g transform={head}>
            <g fill={hairColor} className="hair-back">
              {style.back}
            </g>
          </g>
          <g transform={wide}>{order.map(({ slot, drawing }) => drawing.back && <g key={slot}>{drawing.back}</g>)}</g>
        </g>
        <g transform={wide}>
          <Both>
            <path d="M56 174H80L76 238H63z" fill={skin} />
            <path d="M62 234H76Q79 240 78 246Q77 249 70 249H59Q56 247 58 243Q61 240 62 234z" fill={skin} />
            {!trousers && !top?.whole && build.leg}
            {/* Weite Hosen fallen über die Schuhe, Stiefel gehören darüber. */}
            {trousers?.leg}
            {shoes?.leg}
          </Both>
        </g>
        <g className="hover">
          <g transform={wide}>
            <path d={build.torso} fill={skin} />
            {!clothes[wear.oben ?? ''] && build.under}
          </g>
          <path d={build.neck} fill={skin} />
          <path d={build.neckShade} fill="rgb(60 20 30 / 0.14)" />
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
          <g transform={head}>
            <g className="face">
              <Both>
                <circle cx="50" cy="63" r="6" fill={skin} />
              </Both>
              <path d={build.face} fill={skin} />
              <g fill="#ff6f7d" opacity={build.blush}>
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
                <path d={build.brow} fill="none" stroke={hairColor} strokeWidth={build.browWidth} strokeLinecap="round" style={{ filter: 'brightness(0.7)' }} />
              </Both>
              {mood === 'jubelt' ? (
                <path d="M62 63Q68 54 74 63M86 63Q92 54 98 63" fill="none" stroke="#2b2030" strokeWidth="2.8" strokeLinecap="round" />
              ) : (
                <g className="eyes">
                  <Both>
                    <ellipse cx="68" cy="61" rx="4.6" ry="5.8" fill="#2b2030" />
                    <circle cx="68" cy="61.5" r="3.2" fill={eyes} />
                    <circle cx="68" cy="61.5" r="1.7" fill="#1b1220" />
                    <path d={build.lid} fill="none" stroke="#2b2030" strokeWidth={build.lidWidth} strokeLinecap="round" />
                  </Both>
                  <circle cx="69.5" cy="59" r="1.5" fill="#ffffff" />
                  <circle cx="93.5" cy="59" r="1.5" fill="#ffffff" />
                </g>
              )}
              {beard && (
                <g fill={hairColor} style={{ filter: 'brightness(0.88)' }}>
                  {beardShapes[beard]}
                </g>
              )}
              <path d="M79 68Q81 70 82.5 68" fill="none" stroke="rgb(80 30 30 / 0.45)" strokeWidth="1.8" strokeLinecap="round" />
              {mood === 'ruhig' ? (
                <path d="M72 77Q80 84 88 77" fill="none" stroke={build.lips} strokeWidth="2.4" strokeLinecap="round" />
              ) : (
                <path d="M70 75.500H90Q89 87 80 87T70 75.500z" fill={build.lips} />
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
        {extra?.front}
      </g>
    </svg>
  )
}
