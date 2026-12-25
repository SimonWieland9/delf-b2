import {
  AudioLines,
  Blocks,
  Bookmark,
  Dices,
  BookOpen,
  GraduationCap,
  Headphones,
  Languages,
  Layers,
  ListChecks,
  MessagesSquare,
  Mic,
  NotebookPen,
  PawPrint,
  PenLine,
  Repeat2,
  Ruler,
  Search,
  Sparkles,
  SpellCheck,
  Stamp as StampIcon,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { locale, type Text } from '../i18n'
import type { Step } from '../lib/plan'
import type { Skill } from '../lib/types'
import { Cherries, Dog } from '../scenes/Friends'

/** Farbe je Prüfungsteil, dazu Sonne für Spiele und Neutral für den Rest */
export type Tone = 'listening' | 'reading' | 'writing' | 'speaking' | 'sun' | 'plain'

interface Area {
  title: Text
  icon: LucideIcon
  tone: Tone
}

export const areas = {
  hoeren: { title: 'Hören', icon: Headphones, tone: 'listening' },
  lesen: { title: 'Lesen', icon: BookOpen, tone: 'reading' },
  schreiben: { title: 'Schreiben', icon: PenLine, tone: 'writing' },
  sprechen: { title: 'Sprechen', icon: Mic, tone: 'speaking' },
  grammatik: { title: 'Grammatik', icon: Ruler, tone: 'plain' },
  verben: { title: 'Verben', icon: Dices, tone: 'plain' },
  wortschatz: { title: 'Wortschatz', icon: Languages, tone: 'plain' },
  rechtschreibung: { title: 'Rechtschreibung', icon: SpellCheck, tone: 'plain' },
  karten: { title: 'Eigene Karten', icon: Bookmark, tone: 'plain' },
  fehler: { title: 'Fehlerheft', icon: NotebookPen, tone: 'plain' },
  programm: { title: 'Prüfungsstoff', icon: ListChecks, tone: 'plain' },
  lektionen: { title: 'Prüfungswissen', icon: GraduationCap, tone: 'plain' },
} satisfies Record<string, Area>

export type AreaId = keyof typeof areas

export const stepLook: Record<Step['kind'], { icon: LucideIcon; tone: Tone }> = {
  review: { icon: Layers, tone: 'sun' },
  new: { icon: Sparkles, tone: 'sun' },
  listening: areas.hoeren,
  reading: areas.lesen,
  writing: areas.schreiben,
  talk: areas.sprechen,
  dictation: { icon: SpellCheck, tone: 'writing' },
  mission: { icon: StampIcon, tone: 'speaking' },
  sound: { icon: AudioLines, tone: 'speaking' },
  wheel: { icon: Repeat2, tone: 'speaking' },
  atelier: { icon: Blocks, tone: 'writing' },
  oral: { icon: MessagesSquare, tone: 'speaking' },
  hunt: { icon: Search, tone: 'sun' },
  life: { icon: PawPrint, tone: 'speaking' },
}

export const skillLook: Record<Skill, { icon: LucideIcon; tone: Tone }> = {
  listening: areas.hoeren,
  reading: areas.lesen,
  writing: areas.schreiben,
  speaking: areas.sprechen,
  grammar: areas.grammatik,
  vocab: areas.wortschatz,
  spelling: areas.rechtschreibung,
}

/** Farbiges Feld mit Symbol */
export const Tile = ({ icon: Icon, tone }: { icon: LucideIcon; tone: Tone }) => (
  <span className={`tile tone-${tone}`} aria-hidden="true">
    <Icon />
  </span>
)

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Zählt beim Erscheinen zum Wert hoch. */
export function Count({ value }: { value: number }) {
  const [shown, setShown] = useState(() => (calm() ? value : 0))
  useEffect(() => {
    if (calm()) return setShown(value)
    let frame = 0
    let started = 0
    const step = (time: number) => {
      started ||= time
      const share = Math.min(1, (time - started) / 900)
      setShown(Math.round(value * (1 - (1 - share) ** 3)))
      if (share < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <>{shown.toLocaleString(locale())}</>
}

/** Balken, der beim Erscheinen auf seinen Wert wächst */
export const Meter = ({ share, label }: { share: number; label?: string }) => (
  <span
    className="meter"
    {...(label
      ? { role: 'progressbar', 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(share * 100) }
      : { 'aria-hidden': true })}
  >
    <span style={{ inlineSize: `${Math.min(1, Math.max(0, share)) * 100}%` }} />
  </span>
)

const pieces = Array.from({ length: 26 }, (_, index) => ({
  left: (index * 37) % 100,
  delay: ((index * 13) % 10) / 14,
  turn: ((index * 83) % 360) - 180,
  drift: ((index * 29) % 80) - 40,
  kind: index % 5,
}))

/** Kurzer Regen aus Kirschen und Papierschnipseln */
export const Confetti = () => (
  <div className="confetti" aria-hidden="true">
    {pieces.map(({ left, delay, turn, drift, kind }, index) => (
      <span
        key={index}
        className={`piece kind-${kind}`}
        style={{ insetInlineStart: `${left}%`, animationDelay: `${delay}s`, '--turn': `${turn}deg`, '--drift': `${drift}px` } as React.CSSProperties}
      >
        {kind === 0 && <Cherries />}
      </span>
    ))}
  </div>
)

/** Leere Ansicht mit Cerise */
export const Empty = ({ children }: { children: ReactNode }) => (
  <div className="empty">
    <Dog />
    <p>{children}</p>
  </div>
)
