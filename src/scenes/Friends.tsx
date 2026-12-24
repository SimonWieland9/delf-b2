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

/** Cerise, die Hündin mit dem roten Halstuch. Sie reist mit. */
export function Dog({ mood = 'sit', className = '' }: { mood?: 'sit' | 'happy' | 'sleep'; className?: string }) {
  if (mood === 'sleep') {
    return (
      <svg className={`dog sleep ${className}`} viewBox="0 0 160 110" aria-hidden="true">
        <ellipse className="ground" cx="80" cy="100" rx="70" ry="7" />
        <g className="breath">
          <path className="fur" d="M22 98Q6 60 52 42T138 62Q156 98 128 100H34q-8 0-12-2z" />
          <path className="patch" d="M84 38Q112 34 130 54Q118 74 94 66Q78 56 84 38z" />
        </g>
        <path className="fur-dark" d="M134 92Q152 78 146 60Q158 68 154 86T128 101H84q-6-9 6-10z" />
        <path className="scarf" d="M50 66Q62 78 78 74L74 90Q56 94 44 84z" />
        <path className="fur" d="M14 84Q14 58 40 56T70 78Q72 98 46 100H24q-10-4-10-16z" />
        <path className="patch" d="M44 57Q64 52 72 70Q80 92 66 96Q54 92 52 76Q51 64 44 57z" />
        <path className="line" d="M27 80q5 4 10 0M20 92q5 3 9 0" />
        <ellipse className="nose" cx="17" cy="86" rx="5" ry="4" />
        <g className="zzz">
          <path d="M34 34h9l-9 10h9" />
          <path d="M50 14h12l-12 14h12" />
        </g>
      </svg>
    )
  }
  return (
    <svg className={`dog ${mood} ${className}`} viewBox="0 0 120 150" aria-hidden="true">
      <ellipse className="ground" cx="60" cy="143" rx="42" ry="6" />
      <path className="tail" d="M88 126Q112 122 110 96Q109 86 103 88Q99 90 101 98Q102 110 84 112z" />
      <path className="fur" d="M36 88Q24 118 28 142H92Q96 118 84 88z" />
      <path className="fur-light" d="M48 96Q60 104 72 96Q76 122 70 142H50Q44 122 48 96z" />
      <path className="fur" d="M36 116Q34 132 32 138q-1 6 6 6h14q3-14 0-28zM84 116q2 16 4 22q1 6-6 6H68q-3-14 0-28z" />
      <path className="line" d="M40 138v5M45 138v5M75 138v5M80 138v5" />
      <path className="fur" d="M40 74h40v16H40z" />
      <path className="scarf" d="M34 82Q60 100 86 82L88 92Q60 110 32 92z" />
      <path className="scarf-dark" d="M56 98L72 96L68 118Q58 112 56 98z" />
      <g className="head">
        <path className="fur" d="M60 14Q92 14 94 48Q96 86 60 88Q24 86 26 48Q28 14 60 14z" />
        <path className="patch" d="M62 14Q92 14 94 48Q94 58 90 66Q70 64 66 46Q64 28 62 14z" />
        <path className="ear" d="M34 22Q12 20 10 46Q9 68 20 70Q30 68 32 48Q33 34 40 24z" />
        <path className="ear right" d="M86 22Q108 20 110 46Q111 68 100 70Q90 68 88 48Q87 34 80 24z" />
        <path className="fur-light" d="M60 52Q78 54 78 70Q76 86 60 86T42 70Q42 54 60 52z" />
        {mood === 'happy' ? (
          <path className="line eyes" d="M40 48q5.5-8 11 0M69 48q5.5-8 11 0" />
        ) : (
          <g className="blink">
            <ellipse className="nose" cx="46" cy="47" rx="4.5" ry="5.5" />
            <ellipse className="nose" cx="74" cy="47" rx="4.5" ry="5.5" />
            <circle className="spark" cx="47.7" cy="45" r="1.6" />
            <circle className="spark" cx="75.7" cy="45" r="1.6" />
          </g>
        )}
        {mood === 'happy' && <path className="tongue" d="M53 73h14v8q0 8-7 8t-7-8z" />}
        <path className="line" d="M60 64v6M48 70q6 7 12 0q6 7 12 0" />
        <path className="nose" d="M52 59q8-5 16 0q0 7-8 8q-8-1-8-8z" />
      </g>
    </svg>
  )
}
