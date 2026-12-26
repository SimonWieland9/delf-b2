/**
 * Ihr persönliches Tempo: gemessene Zeit im Verhältnis zur geschätzten.
 * Wenige Messungen verschieben die Angaben nur leicht. Je mehr dazukommen, desto stärker zählen sie, neuere mehr als alte.
 */

const families = {
  hoeren: 'verstehen',
  lesen: 'verstehen',
  diktat: 'verstehen',
  schreiben: 'schreiben',
  werkstatt: 'schreiben',
  thema: 'sprechen',
  sprechen: 'sprechen',
  aussprache: 'sprechen',
  szene: 'sprechen',
  theorie: 'lernen',
  karten: 'lernen',
  spiel: 'lernen',
} as const

export type PaceType = keyof typeof families

const typeOfPage: Record<string, PaceType> = {
  hoeren: 'hoeren',
  lesen: 'lesen',
  diktat: 'diktat',
  schreiben: 'schreiben',
  geruest: 'schreiben',
  satz: 'werkstatt',
  absatz: 'werkstatt',
  urteil: 'werkstatt',
  ordnen: 'werkstatt',
  thema: 'thema',
  etappen: 'thema',
  rad: 'sprechen',
  reflex: 'sprechen',
  sprechkarte: 'sprechen',
  vorbild: 'sprechen',
  aussprache: 'aussprache',
  theorie: 'theorie',
  lektion: 'theorie',
  muster: 'theorie',
  wendungen: 'theorie',
  grammatik: 'karten',
  wortschatz: 'karten',
  nochmals: 'karten',
  schwach: 'karten',
  fehlerrunde: 'karten',
  jagd: 'spiel',
  wuerfel: 'spiel',
  zeitreise: 'spiel',
}

/** Übungsart nach der Adresse. Ohne Art bleibt die Dauer fest, etwa bei Probeprüfungen und Blitzrunden. */
export function paceType(href: string): PaceType | undefined {
  const [page, first = '', second = ''] = href.split('/')
  if ((page === 'reise' || page === 'leben' || page === 'ausflug') && first) return 'szene'
  if (page === 'heute' && (first === 'wiederholen' || first === 'neu')) return 'karten'
  if (page !== 'ueben' || !Object.hasOwn(typeOfPage, first)) return
  const single = ['rad', 'ordnen', 'schwach', 'fehlerrunde', 'jagd', 'wuerfel', 'zeitreise'].includes(first)
  return second || single ? typeOfPage[first] : undefined
}

/** Eine gemessene Übung, beide Zeiten in Minuten */
export interface Sample {
  id: string
  at: string
  type: PaceType
  base: number
  took: number
  /** Minuten bis zum Abgeben, nur wenn unter Prüfungsbedingungen gelöst */
  exam?: number
}

/** So viele Messungen bleiben im Lernstand. */
export const keptSamples = 300

/** Weniger ist durchgeklickt und sagt nichts über ihr Tempo. */
export const isPlausible = ({ base, took }: Pick<Sample, 'base' | 'took'>) => base >= 0.5 && took >= base * 0.2

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/** Gewichtete Summe der Verhältnisse, logarithmisch, damit doppelt und halb so schnell gleich weit weg sind */
function tally(samples: Sample[]): { sum: number; weight: number } {
  const ratios = samples
    .toSorted((a, b) => b.at.localeCompare(a.at))
    .slice(0, 30)
    .map(({ base, took }) => clamp(Math.log(took / base), -Math.log(3), Math.log(3)))
  const middle = ratios.toSorted((a, b) => a - b)[Math.floor(ratios.length / 2)] ?? 0
  let sum = 0
  let weight = 0
  ratios.forEach((ratio, index) => {
    const share = 0.88 ** index
    // Einzelne Ausreisser ziehen höchstens so weit.
    sum += share * clamp(ratio, middle - 0.4, middle + 0.4)
    weight += share
  })
  return { sum, weight }
}

const blend = ({ sum, weight }: { sum: number; weight: number }, prior: number, trust: number) => (sum + prior * trust) / (weight + trust)

const paces = new WeakMap<Sample[], Partial<Record<PaceType, number>>>()

/** 1 heisst wie geschätzt, 1.5 heisst: Sie braucht anderthalbmal so lang. Ähnliche Übungen lernen voneinander. */
export function paceOf(samples: Sample[], type: PaceType): number {
  const known = paces.get(samples) ?? {}
  if (known[type]) return known[type]
  const usable = samples.filter(isPlausible)
  const all = blend(tally(usable), 0, 6)
  const family = blend(tally(usable.filter((sample) => families[sample.type] === families[type])), all, 3)
  const own = blend(tally(usable.filter((sample) => sample.type === type)), family, 2)
  const pace = clamp(Math.exp(own), 0.5, 2.5)
  paces.set(samples, { ...known, [type]: pace })
  return pace
}

/** Neueste zuerst, die ältesten fallen weg */
export const trimSamples = (samples: Sample[]) => samples.toSorted((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id)).slice(0, keptSamples)

/** Minuten, die in der Prüfung für eine Leseübung und für den Text bleiben. Beim Hören und Sprechen geben Ton und Prüfende das Tempo vor. */
export const allowed = { lesen: 20, schreiben: 60 }

export interface ExamPace {
  part: keyof typeof allowed
  allowed: number
  /** Median der letzten fünf, sobald es zwei Messungen gibt */
  needed?: number
  verdict?: 'fast' | 'tight' | 'slow'
}

/** Vergleicht ihre Zeiten mit der Prüfung. Ab neun Zehnteln der Zeit bleibt kaum Reserve. */
export function examPace(samples: Sample[]): ExamPace[] {
  return (Object.keys(allowed) as (keyof typeof allowed)[]).map((part) => {
    const times = samples
      .filter((sample) => sample.type === part && sample.exam)
      .toSorted((a, b) => b.at.localeCompare(a.at))
      .slice(0, 5)
      .map((sample) => sample.exam!)
      .toSorted((a, b) => a - b)
    const limit = allowed[part]
    if (times.length < 2) return { part, allowed: limit }
    const half = times.length / 2
    const needed = Math.round((times[Math.ceil(half) - 1] + times[Math.floor(half)]) / 2)
    return { part, allowed: limit, needed, verdict: needed > limit ? 'slow' : needed > limit * 0.9 ? 'tight' : 'fast' }
  })
}
