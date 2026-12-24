import type { Tense } from './conjugation'

export const tenseNames: Record<Tense, string> = {
  present: 'présent',
  imparfait: 'imparfait',
  passe: 'passé composé',
  futur: 'futur simple',
  conditionnel: 'conditionnel présent',
  subjonctif: 'subjonctif présent',
  plusqueparfait: 'plus-que-parfait',
  conditionnelpasse: 'conditionnel passé',
  futuranterieur: 'futur antérieur',
  subjonctifpasse: 'subjonctif passé',
  imperatif: 'impératif',
}

export const allTenses = Object.keys(tenseNames) as Tense[]

/** Bauanleitung je Zeit */
export const recipes: Record<Tense, string> = {
  present: 'Oft wechselt der Stamm bei «nous» und «vous»: je viens, nous venons. Lerne die Formen mit je, nous und ils zusammen.',
  imparfait: 'Nimm die nous-Form im présent ohne -ons und hänge -ais, -ais, -ait, -ions, -iez, -aient an. Nur être ist anders: j’étais.',
  passe: 'Avoir oder être im présent + Partizip. Mit être gleichst du an das Subjekt an.',
  futur: 'Futurstamm + -ai, -as, -a, -ons, -ez, -ont. Der Stamm endet immer auf r: parler-, viendr-, ser-.',
  conditionnel: 'Futurstamm + Endungen des imparfait: je viendrais, nous viendrions.',
  subjonctif: 'Stamm der ils-Form im présent + -e, -es, -e, -ent. Bei «nous» und «vous» wie im imparfait: que nous venions.',
  plusqueparfait: 'Avoir oder être im imparfait + Partizip: j’avais fini, j’étais venue.',
  conditionnelpasse: 'Avoir oder être im conditionnel + Partizip: j’aurais fini, je serais venue.',
  futuranterieur: 'Avoir oder être im futur + Partizip: j’aurai fini, je serai venue.',
  subjonctifpasse: 'Avoir oder être im subjonctif + Partizip: que j’aie fini, que je sois venue.',
  imperatif: 'Wie das présent, aber ohne Subjekt. Bei «tu» fällt das s nach -e und bei va weg: parle, va, aber finis, prends.',
}
