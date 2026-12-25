import type { ReactNode } from 'react'
import type { Breed } from '../lib/dog'

/** Was die Hunderassen unterscheidet. Gezeichnet auf den sitzenden Hund in Friends.tsx, 120 breit, Mitte bei x = 60. */
const Pair = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform="matrix(-1 0 0 1 120 0)">{children}</g>
  </>
)

/** Hängende Ohren wippen, stehende zucken. Hinter dem Kopf liegen die stehenden. */
export const earsBehind: Partial<Record<Breed['ears'], ReactNode>> = {
  spitz: (
    <Pair>
      <g className="ear-up">
        <path className="ear" d="M29 38Q26 8 34-6Q50 4 58 20z" />
        <path className="ear-in" d="M35 28Q32 12 36 3Q45 10 50 20z" />
      </g>
    </Pair>
  ),
  gross: (
    <Pair>
      <g className="ear-up">
        <path className="ear" d="M29 42Q10 10 22-8Q34-16 44 2Q50 12 54 22z" />
        <path className="ear-in" d="M31 30Q20 8 26-1Q33-4 38 8Q42 16 44 22z" />
      </g>
    </Pair>
  ),
}

export const earsFront: Partial<Record<Breed['ears'], ReactNode>> = {
  schlapp: (
    <>
      <path className="ear" d="M34 22Q12 20 10 46Q9 68 20 70Q30 68 32 48Q33 34 40 24z" />
      <path className="ear right" d="M86 22Q108 20 110 46Q111 68 100 70Q90 68 88 48Q87 34 80 24z" />
    </>
  ),
  lang: (
    <Pair>
      <path className="ear" d="M36 22Q12 22 8 54Q5 86 18 90Q31 88 32 62Q33 38 42 25z" />
    </Pair>
  ),
  kipp: (
    <Pair>
      <path className="ear" d="M30 38Q22 12 32 4Q46 6 54 20Q40 24 30 38z" />
      <path className="ear-fold" d="M32 4Q14 8 13 28Q22 30 34 20Q36 10 32 4z" />
    </Pair>
  ),
  puschel: (
    <Pair>
      <g className="ear">
        {[
          [29, 28, 10],
          [20, 38, 11],
          [17, 51, 12],
          [20, 64, 11],
          [28, 55, 8],
        ].map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    </Pair>
  ),
  feder: (
    <Pair>
      <path className="ear" d="M38 20Q18 19 14 42Q11 56 13 66L17 63Q17 72 20 75L24 70Q26 75 29 74Q33 62 32 48Q33 34 42 24z" />
      <path className="gloss" d="M21 40Q19 48 20 57" />
    </Pair>
  ),
  locken: (
    <Pair>
      <g className="ear">
        <path d="M38 20Q22 20 15 36Q8 52 10 68Q8 78 16 82Q24 88 30 80Q36 72 33 58Q31 40 40 28z" />
        <path className="curl" d="M22 34q6-4 9 1M16 47q6-5 10 0M15 60q6-5 10 0M16 72q6-5 10 0" />
      </g>
    </Pair>
  ),
}

export const tails: Record<Breed['tail'], ReactNode> = {
  normal: <path className="tail" d="M88 126Q112 122 110 96Q109 86 103 88Q99 90 101 98Q102 110 84 112z" />,
  ring: <path className="tail ring" d="M86 124Q100 124 101 108Q101 96 92 96Q84 98 88 106" />,
  stummel: <circle className="tail" cx="90" cy="120" r="7" />,
  busch: <path className="tail" d="M84 130Q122 132 116 88Q113 74 104 82Q108 92 98 98Q104 108 84 110z" />,
  pompon: (
    <g className="tail">
      <path d="M84 124Q98 122 102 104L97 102Q94 114 82 116z" />
      <circle cx="101" cy="98" r="10" />
    </g>
  ),
  fahne: <path className="tail" d="M84 128Q104 130 114 118Q122 116 119 108Q126 102 119 96Q122 86 112 86Q104 78 99 88Q92 92 97 100Q92 110 82 112z" />,
}

/** Muster im Gesicht */
export const marks: Partial<Record<NonNullable<Breed['mark']>, ReactNode>> = {
  fleck: <path className="patch" d="M62 14Q92 14 94 48Q94 58 90 66Q70 64 66 46Q64 28 62 14z" />,
  maske: <path className="fur-light" d="M27 56Q30 36 45 38Q56 41 60 26Q64 41 75 38Q90 36 93 56Q92 86 60 88Q28 86 27 56z" />,
  backen: (
    <>
      <path className="fur-light" d="M26.5 58Q38 54 45 62L60 54L75 62Q82 54 93.5 58Q91 86 60 88Q29 86 26.5 58z" />
      <Pair>
        <ellipse className="patch" cx="45" cy="35" rx="5" ry="3.6" transform="rotate(-18 45 35)" />
      </Pair>
    </>
  ),
  blesse: <path className="fur-light" d="M60 14Q51 14 54 32Q55 46 44 60H76Q65 46 66 32Q69 14 60 14z" />,
  dreifarbig: (
    <>
      <Pair>
        <ellipse className="patch" cx="37" cy="68" rx="9" ry="10" />
        <ellipse className="patch" cx="44" cy="36" rx="4.6" ry="3.4" />
      </Pair>
      <path className="fur-light" d="M60 14Q52 14 55 32Q56 46 46 60H74Q64 46 65 32Q68 14 60 14z" />
    </>
  ),
  punkte: (
    <g className="patch">
      {[
        [48, 24, 4.5],
        [64, 20, 3],
        [78, 29, 5],
        [59, 35, 3],
        [34, 57, 4],
        [88, 60, 3.5],
        [37, 75, 3],
      ].map(([x, y, r]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  ),
  harlekin: (
    <>
      <path className="patch" d="M60 14Q92 14 94 48Q96 86 60 88Q24 86 26 48Q28 14 60 14z" />
      <Pair>
        <ellipse className="brow" cx="45" cy="36" rx="5" ry="3" transform="rotate(-14 45 36)" />
        <path className="brow" d="M31 56q5-3 8 2q3 6-1 11q-6 1-8-5q-1-5 1-8z" />
      </Pair>
      <path className="brow" d="M54 19q6-4 12 0q3 6-2 10q-6 1-9-3q-3-4-1-7z" />
    </>
  ),
  glanz: (
    <>
      <path className="gloss" d="M47 25Q53 19 61 19" />
      <Pair>
        <path className="gloss" d="M41 36q4-3 8-1" />
      </Pair>
    </>
  ),
  toller: (
    <Pair>
      <ellipse className="patch" cx="45" cy="35" rx="5" ry="3.2" transform="rotate(-14 45 35)" />
    </Pair>
  ),
  brauen: (
    <Pair>
      <ellipse className="patch" cx="45" cy="36" rx="4.6" ry="3.4" />
    </Pair>
  ),
}

/** Muster am Körper */
export const bodyMarks: Partial<Record<NonNullable<Breed['mark']>, ReactNode>> = {
  punkte: (
    <g className="patch">
      {[
        [38, 104, 4],
        [82, 108, 4.5],
        [36, 126, 3.5],
        [86, 128, 4],
        [58, 122, 3],
        [66, 132, 2.5],
      ].map(([x, y, r]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  ),
  harlekin: (
    <>
      <Pair>
        <g className="fur">
          {[
            [34, 100, 5],
            [31, 111, 6],
            [30, 123, 6],
            [31, 134, 5],
          ].map(([x, y, r]) => (
            <circle key={y} cx={x} cy={y} r={r} />
          ))}
        </g>
      </Pair>
      <path className="patch spot" d="M35 92Q29 104 30 114Q38 118 42 108Q44 98 41 90zM85 92Q90 102 91 112Q84 114 80 104Q79 96 81 90z" />
      <path className="curl" d="M50 104q4-4 8 0M62 112q4-4 8 0M51 120q4-4 8 0M62 128q4-4 8 0M35 124q4-4 8 0M77 122q4-4 8 0M36 134q4-4 8 0M76 133q4-4 8 0" />
    </>
  ),
  glanz: (
    <>
      <path className="fur-dark" d="M45 94Q60 104 75 94L74 108L70 106L70 118L65 115L62 126L58 116L52 119L51 107L46 109z" />
      <Pair>
        <path className="fur-dark" d="M33 104Q29 114 29 122L24 122Q26 129 29 130L25 133Q28 139 34 139L37 120z" />
        <path className="gloss" d="M39 100Q36 110 37 121M44 122Q42 128 43 133" />
      </Pair>
    </>
  ),
  toller: (
    <>
      <path className="fur-light" d="M42 92Q60 104 78 92Q81 104 74 108Q75 118 67 120Q65 129 59 131Q54 126 53 119Q45 117 46 108Q39 103 42 92z" />
      <Pair>
        <path className="fur-dark" d="M36 90Q30 98 33 104L28 104Q29 112 34 114L27 116Q30 124 37 122Q42 104 41 90z" />
        <path className="fur-light" d="M32.4 136Q31 144 38 144h14q.8-4 1-7q-5-3-10 0t-10.6-1z" />
      </Pair>
    </>
  ),
  dreifarbig: (
    <Pair>
      <path className="patch" d="M33.5 126Q32 134 32 138q-1 6 6 6h14q1.5-9 1-18z" />
      <path className="fur-light" d="M32 137q-1 7 6 7h14q.8-4 1-7z" />
    </Pair>
  ),
  blesse: (
    <Pair>
      <path className="fur-light" d="M33 130Q32 134 32 138q-1 6 6 6h14q1-7 1-14z" />
    </Pair>
  ),
}

const tufts: Record<NonNullable<Breed['fluff']>, number[][]> = {
  krone: [
    [44, 16, 10],
    [56, 9, 11],
    [70, 10, 11],
    [79, 18, 9],
  ],
  rundum: [
    [40, 22, 11],
    [52, 14, 11],
    [68, 14, 11],
    [80, 22, 11],
    [31, 72, 9],
    [89, 72, 9],
    [40, 82, 9],
    [80, 82, 9],
    [60, 87, 9],
  ],
  wuschel: [
    [37, 23, 9],
    [47, 15, 10],
    [60, 12, 10],
    [73, 15, 10],
    [83, 23, 9],
  ],
}

export const Fluff = ({ kind, className = 'fur' }: { kind: NonNullable<Breed['fluff']>; className?: string }) => (
  <g className={className}>
    {tufts[kind].map(([x, y, r]) => (
      <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
    ))}
  </g>
)

/** Ohr des schlafenden Hundes, der zur Seite liegt */
export function SleepingEar({ ears }: { ears: Breed['ears'] }) {
  if (ears === 'spitz' || ears === 'gross' || ears === 'kipp') return <path className="ear" d="M38 60Q44 36 56 32Q66 42 66 66Q52 56 38 60z" />
  if (ears === 'puschel' || ears === 'locken')
    return (
      <g className="ear">
        {[
          [54, 64, 9],
          [62, 74, 10],
          [62, 87, 9],
        ].map(([x, y, r]) => (
          <circle key={y} cx={x} cy={y} r={r} />
        ))}
      </g>
    )
  return <path className="ear" d="M44 57Q64 52 72 70Q80 92 66 96Q54 92 52 76Q51 64 44 57z" />
}
