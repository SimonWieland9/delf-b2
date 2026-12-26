import type { ReactNode } from 'react'
import type { CastId, JobId, PlaceId } from '../content/life/types'
import { eyeColors, hairColors, skins, type Look } from '../lib/avatar'
import { hills, Row, wide } from './shapes'

/** Orte und Personen der Alltagssituationen. «innen» blendet Himmel, Sonne und Wolken aus, siehe scenes.css. */

export const Floor = ({ y = 158 }: { y?: number }) => (
  <>
    <g className="floor">{wide(y)}</g>
    <g className="skirting">{wide(y - 4, 4)}</g>
  </>
)

export const Window = ({ x, y, w = 58, h = 56 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect className="white" x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx="3" />
    <rect className="outside" x={x} y={y} width={w} height={h} />
    <path className="mid" d={`M${x} ${y + h}V${y + h * 0.72}Q${x + w * 0.3} ${y + h * 0.5} ${x + w * 0.55} ${y + h * 0.7}T${x + w} ${y + h * 0.66}V${y + h}z`} />
    <path className="white" d={`M${x + w / 2 - 1.5} ${y}h3v${h}h-3zM${x} ${y + h * 0.45}h${w}v3h-${w}z`} />
  </g>
)

export const Plant = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="mid" d="M0-14Q-20-22-20-42Q-4-38 0-18Q2-46 16-52Q20-32 4-16Q18-26 26-20Q20-8 0-12z" />
    <path className="roof" d="M-11-14H12L9 6H-8z" />
  </g>
)

export const Frame = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="warm" width={w} height={h} rx="2" />
    <rect className="white" x="3" y="3" width={w - 6} height={h - 6} />
    {children}
  </g>
)

export const Lamp = ({ x, y = 34 }: { x: number; y?: number }) => (
  <g>
    <path className="dark" d={`M${x - 0.8}-900h1.6V${y - 8}h-1.6z`} />
    <path className="gold" d={`M${x - 14} ${y + 6}Q${x - 12} ${y - 9} ${x} ${y - 9}T${x + 14} ${y + 6}z`} />
    <ellipse className="glass" cx={x} cy={y + 7} rx="10" ry="3" />
  </g>
)

export const Books = ({ x, y, count = 7 }: { x: number; y: number; count?: number }) => (
  <>
    {Array.from({ length: count }, (_, index) => {
      const height = 13 + ((index * 5) % 7)
      return <rect key={index} className={['pop', 'copper', 'gold', 'slate', 'white'][index % 5]} x={x + index * 6} y={y - height} width="5" height={height} />
    })}
  </>
)

export const Bush = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <path className="near" transform={`translate(${x} ${y}) scale(${size})`} d="M-30 0Q-34-16-18-18Q-12-32 2-26Q18-32 22-16Q36-14 30 0z" />
)

export const BigTree = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="iron" d="M-5 0Q-3-24-4-42H5Q4-20 7 0z" />
    <path className="mid" d="M-32-50Q-40-72-20-78Q-14-100 8-94Q30-98 32-76Q46-62 30-48Q12-34 0-42Q-20-34-32-50z" />
    <path className="near" opacity="0.5" d="M4-44Q24-46 32-76Q46-62 30-48Q14-36 4-44z" />
  </g>
)

/** Ladenregal mit Waren */
const Shelf = ({ x, y, w = 74 }: { x: number; y: number; w?: number }) => (
  <g>
    <rect className="stone" x={x} y={y} width={w} height={4} />
    <Row from={x + 4} to={x + w - 12} step={12}>
      {(at, index) =>
        index % 3 === 1 ? <circle className="pop" cx={at + 4} cy={y - 5} r="5" /> : <rect className={index % 3 ? 'copper' : 'gold'} x={at} y={y - 13} width="8" height="13" rx="1.5" />
      }
    </Row>
  </g>
)

const Front = ({ x, w, h, tone, roof }: { x: number; w: number; h: number; tone: string; roof: string }) => (
  <g>
    <rect className={tone} x={x} y={150 - h} width={w} height={h} />
    <path className={roof} d={`M${x - 3} ${151 - h}L${x + 6} ${138 - h}H${x + w - 6}L${x + w + 3} ${151 - h}z`} />
    <Row from={x + 9} to={x + w - 18} step={19}>
      {(at) => (
        <Row from={160 - h} to={104} step={26}>
          {(top) => <rect className="window" x={at} y={top} width="10" height="14" rx="1" />}
        </Row>
      )}
    </Row>
    <rect className="glass" x={x + 7} y="122" width={w - 14} height="28" />
  </g>
)

export const places: Record<PlaceId, ReactNode> = {
  parc: (
    <>
      <path className="far" d={hills(130, 34, 140, 70)} />
      <path className="mid" d={hills(152, 20, 170, 10)} />
      <BigTree x={44} y={160} size={1.15} />
      <BigTree x={284} y={156} size={0.95} />
      <BigTree x={-90} y={160} />
      <BigTree x={410} y={160} size={1.2} />
      <g className="near">{wide(156)}</g>
      <path className="stone" d="M-1500 186Q0 164 160 180T1600 176V194Q400 184 160 196T-1500 204z" />
      <g>
        <path className="iron" d="M210 138h44v4h-44zM210 146h44v4h-44zM214 128h36v3h-36zM214 134h36v3h-36z" />
        <path className="dark" d="M215 128h3v34h-3zM246 128h3v34h-3z" />
      </g>
      <Bush x={106} y={160} size={0.7} />
      <Bush x={-20} y={162} />
    </>
  ),
  veto: (
    <>
      <Floor />
      <Window x={26} y={48} />
      <Frame x={112} y={40} w={42} h={52}>
        <path className="slate" transform="translate(21 28) scale(0.42)" d="M0-4q7 0 11 9.500t-3.500 11q-3.500.5-7.500-1q-4 1.500-7.500 1q-7.500-1.500-3.500-11T0-4zM-15-12a5 6 0 1 0 .1 0zM-5-22a5 7 0 1 0 .1 0zM6-22a5 7 0 1 0 .1 0zM16-12a5 6 0 1 0 .1 0z" />
      </Frame>
      <g>
        <rect className="white" x="216" y="44" width="80" height="44" rx="3" />
        <path className="pop" d="M250 54h12v8h8v11h-8v8h-12v-8h-8V62h8z" />
      </g>
      <g>
        <rect className="steel" x="212" y="122" width="104" height="8" rx="3" />
        <path className="steel-shade" d="M222 130h8v32h-8zM298 130h8v32h-8z" />
        <rect className="copper" x="280" y="106" width="10" height="16" rx="2" />
        <rect className="white" x="294" y="111" width="14" height="11" rx="2" />
      </g>
      <Plant x={18} y={152} />
      <Lamp x={186} />
    </>
  ),
  rue: (
    <>
      <path className="far" d={hills(120, 24, 150, 0)} />
      <Row from={-900} to={1100} step={250}>
        {(x) => (
          <g>
            <Front x={x} w={66} h={92} tone="stone" roof="roof" />
            <Front x={x + 70} w={54} h={74} tone="white" roof="slate" />
            <Front x={x + 128} w={72} h={104} tone="warm" roof="roof" />
            <Front x={x + 204} w={42} h={82} tone="white" roof="slate" />
          </g>
        )}
      </Row>
      <g className="stone">{wide(150, 14)}</g>
      <g className="slate">{wide(164)}</g>
      <Row from={-1400} to={1500} step={48}>
        {(x) => <rect className="white" opacity="0.6" x={x} y="184" width="24" height="3" />}
      </Row>
    </>
  ),
  magasin: (
    <>
      <Floor />
      <Row from={-600} to={840} step={240}>
        {(x) => (
          <>
            <Shelf x={x + 8} y={66} />
            <Shelf x={x + 8} y={96} />
            <Shelf x={x + 8} y={126} />
          </>
        )}
      </Row>
      <path className="pop" d="M112 34h96v22H112z" />
      <path className="white" d="M120 42h50v3h-50zM120 48h34v3h-34zM184 40h14v10h-14z" />
      <g>
        <rect className="iron" x="222" y="118" width="120" height="50" rx="4" />
        <rect className="stone" x="216" y="112" width="132" height="9" rx="3" />
        <rect className="slate" x="286" y="90" width="26" height="18" rx="2" />
        <path className="dark" d="M296 108h6v5h-6z" />
      </g>
      <Lamp x={60} y={24} />
      <Lamp x={262} y={24} />
    </>
  ),
  marche: (
    <>
      <path className="far" d={hills(126, 26, 150, 30)} />
      <g className="stone">{wide(154)}</g>
      <Row from={-680} to={960} step={164}>
        {(x, index) => (
          <g>
            <path className="iron" d={`M${x + 6} 74h4v90h-4zM${x + 118} 74h4v90h-4z`} />
            <Row from={x} to={x + 112} step={16}>
              {(at, stripe) => <path className={stripe % 2 ? 'white' : index % 2 ? 'copper' : 'pop'} d={`M${at} 58h16v20q-8 9-16 0z`} />}
            </Row>
            <rect className="warm" x={x + 2} y="124" width="124" height="34" />
            <Row from={x + 12} to={x + 116} step={13}>
              {(at, fruit) => <circle className={['pop', 'gold', 'mid'][(Math.floor(fruit / 3) + index) % 3]} cx={at} cy={122 - (fruit % 2) * 4} r="6.5" />}
            </Row>
          </g>
        )}
      </Row>
    </>
  ),
  maison: (
    <>
      <Floor />
      <Window x={34} y={40} w={64} h={60} />
      <Frame x={128} y={42} w={34} h={42}>
        <path className="pop" d="M12 26a5 5 0 1 0 .1 0zM22 28a5 5 0 1 0 .1 0z" />
        <path className="mid" d="M12 26Q12 14 21 10Q21 18 22 28L20.500 27Q19 19 19.500 14Q14 18 13.500 26z" />
      </Frame>
      <g>
        <rect className="iron" x="206" y="40" width="92" height="120" rx="3" />
        <path className="shade" d="M212 46h80v28h-80zM212 80h80v28h-80zM212 114h80v40h-80z" />
        <Books x={216} y={74} count={9} />
        <Books x={238} y={108} count={8} />
        <Plant x={226} y={102} size={0.42} />
      </g>
      <Plant x={16} y={154} size={1.1} />
      <Lamp x={174} y={22} />
      <ellipse className="pop" opacity="0.35" cx="160" cy="184" rx="130" ry="13" />
    </>
  ),
  train: (
    <>
      <g className="floor">{wide(166)}</g>
      <Row from={-900} to={1000} step={190}>
        {(x) => (
          <g>
            <rect className="white" x={x - 4} y="34" width="138" height="76" rx="14" />
            <rect className="outside" x={x} y="38" width="130" height="68" rx="11" />
            <path className="far" d={`M${x} 92Q${x + 40} 56 ${x + 74} 78T${x + 130} 70V95q0 11-11 11H${x + 11}q-11 0-11-11z`} />
            <path className="mid" d={`M${x} 95Q${x + 60} 80 ${x + 130} 94v1q0 11-11 11H${x + 11}q-11 0-11-11z`} />
          </g>
        )}
      </Row>
      <Row from={-880} to={1020} step={95}>
        {(x) => (
          <g>
            <path className="pop" d={`M${x} 122q0-12 11-12h26q11 0 11 12v26H${x}z`} />
            <rect className="slate" x={x - 3} y="144" width="54" height="13" rx="5" />
            <rect className="white" x={x + 10} y="110" width="28" height="11" rx="4" />
            <path className="dark" d={`M${x + 6} 157h5v10h-5zM${x + 37} 157h5v10h-5z`} />
          </g>
        )}
      </Row>
      <g className="steel">{wide(20, 5)}</g>
    </>
  ),
  ecole: (
    <>
      <Floor />
      <g>
        <rect className="iron" x="90" y="34" width="140" height="70" rx="3" />
        <rect className="board" x="95" y="39" width="130" height="60" />
        <path className="chalk" d="M106 54q8-8 14 0t14 0M106 68h42M106 78h30M172 58l14 22h-28zM202 60a9 9 0 1 0 .1 0" />
        <rect className="stone" x="104" y="102" width="112" height="4" />
      </g>
      <Window x={8} y={42} w={50} />
      <Window x={262} y={42} w={50} />
      <Row from={-560} to={-60} step={90}>
        {(x) => <Window x={x} y={42} w={50} />}
      </Row>
      <Row from={360} to={860} step={90}>
        {(x) => <Window x={x} y={42} w={50} />}
      </Row>
      <g>
        <rect className="warm" x="242" y="124" width="82" height="7" rx="2" />
        <path className="iron" d="M250 131h6v32h-6zM308 131h6v32h-6z" />
        <Books x={256} y={124} count={5} />
        <circle className="pop" cx="306" cy="118" r="6" />
      </g>
    </>
  ),
  hopital: (
    <>
      <Floor />
      <Window x={36} y={40} w={62} h={58} />
      <g>
        <rect className="white" x="132" y="38" width="46" height="34" rx="3" />
        <path className="pop" d="M151 45h8v6h6v8h-6v6h-8v-6h-6v-8h6z" />
      </g>
      <g>
        <path className="steel-shade" d="M206 96h6v70h-6zM326 112h6v54h-6z" />
        <rect className="white" x="210" y="126" width="118" height="22" rx="6" />
        <path className="copper" d="M250 122h72q8 0 8 10v16h-80z" />
        <rect className="steel" x="212" y="112" width="36" height="16" rx="8" />
        <path className="steel-shade" d="M298 34h3v66h-3zM290 34h20v3h-20z" />
        <path className="glass" d="M304 38h12v22q-6 8-12 0z" />
      </g>
      <Plant x={18} y={154} size={0.9} />
    </>
  ),
  bureau: (
    <>
      <Floor />
      <Window x={20} y={36} w={92} h={66} />
      <g>
        <rect className="iron" x="214" y="38" width="86" height="60" rx="3" />
        <path className="shade" d="M219 43h76v22h-76zM219 71h76v22h-76z" />
        <Books x={224} y={65} count={10} />
        <Books x={222} y={93} count={6} />
        <circle className="gold" cx="280" cy="84" r="8" />
      </g>
      <g>
        <rect className="warm" x="204" y="122" width="128" height="7" rx="2" />
        <path className="iron" d="M212 129h6v34h-6zM318 129h6v34h-6z" />
        <rect className="slate" x="252" y="100" width="34" height="21" rx="2" />
        <path className="dark" d="M262 120h14v3h-14z" />
        <rect className="pop" x="304" y="112" width="9" height="10" rx="2" />
      </g>
      <g>
        <circle className="white" cx="160" cy="52" r="15" />
        <path className="dark" d="M159 42h2v11h-2zM160 51h9v2h-9z" />
      </g>
      <Plant x={14} y={154} />
    </>
  ),
  hotel: (
    <>
      <Floor />
      <g>
        <rect className="iron" x="192" y="36" width="120" height="50" rx="3" />
        <Row from={200} to={300} step={14.5}>
          {(x) => (
            <>
              <path className="gold" d={`M${x} 46h3v10h-3zM${x - 1.5} 43h6v5h-6z`} />
              <path className="gold" d={`M${x} 66h3v10h-3zM${x - 1.5} 63h6v5h-6z`} />
            </>
          )}
        </Row>
      </g>
      <g>
        <rect className="roof" x="188" y="112" width="150" height="56" />
        <rect className="stone" x="182" y="104" width="162" height="10" rx="3" />
        <path className="gold" d="M212 104q0-9 9-9t9 9zM219.500 91h3v5h-3zM196 124h134v2H196zM196 154h134v2H196z" />
        <rect className="slate" x="286" y="84" width="26" height="18" rx="2" />
      </g>
      <Window x={34} y={38} w={64} h={62} />
      <Plant x={18} y={154} size={1.15} />
      <Lamp x={146} y={36} />
      <path className="pop" opacity="0.45" d="M60 172h200l30 40H30z" />
    </>
  ),
  resto: (
    <>
      <Floor />
      <Window x={22} y={38} w={64} h={58} />
      <Window x={234} y={38} w={64} h={58} />
      <g>
        <rect className="slate" x="124" y="40" width="70" height="48" rx="3" />
        <path className="chalk" d="M136 52h46M136 61h34M136 70h40M136 79h24" />
      </g>
      <Row from={-560} to={820} step={230}>
        {(x) => (
          <g>
            <path className="white" d={`M${x + 252} 122h84l8 30h-100z`} />
            <path className="dark" d={`M${x + 290} 150h8v18h-8z`} />
            <path className="glass" d={`M${x + 270} 106h10l-2 9h-6zM${x + 274} 115h2v7h-2z`} />
            <path className="pop" d={`M${x + 300} 108a5 5 0 1 0 .1 0zM${x + 308} 109a5 5 0 1 0 .1 0z`} />
          </g>
        )}
      </Row>
      <Lamp x={108} y={30} />
      <Lamp x={212} y={30} />
    </>
  ),
  reunion: (
    <>
      <Floor />
      <Window x={16} y={36} w={70} h={66} />
      <g>
        <rect className="iron" x="112" y="32" width="104" height="66" rx="3" />
        <rect className="white" x="116" y="36" width="96" height="58" />
        <path className="stone" d="M124 84h80v2h-80zM124 70h80v1h-80zM124 56h80v1h-80z" />
        <path className="mid" d="M130 50h10v34h-10z" />
        <path className="gold" d="M148 56h10v28h-10z" />
        <path className="copper" d="M166 63h10v21h-10z" />
        <path className="pop" d="M184 71h10v13h-10z" />
      </g>
      <Plant x={330} y={154} size={1.1} />
      <Row from={226} to={330} step={36}>
        {(x) => (
          <g>
            <rect className="slate" x={x} y="106" width="24" height="32" rx="6" />
            <path className="dark" d={`M${x + 10} 138h4v24h-4z`} />
          </g>
        )}
      </Row>
      <g>
        <rect className="warm" x="206" y="126" width="140" height="8" rx="3" />
        <path className="iron" d="M218 134h7v32h-7zM326 134h7v32h-7z" />
        <path className="white" d="M232 123h20v3h-20zM292 123h20v3h-20z" />
        <rect className="pop" x="266" y="115" width="9" height="11" rx="2" />
      </g>
      <Lamp x={252} y={30} />
    </>
  ),
  etude: (
    <>
      <Floor />
      <g>
        <rect className="iron" x="16" y="34" width="84" height="126" rx="3" />
        <path className="shade" d="M22 40h72v32h-72zM22 78h72v32h-72zM22 116h72v38h-72z" />
        <Books x={26} y={72} count={10} />
        <Books x={26} y={110} count={8} />
        <Books x={38} y={154} count={9} />
      </g>
      <Window x={128} y={38} w={62} h={60} />
      <Frame x={226} y={40} w={56} h={42}>
        <path className="slate" d="M12 11h32v2H12zM12 17h32v2H12zM12 23h22v2H12z" />
        <circle className="pop" cx="42" cy="31" r="4" />
      </Frame>
      <g>
        <rect className="warm" x="208" y="124" width="132" height="7" rx="2" />
        <path className="iron" d="M216 131h7v33h-7zM325 131h7v33h-7z" />
        <path className="gold" d="M300 88h3v32h-3zM291 120h21v4h-21zM282 91h39v2.500h-39zM275 107h17q-2 7-8.500 7t-8.500-7zM311 107h17q-2 7-8.500 7t-8.500-7z" />
        <path className="dark" d="M283 93l-7 14h1.500l6-12 6 12h1.500l-7-14zM319 93l-7 14h1.500l6-12 6 12h1.500l-7-14z" />
        <path className="white" d="M222 118h26v6h-26zM225 114h22v4h-22z" />
      </g>
      <Lamp x={206} y={24} />
    </>
  ),
}

/** Stimmung je Ort. Innenräume haben eigene Wandfarben. */
export const placeMoods: Record<PlaceId, string> = {
  parc: 'lac',
  rue: 'rose',
  marche: 'aube',
  veto: 'innen minze',
  magasin: 'innen puder',
  maison: 'innen honig',
  train: 'innen nebel',
  ecole: 'innen honig',
  hopital: 'innen nebel',
  bureau: 'innen puder',
  hotel: 'innen minze',
  resto: 'innen honig',
  reunion: 'innen nebel',
  etude: 'innen honig',
}

const look = (change: Partial<Look>): Look => ({ skin: skins[1], hair: 'kurz', hairColor: hairColors[1], eyes: eyeColors[0], figure: 'mittel', wear: {}, ...change })

/** Wer ihr gegenübersteht. Getragen werden Kleider aus der Boutique. */
export const cast: Record<CastId, Look> = {
  dame: look({ skin: skins[4], hair: 'locken', hairColor: hairColors[0], figure: 'kraeftig', wear: { oben: 'pull-bordeaux', unten: 'jean', schuhe: 'baskets' } }),
  jeune: look({ body: 'mann', skin: skins[3], hair: 'raspel', hairColor: hairColors[0], figure: 'schmal', wear: { oben: 'tshirt-noir', unten: 'jean', schuhe: 'baskets-noires' } }),
  homme: look({ body: 'mann', beard: 'stoppeln', skin: skins[2], hair: 'scheitel', hairColor: hairColors[2], eyes: eyeColors[1], wear: { oben: 'carreaux', unten: 'velours', schuhe: 'randonnee' } }),
  monsieur: look({ body: 'mann', beard: 'schnauz', skin: skins[0], hair: 'kurz', hairColor: hairColors[9], eyes: eyeColors[3], figure: 'kraeftig', wear: { oben: 'manches', jacke: 'gilet', unten: 'velours', gesicht: 'lunettes', kopf: 'casquette' } }),
  medecin: look({ skin: skins[1], hair: 'dutt', hairColor: hairColors[3], eyes: eyeColors[2], wear: { oben: 'chemisier-soie', jacke: 'veste-chef', unten: 'jean', schuhe: 'baskets', gesicht: 'lunettes' } }),
  chic: look({ skin: skins[0], hair: 'bob', hairColor: hairColors[4], eyes: eyeColors[4], figure: 'schmal', wear: { oben: 'chemisier-soie', jacke: 'tweed', unten: 'jupe-plissee', schuhe: 'ballerines' } }),
  ado: look({ skin: skins[5], hair: 'zoepfe', hairColor: hairColors[0], figure: 'schmal', wear: { oben: 'sweat', unten: 'legging', schuhe: 'baskets' } }),
  sportif: look({ skin: skins[3], hair: 'zopf', hairColor: hairColors[1], wear: { oben: 'debardeur', unten: 'legging', schuhe: 'baskets-noires' } }),
  cadre: look({ skin: skins[2], hair: 'wellen', hairColor: hairColors[3], eyes: eyeColors[1], wear: { oben: 'chemisier-soie', jacke: 'tweed', unten: 'jean', schuhe: 'ballerines' } }),
  avocate: look({ skin: skins[4], hair: 'dutt', hairColor: hairColors[0], wear: { oben: 'chemisier-soie', jacke: 'gilet', unten: 'jean', schuhe: 'ballerines', gesicht: 'lunettes' } }),
}

/** Wer in der Berufsauswahl auf der Karte steht: immer eine Frau und ein Mann */
export const workers: Record<JobId, [woman: Look, man: Look]> = {
  enseignante: [cast.dame, look({ body: 'mann', beard: 'vollbart', skin: skins[1], hair: 'scheitel', hairColor: hairColors[2], eyes: eyeColors[2], wear: { oben: 'carreaux', gesicht: 'lunettes' } })],
  vendeuse: [cast.chic, look({ body: 'mann', skin: skins[5], hair: 'kurzlocken', hairColor: hairColors[0], wear: { oben: 'pull-bordeaux' } })],
  infirmiere: [cast.medecin, look({ body: 'mann', beard: 'stoppeln', skin: skins[3], hair: 'undercut', hairColor: hairColors[0], eyes: eyeColors[1], wear: { oben: 'tshirt', jacke: 'veste-chef' } })],
  journaliste: [cast.sportif, look({ body: 'mann', skin: skins[0], hair: 'strubbel', hairColor: hairColors[6], eyes: eyeColors[3], freckles: true, wear: { oben: 'tshirt-noir' } })],
  hotel: [cast.ado, look({ body: 'mann', beard: 'schnauz', skin: skins[2], hair: 'tolle', hairColor: hairColors[1], wear: { oben: 'manches', jacke: 'gilet' } })],
  manager: [cast.cadre, look({ body: 'mann', beard: 'kinnbart', skin: skins[6], hair: 'raspel', hairColor: hairColors[0], wear: { oben: 'manches', jacke: 'blazer' } })],
  juriste: [cast.avocate, look({ body: 'mann', skin: skins[1], hair: 'kurz', hairColor: hairColors[9], eyes: eyeColors[4], wear: { oben: 'manches', jacke: 'gilet', gesicht: 'lunettes' } })],
}
