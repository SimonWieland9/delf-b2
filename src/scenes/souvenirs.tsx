import type { ReactNode } from 'react'

/** Andenken der Ausflüge, je Kennung ein Bild von 48 × 48. Farben sind fest, damit sie auf jeder Karte gleich aussehen. */
const items: Record<string, ReactNode> = {
  'm-1-hund': (
    <>
      <path fill="#ff5b3e" d="M5 14h38v7a3.5 3.5 0 0 0 0 7v7H5v-7a3.5 3.5 0 0 0 0-7z" />
      <path fill="#fffaf0" d="M12 19h24v11H12z" />
      <path fill="#2b7c6c" d="M14 28l6-7l4 4l3-3l7 6z" />
    </>
  ),
  'm-1-allein': (
    <>
      <path fill="#fffaf0" stroke="#5d6b93" strokeWidth="1.5" d="M8 41Q12 14 40 6Q42 28 18 34z" />
      <path fill="none" stroke="#5d6b93" strokeWidth="1.8" d="M7 43Q18 24 34 13" />
    </>
  ),
  'm-2-hund': (
    <path fill="#262447" d="M12 42h24v-5h-3q-5-8-5-15h4v-4h-4a7 7 0 1 0-8 0h-4v4h4q0 7-5 15h-3z" />
  ),
  'm-2-allein': (
    <>
      <path fill="none" stroke="#5b3320" strokeWidth="3" d="M10 20Q24 0 38 20" />
      <path fill="#5b3320" d="M8 20h32q3 20-10 22H18Q5 40 8 20z" />
      <path fill="#7a4a2f" d="M6 17h36v5H6z" />
      <path fill="#ffc21f" d="M17 27h14v8H17z" />
      <path fill="#ff5b3e" d="M14 17l3-7l4 7z" />
      <circle cx="28" cy="14" r="4" fill="#4aa58a" />
    </>
  ),
  'm-3-hund': (
    <path fill="#ffc21f" stroke="#c98a08" strokeWidth="1.5" d="M14 28L28 14q-3-7 3-8q5 0 5 6q6 0 6 5q-1 6-8 3L20 34q3 7-3 8q-5 0-5-6q-6 0-6-5q1-6 8-3z" />
  ),
  'm-3-allein': (
    <>
      <path fill="#ffc21f" d="M24 4q8 10 0 17q-8-7 0-17z" />
      <path fill="#e2604a" d="M12 22h24l-3 20H15z" />
      <path fill="#ffb3a7" d="M17 22h4l-1 20h-3zM27 22h4l-1.5 20h-3z" />
    </>
  ),
  'm-4-hund': (
    <>
      <path fill="#4aa89a" d="M24 18Q40 26 34 44Q26 40 24 30Q22 40 14 44Q8 26 24 18z" />
      <path fill="#8a4b3c" d="M18 12h12l3 8q-2 18-9 22q-7-4-9-22z" />
      <path stroke="#ffc21f" strokeWidth="2" fill="none" d="M17 24h14M18 30h12M20 36h8" />
      <circle cx="17" cy="11" r="3.5" fill="#262447" />
      <circle cx="31" cy="11" r="3.5" fill="#262447" />
    </>
  ),
  'm-4-allein': (
    <>
      <rect x="4" y="12" width="40" height="26" rx="8" fill="#5d6b93" />
      <rect x="7" y="15" width="34" height="20" rx="6" fill="#dfe6f2" />
      <path fill="#1f73c9" d="M10 25q8-7 18 0l7-5v10l-7-5q-10 7-18 0z" />
      <circle cx="15" cy="24" r="1.3" fill="#fff" />
    </>
  ),
  'm-5-hund': (
    <>
      <path fill="none" stroke="#2b7c6c" strokeWidth="2.5" d="M24 24Q26 36 22 45" />
      <path fill="#2b7c6c" d="M23 40q10-10 16-4q-6 8-16 4z" />
      <path fill="#8d5bd1" d="M24 22Q8 22 10 11Q20 8 24 20Q28 8 38 11Q40 22 24 22zM24 22Q12 24 15 32Q22 33 24 23Q26 33 33 32Q36 24 24 22z" />
      <circle cx="24" cy="21" r="3" fill="#ffc21f" />
    </>
  ),
  'm-5-allein': (
    <>
      <path fill="#dfe6f2" d="M24 3q9 10 9 24v9H15v-9q0-14 9-24z" />
      <path fill="#ff5b3e" d="M15 26L7 38h8zM33 26l8 12h-8zM24 3q5 5 7 12H17q2-7 7-12z" />
      <circle cx="24" cy="22" r="4" fill="#3b3a68" />
      <path fill="#ffc21f" d="M18 36h12l-6 10z" />
    </>
  ),
  'm-6-hund': (
    <>
      <path fill="#a9b6d1" d="M8 34Q6 12 24 6Q42 12 40 30Q36 44 22 43Q10 43 8 34z" />
      <path fill="#fffaf0" d="M13 33Q12 17 24 12Q36 16 35 29Q32 38 22 38Q14 38 13 33z" />
      <circle cx="25" cy="27" r="4.5" fill="#dfe6f2" stroke="#a9b6d1" />
    </>
  ),
  'm-6-allein': (
    <>
      <path fill="#6b3a1f" d="M13 12h22l4 28H9z" />
      <path fill="#a8632f" d="M13 12q11-8 22 0q-11 7-22 0z" />
      <path stroke="#3f2010" strokeWidth="2" d="M17 17l-2 22M24 18v21M31 17l2 22" />
    </>
  ),
  'm-7-hund': (
    <>
      <path fill="#b9782f" d="M30 4l6 5l-14 18l-6-5z" />
      <path fill="#a9b6d1" d="M15 21l8 7l-3 4l-9-7z" />
      <path fill="#1fc45a" d="M11 26l8 6q-2 10-14 11q5-6 6-17z" />
      <path fill="none" stroke="#1fc45a" strokeWidth="4" strokeLinecap="round" d="M18 42q12 3 25-3" />
    </>
  ),
  'm-7-allein': (
    <>
      <path fill="#f2a65f" d="M6 13q3-4 6 0q3-4 6 0q3-4 6 0q3-4 6 0q3-4 6 0q3-4 6 0q4 3 0 6q4 3 0 6q4 3 0 6q4 3 0 6q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-4-3 0-6q-4-3 0-6q-4-3 0-6q-4-3 0-6z" />
      <g fill="#a2684a">
        {Array.from({ length: 24 }, (_, index) => (
          <circle key={index} cx={11.5 + (index % 6) * 5} cy={18 + Math.floor(index / 6) * 4.6} r="0.9" />
        ))}
      </g>
    </>
  ),
  'm-8-hund': (
    <>
      <path fill="#5d6b93" d="M8 40h32v5H8z" />
      <path fill="#8a6a4a" d="M14 40V26q0-6 7-6h8l2-10l5 3h7v5q-3 4-7 4l-1 18h-4V30h-9v10z" />
      <path fill="#8a6a4a" d="M15 24Q6 22 8 14q3 6 9 8z" />
      <circle cx="36" cy="15" r="1.3" fill="#fff" />
    </>
  ),
  'm-8-allein': (
    <>
      <rect x="5" y="14" width="38" height="26" rx="4" fill="#ffc21f" />
      <path fill="none" stroke="#c98a08" strokeWidth="2.5" d="M15 15v24M24 15v24M33 15v24M6 23h36M6 31h36" />
      <path fill="#fffaf0" d="M12 15q2-10 9-6q5-7 9 0q8-2 6 7z" />
    </>
  ),
  'm-9-hund': (
    <path
      fill="#ff5b3e"
      d="M24 3l4 8l6-3l-1 9l8-2l-2 5l6 3l-9 7l1 4l-11-2v13h-4V32l-11 2l1-4l-9-7l6-3l-2-5l8 2l-1-9l6 3z"
    />
  ),
  'm-9-allein': (
    <>
      <circle cx="24" cy="25" r="18" fill="#f2a65f" />
      <circle cx="24" cy="24" r="6.5" fill="#8a4b3c" />
      <path stroke="#fffaf0" strokeWidth="2" strokeLinecap="round" d="M11 20l2 1M17 12l1 2M27 10l2 1M36 17l-1 2M37 28l-2 1M31 37l-1-2M20 38l1-2M11 30l2-1" />
    </>
  ),
  'm-10-hund': (
    <>
      <path fill="#fffaf0" d="M2 16Q12 28 24 28T46 16Q42 38 24 38T2 16z" />
      <path fill="#ff5b3e" d="M4 21Q13 32 24 32T44 21l-1 4Q36 35 24 35T5 25z" />
      <path fill="#4aa89a" d="M7 29q17 9 34 0q-6 9-17 9T7 29z" />
      <circle cx="9" cy="23" r="1.5" fill="#262447" />
    </>
  ),
  'm-10-allein': (
    <>
      <path fill="#dfe6f2" d="M12 8h24l-3 34H15z" />
      <path fill="#8a4b3c" d="M13.5 20h21l-2 20h-17z" />
      <path fill="#fffaf0" d="M13 14q11-4 22 0l-.6 7H13.600z" />
      <path fill="#4aa58a" d="M30 12q8-10 12-6q-2 8-12 6z" />
    </>
  ),
  'm-11-hund': (
    <>
      <path fill="#fffaf0" stroke="#a9b6d1" strokeWidth="1.5" d="M8 42Q10 18 36 5Q44 24 18 36z" />
      <path fill="#262447" d="M36 5Q42 18 28 29Q26 16 36 5z" />
      <path fill="none" stroke="#5d6b93" strokeWidth="1.8" d="M6 45Q18 26 33 12" />
    </>
  ),
  'm-11-allein': (
    <>
      <path fill="#f2a65f" d="M24 3l6 13l14 1l-11 10l4 15l-13-8l-13 8l4-15L4 17l14-1z" />
      <path fill="#fffaf0" d="M24 10l3.5 9l9 .5l-7 6.500l3 9l-8.5-5l-8.5 5l3-9l-7-6.500l9-.5z" />
      <circle cx="24" cy="23" r="3" fill="#ff5b3e" />
    </>
  ),
  'm-12-hund': (
    <>
      <path fill="#1f6b4a" d="M9 7h28q3 0 3 3v31H12q-4 0-4-4z" />
      <path fill="#fffaf0" d="M12 36h28v5H12q-3-2 0-5z" />
      <path fill="#ffc21f" d="M16 13h17v3H16zM16 19h11v2H16z" />
      <circle cx="29" cy="28" r="3" fill="#c01038" />
      <circle cx="22" cy="29" r="3" fill="#c01038" />
    </>
  ),
  'm-12-allein': (
    <>
      <path fill="#b9782f" d="M7 4h34v40H7z" />
      <path fill="#fffaf0" d="M11 8h26v32H11z" />
      <circle cx="24" cy="21" r="7" fill="#f3c9a5" />
      <path fill="#8a4b3c" d="M16 22q-1-11 8-11t8 11q-3-6-8-6t-8 6z" />
      <path fill="#ff5b3e" d="M13 40q1-11 11-11t11 11z" />
    </>
  ),
}

export const hasSouvenir = (id: string) => id in items

export const Souvenir = ({ id }: { id: string }) => (
  <svg className="souvenir" viewBox="0 0 48 48" aria-hidden="true">
    {items[id]}
  </svg>
)
