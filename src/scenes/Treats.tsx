import type { ReactNode } from 'react'

/** Futter und Spielzeug für Cerise */
const bowl = (food: ReactNode) => (
  <>
    {food}
    <path d="M5 25H43L38 42H10z" fill="#d0123f" />
    <path d="M3 23H45V28H3z" fill="#a50c31" />
    <path d="M24 32q3-3 5 0t-5 6q-7-3-5-6t5 0z" fill="#fff6e4" />
  </>
)

const Bone = ({ color }: { color: string }) => (
  <path transform="rotate(-28 24 24)" d="M12 19Q6 12 3 18Q0 23 5 24Q0 25 3 30Q6 36 12 29H36Q42 36 45 30Q48 25 43 24Q48 23 45 18Q42 12 36 19z" fill={color} />
)

const kibble = (
  <g fill="#a9642f">
    {[
      [12, 21],
      [20, 18],
      [28, 18],
      [36, 21],
      [16, 16],
      [24, 13],
      [32, 16],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="4.6" />
    ))}
  </g>
)

const drawings: Record<string, ReactNode> = {
  napf: bowl(kibble),
  croquettes: bowl(
    <>
      {kibble}
      <g fill="#e0a04a">
        <circle cx="20" cy="17" r="3.4" />
        <circle cx="31" cy="19" r="3.4" />
      </g>
    </>,
  ),
  patee: bowl(
    <>
      <path d="M8 25Q8 10 24 9T40 25z" fill="#9c5a3c" />
      <path d="M14 18Q20 12 27 14M18 22Q26 17 34 20" fill="none" stroke="#c98046" strokeWidth="2.4" strokeLinecap="round" />
    </>,
  ),
  festin: bowl(
    <>
      <path d="M6 25Q8 14 24 14T42 25z" fill="#fff6e4" />
      <path d="M22 14Q14 2 26 1Q38 3 32 15z" fill="#d98a43" />
      <path d="M30 4L38-3" stroke="#fff6e4" strokeWidth="4" strokeLinecap="round" />
      <g fill="#ff9130">
        <circle cx="13" cy="20" r="3" />
        <circle cx="20" cy="18" r="3" />
        <circle cx="36" cy="20" r="3" />
      </g>
    </>,
  ),
  carotte: (
    <>
      <path d="M30 14Q28 4 34 2M32 15Q38 6 45 8M33 16Q42 14 46 19" fill="none" stroke="#4aa564" strokeWidth="4" strokeLinecap="round" />
      <path d="M26 12Q38 12 36 24Q24 38 5 44Q10 24 26 12z" fill="#ff9130" />
      <path d="M22 18L27 23M15 26L20 30M29 30L25 27" stroke="#d96a12" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  biscuit: (
    <>
      <Bone color="#d99a4a" />
      <g fill="#a9642f">
        <circle cx="18" cy="27" r="1.6" />
        <circle cx="24" cy="24" r="1.6" />
        <circle cx="30" cy="21" r="1.6" />
      </g>
    </>
  ),
  os: <Bone color="#fff6e4" />,
  balle: (
    <>
      <circle cx="24" cy="24" r="17" fill="#c8e04a" />
      <path d="M12 12Q22 24 12 36M36 12Q26 24 36 36" fill="none" stroke="#ffffff" strokeWidth="3" />
    </>
  ),
  frisbee: (
    <>
      <ellipse cx="24" cy="26" rx="22" ry="10" fill="#1c56b8" />
      <ellipse cx="24" cy="23" rx="22" ry="10" fill="#4d8df0" />
      <ellipse cx="24" cy="22" rx="13" ry="5" fill="#ffc93d" />
    </>
  ),
}

export const Treat = ({ id, className = '' }: { id: string; className?: string }) => (
  <svg className={`treat ${className}`} viewBox="0 0 48 48" overflow="visible" aria-hidden="true">
    {drawings[id]}
  </svg>
)

export const Heart = ({ className = '' }: { className?: string }) => (
  <svg className={`heart ${className}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21Q1 13 2 7T8 2Q11 3 12 6Q13 3 16 2T22 7T12 21z" fill="#ff4d74" />
  </svg>
)
