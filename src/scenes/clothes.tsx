import type { ReactNode } from 'react'

/**
 * Kleider für die Figur in Avatar.tsx, gezeichnet auf 160 × 260 mit der Mitte bei x = 80.
 * Der linke Arm und das linke Bein werden gespiegelt, deshalb genügt je eine Seite.
 */
export interface Drawing {
  /** hinter der Figur */
  back?: ReactNode
  /** auf dem Rumpf */
  body?: ReactNode
  /** ein Ärmel, bewegt sich mit dem Arm */
  sleeve?: ReactNode
  /** ein Bein oder Schuh */
  leg?: ReactNode
  /** nur am linken Arm: Tasche, Uhr */
  held?: ReactNode
  /** auf Kopf oder Gesicht */
  head?: ReactNode
  /** Dutt und hohe Haare müssen unter diesen Hut */
  flat?: true
}

const half = 'matrix(-1 0 0 1 160 0)'
/** Zeichnet eine Seite und ihr Spiegelbild. */
export const Both = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform={half}>{children}</g>
  </>
)

const ink = '#2b2436'
const shade = 'rgb(30 15 50 / 0.16)'
const gold = '#ffc93d'
const red = '#d0123f'

const torso = 'M62 101Q80 114 98 101Q107 103 107 114L103 138Q102 150 105 164V178Q80 183 55 178V164Q58 150 57 138L53 114Q53 103 62 101z'
const collar = 'M66 100Q80 106 94 100Q107 102 107 114L103 138Q102 150 105 164V178Q80 183 55 178V164Q58 150 57 138L53 114Q53 102 66 100z'

const Line = ({ d, color = shade, w = 1.6 }: { d: string; color?: string; w?: number }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
)
const Dots = ({ at, r = 1.8, color }: { at: [number, number][]; r?: number; color: string }) => (
  <g fill={color}>
    {at.map(([x, y]) => (
      <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
    ))}
  </g>
)

const arm = { short: 'M60 111Q54 121 51.5 131', long: 'M60 111Q48 134 46.5 156' }
const Sleeve = ({ color, length = 'long', w = 15.5, cuff }: { color: string; length?: keyof typeof arm; w?: number; cuff?: string }) => (
  <>
    <path d={arm[length]} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />
    {cuff && <path d={length === 'long' ? 'M46.8 154L46.5 160' : 'M52.6 128L51 133'} fill="none" stroke={cuff} strokeWidth={w} />}
  </>
)

/** Schlichtes Oberteil, `children` ist der Aufdruck */
const top = (color: string, length: keyof typeof arm | null, children?: ReactNode, options: { high?: boolean; cuff?: string; sleeve?: ReactNode; w?: number } = {}): Drawing => ({
  body: (
    <>
      <path d={options.high ? collar : torso} fill={color} />
      <Line d="M62 170Q60 160 63 150M98 170Q100 160 97 150" />
      {children}
    </>
  ),
  sleeve: length && (
    <>
      <Sleeve color={color} length={length} cuff={options.cuff} w={options.w} />
      {options.sleeve}
    </>
  ),
})

const stripes = (color: string, from: number, to: number, step: number, w: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => {
    const y = from + index * step
    const inset = y < 138 ? 54 + ((y - 114) / 24) * 3.6 : y < 150 ? 57.8 : 57.8 - ((y - 150) / 14) * 2.2
    return <Line key={y} d={`M${inset + w / 2} ${y}Q80 ${y + 4} ${160 - inset - w / 2} ${y}`} color={color} w={w} />
  })

const buttons = (color: string, x = 80, ys = [116, 128, 140, 152, 164]) => <Dots at={ys.map((y) => [x, y])} color={color} r={1.7} />

const shirtCollar = (color: string) => (
  <>
    <path d="M66 98L80 111L71 118L61 103zM94 98L80 111L89 118L99 103z" fill={color} />
    <Line d="M80 111V178" />
  </>
)

/** Offene Jacke: eine Seite, die andere ist gespiegelt */
const jacket = (color: string, options: { side?: ReactNode; front?: ReactNode; sleeve?: ReactNode; cuff?: string; w?: number; hem?: number } = {}): Drawing => {
  const hem = options.hem ?? 184
  return {
    body: (
      <>
        <Both>
          <path d={`M65 99Q52 101 51 114L55 140Q55 152 52 164L${hem > 190 ? 49 : 52} ${hem}Q62 ${hem + 3} 72 ${hem + 2}Q74 140 71 114z`} fill={color} />
          {options.side}
        </Both>
        {options.front}
      </>
    ),
    sleeve: (
      <>
        <Sleeve color={color} w={options.w ?? 17.5} cuff={options.cuff} />
        {options.sleeve}
      </>
    ),
  }
}

/** Geschlossene Jacke oder Mantel */
const coat = (color: string, hem: number, children?: ReactNode, options: { cuff?: string; sleeve?: ReactNode; w?: number } = {}): Drawing => ({
  body: (
    <>
      <path d={`M65 98Q80 104 95 98Q109 101 109 114L105 138Q105 152 109 166L${hem > 190 ? 113 : 109} ${hem}Q80 ${hem + 6} ${hem > 190 ? 47 : 51} ${hem}L51 166Q55 152 55 138L51 114Q51 101 65 98z`} fill={color} />
      {children}
    </>
  ),
  sleeve: (
    <>
      <Sleeve color={color} w={options.w ?? 17.5} cuff={options.cuff} />
      {options.sleeve}
    </>
  ),
})

/** Kleid: tailliert, dann ausgestellt bis `hem` */
const dress = (color: string, hem: number, flare: number, children?: ReactNode, neck = 'M62 101Q80 116 98 101'): Drawing => ({
  body: (
    <>
      <path d={`${neck}Q107 103 107 114L102 142Q108 156 ${80 + flare} ${hem}Q80 ${hem + 8} ${80 - flare} ${hem}Q52 156 58 142L53 114Q53 103 62 101z`} fill={color} />
      {children}
    </>
  ),
})

const trousers = (color: string, children?: ReactNode, w = 0): Drawing => ({
  body: <path d="M58 168Q80 172 102 168L105 182Q80 192 55 182z" fill={color} />,
  leg: (
    <>
      <path d={`M55 180H80V188L${77 + w} 237H${61 - w}L55 190z`} fill={color} />
      {children}
    </>
  ),
})

const skirt = (color: string, hem: number, flare: number, children?: ReactNode): Drawing => ({
  body: (
    <>
      <path d={`M57 160Q80 165 103 160Q107 172 ${80 + flare} ${hem}Q80 ${hem + 7} ${80 - flare} ${hem}Q53 172 57 160z`} fill={color} />
      {children}
    </>
  ),
})

const shoe = 'M61 234H76Q79 240 78 246Q77 249 70 249H58Q55 247 57 243Q60 240 61 234z'
const sneaker = (color: string, sole: string): Drawing => ({
  leg: (
    <>
      <path d={shoe} fill={color} />
      <path d="M56 245H78.4Q78 250 70 250H59Q55.5 249 56 245z" fill={sole} />
      <Line d="M62 239L69 240M61 242L68 243" color={ink} w={1.2} />
    </>
  ),
})
const boot = (color: string, height: number, sole: string, children?: ReactNode): Drawing => ({
  leg: (
    <>
      <path d={`M59 ${height}H79L78.5 244Q78 249 70 249H58Q54.5 247 57 242Q60 239 60 234z`} fill={color} />
      <path d="M55.5 245H78.600V250H59Q55 249 55.5 245z" fill={sole} />
      {children}
    </>
  ),
})

const scarf = (color: string, children?: ReactNode): Drawing => ({
  body: (
    <>
      <path d="M86 104L99 102L101 146Q95 149 89 147z" fill={color} />
      <path d="M59 97Q80 109 101 97Q105 103 102 109Q80 122 58 109Q55 103 59 97z" fill={color} />
      <Line d="M60 104Q80 115 100 104" />
      {children}
    </>
  ),
})

const Cherry = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <Line d="M-4 4Q-3-3 3-7Q4 0 5 5" color="#3d8b4f" w={1.4} />
    <path d="M3-7Q7-10 10-7Q7-3 3-7z" fill="#4aa564" />
    <circle cx="-4.5" cy="6" r="4" fill={red} />
    <circle cx="5" cy="7" r="4" fill={red} />
  </g>
)

const Blossom = ({ x, y, color, heart = gold, size = 1 }: { x: number; y: number; color: string; heart?: string; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    {[0, 72, 144, 216, 288].map((turn) => (
      <ellipse key={turn} cy="-3.2" rx="2.3" ry="3.2" fill={color} transform={`rotate(${turn})`} />
    ))}
    <circle r="1.7" fill={heart} />
  </g>
)

const Star = ({ x, y, size = 1, color = gold }: { x: number; y: number; size?: number; color?: string }) => (
  <path className="glitter" transform={`translate(${x} ${y}) scale(${size})`} d="M0-4L1.1-1.100L4 0L1.1 1.100L0 4L-1.1 1.100L-4 0L-1.1-1.100z" fill={color} />
)

const waxTile = (x: number, y: number) => (
  <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
    <circle r="6.5" fill="#ffc21f" />
    <circle r="4.2" fill="#d8402b" />
    <circle r="1.8" fill="#fff6e4" />
  </g>
)

/** Haube über dem Haar: so breit, dass jede Frisur darunter passt */
const cap = 'M45 48Q42 16 80 14T115 48Q80 34 45 48z'

export const clothes: Record<string, Drawing> = {
  // Grundausstattung
  tshirt: top('#fbfaff', 'short', <Line d="M64 103Q80 116 96 103" />),
  'tshirt-noir': top('#37324a', 'short', <Line d="M64 103Q80 116 96 103" color="rgb(255 255 255 / 0.18)" />),
  debardeur: {
    body: (
      <>
        <path d="M65 100L70 99Q71 114 80 115T90 99L95 100Q97 114 103 119L103 138Q102 150 105 164V178Q80 183 55 178V164Q58 150 57 138L57 119Q63 114 65 100z" fill="#8fb7a4" />
        <Line d="M62 170Q60 160 63 150M98 170Q100 160 97 150" />
      </>
    ),
  },
  manches: top('#7f93b8', 'long', <Line d="M64 103Q80 116 96 103" />),
  jean: trousers('#4569a8', <Line d="M57 180Q62 186 68 184M69 200L69 234" />),
  legging: trousers('#2f2b3f', undefined, -1),
  'jupe-jean': skirt('#4569a8', 196, 27, <Line d="M80 164V200M60 166Q64 174 71 173M100 166Q96 174 89 173" />),
  baskets: sneaker('#ffffff', '#dcd7e6'),
  'baskets-noires': sneaker('#37324a', '#ffffff'),
  lunettes: {
    head: (
      <>
        <g fill="rgb(255 255 255 / 0.22)" stroke={ink} strokeWidth="2">
          <circle cx="68" cy="61" r="8.5" />
          <circle cx="92" cy="61" r="8.5" />
        </g>
        <Line d="M76.5 60Q80 57 83.5 60M59.5 60L52 58M100.5 60L108 58" color={ink} w={2} />
      </>
    ),
  },
  'tshirt-cerise': top('#fff6f2', 'short', <Cherry x={80} y={138} size={1.7} />, { cuff: red }),
  echarpe: scarf('#e8743b', <Line d="M90 138L100 137" color="#ffe0c2" w={3} />),
  'sac-toile': {
    held: (
      <>
        <Line d="M40 176Q46 158 53 176" color="#b79a6a" w={2.4} />
        <path d="M34 175H60L62 206H32z" fill="#f1e2c3" />
        <Cherry x={47} y={190} size={0.9} />
      </>
    ),
  },
  'boucles-cerises': {
    head: (
      <Both>
        <Line d="M50 69Q47 74 47 78M50 69Q53 74 53 79" color="#3d8b4f" w={1.3} />
        <circle cx="47" cy="80" r="3.2" fill={red} />
        <circle cx="53.5" cy="81" r="3.2" fill={red} />
      </Both>
    ),
  },
  sweat: {
    ...top(
      '#b9a2e8',
      'long',
      <>
        <path d="M58 100Q80 122 102 100Q105 108 98 113Q80 126 62 113Q55 108 58 100z" fill="#a58bdb" />
        <Line d="M74 116L73 132M86 116L87 132" color="#fff" w={2} />
        <path d="M64 156H96L100 172H60z" fill="#a58bdb" />
      </>,
      { cuff: '#a58bdb', w: 17 },
    ),
    back: <path d="M54 104Q54 84 80 84T106 104Q80 116 54 104z" fill="#a58bdb" />,
  },
  'robe-ete': {
    ...dress(
      '#ffd86b',
      206,
      36,
      <>
        <Line d="M58 143Q80 149 102 143" color="#fff6d8" w={3} />
        {[
          [68, 126],
          [90, 130],
          [62, 164],
          [80, 160],
          [98, 168],
          [55, 190],
          [73, 186],
          [90, 194],
          [107, 192],
        ].map(([x, y]) => (
          <Blossom key={`${x} ${y}`} x={x} y={y} color="#ffffff" heart="#f08a3c" />
        ))}
      </>,
    ),
    sleeve: <Sleeve color="#ffd86b" length="short" w={16} />,
  },

  // Neuchâtel
  edelweiss: top(
    '#9cc3ea',
    'short',
    <>
      {[
        [66, 124],
        [94, 126],
        [67, 144],
        [93, 146],
        [66, 164],
        [94, 166],
      ].map(([x, y]) => (
        <Blossom key={`${x} ${y}`} x={x} y={y} color="#ffffff" size={0.95} />
      ))}
      {shirtCollar('#b7d5f3')}
      {buttons('#ffffff')}
    </>,
    { high: true, cuff: '#b7d5f3' },
  ),
  montre: {
    held: (
      <>
        <Line d="M41 154.500L52 155.5" color="#7a4a2b" w={5} />
        <circle cx="46.5" cy="155" r="5" fill={gold} />
        <circle cx="46.5" cy="155" r="3.5" fill="#ffffff" />
        <path className="hand-tick" d="M46.5 155V152.5" stroke={ink} strokeWidth="1" strokeLinecap="round" />
      </>
    ),
  },
  'sac-dos': {
    back: (
      <>
        <rect x="44" y="102" width="72" height="66" rx="16" fill="#2f8f76" />
        <rect x="46" y="94" width="68" height="13" rx="6.5" fill="#e8743b" />
      </>
    ),
    body: (
      <Both>
        <Line d="M66 101Q61 122 60 146" color="#23705c" w={5.5} />
        <rect x="58" y="122" width="7" height="4" rx="1.5" fill="#e8d9b4" />
      </Both>
    ),
  },
  randonnee: boot('#96603a', 222, '#3c2c2a', <Line d="M61 228L69 229M61 233L69 234M60 238L68 239" color={red} w={1.6} />),

  // Genève
  'pull-suisse': top('#d8232a', 'long', <path d="M75 122H85V132H95V142H85V152H75V142H65V132H75z" fill="#ffffff" />, { high: true, cuff: '#b3161d' }),
  bonnet: {
    flat: true,
    head: (
      <>
        <path d={cap} fill="#d8232a" />
        <path d="M44 41Q80 26 116 41L116 52Q80 38 44 52z" fill="#ffffff" />
        <path d="M78 18H82V22H86V26H82V30H78V26H74V22H78z" fill="#ffffff" />
      </>
    ),
  },
  'veste-voile': coat(
    '#1f4f9e',
    182,
    <>
      <path d="M52 124L54.5 138Q80 143 105.5 138L108 124Q80 130 52 124z" fill="#ffffff" />
      <path d="M62 99Q80 90 98 99L96 110Q80 115 64 110z" fill="#ff5b3e" />
      <Line d="M80 112V184" color="#ff5b3e" w={2.4} />
      <Line d="M60 160L70 163M100 160L90 163" color="#ffffff" w={2} />
    </>,
    { cuff: '#ff5b3e' },
  ),

  // Lyon
  'carre-soie': {
    body: (
      <>
        <path d="M60 98Q80 108 100 98L94 110Q88 126 80 130Q72 126 66 110z" fill="#e4527a" />
        <path d="M66 103Q80 110 94 103L90 111Q86 121 80 124Q74 121 70 111z" fill="#ffd1a6" />
        <circle cx="80" cy="113" r="3" fill="#2f6f9f" />
        <path d="M75 128Q80 122 85 128L88 142L80 138L72 142z" fill="#e4527a" />
      </>
    ),
  },
  'chemisier-soie': top(
    '#f7ddd0',
    'long',
    <>
      <path d="M80 110Q62 100 62 114T80 113Q98 104 98 114T80 110z" fill="#efc6b5" />
      <path d="M78 113L72 140L79 136zM82 113L88 140L81 136z" fill="#efc6b5" />
      {buttons('#d99a80', 80, [146, 158, 170])}
    </>,
    { high: true, cuff: '#efc6b5', w: 18 },
  ),
  toque: {
    flat: true,
    head: (
      <>
        <path d="M48 40Q34 30 42 14Q48 2 62 6Q70-6 84-2Q96-6 102 6Q118 4 120 18Q122 32 112 40z" fill="#ffffff" />
        <Line d="M64 32Q60 20 64 12M80 32V8M96 32Q100 20 96 12" />
        <path d="M46 36Q80 24 114 36L115 50Q80 38 45 50z" fill="#eeeaf5" />
      </>
    ),
  },
  'veste-chef': coat(
    '#ffffff',
    184,
    <>
      <path d="M66 97L80 108L94 97L98 104L80 116L62 104z" fill="#e9e5f2" />
      <Line d="M92 110Q94 150 90 184" />
      {buttons('#37324a', 70, [124, 138, 152, 166])}
      {buttons('#37324a', 88, [124, 138, 152, 166])}
    </>,
    { cuff: '#e9e5f2' },
  ),

  // Marseille
  mariniere: top('#fffdf6', 'long', stripes('#26407f', 122, 172, 8.3, 3.4), {
    sleeve: <Line d="M46.5 122L60 127M43 133L57 137M41 144L54 147" color="#26407f" w={3.2} />,
  }),
  'chapeau-paille': {
    flat: true,
    head: (
      <>
        <ellipse cx="80" cy="41" rx="56" ry="11" fill="#eecb7e" />
        <path d="M49 38Q48 8 80 8T111 38Q80 48 49 38z" fill="#f6d992" />
        <path d="M48.5 30Q80 40 111.5 30V39Q80 49 48.5 39z" fill={red} />
        <Line d="M58 18Q80 25 102 18M34 42Q80 54 126 42" color="#d8ae58" />
      </>
    ),
  },
  soleil: {
    head: (
      <>
        <path d="M56 55H77Q78 70 67 70T56 55zM83 55H104Q104 70 93 70T83 55z" fill={ink} />
        <Line d="M76 57Q80 54.5 84 57M57 56L51 55M103 56L109 55" color={ink} w={2.4} />
        <path className="glint" d="M60 58H65L61 65zM87 58H92L88 65z" fill="rgb(255 255 255 / 0.4)" />
      </>
    ),
  },
  short: {
    body: <path d="M58 168Q80 172 102 168L105 182Q80 192 55 182z" fill="#e9d6b0" />,
    leg: (
      <>
        <path d="M55 180H80V205H55z" fill="#e9d6b0" />
        <path d="M55 199H80V205H55z" fill="#d6bf92" />
      </>
    ),
  },
  espadrilles: {
    leg: (
      <>
        <path d="M59 240Q68 236 77 240L78 246H56Q56 242 59 240z" fill="#2f7fd0" />
        <path d="M55.5 245H78.600V250H59Q55 249 55.5 245z" fill="#e2c48c" />
        <Line d="M60 248H76" color="#b8935a" w={1.2} />
      </>
    ),
  },

  // Toulouse
  violette: {
    head: (
      <g transform="translate(108 40)">
        <path d="M2 3Q12 6 13 14Q3 13 2 3z" fill="#4aa564" />
        <Blossom x={0} y={0} color="#7e4bc0" size={2.1} />
      </g>
    ),
  },
  'robe-violette': {
    ...dress(
      '#7e4bc0',
      212,
      34,
      <>
        <path d="M58 140Q80 147 102 140L102 148Q80 155 58 148z" fill="#5f35a0" />
        <Line d="M66 158Q60 186 56 210M80 160V216M94 158Q100 186 104 210" />
        <path d="M64 101Q80 118 96 101L93 109Q80 124 67 109z" fill="#d9c2f7" />
      </>,
    ),
    sleeve: <Sleeve color="#7e4bc0" length="short" w={18} cuff="#d9c2f7" />,
  },
  rugby: top(
    '#d61f2c',
    'short',
    <>
      <path d="M57.5 140Q80 146 102.5 140V156Q80 162 57.3 156z" fill="#241f2e" />
      <path d="M66 98L80 112L73 116L62 103zM94 98L80 112L87 116L98 103z" fill="#ffffff" />
      <path d="M77 124h6v12h-6z" fill="#ffffff" />
    </>,
    { high: true, cuff: '#241f2e' },
  ),
  aviateur: jacket('#7a4a2e', {
    side: (
      <>
        <path d="M66 95Q56 97 56 105L66 120Q74 114 72 100z" fill="#f3e3c8" />
        <path d="M52 176Q62 180 72 179V187Q62 188 52 184z" fill="#5c3520" />
        <Line d="M58 150L66 153" color="#5c3520" w={2.2} />
      </>
    ),
    cuff: '#5c3520',
  }),

  // Bordeaux
  'pull-bordeaux': top(
    '#7b1e3a',
    'long',
    <>
      <path d="M64 95Q80 101 96 95L97 106Q80 113 63 106z" fill="#651530" />
      <Line d="M70 118V174M80 120V176M90 118V174" color="rgb(255 255 255 / 0.14)" w={3} />
    </>,
    { high: true, cuff: '#651530', w: 17 },
  ),
  velours: trousers('#a9743f', <Line d="M61 188L64 234M67 188L69 234M73 188L73.5 234" color="rgb(60 30 0 / 0.2)" />, 2),
  casquette: {
    flat: true,
    head: (
      <>
        <path d="M44 42Q36 14 78 13T118 40Q100 32 80 34T44 42z" fill="#8a8172" />
        <path d="M46 42Q80 26 114 41Q112 53 98 47Q80 40 62 47Q48 52 46 42z" fill="#6d6557" />
        <Line d="M62 18Q58 28 60 36M98 18Q102 28 100 35" />
      </>
    ),
  },
  bottes: boot('#2f8f5e', 208, '#1e5c3d', <path d="M58.5 206H79.500V212H59z" fill="#58b985" />),

  // Nantes
  cire: coat(
    '#ffcc26',
    200,
    <>
      <path d="M58 98Q80 84 102 98L99 110Q80 119 61 110z" fill="#f2b90f" />
      <Line d="M80 114V202" color="#d99a00" w={1.8} />
      {buttons('#fffdf6', 85, [126, 144, 162, 180])}
      <Line d="M59 162H72M101 162H88" color="#d99a00" w={2.6} />
    </>,
    { cuff: '#f2b90f', w: 18.5 },
  ),
  marin: {
    flat: true,
    head: (
      <>
        <path d="M40 30Q42 12 80 12T120 30Q112 40 80 36T40 30z" fill="#ffffff" />
        <path d="M46 34Q80 26 114 34V44Q80 36 46 44z" fill="#26407f" />
        <path d="M52 44Q80 34 108 44Q100 53 80 49T52 44z" fill={ink} />
        <Line d="M80 30V37M76.5 34Q80 39 83.5 34" color={gold} w={1.8} />
      </>
    ),
  },
  gilet: {
    body: (
      <>
        <Both>
          <path d="M66 100L58 101Q60 116 56 130L57 140Q57 152 54 166L55 182L80 190V136z" fill="#2c5b63" />
          <Line d="M62 160L72 163" color={gold} w={1.8} />
        </Both>
        {buttons(gold, 76, [144, 156, 168])}
        {buttons(gold, 84, [144, 156, 168])}
        <Line d="M84 156Q92 170 98 160" color={gold} w={1.4} />
      </>
    ),
  },
  goggles: {
    head: (
      <>
        <Line d="M47 34Q80 22 113 34" color="#5c3520" w={6} />
        {[67, 93].map((x) => (
          <g key={x}>
            <circle cx={x} cy="33" r="10.5" fill="#b9782f" />
            <circle cx={x} cy="33" r="7" fill="#8fd8d2" />
            <path className="glint" d={`M${x - 4} 31L${x} 28`} stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </>
    ),
  },

  // Bruxelles
  melon: {
    flat: true,
    head: (
      <>
        <path d="M48 38Q46 6 80 6T112 38z" fill="#2b2733" />
        <path d="M48 29Q80 37 112 29V38Q80 46 48 38z" fill="#4a4358" />
        <path d="M36 38Q34 32 42 34Q80 46 118 34Q126 32 124 38Q112 50 80 50T36 38z" fill="#2b2733" />
      </>
    ),
  },
  'echarpe-belge': {
    body: (
      <>
        <path d="M86 104L99 102L101 118L87 120z" fill={ink} />
        <path d="M87 119L101 118V133L88 134z" fill={gold} />
        <path d="M88 134L101 133V147Q95 150 89 148z" fill="#e02b3a" />
        <path d="M59 97Q80 109 101 97Q105 103 102 109Q80 122 58 109Q55 103 59 97z" fill={ink} />
        <path d="M58 101Q80 113 102 101Q103 105 102 107Q80 119 58 107Q57 104 58 101z" fill={gold} />
        <path d="M58 106Q80 118 102 106Q102 109 101 110Q80 123 59 110z" fill="#e02b3a" />
      </>
    ),
  },
  impermeable: coat(
    '#d8bd8f',
    208,
    <>
      <path d="M66 95L80 112L62 126L55 104zM94 95L80 112L98 126L105 104z" fill="#c9ab78" />
      <Line d="M82 114L84 210" color="#a98b58" />
      <path d="M54.5 146Q80 152 105.5 146V154Q80 160 54 154z" fill="#a98b58" />
      <rect x="75" y="147.5" width="11" height="9.5" rx="2" fill="none" stroke="#6d5530" strokeWidth="2" />
      {buttons('#6d5530', 73, [130, 142, 166, 180])}
      {buttons('#6d5530', 91, [130, 142, 166, 180])}
    </>,
    { cuff: '#c9ab78' },
  ),
  gaufre: top(
    '#8ad0d8',
    'short',
    <>
      <rect x="66" y="122" width="28" height="36" rx="4" fill="#e0a04a" />
      {[126, 134, 142, 150].flatMap((y) => [70, 78, 86].map((x) => <rect key={`${x} ${y}`} x={x - 1} y={y} width="5.5" height="5" rx="1" fill="#bd7a2a" />))}
      <path d="M68 122Q80 108 92 122Q90 129 86 124Q82 132 78 125Q72 130 68 122z" fill="#fff6e4" />
    </>,
  ),

  // Montréal
  tuque: {
    flat: true,
    head: (
      <>
        <circle className="pompom" cx="80" cy="8" r="9" fill="#ffffff" />
        <path d={cap} fill="#2257a6" />
        <Line d="M52 30Q80 18 108 30" color="#ffffff" w={4} />
        <path d="M44 41Q80 26 116 41V53Q80 39 44 53z" fill="#e8eef9" />
        <Line d="M56 38V47M68 34.500V43.500M80 33.500V42.500M92 34.500V43.500M104 38V47" color="#b7c6e2" />
      </>
    ),
  },
  carreaux: top(
    '#c4283a',
    'long',
    <>
      <Line d="M64 106V176M96 106V176" color="rgb(30 10 20 / 0.45)" w={6} />
      {stripes('rgb(30 10 20 / 0.45)', 126, 174, 16, 6)}
      <Line d="M72 112V178M88 112V178" color="rgb(255 230 200 / 0.55)" w={1.3} />
      {stripes('rgb(255 230 200 / 0.55)', 134, 168, 16, 1.3)}
      {shirtCollar('#a81d2e')}
      {buttons('#fff6e4')}
    </>,
    { high: true, sleeve: <Line d="M45 127L59 132M41.5 141L54.5 144" color="rgb(30 10 20 / 0.45)" w={5} />, cuff: '#a81d2e' },
  ),
  flechee: {
    body: (
      <>
        <path d="M56 152Q80 158 104 152V163Q80 169 56 163z" fill="#c4182c" />
        <Line d="M58 158L64 155L70 160L76 156L82 161L88 156L94 160L102 155" color={gold} w={2} />
        <path d="M62 160H72L70 196H60z" fill="#c4182c" />
        <Line d="M66 166L63 172L68 178L63 184L67 190" color={gold} w={1.8} />
        <Line d="M61 197V205M64 197V206M67 197V206M70 197V205" color="#2a6f8f" />
      </>
    ),
  },
  parka: {
    ...coat(
      '#3f6b57',
      204,
      <>
        <path d="M54 102Q56 88 80 92T106 102Q104 114 92 112Q80 106 68 112Q56 114 54 102z" fill="#efe0c6" />
        <Line d="M80 112V206" color="#294a3b" w={2.2} />
        <path d="M56 160H73V178H55zM87 160H104L105 178H87z" fill="#355a49" />
        <Line d="M77 128H85M77 146H85" color="#c99a55" w={3} />
      </>,
      { cuff: '#efe0c6', w: 20 },
    ),
    back: <path d="M44 100Q40 74 80 74T116 100Q80 118 44 100z" fill="#efe0c6" />,
  },
  'bottes-hiver': boot(
    '#6b7fa8',
    214,
    '#3a3550',
    <>
      <path d="M56 208Q69 203 82 208V217Q69 221 56 217z" fill="#fff6e4" />
      <Line d="M62 226H72M62 232H71" color="#fff6e4" w={2} />
    </>,
  ),

  // Dakar
  boubou: {
    body: (
      <>
        <path d="M64 99Q80 108 96 99Q112 102 122 122L126 178Q122 204 120 230Q80 240 40 230Q38 204 34 178L38 122Q48 102 64 99z" fill="#2a7fb8" />
        <path d="M68 100Q80 107 92 100L95 144Q80 156 65 144z" fill="#f4e6bd" />
        <path d="M73 102Q80 106 87 102V130Q80 137 73 130z" fill="#2a7fb8" />
        <Line d="M69 112Q66 128 69 142M91 112Q94 128 91 142M75 142Q80 147 85 142M71 122L73 126L71 130M89 122L87 126L89 130" color="#c99a2e" w={1.7} />
        <Line d="M42 224Q80 234 118 224" color="#f4e6bd" w={3} />
        <Line d="M52 128Q47 180 48 222M108 128Q113 180 112 222" color="rgb(10 30 60 / 0.22)" w={2} />
      </>
    ),
    sleeve: (
      <>
        <path d="M64 101Q48 106 38 126L28 160Q42 170 56 164L66 130z" fill="#2a7fb8" />
        <Line d="M29.5 157Q42 166 55.5 161" color="#f4e6bd" w={3} />
      </>
    ),
  },
  'robe-wax': {
    ...dress(
      '#14705f',
      226,
      32,
      <>
        {[
          [66, 124],
          [94, 124],
          [80, 134],
          [64, 166],
          [96, 166],
          [80, 178],
          [62, 194],
          [98, 194],
          [80, 206],
        ].map(([x, y]) => waxTile(x, y))}
        <path d="M58 142Q80 149 102 142V150Q80 157 58 150z" fill="#ffc21f" />
        <Line d="M50 220Q80 231 110 220" color="#ffc21f" w={3.5} />
      </>,
    ),
    sleeve: (
      <>
        <path d="M66 101Q46 102 42 122Q50 132 62 128L68 116z" fill="#14705f" />
        <Line d="M42.5 121Q50 131 61.5 127" color="#ffc21f" w={3} />
      </>
    ),
  },
  moussor: {
    flat: true,
    head: (
      <>
        <path d="M44 50Q38 20 62 12Q58-4 78 2Q92-10 100 6Q116 6 108 20Q120 32 116 50Q80 30 44 50z" fill="#d8402b" />
        <path d="M44 50Q42 38 48 30Q82 18 114 36Q117 42 116 50Q80 30 44 50z" fill="#ffc21f" />
        <Line d="M62 13Q76 20 96 12M78 3Q82 14 80 24M100 7Q94 16 90 24" color="#a82a1a" w={2} />
        <Dots at={[[56, 36], [70, 31], [84, 30], [98, 34]]} color="#14705f" r={2.4} />
      </>
    ),
  },
  perles: {
    body: (
      <>
        {[
          ['#d8402b', 0],
          ['#ffc21f', 6],
          ['#14705f', 12],
        ].map(([color, drop]) => (
          <path key={color} d={`M${64 - Number(drop) / 3} 101Q80 ${116 + Number(drop) * 1.6} ${96 + Number(drop) / 3} 101`} fill="none" stroke={String(color)} strokeWidth="4.6" strokeDasharray="0 5.2" strokeLinecap="round" />
        ))}
      </>
    ),
  },
  sandales: {
    leg: (
      <>
        <path d="M55.5 246H78.600V250H59Q55 249 55.5 246z" fill="#7a4a2b" />
        <Line d="M59 245Q66 238 76 245M61 236L76 238" color="#a8642f" w={3} />
      </>
    ),
  },

  // Strasbourg
  coiffe: {
    flat: true,
    head: (
      <>
        <path d="M46 46Q44 18 80 16T114 46Q80 30 46 46z" fill={red} />
        <path className="bow" d="M80 20Q64-10 34-6Q16 0 22 30Q28 52 42 56Q44 36 80 24zM80 20Q96-10 126-6Q144 0 138 30Q132 52 118 56Q116 36 80 24z" fill="#2a2433" />
        <Line d="M74 18Q56 2 36 6M86 18Q104 2 124 6M70 22Q46 20 34 40M90 22Q114 20 126 40" color="rgb(255 255 255 / 0.16)" w={2} />
        <rect x="73" y="13" width="14" height="14" rx="4" fill="#443b52" />
      </>
    ),
  },
  alsacienne: {
    body: (
      <>
        <path d={torso} fill="#ffffff" />
        <path d="M57 150Q80 156 103 150Q112 172 120 214Q80 226 40 214Q48 172 57 150z" fill="#cf1f35" />
        <Line d="M42 206Q80 218 118 206" color={ink} w={4} />
        <path d="M64 152Q80 157 96 152L102 204Q80 212 58 204z" fill="#2a2433" />
        <Blossom x={70} y={196} color="#ff8fa3" />
        <Blossom x={80} y={199} color={gold} heart={red} />
        <Blossom x={90} y={196} color="#ff8fa3" />
        <path d="M63 104L70 122H90L97 104Q100 118 103 138V153Q80 160 57 153V138Q60 118 63 104z" fill="#2a2433" />
        <Line d="M72 128L88 134M88 128L72 134M72 138L88 144M88 138L72 144" color={gold} w={1.5} />
        <path d="M58 100Q66 118 80 122Q94 118 102 100L108 116Q96 130 80 130T52 116z" fill="#fff6e4" />
        <Blossom x={70} y={117} color={red} size={0.8} />
        <Blossom x={90} y={117} color={red} size={0.8} />
      </>
    ),
    sleeve: <Sleeve color="#ffffff" length="short" w={20} cuff="#efeaf6" />,
  },
  noel: top(
    '#1f6b4a',
    'long',
    <>
      <path d="M80 118L92 138H86L95 154H65L74 138H68z" fill="#58b985" />
      <rect x="77" y="154" width="6" height="6" fill="#7a4a2b" />
      <Dots at={[[80, 130], [74, 146], [86, 148], [81, 141]]} color={red} r={2} />
      <Star x={80} y={117} size={1.1} />
      <Line d="M58 170L64 166L70 170L76 166L82 170L88 166L94 170L102 166" color="#ffffff" w={2} />
    </>,
    { high: true, cuff: red, w: 17 },
  ),

  // Paris
  beret: {
    flat: true,
    head: (
      <>
        <path d="M42 40Q24 26 46 14T106 12Q128 20 116 42Q80 24 42 40z" fill={red} />
        <path d="M80 9Q79 3 84 2Q86 6 83 10z" fill="#a50c31" />
        <path d="M44 38Q80 22 116 40L115 46Q80 30 45 45z" fill="#a50c31" />
      </>
    ),
  },
  'jupe-plissee': skirt('#c8b6e6', 204, 33, <Line d="M66 164Q60 186 56 205M73 165Q70 188 68 208M80 165V209M87 165Q90 188 92 208M94 164Q100 186 104 205" color="#9c86c4" w={2} />),
  ballerines: {
    leg: (
      <>
        <path d="M58 241Q61 246 68 245T77 239L78.5 246Q78 250 70 250H59Q54.5 248 58 241z" fill="#d0123f" />
        <Line d="M62 244.500L66 247M66 244.500L62 247" color="#ffffff" w={1.4} />
      </>
    ),
  },
  tweed: jacket('#e9b8c6', {
    side: (
      <>
        <Line d="M60 106V182M66 112V184M54 124L71 127M55 138L73 141M54 152L73 155M53 166L72 169" color="rgb(255 255 255 / 0.5)" />
        <Line d="M67 100Q72 118 72.5 140T71 185" color={ink} w={3} />
        <path d="M56 156H67V159H56z" fill={ink} />
        <circle cx="61.5" cy="162" r="1.7" fill={gold} />
      </>
    ),
    cuff: ink,
  }),
  'robe-noire': dress(
    '#2a2433',
    206,
    27,
    <>
      <Line d="M58 144Q80 150 102 144" color="rgb(255 255 255 / 0.2)" w={2} />
      <path d="M68 104Q80 116 92 104" fill="none" stroke="#fff6e4" strokeWidth="3.8" strokeDasharray="0 4.3" strokeLinecap="round" />
    </>,
    'M64 100Q80 112 96 100',
  ),
  'robe-soir': dress(
    '#a3123c',
    238,
    44,
    <>
      <path d="M64 101Q80 128 96 101L99 106Q80 140 61 106z" fill="#d9385f" />
      <path d="M58 142Q80 149 102 142V148Q80 155 58 148z" fill={gold} />
      <Line d="M66 156Q56 200 46 236M80 158V243M94 156Q104 200 114 236" color="rgb(60 0 20 / 0.28)" w={2} />
      <Star x={66} y={172} />
      <Star x={92} y={184} size={1.2} />
      <Star x={58} y={206} size={1.2} />
      <Star x={80} y={214} />
      <Star x={104} y={220} size={1.2} />
      <Star x={74} y={194} size={0.8} />
    </>,
  ),

  // Für die männliche Figur geschnitten, tragen können sie alle
  polo: top(
    '#2f7a6b',
    'short',
    <>
      <path d="M77 110H83V134H77z" fill="#286a5d" />
      <path d="M66 98L80 110L72 117L62 103zM94 98L80 110L88 117L98 103z" fill="#3b8f7e" />
      {buttons('#ffffff', 80, [120, 128])}
    </>,
    { high: true, cuff: '#3b8f7e' },
  ),
  chino: trousers('#c9a877', <Line d="M57 180Q60 187 58 194M69 192L69 234" color="rgb(80 50 10 / 0.22)" />, 1),
  'chemise-lin': top(
    '#dfeaf0',
    'long',
    <>
      {shirtCollar('#f1f6f9')}
      {buttons('#8fa6b3')}
      <Line d="M88 128H98V138Q93 141 88 138z" />
    </>,
    { high: true, cuff: '#f1f6f9', w: 16.5 },
  ),
  blazer: jacket('#26355e', {
    side: (
      <>
        <path d="M66 98L60 108L64 114L60 118L74 146Q74 124 70 108z" fill="#31457a" />
        <Line d="M56 160H67" color="#18233f" w={2.4} />
        <circle cx="70" cy="152" r="1.8" fill={gold} />
        <circle cx="70" cy="164" r="1.8" fill={gold} />
      </>
    ),
    cuff: '#1f2c50',
  }),
  cravate: {
    body: (
      <>
        <path d="M75 105H85L83 114H77z" fill="#8f2342" />
        <path d="M77 114H83L88 152L80 162L72 152z" fill="#b22c53" />
        <Line d="M76 128L84 122M75 138L85.500 131M74 148L87 140" color="#f3b8c6" w={1.8} />
      </>
    ),
  },
  'chemise-wax': {
    body: (
      <>
        <path d={collar} fill="#1d5fa8" />
        {[
          [66, 122],
          [94, 122],
          [66, 140],
          [94, 140],
          [66, 158],
          [94, 158],
          [66, 173],
          [94, 173],
        ].map(([x, y]) => waxTile(x, y))}
        {shirtCollar('#ffc21f')}
        {buttons('#ffffff')}
      </>
    ),
    sleeve: <Sleeve color="#1d5fa8" length="short" w={17} cuff="#ffc21f" />,
  },
  'gilet-alsacien': {
    body: (
      <>
        <path d="M65 100L58 101Q60 116 56 130L57 140Q57 152 55 166V180L80 186L105 180V166Q103 152 103 140L104 130Q100 116 102 101L95 100L80 128z" fill="#cf1f35" />
        <Line d="M80 130V185M60 163H71M100 163H89" color="#8f1022" />
        {buttons(gold, 76, [136, 146, 156, 166, 176])}
        {buttons(gold, 84, [136, 146, 156, 166, 176])}
      </>
    ),
  },
  smoking: jacket('#221f2c', {
    side: (
      <>
        <path d="M66 98Q56 108 60 122L74 152Q75 126 70 106z" fill="#4a4560" />
        <Line d="M55 162H66" color="#4a4560" w={2.4} />
        <path d="M55 126L63 124L62 131L57 132z" fill="#ffffff" />
      </>
    ),
    front: <circle cx="73" cy="158" r="2" fill="#4a4560" />,
    cuff: '#161420',
  }),
  'noeud-papillon': {
    body: (
      <>
        <path d="M80 109L67 102Q64 109 67 117zM80 109L93 102Q96 109 93 117z" fill={red} />
        <rect x="77" y="105.500" width="6" height="7.500" rx="2" fill="#a50c31" />
      </>
    ),
  },
  'pantalon-costume': trousers('#34314a', <Line d="M68 188L69 235" color="rgb(255 255 255 / 0.16)" />),
  derbys: {
    leg: (
      <>
        <path d={shoe} fill="#5a2f1c" />
        <path d="M56 246H78.400V250H59Q55.500 249 56 246z" fill="#2a1710" />
        <Line d="M63 239L71 240M62 242L70 243" color="#c9966f" w={1.2} />
      </>
    ),
  },
}
