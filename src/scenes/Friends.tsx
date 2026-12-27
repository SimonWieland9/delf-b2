import type { CSSProperties, ReactNode } from 'react'
import { breedOf, dogOf, type DogLook } from '../lib/dog'
import { useStore } from '../lib/store'
import { worn, type OutfitId } from '../lib/wardrobe'
import { bodyMarks, earsBehind, earsFront, Fluff, marks, SleepingEar, tails } from './breeds'

/** Kirschen, Daumen, Pfote und die Hündin Cerise. Farben in friends.css. */

export function Cherries({ className = '' }: { className?: string }) {
  return (
    <svg className={`cherries ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <path className="stem" d="M14 32Q16 16 30 7M34 33Q35 18 30 7" />
      <path className="leaf" d="M30 7Q36-1 47 5Q42 15 30 7z" />
      <circle className="cherry" cx="13.5" cy="34" r="10.5" />
      <circle className="cherry" cx="34" cy="36" r="10.5" />
      <path className="shine" d="M7.5 33a6.5 6.5 0 0 1 4-5.5M28 35a6.5 6.5 0 0 1 4-5.5" />
    </svg>
  )
}

export function Thumb({ className = '' }: { className?: string }) {
  return (
    <svg className={`thumb ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <path className="cuff" d="M3 23h9v20H3z" />
      <path className="hand" d="M12 24q8-4 10-15q1-5 5-5q5 0 5 7q0 4-2 9h10q5 0 5 4.5q0 3-2.5 4q2 1.3 1.5 4t-3.5 3.5q1.3 1.5.5 4t-3.5 2.7q.8 4.3-4.5 4.3H22q-6 0-10-4z" />
      <path className="fold" d="M34 28.5h8.5M34 36h6.5M33 42.7h4" />
    </svg>
  )
}

export function Paw({ className = '' }: { className?: string }) {
  return (
    <svg className={`paw ${className}`} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <ellipse cx="9" cy="22" rx="5" ry="6.5" />
      <ellipse cx="18.5" cy="12" rx="5" ry="7" />
      <ellipse cx="30" cy="12" rx="5" ry="7" />
      <ellipse cx="39.5" cy="22" rx="5" ry="6.5" />
      <path d="M24 21q7 0 11 9.5t-3.5 11q-3.5.5-7.5-1q-4 1.5-7.5 1q-7.5-1.5-3.5-11T24 21z" />
    </svg>
  )
}

/** Was Cerise am Hals trägt */
const neckwear: Partial<Record<OutfitId, ReactNode>> = {
  faesschen: (
    <g>
      <path fill="#7a4a2b" d="M34 82Q60 100 86 82L88 90Q60 108 32 90z" />
      <rect x="42" y="98" width="36" height="22" rx="9" fill="#b9782f" />
      <path fill="none" stroke="#7a4a2b" strokeWidth="3" d="M49 98.5V119.5M71 98.5V119.5" />
      <path fill="#d8232a" d="M53 102H67V116H53z" />
      <path fill="#ffffff" d="M58.5 104H61.5V107.5H65V110.5H61.5V114H58.5V110.5H55V107.5H58.5z" />
    </g>
  ),
  wax: (
    <g>
      <path fill="#14705f" d="M34 82Q60 100 86 82L88 92L62 124L32 92z" />
      <path fill="none" stroke="#ffc21f" strokeWidth="2.6" d="M34 90L62 119L86 90" />
      {[
        [50, 97],
        [70, 97],
        [61, 109],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="5" fill="#ffc21f" />
          <circle cx={x} cy={y} r="2.6" fill="#d8402b" />
        </g>
      ))}
    </g>
  ),
}

/** Was Cerise auf dem Kopf trägt. Gezeichnet auf dem Kopf der sitzenden Hündin. */
const wear: Partial<Record<OutfitId, ReactNode>> = {
  toque: (
    <g fill="#ffffff">
      <path d="M36 20Q20 12 30-4Q38-14 50-6Q60-18 72-6Q86-14 92-2Q98 12 84 20z" />
      <path fill="#e6e1ef" d="M36 14Q60 6 84 14L85 26Q60 18 35 26z" />
    </g>
  ),
  suedwester: (
    <g>
      <path fill="#ffcc26" d="M34 22Q36-4 60-4T86 22z" />
      <path fill="#f2b90f" d="M16 30Q20 20 34 17Q60 8 86 17Q100 20 104 30Q84 22 60 22T16 30z" />
      <path fill="none" stroke="#d99a00" strokeWidth="2" d="M60-4V14M46 0Q44 8 44 14M74 0Q76 8 76 14" />
    </g>
  ),
  tuque: (
    <g>
      <circle cx="60" cy="-8" r="8" fill="#ffffff" />
      <path fill="#2257a6" d="M32 24Q32-6 60-6T88 24z" />
      <path fill="none" stroke="#ffffff" strokeWidth="4" d="M37 10Q60 2 83 10" />
      <path fill="#e8eef9" d="M31 18Q60 8 89 18V29Q60 19 31 29z" />
    </g>
  ),
  schleife: (
    <g className="red">
      <path d="M78 20Q62 6 62 20T78 20zM78 20Q94 6 96 19T78 20z" />
      <circle className="red-dark" cx="78" cy="20" r="4.5" />
    </g>
  ),
  beret: (
    <g className="red">
      <path d="M26 26Q20 4 58 3T98 22Q92 32 60 26T26 26z" />
      <path className="red-dark" d="M58 4q0-5 4-6q2 3 0 6zM30 25Q60 18 92 25Q92 30 60 27T30 28z" />
    </g>
  ),
  brille: (
    <g className="black">
      <path d="M34 39h23q1 17-11 17T34 39zM63 39h23q0 17-12 17T63 39z" />
      <path className="line" d="M56 42q4-3 8 0M34 41l-7-3M86 41l7-3" />
      <path className="glint" d="M39 43l5 0l-4 7zM68 43l5 0l-4 7z" />
    </g>
  ),
  kopfhoerer: (
    <g className="violet">
      <path className="band" d="M20 46Q20 6 60 6T100 46" />
      <rect x="12" y="38" width="16" height="24" rx="7" />
      <rect x="92" y="38" width="16" height="24" rx="7" />
    </g>
  ),
  kirschen: (
    <g className="red">
      <path className="stem" d="M16 64q-4 6-6 14M16 64q4 6 6 14M104 64q-4 6-6 14M104 64q4 6 6 14" />
      <circle cx="9" cy="81" r="5" />
      <circle cx="23" cy="81" r="5" />
      <circle cx="97" cy="81" r="5" />
      <circle cx="111" cy="81" r="5" />
    </g>
  ),
  blumen: (
    <g>
      <path className="stem" d="M28 28Q60 8 92 28" />
      {[
        [30, 26, 'red'],
        [44, 19, 'gold'],
        [60, 16, 'violet'],
        [76, 19, 'gold'],
        [90, 26, 'red'],
      ].map(([x, y, tone]) => (
        <g key={x} className={tone as string} transform={`translate(${x} ${y})`}>
          <path d="M0-7q5 0 4 4q5 0 3 5q-2 4-5 2q-1 4-4 3t-3-3q-4 1-5-3t4-4q-1-4 6-4z" />
          <circle className="heart" r="2.2" />
        </g>
      ))}
    </g>
  ),
  krone: (
    <g className="gold">
      <path d="M36 22L32 0L46 10L60-4L74 10L88 0L84 22Q60 14 36 22z" />
      <path className="gems" d="M48 14l3 3l-3 3l-3-3zM60 11l3 3l-3 3l-3-3zM72 14l3 3l-3 3l-3-3z" />
    </g>
  ),
  doktorhut: (
    <g className="black">
      <path d="M38 12v12q22-9 44 0V12z" />
      <path d="M60-6L102 8L60 20L18 8z" />
      <path className="tassel" d="M60 7L94 12v14" />
      <circle className="gold" cx="94" cy="28" r="4" />
    </g>
  ),
}

/** Cerise reist mit. Nach einer Behandlung trägt sie einen Trichter (`cone`). Ohne Angabe hat sie Rasse, Fell und Kleider, die im Zimmer gewählt sind. */
export function Dog({ mood = 'sit', cone, className = '', outfit, look, plain }: { mood?: 'sit' | 'happy' | 'sleep' | 'eat' | 'sad' | 'sick'; cone?: boolean; className?: string; outfit?: OutfitId; look?: DogLook; plain?: boolean }) {
  const state = useStore()
  // Ein fremder Hund trägt nicht, was Cerise gerade anhat.
  const wearing = plain ? undefined : (outfit ?? worn(state))
  const { breed: id, coat: index, eyes, scarf } = look ?? dogOf(state)
  const breed = breedOf(id)
  const coat = breed.coats[index]
  const colors = {
    '--fur': coat.fur,
    '--fur-light': coat.light,
    '--fur-dark': coat.dark,
    '--patch': coat.patch,
    '--ear': coat.ear,
    '--iris': eyes,
    '--scarf': scarf,
    ...(coat.muzzle && { '--muzzle': coat.muzzle }),
    ...(coat.nose && { '--snout': coat.nose }),
    ...(coat.deep && { '--on-fur': '#efe6dc' }),
  } as CSSProperties
  const size = breed.size ?? 1
  // Ein Harlekin hat einen dunkleren Kopf auf weissem Körper.
  const headFur = breed.mark === 'harlekin' ? 'patch' : 'fur'
  if (mood === 'sleep') {
    return (
      <svg className={`dog sleep ${className}`} style={colors} viewBox="0 0 160 110" aria-hidden="true">
        <ellipse className="ground" cx="80" cy="100" rx="70" ry="7" />
        <g className="breath">
          <path className="fur" d="M22 98Q6 60 52 42T138 62Q156 98 128 100H34q-8 0-12-2z" />
          {breed.mark === 'fleck' && <path className="patch" d="M84 38Q112 34 130 54Q118 74 94 66Q78 56 84 38z" />}
          {breed.mark === 'harlekin' && <path className="patch spot" d="M88 41Q112 38 126 52Q118 68 100 62Q86 54 88 41z" />}
          {breed.mark === 'punkte' && <path className="spots" d="M88 50h0M104 46h0M120 58h0M98 66h0M114 76h0M132 78h0M92 84h0" />}
        </g>
        <path className="fur-dark" d="M134 92Q152 78 146 60Q158 68 154 86T128 101H84q-6-9 6-10z" />
        <path className="scarf" d="M50 66Q62 78 78 74L74 90Q56 94 44 84z" />
        <path className={headFur} d="M14 84Q14 58 40 56T70 78Q72 98 46 100H24q-10-4-10-16z" />
        <SleepingEar ears={breed.ears} />
        <path className="line eyes" d="M27 80q5 4 10 0M20 92q5 3 9 0" />
        <ellipse className="nose" cx="17" cy="86" rx="5" ry="4" />
        <g className="zzz">
          <path d="M34 34h9l-9 10h9" />
          <path d="M50 14h12l-12 14h12" />
        </g>
      </svg>
    )
  }
  return (
    <svg className={`dog ${mood} ${className}`} style={colors} viewBox="0 0 120 150" overflow="visible" aria-hidden="true">
      <ellipse className="ground" cx="60" cy="143" rx="42" ry="6" />
      <g transform={size === 1 ? undefined : `translate(${60 - 60 * size} ${144 - 144 * size}) scale(${size})`}>
        {tails[breed.tail]}
        <path className="fur" d="M36 88Q24 118 28 142H92Q96 118 84 88z" />
        {breed.mark !== 'toller' && <path className="fur-light" d="M48 96Q60 104 72 96Q76 122 70 142H50Q44 122 48 96z" />}
        <path className="fur" d="M36 116Q34 132 32 138q-1 6 6 6h14q3-14 0-28zM84 116q2 16 4 22q1 6-6 6H68q-3-14 0-28z" />
        {breed.mark && bodyMarks[breed.mark]}
        <path className={breed.mark && ['blesse', 'dreifarbig', 'harlekin', 'toller'].includes(breed.mark) ? 'line' : 'line on-fur'} d="M40 138v5M45 138v5M75 138v5M80 138v5" />
        <path className="fur" d="M40 74h40v16H40z" />
        {(wearing && neckwear[wearing]) ?? (
          <>
            <path className="scarf" d="M34 82Q60 100 86 82L88 92Q60 110 32 92z" />
            <path className="scarf-dark" d="M56 98L72 96L68 118Q58 112 56 98z" />
          </>
        )}
        <g className="head">
          {cone && <path className="cone" d="M60 88Q30 86 8 34Q30 2 60 2T112 34Q90 86 60 88z" />}
          {earsBehind[breed.ears]}
          <path className="fur" d={breed.slim ? 'M60 13Q88 13 90 44Q89 66 77 78Q70 89 60 89T43 78Q31 66 30 44Q32 13 60 13z' : 'M60 14Q92 14 94 48Q96 86 60 88Q24 86 26 48Q28 14 60 14z'} />
          {breed.mark && marks[breed.mark]}
          {breed.fluff && <Fluff kind={breed.fluff} className={headFur} />}
          {earsFront[breed.ears]}
          <path className={breed.flat ? 'patch' : 'muzzle-fur'} d={breed.flat ? 'M60 50Q84 50 85 68Q84 86 72 84Q64 82 60 78Q56 82 48 84Q36 86 35 68Q36 50 60 50z' : breed.slim ? 'M60 46Q71 50 75 68Q75 87 60 87T45 68Q49 50 60 46z' : 'M60 52Q78 54 78 70Q76 86 60 86T42 70Q42 54 60 52z'} />
          {mood === 'happy' || mood === 'eat' ? (
            <path className={breed.mark === 'maske' ? 'line' : 'line eyes'} d="M40 48q5.5-8 11 0M69 48q5.5-8 11 0" />
          ) : mood === 'sad' || mood === 'sick' ? (
            <>
              <path className={breed.mark === 'maske' ? 'line' : 'line eyes'} d="M39 44q6 1 11-4M81 44q-6 1-11-4" />
              <ellipse className="iris" cx="46" cy="51" rx="4.5" ry={mood === 'sick' ? 1.6 : 4.5} />
              <ellipse className="iris" cx="74" cy="51" rx="4.5" ry={mood === 'sick' ? 1.6 : 4.5} />
              {mood === 'sad' && <path className="spark" d="M46 48a1.5 1.5 0 1 0 .1 0zM74 48a1.5 1.5 0 1 0 .1 0z" />}
            </>
          ) : (
            <g className="blink">
              <ellipse className="iris" cx="46" cy="47" rx="5" ry="6" />
              <ellipse className="iris" cx="74" cy="47" rx="5" ry="6" />
              <circle className="nose" cx="46" cy="47.5" r="3.3" />
              <circle className="nose" cx="74" cy="47.5" r="3.3" />
              <circle className="spark" cx="47.7" cy="45" r="1.6" />
              <circle className="spark" cx="75.7" cy="45" r="1.6" />
            </g>
          )}
          {mood === 'happy' && <path className="tongue" d="M53 73h14v8q0 8-7 8t-7-8z" />}
          <path className={breed.flat || (coat.deep && breed.id !== 'shiba') ? 'line muzzle' : 'line'} d="M60 64v6M48 70q6 7 12 0q6 7 12 0" />
          <path className="nose" d="M52 59q8-5 16 0q0 7-8 8q-8-1-8-8z" />
          {mood === 'sick' ? (
            <g>
              <path className="thermometer" d="M68 74L92 84" />
              <path className="mercury" d="M68 74L82 80" />
              <path className="ice" d="M38 20Q40 2 58 4L62-2L66 4Q84 4 84 20Q60 30 38 20z" />
              <path className="ice-cubes" d="M48 14l5-3l3 5l-5 3zM64 12l6-1l0 6l-6 0z" />
            </g>
          ) : (
            wearing && wear[wearing] && !cone && <g className="wear">{wear[wearing]}</g>
          )}
          {cone && <path className="cone front" d="M60 88Q30 86 8 34Q26 66 60 68T112 34Q90 86 60 88z" />}
        </g>
      </g>
    </svg>
  )
}
