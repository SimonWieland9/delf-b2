import type { ReactNode } from 'react'
import { hills, Row, wide } from './shapes'

/** Farbstimmung je Ort, siehe scenes.css */
export const moods: Record<string, string> = {
  'm-1': 'aube',
  'm-2': 'lac',
  'm-3': 'rose',
  'm-4': 'mer',
  'm-5': 'brique',
  'm-6': 'aube',
  'm-7': 'lac',
  'm-8': 'rose',
  'm-9': 'mer',
  'm-10': 'sable',
  'm-11': 'lac',
  'm-12': 'aube',
}

export const Boat = ({ x, y, sail = 'white' }: { x: number; y: number; sail?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="bob">
      <path className={sail} d="M1-2V-32Q15-16 16-2z" />
      <path className="shade" d="M-1-4V-26Q-9-13-10-4z" />
      <path className="dark" d="M-15 0H20Q17 8 10 8H-7Q-13 7-15 0z" />
    </g>
  </g>
)

export const Ripples = ({ y = 172 }: { y?: number }) => (
  <g className="ripple">
    <Row from={-1400} to={1500} step={90}>
      {(x, index) => <path d={`M${x + (index % 2) * 40} ${y + (index % 3) * 8}h${22 + (index % 3) * 9}`} />}
    </Row>
  </g>
)

export const Tree = ({ x, y, size = 1, tone = 'near' }: { x: number; y: number; size?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="dark" d="M-1.5 0h3v-12h-3z" />
    <ellipse className={tone} cy="-20" rx="10" ry="13" />
  </g>
)

/** Haus mit Giebel, von vorn */
export const House = ({ x, y, w, h, tone, roof = 'roof' }: { x: number; y: number; w: number; h: number; tone: string; roof?: string }) => (
  <g>
    <rect className={tone} x={x} y={y - h} width={w} height={h} />
    <path className={roof} d={`M${x - 2} ${y - h}L${x + w / 2} ${y - h - w * 0.55}L${x + w + 2} ${y - h}z`} />
    <Row from={x + w * 0.2} to={x + w * 0.62} step={w * 0.38}>
      {(at) => (
        <>
          <rect className="window" x={at} y={y - h + 6} width={w * 0.2} height={w * 0.28} />
          <rect className="window" x={at} y={y - h + 6 + w * 0.5} width={w * 0.2} height={w * 0.28} />
        </>
      )}
    </Row>
  </g>
)

const neuchatel = (
  <>
    <path className="far" d={hills(142, 46, 150, 40)} />
    <path className="mid" d="M70 170Q120 118 190 116T330 170z" />
    <rect className="stone" x="150" y="88" width="84" height="36" />
    <rect className="shade" x="206" y="88" width="28" height="36" />
    <path className="roof" d="M146 89L158 70H226L238 89z" />
    <rect className="stone" x="138" y="76" width="16" height="50" />
    <path className="roof" d="M135 77L146 50L157 77z" />
    <rect className="stone" x="228" y="72" width="18" height="54" />
    <rect className="shade" x="238" y="72" width="8" height="54" />
    <path className="roof" d="M225 73L237 42L249 73z" />
    <rect className="stone" x="104" y="92" width="11" height="38" />
    <path className="roof" d="M102 93L109.5 60L117 93z" />
    <rect className="stone" x="119" y="88" width="11" height="40" />
    <path className="roof" d="M117 89L124.5 54L132 89z" />
    <Row from={160} to={216} step={14}>
      {(x) => <path className="window" d={`M${x} 110v-9a3.5 3.5 0 0 1 7 0v9z`} />}
    </Row>
    <path className="near" d="M60 172Q130 140 200 146T340 172z" />
    <Row from={92} to={290} step={22}>
      {(x, index) => <House x={x} y={166} w={18} h={13 + (index % 3) * 5} tone={index % 2 ? 'stone' : 'white'} />}
    </Row>
    <g className="water">{wide(164)}</g>
    <Ripples />
    <Boat x={62} y={176} />
    <Boat x={286} y={186} sail="pop" />
  </>
)

const geneve = (
  <>
    <path
      className="far"
      d="M-1500 170V120L-900 84L-600 128L-380 80L-200 126L-90 88L20 128L96 74L128 96L172 44L214 88L244 72L320 124L480 82L640 130L820 78L1000 126L1600 100V170z"
    />
    <path className="white" d="M172 44L192 65L183 72L175 64L166 74L156 62zM96 74L108 82L99 88L88 80zM244 72L256 80L247 85L235 77z" />
    <path className="mid" d={hills(162, 26, 120, 200)} />
    <Row from={-1440} to={1500} step={24}>
      {(x, index) => <House x={x} y={162} w={20} h={14 + ((index * 7) % 5) * 3} tone={index % 3 ? 'white' : 'stone'} />}
    </Row>
    <g className="water">{wide(161)}</g>
    <Ripples y={176} />
    <g className="jet">
      <path
        className="white"
        d="M208 166C209 110 208 60 214 30C222 16 240 26 248 48C258 78 262 122 266 166C256 130 244 86 232 64C224 52 217 60 215 80C213 108 213 140 213 166z"
      />
      <path className="spray" d="M214 30C228 26 246 48 254 82C262 116 266 146 268 166H226C236 130 230 80 214 30z" />
    </g>
    <path className="dark" d="M200 164h22v5h-22z" />
    <g transform="translate(92 178)">
      <g className="bob">
        <path className="white" d="M-34-4H40L34 8H-28z" />
        <path className="white" d="M-20-16H24V-4H-20z" />
        <path className="pop" d="M-34-4H40L39-1H-33z" />
        <path className="dark" d="M-2-30h8v14h-8z" />
        <Row from={-16} to={18} step={8}>
          {(x) => <rect className="window" x={x} y={-13} width={5} height={5} />}
        </Row>
      </g>
    </g>
  </>
)

const lyon = (
  <>
    <path className="far" d={hills(132, 30, 170, 0)} />
    <path className="mid" d="M-1500 200V150Q-200 140 60 142Q130 104 200 102T360 150Q700 136 1600 150V200z" />
    <rect className="white" x="164" y="66" width="64" height="40" />
    <rect className="shade" x="206" y="66" width="22" height="40" />
    <path className="roof" d="M160 67L196 48L232 67z" />
    <Row from={150} to={226} step={76}>
      {(x) => (
        <>
          <rect className="white" x={x} y={44} width={16} height={62} />
          <rect className="shade" x={x + 10} y={44} width={6} height={62} />
          <path className="white" d={`M${x - 2} 40h20v5h-20z`} />
          <path className="roof" d={`M${x} 40L${x + 8} 24L${x + 16} 40z`} />
          <path className="window" d={`M${x + 4} 60v-6a3 3 0 0 1 6 0v6z`} />
        </>
      )}
    </Row>
    <path className="window" d="M190 106V92a6 6 0 0 1 12 0v14z" />
    <circle className="window" cx="196" cy="74" r="4.5" />
    <Tree x={136} y={122} />
    <Tree x={256} y={122} size={1.1} />
    <Tree x={274} y={130} size={0.9} />
    <Row from={-1440} to={1500} step={28}>
      {(x, index) => <House x={x} y={168} w={26} h={26 + ((index * 5) % 4) * 6} tone={['stone', 'pop', 'white', 'warm'][index % 4]} />}
    </Row>
    <g className="near">{wide(166, 8)}</g>
    <g className="water">{wide(172)}</g>
    <Ripples y={180} />
  </>
)

const marseille = (
  <>
    <path className="far" d={hills(140, 34, 190, 100)} />
    <path className="mid" d="M96 172L140 122Q168 92 200 92T256 122L310 172z" />
    <path className="stone" d="M150 116h104l8 14H142z" />
    <rect className="white" x="184" y="70" width="58" height="46" />
    <rect className="shade" x="226" y="70" width="16" height="46" />
    <Row from={74} to={110} step={9}>
      {(y) => <rect className="stripe" x={184} y={y} width={58} height={3.5} />}
    </Row>
    <path className="shade" d="M206 70a15 15 0 0 1 30 0z" />
    <rect className="white" x="168" y="42" width="22" height="74" />
    <rect className="shade" x="183" y="42" width="7" height="74" />
    <Row from={48} to={110} step={9}>
      {(y) => <rect className="stripe" x={168} y={y} width={22} height={3.5} />}
    </Row>
    <path className="window" d="M175 66V57a4 4 0 0 1 8 0v9z" />
    <rect className="white" x="172" y="30" width="14" height="13" />
    <path className="gold" d="M175 30Q174 18 179 12Q184 18 183 30z" />
    <circle className="gold" cx="179" cy="11" r="3" />
    <Row from={-1440} to={1500} step={30}>
      {(x, index) => <House x={x} y={170} w={27} h={18 + ((index * 5) % 4) * 5} tone={['warm', 'white', 'stone'][index % 3]} />}
    </Row>
    <g className="water">{wide(168)}</g>
    <Ripples y={180} />
    <Boat x={58} y={178} />
    <Boat x={108} y={188} sail="pop" />
    <Boat x={272} y={184} />
  </>
)

const toulouse = (
  <>
    <path className="far" d={hills(140, 18, 210, 0)} />
    <Row from={-1440} to={1500} step={34}>
      {(x, index) => <House x={x} y={150} w={32} h={24 + ((index * 5) % 4) * 7} tone={['stone', 'warm', 'shade'][index % 3]} />}
    </Row>
    <rect className="stone" x="196" y="84" width="60" height="66" />
    <rect className="shade" x="236" y="84" width="20" height="66" />
    <path className="copper" d="M192 85a34 38 0 0 1 68 0z" />
    <rect className="white" x="219" y="34" width="14" height="14" />
    <path className="copper" d="M217 35L226 20L235 35z" />
    <Row from={203} to={245} step={14}>
      {(x) => <path className="window" d={`M${x} 118v-14a3.5 3.5 0 0 1 7 0v14z`} />}
    </Row>
    <g className="water">{wide(150)}</g>
    <Ripples y={182} />
    <path
      className="stone"
      fillRule="evenodd"
      d={`M-1500 138H1600V178H-1500z${Array.from({ length: 52 }, (_, index) => `M${-1492 + index * 60} 180V172a23 23 0 0 1 46 0V180z`).join('')}`}
    />
    <g className="white">{wide(136, 4)}</g>
    <Row from={-1469} to={1500} step={60}>
      {(x) => <circle className="water" cx={x + 30 - 3} cy={152} r={5} />}
    </Row>
  </>
)

const bordeaux = (
  <>
    <path className="far" d={hills(134, 16, 200, 90)} />
    <Row from={-1450} to={1500} step={90}>
      {(x) => (
        <>
          <rect className="stone" x={x} y={106} width={90} height={48} />
          <path className="slate" d={`M${x} 107L${x + 5} 92H${x + 85}L${x + 90} 107z`} />
          <Row from={x + 7} to={x + 80} step={17}>
            {(at) => (
              <>
                <rect className="window" x={at} y={113} width={8} height={14} />
                <path className="window" d={`M${at - 1} 154v-14a5 5 0 0 1 10 0v14z`} />
                <rect className="white" x={at + 1} y={96} width={6} height={7} />
              </>
            )}
          </Row>
        </>
      )}
    </Row>
    <rect className="white" x="158" y="92" width="84" height="62" />
    <rect className="stone" x="214" y="92" width="28" height="62" />
    <path className="shade" d="M154 93L200 70L246 93z" />
    <path className="slate" d="M172 84L180 52H220L228 84L200 71z" />
    <circle className="white" cx="200" cy="82" r="6" />
    <path className="gold" d="M198 52h4V36h-4z" />
    <Row from={168} to={226} step={14.5}>
      {(x) => (
        <>
          <rect className="window" x={x} y={100} width={8} height={18} />
          <path className="window" d={`M${x - 1} 154v-18a5 5 0 0 1 10 0v18z`} />
        </>
      )}
    </Row>
    <g className="water">{wide(154)}</g>
    <g className="mirror">
      <path className="stone" d="M-1500 154H1600V178H-1500z" />
      <path className="white" d="M158 154H242V188H158z" />
      <path className="slate" d="M154 188L200 200L246 188z" />
    </g>
    <Ripples y={164} />
  </>
)

const nantes = (
  <>
    <path className="far" d={hills(150, 20, 160, 30)} />
    <path className="pop" d="M36 164L46 62H54L64 164H57L54 134H46L43 164zM22 58H124V66H22zM46 58L58 34L100 58H94L58 42L52 58z" />
    <path className="dark" d="M112 66h2v34h-2zM107 100h12v10h-12z" />
    <Row from={-1440} to={1500} step={64}>
      {(x) => <path className="mid" d={`M${x} 166v-28l20-12v12l20-12v12l24-12v40z`} />}
    </Row>
    <g className="near">{wide(164)}</g>
    <g className="elephant">
      <path className="stone" d="M152 100Q156 62 206 62T262 106L260 120H154z" />
      <path className="shade" d="M156 116h22v42q-11 6-22 0zM232 114h22v44q-11 6-22 0z" />
      <path className="stone" d="M176 116h22v44q-11 6-22 0zM212 116h22v44q-11 6-22 0z" />
      <path
        className="stone"
        d="M240 84Q244 54 270 56T296 88Q300 108 294 130Q292 146 304 146Q310 146 310 139H317Q317 155 303 155Q282 155 284 128Q284 112 276 112Q246 114 240 84z"
      />
      <path className="shade" d="M238 70Q256 58 264 74T254 112Q240 108 238 70z" />
      <path className="white" d="M284 108Q296 116 306 110Q298 124 282 118z" />
      <circle className="dark" cx="280" cy="78" r="3" />
      <path className="pop" d="M176 64L180 38H232L238 64Q206 56 176 64z" />
      <path className="gold" d="M172 38Q206 14 240 38z" />
      <path className="window" d="M186 44h10v12h-10zM202 43h10v12h-10zM218 44h10v12h-10z" />
      <path className="seam" d="M168 78q36-14 76 2M160 100h78M187 118v38M223 118v38" />
    </g>
    <path className="dark" d="M150 166h110v3h-110z" opacity=".25" />
  </>
)

const atoms: [number, number][] = [
  [200, 38],
  [164, 62],
  [236, 62],
  [200, 72],
  [200, 100],
  [164, 104],
  [236, 104],
  [200, 132],
]
const bruxelles = (
  <>
    <path className="far" d={hills(144, 26, 140, 60)} />
    <Row from={-1440} to={1500} step={30}>
      {(x, index) => (
        <g>
          <path className={['stone', 'warm', 'white', 'shade'][index % 4]} d={`M${x} 172V${132 - (index % 3) * 6}h4v-6h4v-6h4v-5h6v5h4v6h4v6h4V172z`} />
          <rect className="window" x={x + 7} y={140} width={5} height={8} />
          <rect className="window" x={x + 17} y={140} width={5} height={8} />
          <rect className="window" x={x + 7} y={154} width={5} height={8} />
          <rect className="window" x={x + 17} y={154} width={5} height={8} />
        </g>
      )}
    </Row>
    <path className="mid" d="M90 200Q140 150 200 150T320 200z" />
    <path className="tube" d="M200 38V160M164 62L200 38L236 62V104L200 132L164 104zM164 62L200 72L236 62M164 104L200 100L236 104M164 104L146 162M236 104L254 162" />
    {atoms.map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <circle className="steel" cx={x} cy={y} r="13" />
        <path className="steel-shade" d={`M${x + 4} ${y - 12.4}a13 13 0 1 1-15.5 19a15 15 0 0 0 15.5-19z`} />
        <circle className="white" cx={x - 4} cy={y - 5} r="3" />
      </g>
    ))}
    <path className="dark" d="M190 158h20v8h-20zM140 160h12v5h-12zM248 160h12v5h-12z" />
    <g className="near">{wide(170)}</g>
    <Tree x={104} y={176} tone="mid" />
    <Tree x={288} y={178} size={1.2} tone="mid" />
    <Tree x={36} y={182} size={1.3} tone="mid" />
  </>
)

export const Maple = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="dark" d="M-2 0h4v-16h-4z" />
    <circle className="pop" cx="-7" cy="-20" r="10" />
    <circle className="pop" cx="8" cy="-21" r="10" />
    <circle className="gold" cx="1" cy="-30" r="10" />
  </g>
)
const montreal = (
  <>
    <path className="far" d={hills(130, 36, 230, 150)} />
    <Row from={-1440} to={1500} step={150}>
      {(x) => (
        <>
          <path
            className="mid"
            d={`M${x} 160V104h20V160zM${x + 24} 160V84l9-8l9 8V160zM${x + 46} 160V112h22V160zM${x + 72} 160V94h16V160zM${x + 92} 160V120h24V160zM${x + 120} 160V102h18V160z`}
          />
          <Row from={x + 4} to={x + 130} step={12}>
            {(at, index) => <rect className="window" x={at} y={126 + (index % 3) * 9} width={4} height={5} />}
          </Row>
        </>
      )}
    </Row>
    <g className="near">{wide(158)}</g>
    <circle className="glass" cx="208" cy="108" r="54" />
    <path
      className="lattice"
      d="M208 54L176 74L160 104L172 142L208 162L244 142L256 104L240 74zM176 74H240M160 104H256M172 142H244M176 74L208 104L240 74M160 104L172 142L208 104L244 142L256 104M208 54V104M154 108L176 74M262 108L240 74M208 104V162M154 108L160 104M262 108L256 104"
    />
    <path className="near" d="M130 152Q208 142 290 152V170H130z" />
    <Maple x={130} y={168} size={1.15} />
    <Maple x={288} y={172} size={1.3} />
    <Maple x={48} y={176} size={1.4} />
    <Maple x={-120} y={172} size={1.2} />
    <Maple x={420} y={174} size={1.3} />
    <g className="water">{wide(182)}</g>
    <Ripples y={188} />
  </>
)

export const Pirogue = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="white" d="M-58-16Q-40 0 0 0T58-16Q48 12 0 12T-58-16z" />
    <path className="pop" d="M-54-10Q-38 5 0 5T54-10L51-4Q38 9 0 9T-51-4z" />
    <path className="copper" d="M-49-1Q-36 9 0 9T49-1Q36 13 0 13T-49-1z" />
    <circle className="dark" cx="-44" cy="-5" r="1.8" />
  </g>
)
const dakar = (
  <>
    <path className="far" d={hills(146, 22, 240, 0)} />
    <g className="water">{wide(140)}</g>
    <Ripples y={148} />
    <path className="near" d="M-1500 240V164Q0 156 160 160T1600 162V240z" />
    <path
      className="dark"
      d="M196 168Q202 140 198 112Q190 94 166 86L168 83Q188 88 199 98Q196 78 184 64L187 62Q202 76 207 94Q212 72 230 58L233 60Q220 78 217 98Q232 84 258 82L258 85Q234 92 224 112Q220 140 228 168z"
    />
    <g className="mid">
      <ellipse cx="162" cy="82" rx="22" ry="9" />
      <ellipse cx="184" cy="60" rx="20" ry="9" />
      <ellipse cx="232" cy="55" rx="22" ry="9" />
      <ellipse cx="262" cy="80" rx="22" ry="9" />
      <ellipse cx="208" cy="72" rx="16" ry="7" />
    </g>
    <Pirogue x={86} y={172} />
    <Pirogue x={286} y={184} size={0.8} />
    <Pirogue x={-170} y={176} size={1.1} />
  </>
)

const strasbourg = (
  <>
    <path className="far" d={hills(140, 34, 160, 120)} />
    <rect className="stone" x="168" y="74" width="62" height="92" />
    <rect className="shade" x="212" y="74" width="18" height="92" />
    <path className="stone" d="M172 74V52h24V74z" />
    <path className="shade" d="M188 74V52h8V74z" />
    <path className="stone" d="M174 52L184 4L194 52z" />
    <path className="shade" d="M184 4L194 52H187z" />
    <circle className="window" cx="199" cy="104" r="11" />
    <path className="seam" d="M199 93v22M188 104h22M191 96l16 16M207 96l-16 16M168 84h62M168 124h62" />
    <path className="window" d="M178 72V60a3 3 0 0 1 6 0v12zM174 118V98a3 3 0 0 1 6 0v20zM218 118V98a3 3 0 0 1 6 0v20zM190 166V142a9 9 0 0 1 18 0v24z" />
    <Row from={-1440} to={1500} step={42}>
      {(x, index) =>
        x > 150 && x < 200 ? null : (
          <g>
            <rect className="white" x={x} y={136} width={38} height={34} />
            <path className="roof" d={`M${x - 3} 137L${x + 19} ${104 - (index % 3) * 5}L${x + 41} 137z`} />
            <path className="beam" d={`M${x} 152h38M${x + 12} 136v34M${x + 26} 136v34M${x} 136l12 16M${x + 38} 136l-12 16`} />
            <rect className="window" x={x + 15} y={140} width={8} height={9} />
            <rect className="pop" x={x + 14} y={149} width={10} height={3} />
            <rect className="window" x={x + 15} y={156} width={8} height={14} />
          </g>
        )
      }
    </Row>
    <g className="near">{wide(168, 6)}</g>
    <g className="water">{wide(174)}</g>
    <Ripples y={182} />
  </>
)

const paris = (
  <>
    <path className="far" d={hills(146, 26, 130, 80)} />
    <Row from={-1440} to={1500} step={44}>
      {(x, index) => (
        <g>
          <rect className={index % 2 ? 'stone' : 'white'} x={x} y={128 + (index % 3) * 4} width={43} height={44} />
          <path className="slate" d={`M${x} ${129 + (index % 3) * 4}l4-11h35l4 11z`} />
          <Row from={x + 5} to={x + 34} step={10}>
            {(at) => (
              <>
                <rect className="window" x={at} y={136 + (index % 3) * 4} width={4} height={8} />
                <rect className="window" x={at} y={150 + (index % 3) * 4} width={4} height={8} />
              </>
            )}
          </Row>
        </g>
      )}
    </Row>
    <path
      className="iron"
      fillRule="evenodd"
      d="M199 8h3l2 34q3 34 12 62q8 30 30 64H155q22-34 30-64q9-28 12-62zM200 60l-6 32h14zM191 103l-8 23h36l-8-23zM175 168q2-26 26-28q24 2 26 28z"
    />
    <path className="iron" d="M184 92h34v7h-34zM174 128h54v8h-54zM196 40h9v5h-9z" />
    <g className="near">{wide(164, 10)}</g>
    <Row from={-1440} to={1500} step={56}>
      {(x) => <Tree x={x} y={168} size={0.8} tone="mid" />}
    </Row>
    <g className="water">{wide(173)}</g>
    <Ripples y={182} />
    <g transform="translate(96 184)">
      <g className="bob">
        <path className="white" d="M-36-2H42L34 8H-30z" />
        <path className="glass" d="M-24-13Q4-17 30-13V-2H-24z" />
        <path className="pop" d="M-36-2H42L40 1H-34z" />
      </g>
    </g>
  </>
)

/** Je Mission ein Bild. Boden und Himmelsrichtung stimmen überein, das Licht kommt von links. */
export const landmarks: Record<string, ReactNode> = {
  'm-1': neuchatel,
  'm-2': geneve,
  'm-3': lyon,
  'm-4': marseille,
  'm-5': toulouse,
  'm-6': bordeaux,
  'm-7': nantes,
  'm-8': bruxelles,
  'm-9': montreal,
  'm-10': dakar,
  'm-11': strasbourg,
  'm-12': paris,
}
