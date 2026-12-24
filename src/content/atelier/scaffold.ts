import type { WritingPrompt } from '../../lib/types'

/** Woher die Ideen eines Schrittes kommen: aus welchem Teil des Schreibplans */
export type PlanPart = 'question' | 'position' | 'first' | 'second' | 'objection' | 'proposals' | 'none'

export interface ScaffoldStep {
  title: string
  tip: string
  ideas: PlanPart
  starters: string[]
  /** Richtwert, zusammen über 250 Wörter */
  words: number
}

const first = (starters: string[]): ScaffoldStep => ({
  title: 'Erstes Argument',
  tip: 'Nenne deinen stärksten Grund, erkläre ihn und gib ein genaues Beispiel. Ein Satz zur Folge schliesst den Absatz.',
  ideas: 'first',
  starters,
  words: 55,
})
const second = (starters: string[]): ScaffoldStep => ({
  title: 'Zweites Argument',
  tip: 'Beginne mit einem Verbindungswort, das auf den ersten Absatz antwortet. Wähle ein Beispiel aus einem anderen Lebensbereich.',
  ideas: 'second',
  starters,
  words: 55,
})
const objection = (starters: string[]): ScaffoldStep => ({
  title: 'Gegenargument',
  tip: 'Gib der anderen Seite in einem Satz recht und zeig danach, warum du trotzdem bei deiner Meinung bleibst.',
  ideas: 'objection',
  starters,
  words: 45,
})

/** Schrittfolge je Textsorte */
export const scaffolds: Record<WritingPrompt['type'], ScaffoldStep[]> = {
  'lettre formelle': [
    {
      title: 'Betreff und Anrede',
      tip: 'Der Betreff sagt in wenigen Wörtern, worum es geht. Die Anrede nennt die Funktion, nicht den Namen.',
      ideas: 'none',
      starters: ['Objet : …', 'Madame la Directrice,', 'Monsieur le Maire,', 'Madame, Monsieur,'],
      words: 8,
    },
    {
      title: 'Anlass und Anliegen',
      tip: 'Wer bist du, warum schreibst du, was willst du? Nach diesem Absatz weiss die Empfängerin Bescheid.',
      ideas: 'position',
      starters: ['C’est au nom de … que je vous écris.', 'J’ai appris avec inquiétude que …', 'Je me permets de vous écrire au sujet de …'],
      words: 45,
    },
    first(['Tout d’abord, …', 'Permettez-moi d’attirer votre attention sur …', 'En effet, …', 'C’est le cas de …']),
    second(['À cela s’ajoute …', 'Par ailleurs, …', 'Je pense notamment à …', 'C’est pourquoi …']),
    objection(['Je comprends tout à fait que …', 'Certes, … Toutefois, …', 'J’ai bien conscience que …']),
    {
      title: 'Deine Vorschläge',
      tip: 'Wer nur kritisiert, überzeugt selten. Biete zwei machbare Lösungen an, höflich und im Konditional.',
      ideas: 'proposals',
      starters: ['Ne serait-il pas possible de … ?', 'Nous pourrions …', 'Une autre solution consisterait à …'],
      words: 45,
    },
    {
      title: 'Schluss und Grussformel',
      tip: 'Bitte um eine Antwort oder ein Gespräch. Die Grussformel wiederholt genau die Anrede.',
      ideas: 'none',
      starters: ['Je reste à votre disposition pour …', 'Dans l’attente de votre réponse, …', 'Je vous prie d’agréer, Madame la Directrice, mes salutations distinguées.'],
      words: 30,
    },
  ],
  article: [
    {
      title: 'Titel',
      tip: 'Kurz und überraschend. Er darf eine Frage oder ein Bild sein, muss aber zum Text passen. Du kannst ihn am Schluss noch ändern.',
      ideas: 'none',
      starters: ['Et si … ?', 'Pourquoi …', 'Dans les coulisses de …'],
      words: 6,
    },
    {
      title: 'Einleitung',
      tip: 'Eine kleine Szene, dann die Leitfrage, dann ein Hinweis auf deine Richtung.',
      ideas: 'question',
      starters: ['Lundi, sept heures : …', 'Dans mon quartier, …', 'Faut-il pour autant … ?', 'À mon avis, …'],
      words: 50,
    },
    first(['La première raison est …', 'En effet, …', 'Prenons l’exemple de …', 'Résultat : …']),
    second(['Mais il y a plus : …', 'De plus, …', 'J’en ai moi-même fait l’expérience : …', 'Autrement dit, …']),
    objection(['Bien sûr, …', 'Certains diront que …', 'Il n’en reste pas moins que …']),
    {
      title: 'Ideen für morgen',
      tip: 'Was könnte sich ändern? Zwei konkrete Vorschläge, einer für die Politik oder die Firmen, einer für jeden Einzelnen.',
      ideas: 'proposals',
      starters: ['Des solutions existent : …', 'Il suffirait de …', 'Pourquoi ne pas … ?'],
      words: 45,
    },
    {
      title: 'Schluss',
      tip: 'Beantworte die Leitfrage und kehr zur Szene vom Anfang zurück. Kein neues Argument mehr.',
      ideas: 'position',
      starters: ['En somme, …', 'La prochaine fois que …', 'Peut-être que lundi prochain, …'],
      words: 30,
    },
  ],
  contribution: [
    {
      title: 'Gruss und Bezug',
      tip: 'Grüsse die Runde und zeig, worauf du antwortest. So klingt es nach Gespräch und nicht nach Aufsatz.',
      ideas: 'question',
      starters: ['Bonjour à toutes et à tous,', 'J’ai lu vos messages avec intérêt et …', 'Je voudrais réagir à …'],
      words: 30,
    },
    {
      title: 'Dein Standpunkt',
      tip: 'Sag klar, was du denkst, und woher du das Thema kennst.',
      ideas: 'position',
      starters: ['Pour ma part, …', 'Je suis convaincue que …', 'Je parle d’expérience : …'],
      words: 35,
    },
    first(['Ce qui me frappe d’abord, c’est …', 'En effet, …', 'Chez nous, par exemple, …']),
    second(['On oublie souvent que …', 'De plus, …', 'Une amie m’a raconté que …']),
    objection(['Je comprends ceux qui …', 'Il est vrai que … Cela dit, …', 'Même si …, je reste persuadée que …']),
    {
      title: 'Dein Vorschlag',
      tip: 'Was könnten die anderen in der Runde ausprobieren? Bleib konkret und freundlich.',
      ideas: 'proposals',
      starters: ['Je vous propose donc de …', 'On pourrait commencer par …', 'Et si nous … ?'],
      words: 45,
    },
    {
      title: 'Schluss mit Frage',
      tip: 'Fass deine Meinung in einem Satz zusammen und gib das Wort weiter.',
      ideas: 'none',
      starters: ['En résumé, …', 'Et vous, qu’en pensez-vous ?', 'J’ai hâte de lire vos réponses.'],
      words: 25,
    },
  ],
}
