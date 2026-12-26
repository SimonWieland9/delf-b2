import type { ReactNode } from 'react'
import type { SightId } from '../content/outings/types'
import { Boat, House, Maple, Pirogue, Ripples, Tree } from './landmarks'
import { BigTree, Books, Bush, Floor, Lamp } from './places'
import { hills, Row, wide } from './shapes'

/** Sehenswürdigkeiten der Ausflüge. Die Marken in den Inhalten zeigen auf Stellen in diesen Bildern (320 × 200). */

const peaks = 'M-1500 170V118L-1200 84L-900 120L-640 76L-380 122L-200 82L-60 116L20 78L62 104L104 66L150 108L196 74L236 104L286 70L340 112L520 80L760 122L1000 78L1300 120L1600 90V170z'

/** Mechanische Figur auf einem Sockel */
const Doll = ({ x, coat, children }: { x: number; coat: string; children?: ReactNode }) => (
  <g transform={`translate(${x} 0)`}>
    <path className="iron" d="M-26 124h52v8h-52zM-20 132h40v30h-40z" />
    <path className={coat} d="M-13 124Q-14 92 0 90T13 124z" />
    <path className="white" d="M-5 90h10l-5 9z" />
    <circle cx="0" cy="78" r="11" fill="#f3c9a5" />
    <path className="gold" d="M-12 79Q-14 63 0 64T12 79Q8 70 0 71T-12 79z" />
    <circle className="dark" cx="-4" cy="79" r="1.3" />
    <circle className="dark" cx="4" cy="79" r="1.3" />
    {children}
  </g>
)

/** Steinerne Figur im langen Mantel */
const Reformer = ({ x }: { x: number }) => (
  <g>
    <path className="white" d={`M${x - 8} 138Q${x - 10} 94 ${x} 90T${x + 8} 138z`} />
    <path className="shade" d={`M${x + 1} 91Q${x + 10} 96 ${x + 8} 138H${x + 1}z`} />
    <circle className="white" cx={x} cy="83" r="6" />
    <path className="shade" d={`M${x - 6} 81Q${x} 72 ${x + 6} 81zM${x - 3} 88h6l-3 9z`} />
  </g>
)

const Pawn = ({ x, y, tone, king }: { x: number; y: number; tone: string; king?: boolean }) => (
  <g className={tone} transform={`translate(${x} ${y})`}>
    <path d="M-8 0Q-3-8-3-18h6Q3-8 8 0z" />
    <circle cy="-22" r="5.5" />
    {king && <path d="M-6-25L-8-36l5 4l3-7l3 7l5-4l-2 11z" />}
  </g>
)

const Barge = ({ x, y, tone }: { x: number; y: number; tone: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="bob">
      <path className="dark" d="M-66-6H66Q64 10 54 12H-54Q-64 10-66-6z" />
      <path className={tone} d="M-66-6H66L65 0H-65z" />
      <path className={tone} d="M-46-26H44V-6H-46z" />
      <path className="white" d="M-49-30H47v5H-49z" />
      <Row from={-38} to={34} step={16}>
        {(at) => <rect className="window" x={at} y={-20} width={9} height={8} rx="1.5" />}
      </Row>
    </g>
  </g>
)

const Fish = ({ x, y, tone }: { x: number; y: number; tone: string }) => <path className={tone} transform={`translate(${x} ${y})`} d="M0 0Q8-6 17 0l6-4v8l-6-4Q8 6 0 0z" />

const Candle = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="glass" d="M-3-7h6v7h-6z" />
    <path className="gold flicker" d="M0-13Q3-9 0-6Q-3-9 0-13z" />
  </g>
)

const Stork = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="pop" d="M-2 0h1.500v20h-1.500zM4 0h1.500v20h-1.500zM17-27L36-22L17-23z" />
    <ellipse className="white" cx="0" cy="-4" rx="15" ry="8" />
    <path className="white" d="M7-6Q12-14 11-24Q12-31 18-28T16-20Q16-8 11-2z" />
    <path className="dark" d="M-20 1Q-10-9 2-4Q-6 4-20 1z" />
    <circle className="dark" cx="15" cy="-26" r="1.2" />
  </g>
)

const Waffle = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="gold" width="30" height="18" rx="2.5" />
    <path className="seam" d="M7.5 1v16M15 1v16M22.5 1v16M1 6h28M1 12h28" />
    <path className="white" d="M5 0Q7-7 12-4Q16-10 20-4Q26-5 25 1z" />
  </g>
)

const Bagel = ({ x, y }: { x: number; y: number }) => (
  <g>
    <ellipse cx={x} cy={y} rx="9" ry="6" className="warm" />
    <ellipse cx={x} cy={y - 0.5} rx="3" ry="1.8" className="iron" />
    <path className="white" d={`M${x - 6} ${y - 2}h1.500v1h-1.500zM${x + 4} ${y - 3}h1.500v1h-1.500zM${x - 1} ${y + 3}h1.500v1h-1.500zM${x + 5} ${y + 1}h1.500v1h-1.500z`} />
  </g>
)

export const sights: Record<SightId, ReactNode> = {
  chaumont: (
    <>
      <path className="far" d={peaks} />
      <path className="white" d="M104 66L118 78L108 84L98 80L90 78zM196 74L209 85L199 90L186 85zM286 70L298 82L286 86L276 81zM20 78L32 86L22 90L11 86z" />
      <path className="mid" d={hills(132, 14, 170, 20)} />
      <ellipse className="water" cx="104" cy="134" rx="70" ry="7" />
      <ellipse className="water" cx="196" cy="128" rx="24" ry="4" />
      <ellipse className="water" cx="8" cy="128" rx="22" ry="4" />
      <path className="near" d={hills(172, 24, 140, 230)} />
      <Row from={-1400} to={1500} step={37}>
        {(x, index) => (x > 205 && x < 262 ? null : <path className="near" d={`M${x} ${172 - (index % 3) * 4}l10-34l10 34z`} />)}
      </Row>
      <path className="white" d="M228 40h10v122h-10z" />
      <path className="shade" d="M234 40h4v122h-4z" />
      <path className="beam" d="M219 158L247 142L219 126L247 110L219 94L247 78L219 62L247 48" />
      <path className="stone" d="M212 38h42v8h-42z" />
      <path className="roof" d="M210 24h46l-6-7h-34z" />
      <path className="dark" d="M214 24h2v15h-2zM250 24h2v15h-2zM232 24h2v15h-2z" />
      <g transform="translate(292 158) rotate(-14)">
        <rect className="pop" x="-24" y="-24" width="48" height="24" rx="4" />
        <path className="window" d="M-19-19h10v9h-10zM-5-19h10v9h-10zM9-19h10v9h-10z" />
        <path className="dark" d="M-34 0h68v3h-68z" />
      </g>
    </>
  ),
  automates: (
    <>
      <Floor />
      <path className="copper" opacity=".5" d="M20 20h280v96h-280z" />
      <path className="gold" d="M16 16h288v5h-288zM16 114h288v5h-288z" />
      <Lamp x={74} y={34} />
      <Lamp x={246} y={34} />
      <Doll x={70} coat="pop">
        <path className="iron" d="M-34 112h36v12h-36z" />
        <path className="white" d="M-30 108h18v4h-18z" />
        <path className="white" d="M-17 109L-10 88Q-4 92-14 110z" />
      </Doll>
      <Doll x={160} coat="copper">
        <path className="white" d="M8 104h22v18h-22z" />
        <path className="seam" d="M13 116q5-10 12-4" />
      </Doll>
      <Doll x={250} coat="warm">
        <path className="iron" d="M14 96h26v28h-26z" />
        <path className="gold" d="M17 70h3v26h-3zM22 62h3v34h-3zM27 66h3v30h-3zM32 74h3v22h-3z" />
        <path className="white" d="M8 110h14v4H8z" />
      </Doll>
    </>
  ),
  latenium: (
    <>
      <path className="far" d={hills(128, 34, 180, 60)} />
      <g className="water">{wide(138)}</g>
      <Ripples y={150} />
      <Row from={112} to={260} step={74}>
        {(x) => (
          <>
            <path className="iron" d={`M${x + 4} 118h4v42h-4zM${x + 22} 118h4v42h-4zM${x + 40} 118h4v42h-4zM${x + 58} 118h4v42h-4z`} />
            <path className="iron" d={`M${x - 3} 114h72v5h-72z`} />
            <path className="warm" d={`M${x + 6} 84h54v30h-54z`} />
            <path className="beam" d={`M${x + 6} 94h54M${x + 6} 104h54`} />
            <path className="window" d={`M${x + 27} 94h12v20h-12z`} />
            <path className="gold" d={`M${x - 6} 88L${x + 33} 48L${x + 72} 88z`} />
            <path className="seam" d={`M${x + 14} 82l19-26l19 26M${x + 28} 84l5-20l5 20`} />
          </>
        )}
      </Row>
      <g transform="translate(66 164)">
        <path className="iron" d="M-40-8H40Q34 4 20 4H-24Q-36 4-40-8z" />
      </g>
      <path className="near" d="M-1500 240V186Q0 178 320 188T1600 184V240z" />
      <Row from={8} to={300} step={58}>
        {(x) => <path className="mid" d={`M${x} 190q-2-20-6-28q8 8 9 28zM${x + 6} 190q0-24 5-36q2 18-1 36z`} />}
      </Row>
    </>
  ),
  bastions: (
    <>
      <path className="far" d={hills(120, 26, 150, 60)} />
      <BigTree x={18} y={146} size={1.1} />
      <BigTree x={312} y={146} size={1.15} />
      <path className="stone" d="M52 66h226v78h-226z" />
      <path className="shade" d="M52 66h226v5h-226zM52 136h226v8h-226z" />
      <path className="seam" d="M52 88h226M52 112h226" />
      <Reformer x={138} />
      <Reformer x={160} />
      <Reformer x={182} />
      <Reformer x={204} />
      <path className="shade" d="M124 138h94v6h-94z" />
      <g className="near">{wide(144)}</g>
      <path className="white" d="M150 158h122l34 36H124z" />
      <path className="dark" d="M150 158h20l-5 9h-21zM191 158h20l-1 9h-22zM231 158h20l6 9h-23zM165 167h23l-2 12h-25zM210 167h24l3 12h-26zM257 167h23l10 12h-26zM136 179h25l-7 15h-30zM186 179h25l-1 15h-29zM237 179h27l6 15h-29z" />
      <Pawn x={176} y={176} tone="dark" king />
      <Pawn x={210} y={170} tone="white" />
      <Pawn x={236} y={186} tone="pop" king />
      <Pawn x={268} y={174} tone="white" />
    </>
  ),
  cern: (
    <>
      <path className="far" d={peaks} />
      <g className="near">{wide(150)}</g>
      <path className="iron" d="M26 150Q22 84 74 82T122 150z" />
      <path className="seam" d="M34 150Q36 92 74 86Q112 92 114 150M50 150Q56 98 74 86Q92 98 98 150M28 128h92M34 108h80" />
      <path className="steel" d="M158 90h160a17 17 0 0 1 0 34H158z" />
      <path className="steel-shade" d="M158 112h176q-5 12-16 12H158z" />
      <circle className="white" cx="158" cy="107" r="17" />
      <circle className="window" cx="158" cy="107" r="12" />
      <path className="glass" d="M200 124h70v28h-70z" />
      <path className="dark" d="M176 124h3v28h-3zM300 124h3v28h-3z" />
      <path className="slate" d="M196 74h50l6 10h-50zM258 74h50l6 10h-50z" />
      <path className="dark" d="M-1500 166H1600v80h-3100z" opacity=".75" />
      <path className="tube" d="M-1500 184H1600" />
      <path className="lattice" d="M-1500 184H1600" strokeDasharray="6 26" />
      <circle className="gold spark" cx="150" cy="184" r="4" />
    </>
  ),
  escalade: (
    <>
      <path className="far" d={hills(130, 30, 160, 40)} />
      <path className="stone" d="M130 74h70v60h-70z" />
      <path className="stone" d="M128 48h20v86h-20zM182 48h20v86h-20z" />
      <path className="copper" d="M158 74L166 14L174 74zM126 48h24v-4h-24zM180 48h24v-4h-24z" />
      <path className="window" d="M152 134v-24a13 13 0 0 1 26 0v24zM134 80v-14a4 4 0 0 1 8 0v14zM188 80v-14a4 4 0 0 1 8 0v14z" />
      <Row from={-1440} to={1500} step={34}>
        {(x, index) => <House x={x} y={152} w={30} h={26 + ((index * 5) % 4) * 7} tone={['shade', 'stone', 'warm'][index % 3]} />}
      </Row>
      <path className="shade" d="M-1500 150H1600V240H-1500z" />
      <path className="seam" d="M-1500 164H1600M-1500 180H1600M20 150v14M80 164v16M150 150v14M240 164v16M300 150v14" />
      <path className="beam" d="M44 196L64 116M58 200L78 120M48 182h13M52 166h13M56 150h13M60 134h13" />
      <g>
        <path className="iron" d="M168 168h120v7h-120zM176 175h6v30h-6zM274 175h6v30h-6z" />
        <path fill="#5b3320" d="M200 134h56q8 32-14 34h-28q-22-2-14-34z" />
        <path fill="#7a4a2f" d="M196 129h64v8h-64z" />
        <path fill="none" stroke="#5b3320" strokeWidth="4" d="M200 130Q228 96 256 130" />
        <path className="gold" d="M214 146h28v12h-28z" />
        <path className="pop" d="M206 130l5-12l6 12z" />
        <circle className="mid" cx="226" cy="124" r="6" />
        <path className="warm" d="M236 130q4-14 10-12q4 6-2 12z" />
      </g>
      <Candle x={184} y={168} />
      <Candle x={274} y={168} />
    </>
  ),
  tetedor: (
    <>
      <path className="far" d={hills(120, 30, 170, 10)} />
      <Row from={-1440} to={1500} step={66}>
        {(x, index) => <BigTree x={x} y={142} size={0.8 + (index % 3) * 0.12} />}
      </Row>
      <g className="water">{wide(140, 26)}</g>
      <Ripples y={146} />
      <g transform="translate(72 142)">
        <path className="gold" d="M-14 0v-24q-2-10 6-12L8-86q2-8 10-5l8 5l-2 5l-10-1L2-34q12 2 14 12V0h-4v-16H2V0h-4v-16h-6V0z" />
        <path className="iron" d="M-8-28h5v5h-5zM4-26h5v5h-5zM3-50l5 2l-2 5l-5-2zM8-68l4 1l-1 5l-5-2z" />
      </g>
      <path className="near" d="M-1500 240V164Q0 156 160 162T1600 160V240z" />
      <path fill="#6b4a33" d="M208 182q6-24 34-24t36 24q-34 10-70 0z" />
      <path className="dark" d="M222 180q4-12 22-12t22 12q-22 6-44 0z" />
      <g className="shine-soft">
        <path className="gold" d="M230 178q-2-22 14-23t15 23q-14 5-29 0z" />
        <path className="iron" d="M237 166h4v2h-4zM248 166h4v2h-4zM240 173q4 3 9 0v2q-5 3-9 0z" />
      </g>
      <path className="gold flicker" d="M268 142l2 6l6 2l-6 2l-2 6l-2-6l-6-2l6-2zM222 146l1.5 4l4 1.500l-4 1.500l-1.5 4l-1.5-4l-4-1.500l4-1.500z" />
    </>
  ),
  traboule: (
    <>
      <path className="stone" d="M-1500-900H1600V240H-1500z" />
      <path className="warm" d="M-1500-900H96V240H-1500zM232-900H1600V240H232z" />
      <path className="outside" fill="var(--sky)" d="M110-900h108V24h-108z" />
      <path className="shade" d="M232 34h1400v6h-1400zM232 84h1400v6h-1400z" />
      <Row from={240} to={400} step={40}>
        {(x) => <path className="dark" d={`M${x} 84V56a15 15 0 0 1 30 0v28zM${x} 136v-30a15 15 0 0 1 30 0v30z`} />}
      </Row>
      <path className="roof" d="M132 26h66v140h-66z" />
      <path className="shade" opacity=".5" d="M176 26h22v140h-22z" />
      <path className="slate" d="M126 26L165-6L204 26z" />
      <Row from={48} to={140} step={32}>
        {(y) => <path className="window" d={`M152 ${y + 12}v-10l22-9v14z`} />}
      </Row>
      <path className="dark" d="M22 168V96a26 26 0 0 1 52 0v72z" />
      <path className="copper" d="M26 168V98a22 22 0 0 1 22-24v94z" />
      <circle className="gold" cx="43" cy="126" r="3" />
      <g className="shade">{wide(166)}</g>
      <path className="seam" d="M-1500 176H1600M-1500 188H1600M40 166v10M96 176v12M150 166v10M210 176v12M270 166v10" />
      <Row from={250} to={290} step={36}>
        {(x) => <Tree x={x} y={168} size={0.9} tone="mid" />}
      </Row>
    </>
  ),
  lumieres: (
    <>
      <path className="mid" d="M-1500 200V130Q60 128 130 66Q170 40 212 68T360 130L1600 134V200z" />
      <path className="white" d="M154 38h34v26h-34zM148 26h9v38h-9zM185 26h9v38h-9z" />
      <path className="gold" d="M200 60v-20l4-6l4 6v20zM171 26l3 12h-6z" />
      <Row from={-1444} to={1500} step={52}>
        {(x, index) => (
          <g>
            <rect className={['stone', 'pop', 'copper', 'warm'][index % 4]} x={x} y={86 - (index % 3) * 7} width={50} height={100} />
            <Row from={x + 7} to={x + 40} step={15}>
              {(at) => (
                <>
                  <rect className="window" x={at} y={96} width={8} height={15} />
                  <rect className="window" x={at} y={124} width={8} height={15} />
                  <Candle x={at + 4} y={113} />
                  <Candle x={at + 4} y={141} />
                </>
              )}
            </Row>
          </g>
        )}
      </Row>
      <g className="beams">
        <path className="gold" opacity=".28" d="M260 176L150-20H230z" />
        <path className="pop" opacity=".24" d="M300 176L250-20H330z" />
        <path className="copper" opacity=".3" d="M220 176L60-20H130z" />
      </g>
      <g className="dark">{wide(166)}</g>
      <Row from={10} to={320} step={26}>
        {(x, index) => <Candle x={x} y={180 + (index % 2) * 12} />}
      </Row>
    </>
  ),
  calanque: (
    <>
      <g className="water">{wide(116)}</g>
      <path className="white" d="M-1500 170V60L-300 40L0 34L40 26L64 52L82 58L98 92L118 104L124 128L96 168z" />
      <path className="shade" d="M40 26L64 52L58 90L78 130L70 168H96L124 128L118 104L98 92L82 58z" />
      <path className="white" d="M1600 170V50L420 30L300 20L276 44L262 48L244 86L224 98L214 130L240 172z" />
      <path className="stone" d="M276 44L262 48L244 86L224 98L214 130L240 172H262L250 132L266 100z" />
      <path className="seam" d="M10 60l20 30l-6 40M300 50l-16 40l12 40M320 70l-10 50" />
      <path fill="light-dark(#4fd0cf, #2a8791)" d="M96 168Q120 140 168 142T240 172Q200 186 160 186T60 190z" />
      <Ripples y={152} />
      <Boat x={172} y={136} />
      <path className="near" d="M-1500 240V186Q60 180 160 188T1600 184V240z" />
      <g>
        <path className="iron" d="M262 186q-2-40-14-60l5-2q14 20 15 62z" />
        <path className="mid" d="M216 122q8-22 34-18q24-10 38 8q14 2 10 14q-40 10-82-4z" />
      </g>
    </>
  ),
  if: (
    <>
      <path className="far" d={hills(126, 18, 210, 0)} />
      <g className="water">{wide(126)}</g>
      <Ripples y={142} />
      <path className="stone" d="M60 156L82 128L118 122H262L296 136L310 156Q180 172 60 156z" />
      <path className="shade" d="M200 160L220 124H262L296 136L310 156Q260 164 200 160z" />
      <path className="white" d="M104 92h158v32h-158z" />
      <path className="shade" d="M104 92h158v5h-158z" />
      <path className="white" d="M140 60h86v36h-86z" />
      <Row from={134} to={220} step={36}>
        {(x) => (
          <>
            <rect className="white" x={x} y={50} width={20} height={56} />
            <rect className="shade" x={x + 13} y={50} width={7} height={56} />
            <path className="shade" d={`M${x - 2} 48h5v-5h4v5h5v-5h4v5h6v5h-24z`} />
          </>
        )}
      </Row>
      <path className="dark" d="M160 124v-16a8 8 0 0 1 16 0v16zM116 104h5v8h-5zM196 104h5v8h-5zM240 104h5v8h-5zM143 66h3v8h-3zM179 66h3v8h-3zM215 66h3v8h-3z" />
      <path className="seam" d="M50 50q6-7 12 0q6-7 12 0M280 44q5-6 10 0q5-6 10 0M96 34q4-5 8 0q4-5 8 0" />
      <g transform="translate(254 184)">
        <g className="bob">
          <path className="slate" d="M-26 2q-2-20 22-18q18-4 22 5l3-7l4 6q8 0 9-16q7 14 0 24q-6 8-16 6z" />
          <circle className="white" cx="24" cy="-5" r="1.4" />
        </g>
      </g>
    </>
  ),
  vieuxport: (
    <>
      <path className="far" d={hills(120, 34, 170, 100)} />
      <Row from={-1440} to={1500} step={32}>
        {(x, index) => <House x={x} y={132} w={29} h={26 + ((index * 5) % 4) * 6} tone={['warm', 'white', 'stone'][index % 3]} />}
      </Row>
      <g className="water">{wide(130, 30)}</g>
      <Ripples y={138} />
      <Boat x={36} y={146} />
      <Boat x={84} y={150} sail="pop" />
      <Boat x={122} y={144} />
      <g className="stone">{wide(156)}</g>
      <path className="steel" d="M186 60h170v7h-170z" />
      <path className="steel-shade" d="M186 65h170v3h-170zM196 68h3v92h-3zM312 68h3v92h-3z" />
      <path className="pop" d="M176 118h132l8 12h-148z" />
      <path className="white" d="M196 118h22l1 12h-25zM240 118h22l3 12h-25zM284 118h24l8 12h-26z" />
      <path className="dark" d="M176 130h3v42h-3zM306 130h3v42h-3z" />
      <path className="copper" d="M170 158h146v34h-146z" />
      <path className="white" d="M174 150h138v12h-138z" />
      <Row from={180} to={286} step={26}>
        {(x, index) => <Fish x={x} y={156 - (index % 2) * 3} tone={['steel-shade', 'pop', 'slate'][index % 3]} />}
      </Row>
    </>
  ),
  canal: (
    <>
      <path className="far" d={hills(120, 16, 200, 30)} />
      <Row from={-1430} to={1500} step={58}>
        {(x, index) => (
          <g>
            <path className="stone" d={`M${x - 4} 144q3-40 0-66h8q-2 30 1 66z`} />
            <ellipse className={index % 2 ? 'mid' : 'near'} cx={x} cy={58} rx="36" ry="32" />
          </g>
        )}
      </Row>
      <g className="near">{wide(140, 14)}</g>
      <path className="stone" d="M-1500 144H1600v6H-1500z" />
      <g className="water">{wide(150)}</g>
      <Ripples y={186} />
      <path className="stone" d="M262 128h16v50h-16zM318 128h30v50h-30z" />
      <path className="iron" d="M278 136l20 6v44l-20-8zM318 136l-20 6v44l20-8z" />
      <path className="dark" d="M268 122h34v4h-34zM296 122h34v4h-34z" />
      <g className="lila">
        <Barge x={160} y={170} tone="lila-fill" />
      </g>
      <Row from={122} to={200} step={13}>
        {(x) => <path className="lila-fill" d={`M${x} 140q-4-5 0-7q4 2 0 7zM${x} 140q-6-1-6-5q5-1 6 5zM${x} 140q6-1 6-5q-5-1-6 5z`} />}
      </Row>
    </>
  ),
  minotaure: (
    <>
      <path className="far" d={hills(140, 16, 190, 80)} />
      <path className="slate" d="M-1500 164V96L-60 96L0 78L60 96V164z" />
      <path className="glass" d="M-40 108H50v56H-40z" />
      <g className="near">{wide(162)}</g>
      <path className="white" d="M-1500 184H1600v3H-1500z" strokeDasharray="20" />
      <path className="iron" d="M128 160l8-44h14l-4 44zM168 160l2-44h14l2 44zM224 160l-4-44h14l8 44zM258 160l-8-44h14l10 44z" />
      <path className="warm" d="M124 122Q118 84 160 82H242Q276 84 270 122Q200 134 124 122z" />
      <path className="seam" d="M140 124V88M164 126V84M190 127V83M216 126V83M242 124V84" />
      <path className="iron" d="M112 108Q108 76 124 62h28q12 16 4 46z" />
      <path className="warm" d="M108 58Q108 30 132 28T158 58Q152 78 132 80T108 58z" />
      <path className="stone" d="M118 62q14-7 28 0q2 14-14 16q-16-2-14-16z" />
      <path className="gold" d="M108 40Q86 38 84 14Q98 28 116 30zM158 40Q180 38 182 14Q168 28 148 30z" />
      <path className="dark" d="M119 46h7v5h-7zM140 46h7v5h-7zM125 67h4v4h-4zM136 67h4v4h-4z" />
      <path className="white" d="M194 82V54h60v28z" />
      <path className="stone" d="M190 54L224 38L258 54z" />
      <path className="shade" d="M200 56h5v26h-5zM214 56h5v26h-5zM228 56h5v26h-5zM242 56h5v26h-5z" />
      <path className="white puff" d="M100 78q-10-2-12 4q-8 0-7 6q8 5 18 0z" opacity=".8" />
    </>
  ),
  espace: (
    <>
      <path className="far" d={hills(140, 20, 190, 80)} />
      <path className="white" d="M30 160a38 38 0 0 1 76 0z" />
      <path className="seam" d="M68 122v38M46 130q22 12 44 0M34 146q34 12 68 0" />
      <g className="near">{wide(158)}</g>
      <path className="iron" d="M196 34h7v128h-7z" />
      <path className="beam" d="M186 34v128M186 44l12 14M198 44l-12 14M186 72l12 14M198 72l-12 14M186 100l12 14M198 100l-12 14M186 128l12 14M198 128l-12 14" />
      <path className="white" d="M214 158V42q0-24 13-34q13 10 13 34V158z" />
      <path className="shade" d="M231 11q9 12 9 31V158h-9z" />
      <path className="white" d="M202 160V88q5-16 11-2v74zM241 160V86q6-14 11 2v72z" />
      <path className="pop" d="M214 60h26v5h-26zM202 100h11v4h-11zM241 100h11v4h-11z" />
      <path className="slate" d="M219 158h16l4 9h-24zM203 160h9l3 7h-15zM242 160h9l3 7h-15z" />
      <g>
        <path className="gold" d="M116 146h36v12h-36z" />
        <path className="steel" d="M122 128h24l6 10l-6 8h-24l-6-8z" />
        <path className="window" d="M126 133h6v5h-6zM136 133h6v5h-6z" />
        <path className="beam" d="M118 156l-10 14M150 156l10 14M128 158v12M140 158v12" />
      </g>
      <g>
        <path className="steel" d="M272 120h48v18h-48z" />
        <path className="copper" d="M262 104h12v50h-12zM306 98h10v20h-10zM306 140h10v20h-10z" />
        <path className="steel-shade" d="M272 131h48v7h-48z" />
      </g>
    </>
  ),
  dune: (
    <>
      <g className="water">{wide(112)}</g>
      <path className="near" d="M-1500 118Q-200 112 40 116T90 122T-1500 128z" opacity=".9" />
      <path className="near" d="M20 124q50-8 96 0q-46 7-96 0z" />
      <Ripples y={132} />
      <path className="near" d="M-1500 240V172Q-60 176 60 158Q140 142 186 82Q206 58 232 74Q280 104 340 118L1600 120V240z" />
      <path className="shade" opacity=".55" d="M206 66Q220 64 232 74Q280 104 340 118L1600 120V240H300Q250 190 236 150T206 66z" />
      <Row from={262} to={1500} step={17}>
        {(x, index) => <path className="mid" d={`M${x} ${150 + (index % 3) * 6}l9-34l9 34z`} />}
      </Row>
      <path className="seam" d="M70 172q60-14 100-62M96 184q70-16 104-90M150 190q50-20 66-84" />
      <path className="pop" d="M150 34q18-18 38 0l-19 14z" />
      <path className="seam" d="M151 35l18 26l18-26M169 48v13" />
      <circle className="dark" cx="169" cy="64" r="2.5" />
    </>
  ),
  citeduvin: (
    <>
      <path className="far" d={hills(136, 16, 190, 40)} />
      <Row from={-1440} to={1500} step={42}>
        {(x, index) => <House x={x} y={152} w={36} h={16 + ((index * 5) % 3) * 6} tone={index % 2 ? 'stone' : 'white'} roof="slate" />}
      </Row>
      <path className="gold" d="M98 154Q88 112 142 108Q170 108 176 82Q180 40 198 18Q210 14 212 30Q216 60 222 84Q232 104 262 112Q290 122 284 154z" />
      <path className="steel-shade" opacity=".55" d="M204 16Q211 18 212 30Q216 60 222 84Q232 104 262 112Q290 122 284 154H230Q206 110 204 60z" />
      <path className="seam" d="M108 142Q180 120 280 138M104 128Q170 112 268 122M178 92Q200 82 222 92M184 60Q200 52 216 60" />
      <path className="window" d="M180 68q20-8 37 0l1 8q-20-8-40 0z" />
      <g className="near">{wide(154, 12)}</g>
      <g className="water">{wide(166)}</g>
      <Ripples y={176} />
      <Row from={14} to={310} step={27}>
        {(x) => (
          <g>
            <path className="iron" d={`M${x} 166v-15h2v15z`} />
            <path className="mid" d={`M${x - 8} 154q9-12 18 0q-9 5-18 0z`} />
            <circle className="slate" cx={x + 3} cy="158" r="2.3" />
          </g>
        )}
      </Row>
    </>
  ),
  cannele: (
    <>
      <Floor />
      <path className="roof" d="M20 44h108v116h-108z" />
      <path className="seam" d="M20 62h108M20 80h108M20 98h108M20 116h108M20 134h108M56 44v18M92 62v18M40 80v18M80 98v18M110 80v18M50 116v18M96 134v18" />
      <path className="dark" d="M42 128V96a31 31 0 0 1 62 0v32z" />
      <path className="warm flicker" d="M52 128q4-18 14-12q6-18 16-2q12-6 12 14z" />
      <path className="stone" d="M150 40h150v4h-150zM150 74h150v4h-150z" />
      <Row from={158} to={288} step={22}>
        {(x) => <path fill="#c8703a" d={`M${x} 40l2-17h10l2 17zM${x} 74l2-17h10l2 17z`} />}
      </Row>
      <path className="glass" d="M150 104h166v28h-166z" />
      <path className="warm" d="M144 130h178v34h-178z" />
      <path className="white" d="M144 130h178v4h-178z" />
      <Row from={160} to={296} step={20}>
        {(x) => (
          <g>
            <path fill="#6b3a1f" d={`M${x} 130l1.5-15h11l1.5 15z`} />
            <path fill="#a8632f" d={`M${x + 1} 115q6-4 12 0q-6 4-12 0z`} />
            <path className="seam" d={`M${x + 4} 117v12M${x + 7} 117v12M${x + 10} 117v12`} />
          </g>
        )}
      </Row>
    </>
  ),
  ligneverte: (
    <>
      <path className="far" d={hills(130, 18, 160, 30)} />
      <Row from={-1450} to={1500} step={62}>
        {(x, index) => (
          <g>
            <rect className={['white', 'stone', 'warm'][index % 3]} x={x} y={60 - (index % 2) * 10} width={60} height={96} />
            <path className="slate" d={`M${x - 1} ${61 - (index % 2) * 10}l8-16h46l8 16z`} />
            <Row from={x + 8} to={x + 46} step={18}>
              {(at) => <path className="window" d={`M${at} 72h9v16h-9zM${at} 98h9v16h-9z`} />}
            </Row>
            <path className={index % 2 ? 'pop' : 'copper'} d={`M${x + 4} 124h52l4 9h-60z`} />
            <path className="window" d={`M${x + 8} 133h16v22h-16zM${x + 34} 133h16v22h-16z`} />
          </g>
        )}
      </Row>
      <g transform="translate(238 112)">
        <path className="dark" d="M-14-3h14v3h-14z" />
        <circle className="gold" cx="10" r="15" />
        <path className="dark" d="M4-5h4v5h-4zM13-5h4v5h-4zM3 4q7 7 15 0v3q-8 6-15 0z" />
      </g>
      <g className="stone">{wide(156)}</g>
      <path fill="none" stroke="#1fc45a" strokeWidth="7" strokeLinecap="round" d="M-60 196Q40 200 90 182T190 176T250 164T420 160" />
      <g transform="translate(276 186)">
        <path className="pop" d="M-42-14q14-22 28 0t28 0t28 0v6q-14 20-28 0t-28 0t-28 0z" />
        <path className="dark" d="M-34-6h3v14h-3zM30-6h3v14h-3z" />
      </g>
    </>
  ),
  pommeraye: (
    <>
      <path className="far" d="M-1500-900H1600V240H-1500z" />
      <path className="stone" d="M-1500-900H70V240H-1500zM250-900H1600V240H250z" />
      <path className="glass" fill="var(--sky)" d="M70 40Q160-40 250 40V-900H70z" />
      <path className="lattice" d="M70 40Q160-40 250 40M100 18V-60M130 4V-60M160 0V-60M190 4V-60M220 18V-60M70-20H250" />
      <Row from={14} to={300} step={244}>
        {(x) => <path className="window" d={`M${x} 84V52a18 18 0 0 1 36 0v32zM${x} 150v-36a18 18 0 0 1 36 0v36z`} />}
      </Row>
      <path className="shade" d="M-1500 90H70v7H-1500zM250 90H1600v7H250z" />
      <path className="iron" d="M108 78h104v9h-104z" />
      <Row from={112} to={140} step={8}>
        {(x) => <path className="iron" d={`M${x} 60h2v20h-2zM${x + 68} 60h2v20h-2z`} />}
      </Row>
      <path className="warm" d="M124 87h72l8 14h-88zM116 101h88l8 14h-104zM108 115h104l9 15h-122zM99 130h122l10 16h-142zM89 146h142l12 20h-166z" />
      <path className="seam" d="M116 101h88M108 115h104M99 130h122M89 146h142" />
      <Row from={84} to={240} step={152}>
        {(x) => (
          <g>
            <path className="stone" d={`M${x - 9} 150h18v18h-18z`} />
            <path className="white" d={`M${x - 6} 150q-3-24 6-30q9 6 6 30z`} />
            <circle className="white" cx={x} cy="113" r="6" />
            <path className="shade" d={`M${x + 1} 121q7 6 5 29h-5z`} />
            <path className="gold" d={`M${x - 1} 106V94h2v12z`} />
            <circle className="gold flicker" cx={x} cy="91" r="5" />
          </g>
        )}
      </Row>
      <circle className="gold" cx="160" cy="50" r="13" />
      <circle className="white" cx="160" cy="50" r="10" />
      <path className="seam" d="M160 50v-7M160 50l5 3" />
      <g className="shade">{wide(166)}</g>
    </>
  ),
  lu: (
    <>
      <path className="far" d={hills(140, 18, 170, 10)} />
      <Row from={-1440} to={1500} step={56}>
        {(x, index) => <House x={x} y={160} w={46} h={24 + (index % 3) * 8} tone={index % 2 ? 'white' : 'stone'} roof="slate" />}
      </Row>
      <path className="white" d="M176 78h60v84h-60z" />
      <path className="shade" d="M218 78h18v84h-18z" />
      <path className="slate" d="M170 78Q172 46 206 40Q240 46 242 78z" />
      <path className="gold" d="M170 76h72v5h-72zM190 60q16-10 32 0v5q-16-9-32 0z" />
      <path className="pop" d="M184 96h44v18h-44z" />
      <text x="206" y="110" textAnchor="middle" className="white" fontSize="14" fontWeight="800">
        LU
      </text>
      <path className="window" d="M196 162v-24a10 10 0 0 1 20 0v24zM182 122h8v11h-8zM222 122h8v11h-8z" />
      <path className="white" d="M200 40V26h12v14z" />
      <path className="gold" d="M206 26l-3-14q-9 0-10-6q9-1 12 3q-1-6 1-7q2 1 1 7q4-4 12-3q-1 6-10 6z" />
      <g className="near">{wide(160)}</g>
      <g transform="translate(74 104) rotate(-8)">
        <path className="warm" d={`M-40-26${Array.from({ length: 10 }, () => 'q4-7 8 0').join('')}${Array.from({ length: 6 }, () => 'q7 4 0 8').join('')}${Array.from({ length: 10 }, () => 'q-4 7-8 0').join('')}${Array.from({ length: 6 }, () => 'q-7-4 0-8').join('')}z`} />
        <path className="seam" d="M-34-20h68v36h-68z" />
        {Array.from({ length: 24 }, (_, index) => (
          <circle key={index} className="iron" cx={-30 + (index % 6) * 12} cy={-15 + Math.floor(index / 6) * 9} r="1.2" />
        ))}
      </g>
    </>
  ),
  zinneke: (
    <>
      <Row from={-1450} to={1500} step={74}>
        {(x, index) => (
          <g>
            <path className={['stone', 'warm', 'white'][index % 3]} d={`M${x} 160V48h10v-9h10v-9h32v9h10v9h10v112z`} />
            <Row from={x + 10} to={x + 52} step={21}>
              {(at) => <path className="window" d={`M${at} 58h11v18h-11zM${at} 88h11v18h-11z`} />}
            </Row>
            <path className={index % 2 ? 'copper' : 'pop'} d={`M${x + 4} 118h64l5 10h-74z`} />
            <path className="window" d={`M${x + 8} 128h24v32h-24zM${x + 42} 128h22v32h-22z`} />
          </g>
        )}
      </Row>
      <path className="slate" d="M56 80h58v17h-58z" />
      <path className="white" d="M61 85h48v2h-48zM61 90h42v2h-42z" />
      <g className="shade">{wide(160)}</g>
      <path className="seam" d="M-1500 172H1600M-1500 186H1600M60 160v12M130 172v14M200 160v12M290 172v14" />
      <path className="dark" d="M250 184v-46q6-8 12 0v46z" />
      <path className="white" d="M250 148h12v5h-12z" />
      <g fill="light-dark(#5d4a3a, #8d7a66)">
        <path d="M184 186v-34q0-14 16-14h22q4-14 16-14q10 2 9 11l5 4q-2 6-12 5q-2 12-8 16l-2 26h-7v-24l-22-2l-3 26z" />
        <path d="M184 150q-10-4-10-16q8 6 14 10zM200 158l26-2l20-6l2 6l-20 9l-26 2z" />
      </g>
      <circle className="white" cx="239" cy="131" r="1.5" />
    </>
  ),
  bd: (
    <>
      <path className="stone" d="M-1500 160V54H-20V20H280V160z" />
      <path className="shade" d="M280 160V70H1600V160z" />
      <path className="white" d="M20 28h236v124h-236z" />
      <path className="copper" d="M26 34h110v54h-110z" />
      <path className="gold" d="M142 34h108v54h-108z" />
      <path className="pop" d="M26 94h224v52h-224z" />
      <path className="dark" d="M40 88V62l12-8l12 8v26zM70 88V52h20v36z" />
      <circle className="white" cx="116" cy="50" r="9" />
      <path className="white" d="M150 40h52v18h-34l-8 8v-8h-10z" />
      <path className="dark" d="M156 45h40v2h-40zM156 50h30v2h-30z" />
      <g>
        <circle cx="222" cy="60" r="10" fill="#f3c9a5" />
        <path className="dark" d="M211 58q2-14 14-12q10 2 8 10q-10-5-22 2zM218 61h2v2h-2zM226 61h2v2h-2z" />
        <path className="slate" d="M208 88q0-18 14-18t15 18z" />
      </g>
      <path className="white" d="M60 118l10-16l4 13l16-7l-7 14l14 8l-17 3l1 13l-12-9l-14 8l3-13l-14-7z" />
      <g>
        <path className="gold" d="M136 138l12-22l14 4l10-12l8 4l-9 14l12 12l-6 5l-15-12l-12 12z" />
        <circle cx="172" cy="104" r="7" fill="#f3c9a5" />
        <path className="white" d="M206 138q-2-12 10-12h12l6-8l3 8l5 3l-5 5l-3 8h-4v-5h-14v5h-5z" />
        <circle className="dark" cx="236" cy="127" r="1" />
      </g>
      <path className="window" d="M296 84h18v26h-18zM296 124h18v36h-18z" />
      <path className="beam" d="M284 160L316 118M284 118H330" />
      <g className="near">{wide(158, 8)}</g>
      <g className="shade">{wide(164)}</g>
    </>
  ),
  grandplace: (
    <>
      <Row from={-1450} to={1500} step={44}>
        {(x, index) =>
          x > 86 && x < 190 ? null : (
            <g>
              <path className={['stone', 'warm', 'white'][index % 3]} d={`M${x} 160V62h5v-9h6v-9h7l4-10l4 10h7v9h6v9h4v98z`} />
              <path className="gold" d={`M${x} 82h43v2.500h-43zM${x} 106h43v2.500h-43zM${x + 20} 36l2-8l2 8z`} />
              <Row from={x + 5} to={x + 34} step={12}>
                {(at) => <path className="window" d={`M${at} 66h8v13h-8zM${at} 88h8v14h-8zM${at} 114h8v14h-8zM${at} 136h8v24h-8z`} />}
              </Row>
            </g>
          )
        }
      </Row>
      <path className="white" d="M84 86h136v74h-136z" />
      <path className="slate" d="M80 87l10-22h124l10 22z" />
      <Row from={90} to={210} step={13}>
        {(x) => <path className="window" d={`M${x} 118v-20a4 4 0 0 1 8 0v20zM${x} 160v-24a4 4 0 0 1 8 0v24z`} />}
      </Row>
      <path className="white" d="M130 34h24v126h-24z" />
      <path className="shade" d="M146 34h8v126h-8zM128 60h28v3h-28zM128 34h28v3h-28z" />
      <path className="white" d="M132 34L142-14L152 34z" />
      <path className="gold" d="M142-14l-3-7l3-5l3 5z" />
      <path className="window" d="M137 56v-10a5 5 0 0 1 10 0v10zM137 84v-12a5 5 0 0 1 10 0v12z" />
      <g className="stone">{wide(158)}</g>
      <path className="pop" d="M218 126h96l6 11h-108z" />
      <path className="white" d="M236 126h18l1 11h-21zM272 126h18l4 11h-21z" />
      <path className="copper" d="M216 164h100v30h-100z" />
      <path className="dark" d="M218 137h3v27h-3zM311 137h3v27h-3z" />
      <Waffle x={226} y={146} />
      <Waffle x={262} y={146} />
    </>
  ),
  montroyal: (
    <>
      <path className="far" d={hills(108, 16, 180, 150)} />
      <g className="water">{wide(102, 12)}</g>
      <Row from={-1440} to={1500} step={120}>
        {(x) => (
          <>
            <path className="slate" d={`M${x} 142V78h17V142zM${x + 20} 142V52l9-8l9 8V142zM${x + 42} 142V86h18V142zM${x + 64} 142V62h15V142zM${x + 82} 142V92h20V142zM${x + 104} 142V74h13V142z`} />
            <Row from={x + 3} to={x + 108} step={9}>
              {(at, index) => <path className="window" d={`M${at} ${96 + (index % 3) * 6}h3v4h-3zM${at} ${116 + (index % 2) * 7}h3v4h-3z`} />}
            </Row>
          </>
        )}
      </Row>
      <path className="near" d={hills(150, 16, 90, 40)} />
      <g className="stone">{wide(158)}</g>
      <Row from={-1440} to={1500} step={16}>
        {(x) => <path className="white" d={`M${x} 158v-15q4-5 8 0v15z`} />}
      </Row>
      <path className="white" d="M-1500 138H1600v5H-1500zM-1500 156H1600v5H-1500z" />
      <Maple x={24} y={148} size={1.5} />
      <Maple x={304} y={150} size={1.7} />
      <g transform="translate(236 184)">
        <path className="steel-shade" d="M-24 0q-4-24 16-26q22-2 22 26z" />
        <path className="steel" d="M4-20q-2-16 12-16t14 14q-2 12-14 12t-12-10z" />
        <path className="dark" d="M5-24q12-6 24 0l-3 6q-8-4-18 0zM4-32l3-8l6 5zM29-32l-3-8l-6 5z" />
        <circle className="white" cx="12" cy="-22" r="1.5" />
        <circle className="white" cx="22" cy="-22" r="1.5" />
        <path className="steel" d="M-22-4q-18 0-20-16q2-8 9-5q2 14 14 14z" />
        <path className="dark" d="M-41-16l8-1l1 4l-8 2zM-36-8l7-3l3 4l-7 3z" />
      </g>
    </>
  ),
  reso: (
    <>
      <path className="far" opacity=".5" d="M-1500-900H1600V240H-1500z" />
      <Floor y={160} />
      <path className="white" d="M-1500-900H1600V22H-1500z" />
      <Row from={-1440} to={1500} step={70}>
        {(x) => <rect className="gold" x={x} y={22} width={44} height={4} />}
      </Row>
      <path className="pop" d="M20 46h84v18h-84z" />
      <path className="glass" d="M20 64h84v90h-84z" />
      <path className="dark" d="M20 64h2v92h-2zM102 64h2v92h-2zM60 64h2v92h-2z" />
      <path className="copper" d="M32 84h20v34h-20z" />
      <path className="gold" d="M70 82h22v36h-22z" />
      <path className="slate" d="M130 40h48v48h-48z" />
      <circle cx="154" cy="64" r="17" fill="none" stroke="#fff" strokeWidth="4" />
      <path className="white" d="M151 50h6v16h6l-9 11l-9-11h6z" />
      <path className="outside" fill="#a9c8ee" d="M212 34h108v66h-108z" />
      <Row from={220} to={310} step={15}>
        {(x, index) => <circle className="white" cx={x} cy={46 + ((index * 17) % 44)} r="2.5" />}
      </Row>
      <path className="stone" d="M212 100h140v10h-140zM222 110h140v12h-140zM232 122h140v12h-140zM242 134h140v12h-140zM252 146h140v14h-140z" />
      <path className="white" d="M212 97h110v6h-110zM222 108h60v4h-60z" />
      <path className="seam" d="M206 90L256 154" />
    </>
  ),
  bagel: (
    <>
      <Floor />
      <path className="stone" d="M16 34h128v126h-128z" />
      <path className="seam" d="M16 54h128M16 74h128M16 94h128M16 114h128M16 134h128M50 34v20M96 54v20M40 74v20M116 74v20M64 114v20M100 134v20" />
      <path className="dark" d="M36 116V88a44 32 0 0 1 88 0v28z" />
      <path className="pop flicker" d="M44 116q4-26 18-14q8-22 20-2q14-12 18 16z" />
      <path className="gold flicker" d="M52 116q4-14 12-8q6-12 14 0q8-4 10 8z" />
      <path className="warm" d="M92 126L236 108l1 5L94 131z" />
      <Bagel x={106} y={122} />
      <Bagel x={128} y={119} />
      <Bagel x={150} y={116} />
      <path className="steel" d="M236 116h62v36h-62z" />
      <path className="steel-shade" d="M280 116h18v36h-18zM230 122h6v7h-6zM298 122h6v7h-6z" />
      <ellipse className="gold" cx="267" cy="117" rx="31" ry="5" />
      <path className="white puff" opacity=".7" d="M252 104q-8-8 0-16t0-16q12 8 6 17t-2 15zM276 104q-8-8 0-16t0-16q12 8 6 17t-2 15z" />
      <path className="warm" d="M168 152h160v10h-160z" />
      <Row from={182} to={300} step={21}>
        {(x) => <Bagel x={x} y={150} />}
      </Row>
    </>
  ),
  ngor: (
    <>
      <path className="near" d="M158 116q20-22 60-22t96 6l40 16z" />
      <Row from={196} to={300} step={34}>
        {(x, index) => (
          <g>
            <path className="iron" d={`M${x} 98q4-20 1-36h3q4 18 1 36z`} />
            <path className="mid" d={`M${x + 2} 62q-18-10-24 4q12-6 24-4q18-12 26 2q-14-5-26-2q-4 14-14 16q2-12 14-16q10 6 12 16q-12-4-12-16z`} />
            {index % 2 ? <path className="white" d={`M${x + 10} 90h20v14h-20z`} /> : <path className="roof" d={`M${x + 8} 88h24v16h-24z`} />}
          </g>
        )}
      </Row>
      <g className="water">{wide(112)}</g>
      <path fill="light-dark(#46bcd6, #2a6f96)" d="M20 146Q60 90 120 116Q150 130 122 134Q150 150 250 146V158H20z" />
      <path className="white" d="M54 118Q92 86 130 112Q152 128 124 136Q132 122 112 116T54 118z" />
      <g className="bob">
        <path className="gold" d="M112 146q20 4 44-10l2 3q-24 16-48 11z" />
        <circle className="iron" cx="136" cy="112" r="4.5" />
        <path className="pop" d="M131 117h9l3 12l-10 2z" />
        <path className="iron" d="M131 130l12-2l5 11l-4 2l-6-9l-8 11l-4-2zM124 114l8 5l-1 3l-9-5zM140 118l11-5l1 3l-10 6z" />
      </g>
      <Ripples y={160} />
      <Pirogue x={234} y={172} size={1.05} />
      <path className="near" d="M-1500 240V186Q40 180 160 188T1600 188V240z" />
    </>
  ),
  goree: (
    <>
      <g className="water">{wide(118)}</g>
      <Ripples y={126} />
      <g transform="translate(162 130)">
        <g className="bob">
          <path className="white" d="M-28-6H28L22 5H-22z" />
          <path className="white" d="M-16-16H18V-6H-16z" />
          <path className="slate" d="M-28-6H28l-2 3H-26z" />
        </g>
      </g>
      <path className="roof" d="M-1500 164V56H112V164z" />
      <path className="warm" d="M-1500 164V68H-20V164z" />
      <path className="stone" d="M-6 52h124v8h-124z" />
      <path className="window" d="M8 76h20v28h-20zM46 76h20v28h-20zM84 76h20v28h-20zM8 124h20v40h-20zM84 124h20v40h-20z" />
      <path className="copper" d="M2 76h6v28h-6zM28 76h6v28h-6zM40 76h6v28h-6zM66 76h6v28h-6zM78 76h6v28h-6zM104 76h6v28h-6z" />
      <path className="dark" d="M46 164v-34a10 10 0 0 1 20 0v34z" />
      <path className="gold" d="M212 164V66H1600V164z" />
      <path className="stone" d="M206 60h140v8h-140z" />
      <path className="window" d="M228 82h18v26h-18zM266 82h18v26h-18zM300 82h18v26h-18zM228 128h18v36h-18zM266 128h18v36h-18z" />
      <path className="slate" d="M222 82h6v26h-6zM246 82h6v26h-6zM260 82h6v26h-6zM284 82h6v26h-6z" />
      <g className="near">{wide(162)}</g>
      <path className="mid" d="M196 166q-8-40 10-62q-2-26 20-34q30-8 34 6q-26 0-34 22q12 30-10 68z" />
      {[
        [204, 104],
        [214, 86],
        [232, 72],
        [250, 70],
        [200, 124],
        [212, 116],
        [204, 142],
        [222, 98],
      ].map(([x, y]) => (
        <circle key={x + y * 7} cx={x} cy={y} r="6.5" fill="light-dark(#e0418d, #b03b78)" />
      ))}
    </>
  ),
  ceebu: (
    <>
      <Floor y={118} />
      <path className="copper" d="M-20 20h72v98h-72z" />
      <path className="gold" d="M-14 20l12 98h-9zM10 20l12 98h-9zM34 20l12 98h-9z" />
      <path className="white" d="M214 30h70v54h-70z" />
      <path className="outside" fill="#a9dcf5" d="M219 35h60v44h-60z" />
      <path fill="#2767c5" d="M219 64h60v15h-60z" />
      <path className="pop" d="M70 138h244l30 56H46z" />
      <path className="gold" d="M76 142h232l3 5H73zM54 182h284l3 6H50z" />
      <ellipse className="steel-shade" cx="192" cy="164" rx="74" ry="21" />
      <ellipse className="steel" cx="192" cy="160" rx="74" ry="20" />
      <ellipse className="warm" cx="192" cy="158" rx="62" ry="14.5" />
      <path className="stone" d="M168 154q14-14 36-9l11-6l-1 9q8 6 2 13l-12-3q-22 6-36-4z" />
      <circle className="dark" cx="178" cy="152" r="1.5" />
      <path className="pop" d="M142 158l20-6l2 5l-20 6z" />
      <path className="mid" d="M222 166q8-10 18-3q-4 8-18 3z" />
      <circle className="gold" cx="150" cy="150" r="5" />
      <ellipse className="slate" cx="232" cy="152" rx="9" ry="4.5" />
      <g>
        <path className="slate" d="M282 146h22l4-18q-15-8-30 0zM304 134l12-8l2 3l-13 11zM282 132q-10-2-9 8q2 5 10 4v-3q-6 0-7-3q0-3 6-3z" />
        <path className="dark" d="M288 124h10v-4h-10z" />
        <path className="glass" d="M262 150h9l-1 13h-7z" />
        <path className="iron" d="M262.5 155h8l-1 8h-6z" />
        <path className="white" d="M262 152h9v3h-9z" />
      </g>
    </>
  ),
  orangerie: (
    <>
      <path className="far" d={hills(124, 22, 160, 60)} />
      <path className="white" d="M150 92h112v46h-112z" />
      <path className="slate" d="M144 93l12-18h100l12 18z" />
      <path className="stone" d="M190 92L206 74L222 92z" />
      <Row from={158} to={246} step={15}>
        {(x) => <path className="window" d={`M${x} 138v-26a4 4 0 0 1 8 0v26z`} />}
      </Row>
      <g className="mid">{wide(136, 12)}</g>
      <g className="water">{wide(146)}</g>
      <Ripples y={154} />
      <g>
        <path className="iron" d="M50 176q5-60 0-106h11q-2 50 4 106z" />
        <path className="iron" d="M54 98q-16-6-24-22l5-2q9 14 21 17zM60 88q14-4 22-18l5 3q-8 16-26 22z" />
        <path className="stone" d="M22 62h68q-4 16-34 16t-34-16z" />
        <path className="beam" d="M18 63h76M24 69l62-5M30 74l54-8M22 64l50 11" />
        <Stork x={48} y={44} />
        <Stork x={76} y={52} size={0.7} />
      </g>
      <path className="near" d="M-1500 240V174Q80 164 170 178T1600 172V240z" />
      <Stork x={236} y={164} size={1.25} />
      <Bush x={308} y={184} />
      <g transform="translate(286 60)">
        <g className="bob">
          <path className="white" d="M-20 0Q-6-6 0 0Q8-6 26-3Q14 5 0 5Z" />
          <path className="dark" d="M-20 0Q-14-6-6-3L0 0zM26-3Q18-7 10-3L6 1z" />
          <path className="pop" d="M-4 4l-14 6l14-3z" />
        </g>
      </g>
    </>
  ),
  horloge: (
    <>
      <path className="shade" d="M-1500-900H1600V240H-1500z" />
      <path className="stone" d="M-1500-900H60V240H-1500zM262-900H1600V240H262z" />
      <path className="window" d="M20 120V40Q30 14 40 40v80zM284 120V40Q294 14 304 40v80z" />
      <path className="lattice" d="M30 24v96M20 60h20M20 90h20M294 24v96M284 60h20M284 90h20" />
      <path className="iron" d="M104 168V52h112v116z" />
      <path className="iron" d="M124 52V22L160-14L196 22V52z" />
      <path className="gold" d="M100 50h120v5h-120zM100 104h120v5h-120zM120 20h80v4h-80zM160-26l3 12h-6z" />
      <path className="dark" d="M132 48V34a28 12 0 0 1 56 0v14z" />
      <Row from={140} to={180} step={13}>
        {(x, index) => (
          <g>
            <path className={['white', 'pop', 'copper', 'gold'][index]} d={`M${x - 4} 48q-1-11 4-11t4 11z`} />
            <circle cx={x} cy="34" r="3" fill="#f3c9a5" />
          </g>
        )}
      </Row>
      <circle className="slate" cx="160" cy="80" r="22" />
      <circle className="gold" cx="160" cy="80" r="18" />
      <circle className="slate" cx="160" cy="80" r="15" />
      <path className="gold" d="M159 66h2v14h-2zM160 79l11 6l-1 2l-11-6z" />
      <circle className="gold" cx="160" cy="80" r="3" />
      <circle className="white" cx="160" cy="138" r="26" />
      <circle className="copper" cx="160" cy="138" r="18" />
      <path className="lattice" d="M160 112v52M134 138h52M142 120l36 36M178 120l-36 36" />
      <path className="iron" d="M76 168V60h26v108z" />
      <path className="gold" d="M73 57h32v5h-32z" />
      <g>
        <path className="gold" d="M78 56q-8-16 2-24q2 12 10 12q0-14 7-16q8 1 7 9l5 2l-5 3q0 12-10 14z" />
        <path className="pop" d="M95 28q0-7 4-3q3-5 5 1q3 0 1 4z" />
      </g>
      <g className="shade">{wide(166)}</g>
    </>
  ),
  noel: (
    <>
      <path className="far" d="M168 160V70h36V160zM176 70L186-6L196 70z" />
      <Row from={-1440} to={1500} step={48}>
        {(x, index) =>
          x > 160 && x < 210 ? null : (
            <g>
              <rect className="white" x={x} y={100} width={42} height={60} />
              <path className="roof" d={`M${x - 3} 101L${x + 21} ${66 - (index % 3) * 5}L${x + 45} 101z`} />
              <path className="white" d={`M${x + 2} 96L${x + 21} ${66 - (index % 3) * 5}L${x + 40} 96L${x + 21} ${75 - (index % 3) * 5}z`} />
              <path className="beam" d={`M${x} 118h42M${x + 14} 100v36M${x + 28} 100v36M${x} 100l14 18M${x + 42} 100l-14 18`} />
              <path className="window" d={`M${x + 17} 104h8v10h-8z`} />
            </g>
          )
        }
      </Row>
      <g className="white">{wide(156)}</g>
      <g>
        <path className="iron" d="M120 172h8v-14h-8z" />
        <path className="near" d="M124 52L144 88H134L152 118H140L160 160H88L108 118H96L114 88H104z" />
        <path className="gold" d="M124 38l3 9l10 1l-8 5l3 10l-8-6l-8 6l3-10l-8-5l10-1z" />
        {[
          [118, 84],
          [130, 96],
          [112, 110],
          [136, 124],
          [120, 130],
          [104, 146],
          [142, 148],
          [124, 152],
        ].map(([x, y], index) => (
          <circle key={y} className={index % 2 ? 'gold flicker' : 'pop'} cx={x} cy={y} r="3.5" />
        ))}
      </g>
      <g>
        <path className="warm" d="M206 120h104v68h-104z" />
        <path className="iron" d="M200 122L258 92L316 122z" />
        <path className="white" d="M198 120L258 88L318 120L312 124L258 97L204 124z" />
        <path className="dark" d="M216 128h84v30h-84z" />
        <path className="iron" d="M210 158h96v6h-96z" />
        <path className="gold" d="M222 146l3 4h5l-4 3l2 5l-6-3l-5 3l1-5l-4-3h5zM242 148a5 5 0 1 0 .1 0z" />
        <path className="copper" d="M264 138h26v20h-26z" />
        <path className="pop" d="M266 138h22v3h-22z" />
        <path className="white puff" opacity=".7" d="M272 134q-5-6 0-12t0-8q8 6 4 12t-1 8z" />
        <Row from={212} to={304} step={13}>
          {(x) => <circle className="gold flicker" cx={x} cy={127} r="2.2" />}
        </Row>
      </g>
    </>
  ),
  bouquinistes: (
    <>
      <path className="far" d={hills(120, 14, 170, 30)} />
      <Row from={-1440} to={1500} step={40}>
        {(x, index) => (x > 130 && x < 250 ? null : <House x={x} y={132} w={37} h={34 + (index % 3) * 5} tone={index % 2 ? 'stone' : 'white'} roof="slate" />)}
      </Row>
      <path className="stone" d="M150 58h22v74h-22zM182 58h22v74h-22zM172 82h10v50h-10zM204 88h50v44h-50z" />
      <path className="slate" d="M202 90l8-14h40l8 14zM218 76L222 34L226 76z" />
      <circle className="window" cx="177" cy="96" r="7" />
      <path className="window" d="M156 82v-14a5 5 0 0 1 10 0v14zM188 82v-14a5 5 0 0 1 10 0v14zM154 132v-14a6 6 0 0 1 12 0v14zM171 132v-16a6 6 0 0 1 12 0v16zM190 132v-14a6 6 0 0 1 12 0v14zM212 122v-18a3 3 0 0 1 6 0v18zM226 122v-18a3 3 0 0 1 6 0v18zM240 122v-18a3 3 0 0 1 6 0v18z" />
      <g className="water">{wide(130)}</g>
      <Ripples y={138} />
      <g className="stone">{wide(158)}</g>
      <g className="shade">{wide(158, 4)}</g>
      <Row from={-1440} to={1500} step={104}>
        {(x) => (
          <g>
            <path fill="light-dark(#1f6b4a, #1b4c3a)" d={`M${x} 140h92v22h-92zM${x + 2} 116h88l2 6h-92z`} />
            <path fill="light-dark(#2c8a60, #24604a)" d={`M${x} 162h92v3h-92z`} />
            <path className="dark" d={`M${x + 3} 122h2v18h-2zM${x + 87} 122h2v18h-2z`} />
            <Books x={x + 8} y={141} count={12} />
          </g>
        )}
      </Row>
    </>
  ),
  louvre: (
    <>
      <Floor />
      <path className="gold" d="M124 34h56v72h-56z" />
      <path className="iron" d="M129 39h46v62h-46z" />
      <path fill="#7c8a55" d="M129 39h46v26q-20 8-46 0z" />
      <path fill="#2c2018" d="M138 76q-3-28 14-29t15 29q8 6 8 25h-46q0-20 9-25z" />
      <path fill="#e6bf8b" d="M144 63q0-12 8-12t8 12q-1 11-8 12t-8-12zM142 80q10 8 20 0l2 8q-12 6-24 0z" />
      <path fill="#2c2018" d="M147 61h3v1.500h-3zM154 61h3v1.500h-3zM148 68q4 3 8-.5q-3 4.5-8 .5z" />
      <path className="glass" opacity=".5" d="M120 30h64v80h-64z" />
      <path className="seam" d="M120 30h64v80h-64z" />
      <path className="gold" d="M216 22h190v96h-190z" />
      <path className="copper" d="M222 28h184v84h-184z" />
      <path className="white" d="M230 28h10v50h-10zM254 28h10v50h-10zM286 28h10v50h-10zM222 88h184v8h-184z" />
      <Row from={228} to={390} step={11}>
        {(x, index) => (
          <g>
            <path className={['pop', 'gold', 'slate', 'warm'][index % 4]} d={`M${x - 4} 96q0-12 4-12t5 12z`} />
            <circle cx={x} cy="81" r="3.2" fill="#e6bf8b" />
          </g>
        )}
      </Row>
      <path className="iron" d="M108 152v-28h3v28zM192 152v-28h3v28z" />
      <path fill="none" className="cord" stroke="#c01038" strokeWidth="3" d="M110 127Q150 142 194 127" />
      <path className="iron" d="M103 152h13v4h-13zM187 152h13v4h-13z" />
      <Lamp x={152} y={12} />
    </>
  ),
  montmartre: (
    <>
      <path className="far" d={hills(150, 20, 150, 20)} />
      <path className="mid" d="M-1500 200V150Q40 150 120 104H240Q300 140 1600 156V200z" />
      <path className="white" d="M130 74h90v32h-90z" />
      <path className="white" d="M156 66Q154 28 175 14Q196 28 194 66zM130 74q-2-18 9-24q11 6 9 24zM202 74q-2-18 9-24q11 6 9 24zM172 14h6V4h-6z" />
      <path className="shade" d="M175 14Q196 28 194 66h-10q2-32-9-52zM211 50q11 6 9 24h-7z" />
      <path className="window" d="M160 106V90a5 5 0 0 1 10 0v16zM171 106V90a5 5 0 0 1 10 0v16zM182 106V90a5 5 0 0 1 10 0v16zM170 60v-12a5 5 0 0 1 10 0v12z" />
      <path className="stone" d="M156 106h38l5 10h-48zM151 116h48l6 12h-60zM145 128h60l8 14h-76zM137 142h76l10 18h-96z" />
      <path className="seam" d="M151 116h48M145 128h60M137 142h76" />
      <Row from={228} to={310} step={15}>
        {(x, index) => (
          <g>
            <path className="iron" d={`M${x} ${134 + index * 4}v-14h2v14z`} />
            <path className="near" d={`M${x - 7} ${122 + index * 4}q8-10 16 0q-8 5-16 0z`} />
          </g>
        )}
      </Row>
      <g className="stone">{wide(158)}</g>
      <path className="slate" d="M36 88h82v70h-82z" />
      <text x="44" y="104" className="white" fontSize="8">
        je t’aime
      </text>
      <text x="70" y="118" className="white" fontSize="8">
        ti amo
      </text>
      <text x="44" y="132" className="white" fontSize="7">
        ich liebe dich
      </text>
      <path className="pop" d="M98 150q-6-6-1-8q3 0 3 3q1-3 4-3q4 3-6 8z" />
      <g>
        <path className="iron" d="M232 194l16-78h4l-13 78zM268 194l-16-78h-4l13 78zM234 162h34v4h-34z" />
        <path className="white" d="M228 118h46v44h-46z" />
        <circle cx="251" cy="138" r="9" fill="#f3c9a5" />
        <path className="iron" d="M241 138q-2-14 10-14t10 14q-4-8-10-8t-10 8z" />
        <path className="pop" d="M238 160q2-12 13-12t13 12z" />
      </g>
    </>
  ),
}

/** Stimmung je Ort, siehe scenes.css. «nuit» bleibt auch am Tag dunkel. */
export const sightMoods: Record<SightId, string> = {
  chaumont: 'lac',
  automates: 'innen honig',
  latenium: 'aube',
  bastions: 'rose',
  cern: 'lac',
  escalade: 'nuit',
  tetedor: 'aube',
  traboule: 'rose',
  lumieres: 'nuit',
  calanque: 'mer',
  if: 'mer',
  vieuxport: 'sable',
  canal: 'brique',
  minotaure: 'brique',
  espace: 'lac',
  dune: 'sable',
  citeduvin: 'aube',
  cannele: 'innen honig',
  ligneverte: 'lac',
  pommeraye: 'rose',
  lu: 'mer',
  zinneke: 'aube',
  bd: 'rose',
  grandplace: 'aube',
  montroyal: 'rose',
  reso: 'innen nebel',
  bagel: 'innen puder',
  ngor: 'mer',
  goree: 'mer',
  ceebu: 'innen honig',
  orangerie: 'lac',
  horloge: 'innen puder',
  noel: 'nuit',
  bouquinistes: 'aube',
  louvre: 'innen nebel',
  montmartre: 'rose',
}
