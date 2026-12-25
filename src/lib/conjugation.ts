import { verbLines } from '../content/verbs'

export type Tense =
  | 'present'
  | 'imparfait'
  | 'passe'
  | 'futur'
  | 'conditionnel'
  | 'subjonctif'
  | 'plusqueparfait'
  | 'conditionnelpasse'
  | 'futuranterieur'
  | 'subjonctifpasse'
  | 'imperatif'

/** 0 bis 5: je, tu, il oder elle, nous, vous, ils oder elles */
export type Person = 0 | 1 | 2 | 3 | 4 | 5

export interface Verb {
  infinitive: string
  de: string
  reflexive: boolean
  /** nur mit «il»: falloir, pleuvoir */
  impersonal: boolean
  present: string[]
  future: string
  participle: string
  auxiliary: 'avoir' | 'être'
  subjunctive: string[]
}

const persons: Person[] = [0, 1, 2, 3, 4, 5]
const softC = (stem: string) => stem.replace(/c$/, 'ç').replace(/g$/, 'ge')

/** Stamm vor stummem e: achète, préfère, appelle, essaie */
function silent(stem: string): string {
  if (/(?:appel|rappel|jet)$/.test(stem)) return stem + stem.at(-1)
  if (/[aou]y$/.test(stem)) return `${stem.slice(0, -1)}i`
  return stem.replace(/[eé]([^aeiouyé])$/, 'è$1')
}

function regular(infinitive: string): Omit<Verb, 'infinitive' | 'de' | 'reflexive' | 'impersonal' | 'subjunctive'> {
  const stem = infinitive.slice(0, -2)
  if (infinitive.endsWith('er')) {
    const light = silent(stem)
    // «Préférer» und «protéger» behalten im Futur das é der traditionellen Schreibung.
    const future = /é[^aeiouyé]$/.test(stem) ? infinitive : `${light}er`
    return {
      present: [`${light}e`, `${light}es`, `${light}e`, `${softC(stem)}ons`, `${stem}ez`, `${light}ent`],
      future,
      participle: `${stem}é`,
      auxiliary: 'avoir',
    }
  }
  return {
    present: ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((ending) => stem + ending),
    future: infinitive,
    participle: `${stem}i`,
    auxiliary: 'avoir',
  }
}

function parse(line: string): Verb {
  const [infinitive, de, present, future, participle, auxiliary, subjunctive] = line.split('|')
  const reflexive = /^s(?:e |’)/.test(infinitive)
  const base = present
    ? { present: present.split(','), future, participle, auxiliary: auxiliary as Verb['auxiliary'] }
    : regular(infinitive.replace(/^s(?:e |’)/, ''))
  const impersonal = base.present.length === 1
  const forms = impersonal ? persons.map(() => base.present[0]) : base.present
  const plural = forms[5].replace(/ent$/, '')
  const we = forms[3].replace(/ons$/, '').replace(/ç$/, 'c').replace(/ge$/, 'g')
  const own = subjunctive?.split(',')
  return {
    infinitive,
    de,
    reflexive,
    impersonal,
    ...base,
    present: forms,
    auxiliary: reflexive ? 'être' : base.auxiliary,
    subjunctive: own ? persons.map((person) => own[person] ?? own[0]) : [`${plural}e`, `${plural}es`, `${plural}e`, `${we}ions`, `${we}iez`, `${plural}ent`],
  }
}

export const verbs: Verb[] = verbLines.trim().split('\n').map(parse)
const byInfinitive = new Map(verbs.map((verb) => [verb.infinitive, verb]))
export const findVerb = (infinitive: string) => byInfinitive.get(infinitive)

const imperfectEndings = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const futureEndings = ['ai', 'as', 'a', 'ons', 'ez', 'ont']

type SimpleTense = 'present' | 'imparfait' | 'futur' | 'conditionnel' | 'subjonctif'

function simple(verb: Verb, tense: SimpleTense, person: Person): string {
  switch (tense) {
    case 'present':
      return verb.present[person]
    case 'imparfait': {
      if (verb.infinitive === 'être') return `ét${imperfectEndings[person]}`
      const stem = verb.impersonal ? (verb.infinitive === 'falloir' ? 'fall' : 'pleuv') : verb.present[3].replace(/ons$/, '')
      // Vor i entfallen Cedille und stummes e: nous commencions, nous mangions.
      return (person === 3 || person === 4 ? stem.replace(/ç$/, 'c').replace(/ge$/, 'g') : stem) + imperfectEndings[person]
    }
    case 'futur':
      return verb.future + futureEndings[person]
    case 'conditionnel':
      return verb.future + imperfectEndings[person]
    case 'subjonctif':
      return verb.subjunctive[person]
  }
}

/** Ebenfalls gültige Formen: s’assoit, essaye, paye und die Schreibung von 1990 (connait, préfèrera) */
function variants(verb: Verb, form: string): string[] {
  const other =
    verb.infinitive === 's’asseoir'
      ? form.replace('assiér', 'assoir').replace(/assied$/, 'assoit').replace('assied', 'assoi').replace(/assey(?=e$|es$|ent$)/, 'assoi').replace('assey', 'assoy')
      : verb.infinitive.endsWith('ayer')
        ? form.replace(/^(.*?)aie(?=$|s$|nt$|r)/, (match, start: string) => (`${start}ayer` === verb.infinitive ? `${start}aye` : match))
        : /é[^aeiouyé]er$/.test(verb.infinitive)
          ? form.replace(/é(?=[^aeiouyé]er(?:ai|as|a|ons|ez|ont|ais|ait|ions|iez|aient)$)/, 'è')
          : form.replace(/aî(?=t)/, 'ai')
  return other === form ? [form] : [form, other]
}

const auxiliaryTense = {
  passe: 'present',
  plusqueparfait: 'imparfait',
  conditionnelpasse: 'conditionnel',
  futuranterieur: 'futur',
  subjonctifpasse: 'subjonctif',
} as const

// Bei «haïr» ist das h aspiriert: je hais.
const vowel = /^(?!ha[iï])[aeiouyhâàéèêîôû]/i
const pronouns = ['me', 'te', 'se', 'nous', 'vous', 'se']

const withPronoun = (verb: Verb, form: string, person: Person) => {
  if (!verb.reflexive) return form
  const pronoun = pronouns[person]
  return pronoun.length === 2 && vowel.test(form) ? `${pronoun[0]}’${form}` : `${pronoun} ${form}`
}

/** Mögliche Endungen des Partizips mit être je Person, die übliche zuerst. `feminine` gilt für elle und elles. */
function agreements(person: Person, feminine: boolean): string[] {
  if (person === 2) return [feminine ? 'e' : '']
  if (person === 5) return [feminine ? 'es' : 's']
  if (person === 3) return ['s', 'es']
  return person === 4 ? ['s', 'es', '', 'e'] : ['e', '']
}

const imperatives: Record<string, string[]> = {
  être: ['sois', 'soyons', 'soyez'],
  avoir: ['aie', 'ayons', 'ayez'],
  savoir: ['sache', 'sachons', 'sachez'],
  vouloir: ['veuille', 'veuillons', 'veuillez'],
}

/** Alle gültigen Formen ohne Subjekt, die übliche zuerst. Das reflexive Pronomen gehört dazu. */
export function conjugate(verb: Verb, tense: Tense, person: Person, feminine = false): string[] {
  if (tense === 'imperatif') {
    const own = imperatives[verb.infinitive]?.[person === 1 ? 0 : person === 3 ? 1 : 2]
    // Bei «tu» entfällt das s nach e und a: parle, ouvre, va.
    const form = own ?? (person === 1 ? verb.present[1].replace(/(?<=[ea])s$/, '') : verb.present[person])
    return variants(verb, form).map((entry) => (verb.reflexive ? `${entry}-${{ 1: 'toi', 3: 'nous', 4: 'vous' }[person as 1 | 3 | 4]}` : entry))
  }
  if (tense in auxiliaryTense) {
    const auxiliary = findVerb(verb.auxiliary)!
    const helper = withPronoun(verb, simple(auxiliary, auxiliaryTense[tense as keyof typeof auxiliaryTense], person), person)
    if (verb.auxiliary === 'avoir') return [`${helper} ${verb.participle}`]
    // «Se rappeler quelque chose» hat ein direktes Objekt, «se» ist dort indirekt.
    const endings = verb.infinitive === 'se rappeler' ? [''] : agreements(person, feminine)
    return [...new Set(endings.map((ending) => `${helper} ${verb.participle}${ending === 's' && verb.participle.endsWith('s') ? '' : ending}`))]
  }
  return variants(verb, simple(verb, tense as SimpleTense, person)).map((form) => withPronoun(verb, form, person))
}

/** Participe présent, wie nach «en». Unpersönliche Verben haben keins, das man braucht. */
export function presentParticiple(verb: Verb): string | undefined {
  if (verb.impersonal) return
  const form = { être: 'étant', avoir: 'ayant', savoir: 'sachant' }[verb.infinitive] ?? `${verb.present[3].replace(/ons$/, '')}ant`
  return withPronoun(verb, form, 2)
}

/** Infinitif passé: avoir fini, être parti, s’être levé */
export function pastInfinitive(verb: Verb): string | undefined {
  if (verb.impersonal) return
  return `${verb.reflexive ? 's’' : ''}${verb.auxiliary} ${verb.participle}`
}

export const personsOf = (verb: Verb, tense: Tense): Person[] => (verb.impersonal ? (tense === 'imperatif' ? [] : [2]) : tense === 'imperatif' ? [1, 3, 4] : persons)

/** Verben ohne gebräuchlichen Imperativ */
const noImperative = ['pouvoir', 'devoir', 'valoir', 'falloir', 'pleuvoir', 'naître', 'plaire', 'suffire', 'nuire', 'dépendre', 'appartenir', 'paraître']
export const hasTense = (verb: Verb, tense: Tense) => tense !== 'imperatif' || !noImperative.includes(verb.infinitive)

/** Subjekt samt Verschmelzung vor der Form: «je», «j’», «elle» */
export function subject(person: Person, form: string, feminine = false): string {
  if (person === 0) return vowel.test(form) ? 'j’' : 'je '
  return `${['', 'tu', feminine ? 'elle' : 'il', 'nous', 'vous', feminine ? 'elles' : 'ils'][person]} `
}

/** Rahmen, der die Zeit verlangt. {} steht für Subjekt und Lücke. */
const frames: Record<Tense, string> = {
  present: 'En ce moment, {}.',
  imparfait: 'Avant, {}.',
  passe: 'Hier, {}.',
  futur: 'Demain, {}.',
  conditionnel: 'Avec plus de chance, {}.',
  subjonctif: 'Il est possible que {}.',
  plusqueparfait: 'La veille, {}.',
  conditionnelpasse: 'Sans cet imprévu, {}.',
  futuranterieur: 'Dans une heure, {}.',
  subjonctifpasse: 'Dommage que {}.',
  imperatif: '{} !',
}

export interface VerbTask {
  id: string
  verb: Verb
  tense: Tense
  person: Person
  prompt: string
  answers: string[]
}

/** Aufgabe aus der Kennung «prendre|futur|3», ein f am Ende steht für elle oder elles. */
export function verbTask(id: string): VerbTask | null {
  const [infinitive, tense, slot] = id.split('|') as [string, Tense, string]
  const verb = findVerb(infinitive)
  if (!verb || !(tense in frames) || !slot) return null
  const person = Number(slot[0]) as Person
  if (!personsOf(verb, tense).includes(person)) return null
  const feminine = slot.endsWith('f')
  const answers = conjugate(verb, tense, person, feminine)
  const start = tense === 'imperatif' ? '' : subject(person, answers[0], feminine)
  const prompt = frames[tense]
    .replace('{}', `${start}___`)
    .replace(/que (?=[ie])/, 'qu’')
    .replace(' !', '\u00a0!')
  return { id, verb, tense, person, prompt, answers }
}

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)]

/** Zufällige Aufgabe. `feminine` wechselt ab, damit auch elle und elles vorkommen. */
export function randomTask(pool: Verb[], tenses: Tense[]): VerbTask {
  const tense = pick(tenses)
  const verb = pick(pool.filter((entry) => hasTense(entry, tense) && personsOf(entry, tense).length > 0))
  const person = pick(personsOf(verb, tense))
  const feminine = !verb.impersonal && (person === 2 || person === 5) && Math.random() < 0.5
  return verbTask(`${verb.infinitive}|${tense}|${person}${feminine ? 'f' : ''}`)!
}
