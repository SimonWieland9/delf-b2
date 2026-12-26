/**
 * Gezeichnete Zeichen für Bereiche, Übungen und Spiele, in der Art der Reiseorte: flächig, Licht von links.
 * Sie heissen wie bei Lucide, das nur noch die kleinen Bedienzeichen liefert (Pfeil, Haken, Schliessen).
 * Klassen: `a` Farbe des Bereichs, `b` ihr Schatten, `p` Papier, `q` sein Schatten, `k` dunkel, `y` Sonne, `r` Kirsche, `w` weiss.
 */
import type { ComponentType, ReactNode } from 'react'

export interface SignProps {
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}
export type Sign = ComponentType<SignProps>

const sign = (drawing: ReactNode): Sign =>
  function Drawn({ className = '' }) {
    return (
      <svg className={`sign ${className}`} viewBox="0 0 48 48" aria-hidden="true">
        {drawing}
      </svg>
    )
  }

const letter = (text: string, x: number, y: number, size: number, fill: string) => (
  <text className={fill} x={x} y={y} fontSize={size}>
    {text}
  </text>
)

const heart = 'M24 43Q4 30 4 17Q4 6 14 6Q21 6 24 13Q27 6 34 6Q44 6 44 17Q44 30 24 43Z'

export const Headphones = sign(
  <>
    <path className="line k" strokeWidth="4.5" d="M9 30V24a15 15 0 0 1 30 0v6" />
    <rect className="y" x="12" y="27" width="6" height="15" rx="2.5" />
    <rect className="y" x="30" y="27" width="6" height="15" rx="2.5" />
    <rect className="a" x="4" y="25" width="10" height="19" rx="4.5" />
    <rect className="b" x="34" y="25" width="10" height="19" rx="4.5" />
  </>,
)
export const BookOpen = sign(
  <>
    <path className="a" d="M2 13h44v29H2z" />
    <path className="p" d="M24 13Q14 5 5 9V37Q14 33 24 40Z" />
    <path className="q" d="M24 13Q34 5 43 9V37Q34 33 24 40Z" />
    <path className="line a" strokeWidth="2" d="M9.5 15.500Q15 14 20 17.500M9.5 21.500Q15 20 20 23.500M9.5 27.500Q15 26 20 29.5" />
    <path className="r" d="M32 8.500l6-.8V22l-3-3-3 3.500z" />
  </>,
)
export const PenLine = sign(
  <>
    <path className="line a" strokeWidth="3.5" d="M5 43Q12 38 18 42T30 42T43 40" />
    <g transform="rotate(42 27 19)">
      <path className="r" d="M22 2h10v-1q0-3-5-3t-5 3z" />
      <path className="q" d="M22 2h10v4H22z" />
      <path className="y" d="M22 6h10v22H22z" />
      <path className="shadow" d="M27 6h5v22h-5z" />
      <path className="p" d="M22 28h10l-5 11z" />
      <path className="k" d="M25 34.500h4L27 39z" />
    </g>
  </>,
)
export const Mic = sign(
  <>
    <path className="line k" strokeWidth="3.5" d="M10 21a14 14 0 0 0 28 0M24 35v8M15 44h18" />
    <rect className="a" x="15" y="3" width="18" height="27" rx="9" />
    <path className="b" d="M24 3a9 9 0 0 1 9 9v9a9 9 0 0 1-9 9z" />
    <path className="line w" strokeWidth="2" d="M20 11h8M20 16h8M20 21h8" />
  </>,
)
export const Ruler = sign(
  <g transform="rotate(-45 24 24)">
    <path className="y" d="M0 15h48v18H0z" />
    <path className="shadow" d="M0 28h48v5H0z" />
    <path className="line k" strokeWidth="2" d="M6 15v8M12 15v5M18 15v8M24 15v5M30 15v8M36 15v5M42 15v8" />
  </g>,
)
export const Dices = sign(
  <>
    <g transform="rotate(-12 17 28)">
      <rect className="r" x="4" y="16" width="25" height="25" rx="5" />
      <path className="w" d="M11 20a2.5 2.5 0 1 0 .01 0zM22 32a2.5 2.5 0 1 0 .01 0zM16.5 26a2.5 2.5 0 1 0 .01 0z" />
    </g>
    <g transform="rotate(14 35 15)">
      <rect className="p" x="25" y="5" width="20" height="20" rx="4" />
      <path className="k" d="M31 9a2 2 0 1 0 .01 0zM39 17a2 2 0 1 0 .01 0z" />
    </g>
  </>,
)
export const Languages = sign(
  <>
    <rect className="a" x="14" y="5" width="30" height="24" rx="3" transform="rotate(8 29 17)" />
    <rect className="p" x="3" y="16" width="32" height="26" rx="3" transform="rotate(-5 19 29)" />
    <g transform="rotate(-5 19 29)">{letter('Aa', 19, 36.5, 20, 'k')}</g>
  </>,
)
export const SpellCheck = sign(
  <>
    <path className="p" d="M7 4h34v40H7z" />
    <path className="q" d="M31 4h10v10z" />
    {letter('ç', 24, 31, 32, 'k')}
    <path className="line r" strokeWidth="3" d="M13 39.500q2.8-4 5.5 0t5.5 0t5.5 0t5.5 0" />
  </>,
)
export const Bookmark = sign(
  <>
    <rect className="q" x="9" y="5" width="35" height="27" rx="3" />
    <rect className="p" x="4" y="13" width="35" height="29" rx="3" />
    <path className="line k" strokeWidth="2.5" d="M10 24h11M10 31h16" />
    <path className="r" d="M27 9h8v20l-4-4-4 4z" />
  </>,
)
export const NotebookPen = sign(
  <>
    <rect className="r" x="9" y="4" width="33" height="40" rx="3" />
    <path className="shadow" d="M36 4h3a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3h-3z" />
    <path className="p" d="M16 11h16v11H16z" />
    <path className="line k" strokeWidth="2.5" d="M20 13.500l8 6M28 13.500l-8 6" />
    <path className="line q" strokeWidth="3" d="M5 11h7M5 19h7M5 27h7M5 35h7" />
  </>,
)
export const ListChecks = sign(
  <>
    <rect className="a" x="6" y="7" width="36" height="38" rx="3" />
    <path className="p" d="M11 12h26v28H11z" />
    <rect className="k" x="16" y="3" width="16" height="9" rx="2" />
    <path className="line g" strokeWidth="3" d="M14.5 20l2.5 2.5 4-5M14.5 31l2.5 2.5 4-5" />
    <path className="line k" strokeWidth="2.5" d="M25 21h8M25 32h8" />
  </>,
)
export const GraduationCap = sign(
  <>
    <path className="b" d="M11 23v13q13 8 26 0V23z" />
    <path className="a" d="M11 23v13q6 4 13 4V23z" />
    <path className="k" d="M24 7L1 19l23 12 23-12z" />
    <path className="line y" strokeWidth="2.5" d="M24 19l18 4v12" />
    <path className="y" d="M39 34h6l1.5 9h-9z" />
  </>,
)
export const Layers = sign(
  <>
    <rect className="r" x="16" y="4" width="26" height="33" rx="3" transform="rotate(14 29 20)" />
    <rect className="y" x="11" y="6" width="26" height="33" rx="3" transform="rotate(3 24 22)" />
    <rect className="p" x="6" y="9" width="26" height="33" rx="3" transform="rotate(-7 19 25)" />
    <g transform="rotate(-7 19 25)">{letter('é', 19, 34, 24, 'k')}</g>
  </>,
)
export const Sparkles = sign(
  <>
    <rect className="q" x="12" y="4" width="28" height="36" rx="3" transform="rotate(8 26 22)" />
    <rect className="p" x="7" y="7" width="28" height="36" rx="3" transform="rotate(-4 21 25)" />
    <path className="y" d="M21 12l3.6 8.2 8.9.9-6.7 5.9 1.9 8.7-7.7-4.5-7.7 4.5 1.9-8.7-6.7-5.9 8.9-.9z" />
  </>,
)
export const Stamp = sign(
  <g transform="rotate(-6 24 24)">
    <path className="p" d="M6 4h36v40H6z" />
    <path className="line hole" strokeWidth="4" strokeDasharray="0 6" d="M6 4h36v40H6z" />
    <path className="a" d="M12 10h24v28H12z" />
    <circle className="y" cx="28" cy="19" r="5" />
    <path className="w" d="M12 34l9-12 6 8 4-4 5 7v5H12z" />
  </g>,
)
export const AudioLines = sign(
  <>
    <path className="r" d="M2 23Q13 8 20 11Q24 14 28 11Q35 8 46 23Q36 41 24 41T2 23Z" />
    <path className="k" d="M8 23Q24 15 40 23Q32 33 24 33T8 23Z" />
    <path className="w" d="M13 21.500Q24 17 35 21.500Q24 27 13 21.500Z" />
    <path className="shadow" d="M10 32Q24 39 38 32Q32 41 24 41T10 32Z" />
  </>,
)
export const Speech = AudioLines
export const Repeat2 = sign(
  <>
    <path className="k" d="M24 27l11 19H13z" />
    <circle className="k" cx="24" cy="23" r="22" />
    <circle className="p" cx="24" cy="23" r="19" />
    <path className="r" d="M24 23V4a19 19 0 0 1 16.5 9.500zM24 23l16.5 9.500A19 19 0 0 1 24 42zM24 23L7.5 32.500a19 19 0 0 1 0-19z" />
    <path className="y" d="M24 23l16.5-9.500a19 19 0 0 1 0 19zM24 23L7.5 13.500A19 19 0 0 1 24 4z" />
    <circle className="k" cx="24" cy="23" r="4.5" />
    <path className="k" d="M18-1h12l-6 13z" />
  </>,
)
export const Blocks = sign(
  <>
    <path className="a" d="M3 30h20v13H3z" />
    <path className="r" d="M25 30h20v13H25z" />
    <path className="y" d="M14 15h20v13H14z" />
    <path className="p" d="M22 3h15v10H22z" />
    <path className="shadow" d="M3 39h20v4H3zM25 39h20v4H25zM14 24h20v4H14zM22 10h15v3H22z" />
  </>,
)
export const MessagesSquare = sign(
  <>
    <path className="y" d="M17 6h25q4 0 4 4v15q0 4-4 4v8l-8-8H17z" />
    <path className="a" d="M6 13h24q4 0 4 4v13q0 4-4 4H15l-9 9v-9q-4 0-4-4V17q0-4 4-4z" />
    <path className="line w" strokeWidth="2.5" d="M9 21h18M9 27h11" />
  </>,
)
export const MessageCircle = sign(
  <>
    <path className="a" d="M7 6h34q5 0 5 5v19q0 5-5 5H22L10 45V35H7q-5 0-5-5V11q0-5 5-5z" />
    <path className="w" d="M13 17.500a3 3 0 1 0 .01 0zM24 17.500a3 3 0 1 0 .01 0zM35 17.500a3 3 0 1 0 .01 0z" />
  </>,
)
export const Search = sign(
  <>
    <path className="line r" strokeWidth="7.5" d="M32 32l10 10" />
    <circle className="k" cx="20" cy="20" r="17" />
    <circle className="glass" cx="20" cy="20" r="12.5" />
    <path className="line w" strokeWidth="2.5" d="M12.5 19a8 8 0 0 1 6-6.5" />
  </>,
)
export const PawPrint = sign(
  <>
    <path className="a" d="M24 22c8 0 15 10 15 16 0 5-4 7-8 6q-7-2-14 0c-4 1-8-1-8-6 0-6 7-16 15-16z" />
    <ellipse className="a" cx="7" cy="22" rx="4.5" ry="6" transform="rotate(-22 7 22)" />
    <ellipse className="a" cx="17.5" cy="11" rx="5" ry="7" transform="rotate(-8 17 11)" />
    <ellipse className="b" cx="30.5" cy="11" rx="5" ry="7" transform="rotate(8 31 11)" />
    <ellipse className="b" cx="41" cy="22" rx="4.5" ry="6" transform="rotate(22 41 22)" />
  </>,
)
export const HeartPulse = sign(
  <>
    <path className="r" d={heart} />
    <path className="shadow" d="M36 6.200Q44 7.5 44 17Q44 30 24 43Q38 28 36 6.200Z" />
    <g transform="rotate(-35 24 23)">
      <rect className="p" x="8" y="17.5" width="32" height="11" rx="5.5" />
      <path className="q" d="M19 17.500h10v11H19z" />
      <path className="k" d="M22 20a1.2 1.2 0 1 0 .01 0zM26 20a1.2 1.2 0 1 0 .01 0zM22 24a1.2 1.2 0 1 0 .01 0zM26 24a1.2 1.2 0 1 0 .01 0z" />
    </g>
  </>,
)
export const Zap = sign(
  <>
    <path className="r" d="M29 1L8 27h13l-4 20 23-28H26z" />
    <path className="shadow" d="M26 19h14L17 47l7-20z" />
  </>,
)
export const Timer = sign(
  <>
    <path className="k" d="M19 1h10v5H19zM38 7l5 5-4 4-5-5z" />
    <circle className="k" cx="24" cy="27" r="19" />
    <circle className="p" cx="24" cy="27" r="14.5" />
    <path className="a" d="M24 27V12.500A14.5 14.5 0 0 1 38.5 27z" />
    <circle className="k" cx="24" cy="27" r="3" />
  </>,
)
export const LifeBuoy = sign(
  <>
    <circle className="line r" strokeWidth="12" cx="24" cy="24" r="16" />
    <circle className="line p" strokeWidth="12" cx="24" cy="24" r="16" strokeLinecap="butt" strokeDasharray="12.56 12.56" transform="rotate(22 24 24)" />
  </>,
)
export const Target = sign(
  <>
    <circle className="r" cx="22" cy="26" r="20" />
    <circle className="p" cx="22" cy="26" r="14" />
    <circle className="r" cx="22" cy="26" r="7.5" />
    <path className="line k" strokeWidth="3" d="M22 26L37 11" />
    <path className="y" d="M35 13l1-7 6-5 1 5 5 1-5 6z" />
  </>,
)
export const CalendarDays = sign(
  <>
    <path className="p" d="M5 8h38v36H5z" />
    <path className="r" d="M5 8h38v10H5z" />
    <path className="line k" strokeWidth="3.5" d="M14 4v8M34 4v8" />
    <path className="q" d="M10 23h7v6h-7zM20.5 23h7v6h-7zM31 23h7v6h-7zM10 33h7v6h-7z" />
    <path className="y" d="M20 32h8v8h-8z" />
  </>,
)
export const Stethoscope = sign(
  <>
    <path className="line k" strokeWidth="4" d="M16 13V8q0-3 3-3h10q3 0 3 3v5" />
    <rect className="r" x="3" y="12" width="42" height="31" rx="4" />
    <path className="shadow" d="M3 35h42v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" />
    <path className="w" d="M20.5 18h7v6h6v7h-6v6h-7v-6h-6v-7h6z" />
  </>,
)
export const RotateCcw = sign(
  <>
    <path className="line a" strokeWidth="6.5" strokeLinecap="butt" d="M12 14A16.5 16.5 0 1 1 7.5 27" />
    <path className="b" d="M3 3l2.5 19.500L21 13z" />
  </>,
)
export const Smile = sign(
  <>
    <circle className="y" cx="24" cy="24" r="21" />
    <path className="shadow" d="M36 7a21 21 0 1 1-28 30A24 24 0 0 0 36 7z" />
    <path className="k" d="M17 15a3 3.5 0 1 0 .01 0zM31 15a3 3.5 0 1 0 .01 0z" />
    <path className="line k" strokeWidth="3.2" d="M14 29q10 10 20 0" />
  </>,
)
export const Smartphone = sign(
  <>
    <rect className="k" x="11" y="2" width="26" height="44" rx="5" />
    <path className="a" d="M15 8h18v29H15z" />
    <path className="b" d="M33 14v23H15z" />
    <path className="line w" strokeWidth="3" d="M19 23l4 4 7-8" />
    <circle className="q" cx="24" cy="41.5" r="2" />
  </>,
)
export const FileDown = sign(
  <>
    <path className="p" d="M8 3h23l10 10v32H8z" />
    <path className="q" d="M31 3l10 10H31z" />
    <path className="r" d="M20 17h8v11h7L24 39 13 28h7z" />
  </>,
)
export const Compass = sign(
  <>
    <circle className="y" cx="24" cy="24" r="22" />
    <circle className="p" cx="24" cy="24" r="16.5" />
    <path className="r" d="M35 13L28 27.5 20.5 20z" />
    <path className="k" d="M13 35l7.5-15 7.5 7.500z" />
  </>,
)
export const Volume2 = sign(
  <>
    <path className="k" d="M3 17h9v14H3z" />
    <path className="a" d="M12 17L27 6v36L12 31z" />
    <path className="b" d="M12 24h15v18L12 31z" />
    <path className="line y" strokeWidth="4" d="M33 17q5 7 0 14M39 11q10 13 0 26" />
  </>,
)
export const BookText = sign(
  <>
    <path className="p" d="M9 36h33v8H12q-3 0-3-4z" />
    <path className="a" d="M12 4h30v33H12q-3 0-3 3V7q0-3 3-3z" />
    <path className="b" d="M9 7q0-3 3-3h2v33h-2q-3 0-3 3z" />
    <path className="y" d="M20 11h16v10H20z" />
  </>,
)
export const Drama = sign(
  <>
    <path className="a" d="M20 5q12 3 26 0v16q-2 15-14 17Q21 34 20 20z" />
    <path className="y" d="M2 11q13 4 26 0v16q-1 15-13 18Q3 42 2 27z" />
    <path className="k" d="M7 21q3-3 6 0-3 3-6 0zM17 21q3-3 6 0-3 3-6 0zM7 29q8 3 16 0-2 9-8 9t-8-9z" />
  </>,
)
export const Footprints = sign(
  <>
    <path className="a" d="M7 27Q2 14 6 7q3-5 8-3t6 9q0 7-3 13z" />
    <path className="a" d="M8 31l10-1q2 9-4 9.5-5 .5-6-8.500z" />
    <path className="b" d="M41 33q5-13 1-20-3-5-8-3t-6 9q0 7 3 13z" />
    <path className="b" d="M40 37l-10-1q-2 9 4 9.5 5 .5 6-8.500z" />
  </>,
)
export const Gavel = sign(
  <>
    <path className="k" d="M21 30h6v17h-6z" />
    <circle className="r" cx="24" cy="19" r="18" />
    <circle className="p" cx="24" cy="19" r="13.5" />
    {letter('8', 24, 27, 22, 'k')}
  </>,
)
export const Lightbulb = sign(
  <>
    <path className="y" d="M24 2a16 16 0 0 1 9 29v4H15v-4A16 16 0 0 1 24 2z" />
    <path className="shadow" d="M29 3a16 16 0 0 1 4 28v4h-7Q36 20 29 3z" />
    <path className="k" d="M16 37h16v4H16zM19 42h10v3H19z" />
  </>,
)
export const Pilcrow = sign(
  <>
    <path className="p" d="M7 4h34v40H7z" />
    <path className="a" d="M13 11h22v9H13z" />
    <path className="line k" strokeWidth="2.5" d="M14 26h20M14 32h20M14 38h12" />
  </>,
)
export const Route = sign(
  <>
    <path className="line a" strokeWidth="5" d="M8 40h22q9 0 9-8t-9-8H17q-8 0-8-7t8-8h23" />
    <circle className="y" cx="8" cy="40" r="6" />
    <circle className="r" cx="40" cy="9" r="7" />
  </>,
)
export const Table2 = sign(
  <>
    <path className="p" d="M4 7h40v35H4z" />
    <path className="a" d="M4 7h40v9H4z" />
    <path className="q" d="M4 24h40v9H4z" />
    <path className="line k" strokeWidth="2" d="M17 16v26" />
  </>,
)
export const Check = sign(
  <>
    <circle className="g" cx="24" cy="24" r="17" />
    <path className="line w" strokeWidth="4.5" d="M16.5 24.500l5.5 5.5 10-11" />
  </>,
)
export const House = sign(
  <>
    <path className="p" d="M9 21L24 8l15 13v23H9z" />
    <path className="q" d="M24 8l15 13v23H24z" />
    <path className="r" d="M24 2L1 22l4 4.500L24 10l19 16.5 4-4.500z" />
    <path className="k" d="M19 29h10v15H19z" />
  </>,
)
export const Dumbbell = sign(
  <g transform="rotate(-24 24 24)">
    <path className="k" d="M2 21h44v6H2z" />
    <rect className="a" x="6" y="12" width="6" height="24" rx="2" />
    <rect className="a" x="36" y="12" width="6" height="24" rx="2" />
    <rect className="b" x="12" y="7" width="6" height="34" rx="2" />
    <rect className="b" x="30" y="7" width="6" height="34" rx="2" />
  </g>,
)
export const ChartNoAxesColumn = sign(
  <>
    <path className="y" d="M5 28h10v16H5z" />
    <path className="a" d="M19 16h10v28H19z" />
    <path className="r" d="M33 4h10v40H33z" />
  </>,
)
export const Shirt = sign(
  <>
    <path className="a" d="M16 5L3 13l5 11 6-3v22h20V21l6 3 5-11L32 5q-8 7-16 0z" />
    <path className="b" d="M32 5l13 8-5 11-6-3v22h-7Q33 22 29 8q2-1 3-3z" />
  </>,
)
export const Briefcase = sign(
  <>
    <path className="line k" strokeWidth="4" d="M17 13V8q0-3 3-3h8q3 0 3 3v5" />
    <rect className="a" x="3" y="12" width="42" height="31" rx="4" />
    <path className="b" d="M3 27h42v12a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" />
    <path className="y" d="M19 23h10v9H19z" />
  </>,
)
export const Bone = sign(
  <g transform="rotate(-40 24 24)">
    <path className="q" d="M11 18a6.5 6.5 0 1 0-6 6 6.5 6.5 0 1 0 6 6h26a6.5 6.5 0 1 0 6-6 6.5 6.5 0 1 0-6-6z" />
    <path className="p" d="M11 18a6.5 6.5 0 1 0-6 6h38a6.5 6.5 0 1 0-6-6z" />
  </g>,
)
export const Store = sign(
  <>
    <path className="p" d="M6 20h36v24H6z" />
    <path className="k" d="M26 27h10v17H26z" />
    <path className="glass" d="M11 27h11v10H11z" />
    <path className="r" d="M7 5h34l5 13q-4 7-8.8 0-4.7 7-8.8 0-4.4 7-8.8 0-4.7 7-8.8 0-4.8 7-8.8 0z" />
    <path className="w" d="M15.5 5h6L19.6 18q-4.7 7-8.8 0zM28 5h6l4.2 13q-4.7 7-9.8 0z" />
  </>,
)
export const ShoppingBasket = sign(
  <>
    <circle className="r" cx="17" cy="15" r="7" />
    <path className="g" d="M27 21q-2-12 5-18 6 8 3 18z" />
    <path className="y" d="M3 19h42l-5 25H8z" />
    <path className="shadow" d="M37 19h8l-5 25h-8z" />
    <path className="line k" strokeWidth="2" d="M5 27h38M7 35h34M16 20l2 23M32 20l-2 23" />
  </>,
)
export const Map = sign(
  <>
    <path className="p" d="M3 10l14-5v34L3 44zM31 10l14-5v34l-14 5z" />
    <path className="q" d="M17 5l14 5v34l-14-5z" />
    <path className="line a" strokeWidth="2.5" strokeDasharray="1 5" d="M9 35q5-12 13-9t12-6" />
    <path className="r" d="M35 25q-8-8-8-14a8 8 0 0 1 16 0q0 6-8 14z" />
    <circle className="w" cx="35" cy="11" r="3" />
  </>,
)
