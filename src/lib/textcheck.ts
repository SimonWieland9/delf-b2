import type { Text } from '../i18n'
import { countWords } from './correction'

export interface Finding {
  /** Stelle im Text */
  start: number
  end: number
  text: string
  hint: Text
  suggestion?: string
}

export interface TextCheck {
  words: number
  paragraphs: number
  connectors: string[]
  missing: Text[]
  repeated: { word: string; count: number }[]
  findings: Finding[]
}

const connectorGroups: { purpose: Text; words: string[] }[] = [
  {
    purpose: 'aufzählen',
    words: ['tout d’abord', 'd’abord', 'premièrement', 'ensuite', 'de plus', 'par ailleurs', 'en outre', 'enfin', 'en premier lieu', 'd’une part', 'd’autre part'],
  },
  { purpose: 'begründen', words: ['parce que', 'car', 'puisque', 'étant donné', 'en effet', 'grâce à', 'à cause de', 'en raison de'] },
  { purpose: 'Folgen zeigen', words: ['donc', 'c’est pourquoi', 'par conséquent', 'ainsi', 'de sorte que', 'si bien que', 'voilà pourquoi'] },
  {
    purpose: 'einräumen und widersprechen',
    words: ['cependant', 'toutefois', 'pourtant', 'néanmoins', 'en revanche', 'certes', 'bien que', 'malgré', 'même si', 'or', 'au contraire', 'il est vrai que'],
  },
  { purpose: 'Beispiele geben', words: ['par exemple', 'notamment', 'ainsi', 'c’est le cas', 'prenons', 'comme'] },
  {
    purpose: 'abschliessen',
    words: ['en conclusion', 'pour conclure', 'en somme', 'en définitive', 'finalement', 'pour toutes ces raisons', 'en résumé', 'tout bien réfléchi'],
  },
]

// Nur am Anfang eines Bedingungssatzes, denn «je ne sais pas si je pourrais» ist richtig. Der Stamm
// unterscheidet das conditionnel vom imparfait der Verben auf -rer und -rir: «améliorerait», aber «améliorait».
const siConditionnel =
  /(?<=(?:^|[.!?:,;«\n]|(?<!\p{L})(?:[Ee]t|[Mm]ais|[Cc]ar|[Dd]onc)) ?)(?:[Ss]i (?:j’|je |tu |elle |on |nous |vous |elles )|[Ss](?:i |’)ils? )(?:\p{L}+er|aur|fer|ir|pourr|devr|voudr|faudr|\p{L}*viendr|\p{L}*tiendr|saur|verr|\p{L}*cevr|vaudr|\p{L}*prendr|\p{L}*mettr|finir|choisir|réussir|partir|sortir|dir)(?:ais|ait|ions|iez|aient)(?!\p{L})/gu

/** Sichere Muster: Was hier anschlägt, ist fast immer falsch. */
const patterns: { find: RegExp; hint: Text; suggestion?: (match: RegExpMatchArray) => string }[] = [
  { find: siConditionnel, hint: 'Nach «si» (wenn) steht kein conditionnel. Richtig: si + imparfait.' },
  { find: /(?<!\p{L})[Mm]algré que(?!\p{L})/gu, hint: '«Malgré» steht vor einem Nomen. Vor einem Satz: «bien que» + subjonctif.', suggestion: () => 'bien que' },
  { find: /(?<!\p{L})plus (?:bon|bonne|bons|bonnes)(?!\p{L})/gu, hint: 'Die Steigerung von «bon» ist «meilleur».', suggestion: () => 'meilleur(e)(s)' },
  { find: /(?<![\p{L}-])[Jj]e (?=[aeiouéèê]\p{L}*|h(?:abit|ésit))/gu, hint: '«Je» wird vor Vokal zu «j’».', suggestion: () => 'j’' },
  { find: /(?<!\p{L})[Ss]i ils?(?!\p{L})/gu, hint: '«Si il» wird zu «s’il».', suggestion: (match) => `s’${match[0].slice(3)}` },
  {
    find: /(?<!\p{L})(?!la une)(?:que|de|ne|le|la|se|me|te) (?=(?:il|ils|elle|elles|on|un|une|en|avoir|être|environnement|école|argent|eau|avenir|éducation|enfant|enfants)(?!\p{L}))/gu,
    hint: 'Vor Vokal fehlt der Apostroph: qu’, d’, n’, l’, s’.',
    suggestion: (match) => `${match[0].trim().replace(/[ea]$/, '')}’`,
  },
  {
    find: /(?<!\p{L})de les?(?= \p{L}+(?:s|x)(?!\p{L}))/gu,
    hint: '«De + les» wird zu «des», «de + le» zu «du».',
    suggestion: (match) => (match[0] === 'de les' ? 'des' : 'du'),
  },
  { find: /(?<!\p{L})à les(?!\p{L})(?! \p{L}+(?:er|ir|re)(?!\p{L}))/gu, hint: '«À + les» wird zu «aux».', suggestion: () => 'aux' },
  { find: /(?<!\p{L})(?:beaucoup|trop|peu|assez) des (?=\p{L}+s(?!\p{L}))/gu, hint: 'Nach Mengenangaben steht «de», nicht «des».' },
  {
    find: /(?<!\p{L})(?:[Aa]vant de|[Aa]fin de|peut|peux|veut|veux|doit|dois|devons|faut|va|vais|allons) \p{L}+é(?!\p{L})/gu,
    hint: 'Hier steht der Infinitiv, also -er statt -é.',
  },
  { find: /(?<!\p{L})(?:il|elle|on) ont(?!\p{L})/gu, hint: 'Einzahl: «il a», «elle a», «on a».', suggestion: (match) => match[0].replace('ont', 'a') },
  {
    find: /(?<!\p{L})(?:dans|sur|avec|pour) (?:cette|ma|ta|sa) (?:problème|système|programme|avantage|exemple|manque|chômage|moment)(?!\p{L})/gu,
    hint: 'Dieses Nomen ist männlich: «ce», «mon», «un».',
  },
  {
    find: /(?<!\p{L})(?:une|la|cette) (?:problème|système|programme|avantage|exemple|manque|chômage|silence|groupe|musée|lycée)(?!\p{L})/gu,
    hint: 'Dieses Nomen ist männlich.',
  },
  {
    find: /(?<!\p{L})(?:un|le|ce) (?:solution|question|société|décision|ville|manière|idée|image|page|plage|fois|façon|opinion|situation|qualité)(?!\p{L})/gu,
    hint: 'Dieses Nomen ist weiblich.',
  },
  { find: /(?<!\p{L})après que (?:je|tu|il|elle|on|nous|vous|ils|elles) (?:soit|soient|ait|aient|sois|aies)(?!\p{L})/gu, hint: 'Nach «après que» steht der Indikativ.' },
  {
    find: /(?<!\p{L})(?:[Bb]ien que|[Pp]our que|[Aa]vant que|[Qq]uoique|[Aa]fin que) (?:je|tu|il|elle|on|nous|vous|ils|elles|c’) ?(?:est|sont|suis|es|a|ont|ai|as|avons|avez|peut|peux|peuvent|fait|fais|font|va|vais|vont|sait|sais|savent)(?!\p{L})/gu,
    hint: 'Nach dieser Konjunktion steht der subjonctif.',
  },
  { find: /(?<!\p{L})(?!nous |vous )(\p{L}{3,}) \1(?!\p{L})/gu, hint: 'Wort doppelt geschrieben.' },
]

/** Alltägliche Wörter, deren Wiederholung nicht stört. */
const common = new Set(
  'le la les un une des de du au aux à et ou où mais donc car ni ne pas plus que qui dont ce cet cette ces il elle ils elles on nous vous je tu me te se lui leur leurs mon ma mes ton ta tes son sa ses notre nos votre vos est sont été être avoir ont avait était a ai avons avez dans sur sous avec sans pour par en y si comme très bien tout tous toute toutes aussi même fait faire peut peuvent faut plus moins entre cela ça c’est n’est qu’il qu’elle qu’on d’une d’un l’on j’ai s’il quand'.split(
    ' ',
  ),
)

export function checkText(raw: string): TextCheck {
  const text = raw.replace(/['ʼ`´]/g, '’')
  const lower = ` ${text.toLowerCase().replace(/\s+/g, ' ')} `
  const has = (word: string) => new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, 'u').test(lower)
  const connectors = [...new Set(connectorGroups.flatMap((group) => group.words.filter(has)))]
  const missing = connectorGroups.filter((group) => !group.words.some(has)).map((group) => group.purpose)

  const counts = new Map<string, number>()
  for (const word of lower.match(/[\p{L}’-]{4,}/gu) ?? []) if (!common.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1)
  const repeated = [...counts]
    .filter(([word, count]) => count >= 5 && !connectors.includes(word))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([word, count]) => ({ word, count }))

  const findings = patterns.flatMap(({ find, hint, suggestion }) =>
    [...text.matchAll(find)].map((match) => ({ start: match.index, end: match.index + match[0].length, text: match[0].trim(), hint, suggestion: suggestion?.(match) })),
  )
  return {
    words: countWords(raw),
    paragraphs: raw.split(/\n\s*\n|\n/).filter((part) => countWords(part) > 3).length,
    connectors,
    missing,
    repeated,
    findings: findings.sort((a, b) => a.start - b.start),
  }
}

// Wörterbuch ---------------------------------------------------------------

let dictionary: Promise<string> | null = null

const loadDictionary = () =>
  (dictionary ??= fetch(`${import.meta.env.BASE_URL}data/fr-1.txt`)
    .then((response) => {
      if (!response.ok) throw new Error('Wörterbuch nicht erreichbar')
      return response.text()
    })
    .catch((error: unknown) => {
      dictionary = null
      throw error
    }))

/** Binäre Suche in der sortierten Wortliste. So bleibt sie eine einzige Zeichenkette im Speicher. */
export function contains(list: string, word: string): boolean {
  let low = 0
  let high = list.length
  while (low < high) {
    const middle = (low + high) >> 1
    const start = list.lastIndexOf('\n', middle - 1) + 1
    const next = list.indexOf('\n', middle)
    const end = next < 0 ? list.length : next
    const entry = list.slice(start, end)
    if (entry === word) return true
    if (entry < word) low = end + 1
    else high = start
  }
  return false
}

const letters = 'abcdefghijklmnopqrstuvwxyzàâçéèêëîïôùûœ'

/** Wörter im Abstand eines Tippfehlers, Akzentfehler zuerst. */
export function suggest(list: string, word: string): string[] {
  const near = new Set<string>()
  for (let index = 0; index <= word.length; index++) {
    const before = word.slice(0, index)
    const after = word.slice(index)
    if (after) near.add(before + after.slice(1))
    if (after.length > 1) near.add(before + after[1] + after[0] + after.slice(2))
    for (const letter of letters) {
      if (after) near.add(before + letter + after.slice(1))
      near.add(before + letter + after)
    }
  }
  const plain = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return [...near]
    .filter((candidate) => candidate !== word && contains(list, candidate))
    .sort((a, b) => Number(plain(b) === plain(word)) - Number(plain(a) === plain(word)) || Math.abs(a.length - word.length) - Math.abs(b.length - word.length))
    .slice(0, 3)
}

const isKnown = (list: string, word: string) =>
  contains(list, word) || contains(list, word.toLowerCase()) || contains(list, word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())

export async function checkSpelling(raw: string): Promise<Finding[]> {
  const list = await loadDictionary()
  const text = raw.replace(/[’ʼ`´]/g, "'")
  const findings: Finding[] = []
  const seen = new Set<string>()
  for (const match of text.matchAll(/[\p{L}]+(?:['-][\p{L}]+)*/gu)) {
    const full = match[0]
    if (seen.has(full)) continue
    seen.add(full)
    // Elision und angehängte Pronomen abtrennen: qu'elle, d'abord, a-t-elle, donnez-moi.
    if (isKnown(list, full)) continue
    const bare = full
      .replace(/^(?:[ldnmtscj]|qu|jusqu|lorsqu|puisqu|quoiqu)'/i, '')
      .replace(/(?:-t)?-(?:je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|lui|leur|le|la|les|y|en|ce|ci|là|même|mêmes)$/i, '')
    if (!bare || isKnown(list, bare)) continue
    if (bare.split('-').every((part) => isKnown(list, part))) continue
    // Eigennamen mitten im Satz nicht anstreichen.
    const before = text.slice(0, match.index).trimEnd()
    const startsSentence = before === '' || /[.!?:«\n]$/.test(before)
    if (/^\p{Lu}/u.test(bare) && !startsSentence) continue
    const offset = match.index + full.indexOf(bare)
    const options = suggest(list, bare.toLowerCase())
    findings.push({ start: offset, end: offset + bare.length, text: bare, hint: 'Dieses Wort steht nicht im Wörterbuch.', suggestion: options.join(', ') || undefined })
  }
  return findings
}
