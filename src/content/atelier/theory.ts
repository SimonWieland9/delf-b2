/**
 * Theorie zum Mitmachen: Auf jede kurze Erklärung folgt sofort etwas zu tun.
 * Erklärungen und Fragen sind deutsch (übersetzt in fr-atelier.ts), Beispiele und Antworten französisch.
 */
export type TheoryCard =
  | { kind: 'read'; title: string; text: string; examples?: string[] }
  | { kind: 'choice'; ask: string; fr?: string; options: string[]; answer: number; why: string; /** Die Antworten sind deutsch statt französisch. */ german?: true }
  | { kind: 'sort'; ask: string; buckets: [string, string]; items: [string, 0 | 1][]; why: string }
  | { kind: 'order'; ask: string; lines: string[]; why: string }

export interface TheoryBlock {
  id: string
  skill: 'writing' | 'speaking'
  title: string
  minutes: number
  cards: TheoryCard[]
}

export const theoryBlocks: TheoryBlock[] = [
  {
    id: 'th-1',
    skill: 'writing',
    title: 'Brief, Artikel oder Forum?',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Zuerst die Textsorte', text: 'Die Aufgabe sagt dir, was du schreibst und für wen. Ein Brief richtet sich an eine Person mit Amt oder Funktion. Ein Artikel hat Leserinnen und Leser, die du nicht kennst, und braucht einen Titel. Im Forum antwortest du anderen und darfst sie ansprechen.' },
      { kind: 'sort', ask: 'Was gehört in den Brief, was in den Artikel?', buckets: ['Brief', 'Artikel'], items: [['Objet : fermeture de la piscine', 0], ['Pourquoi nous ne réparons plus rien', 1], ['Je me permets de vous écrire', 0], ['Chers lecteurs, faites le test !', 1], ['Je vous prie d’agréer, Madame', 0], ['Une enquête dans nos cuisines', 1]], why: 'Betreff, Anrede und Grussformel gibt es nur im Brief. Der Artikel lebt von einem Titel, der neugierig macht.' },
      { kind: 'read', title: 'Der Auftrag steckt in den Verben', text: 'Unterstreiche in der Aufgabe jedes Verb: «exposer», «proposer», «répondre aux objections». Jedes ist ein Auftrag, und jeder Auftrag wird bewertet. Fehlt einer, sinken die Punkte bei «Aufgabe erfüllt».' },
      { kind: 'choice', ask: 'Wie viele Aufträge stecken in dieser Aufgabe?', fr: 'Vous décrivez la situation, vous expliquez ses conséquences et vous proposez deux solutions.', options: ['un', 'deux', 'trois'], answer: 2, why: 'Beschreiben, Folgen erklären, Lösungen vorschlagen. Plane für jeden Auftrag mindestens einen Absatz ein.' },
      { kind: 'choice', ask: 'Welcher Anfang passt zu einem Forumsbeitrag?', options: ['Monsieur le Directeur de la rédaction,', 'Bonjour à toutes et à tous,', 'Salut les gars !'], answer: 1, why: 'Im Forum grüsst du die ganze Runde. Freundlich ja, Umgangssprache nein: Es bleibt eine Prüfung.' },
    ],
  },
  {
    id: 'th-2',
    skill: 'writing',
    title: 'Eine Einleitung in drei Schritten',
    minutes: 5,
    cards: [
      { kind: 'read', title: 'Szene, Frage, Standpunkt', text: 'Eine gute Einleitung braucht drei bis vier Sätze. Sie beginnt mit etwas, das man sehen kann, führt zu einer echten Frage und verrät, wohin der Text geht.', examples: ['Samedi, dix heures, au centre-ville : on n’entend que les moteurs.', 'Faut-il pour autant interdire les voitures ?', 'Je suis convaincue qu’il existe une meilleure solution.'] },
      { kind: 'order', ask: 'Bring die Einleitung in die richtige Reihenfolge.', lines: ['Dans ma cuisine, trois appareils attendent une réparation depuis un an.', 'Je ne suis sans doute pas la seule dans ce cas.', 'Pourquoi avons-nous cessé de réparer ce qui nous entoure ?', 'À mon avis, ce n’est pas la paresse qui est en cause, mais le prix.'], why: 'Vom Einzelfall zum Allgemeinen, dann die Frage, dann deine Richtung.' },
      { kind: 'choice', ask: 'Welche Leitfrage trägt einen ganzen Text?', options: ['Qu’est-ce qu’une voiture ?', 'Combien de voitures y a-t-il en ville ?', 'Peut-on vivre en ville sans voiture ?'], answer: 2, why: 'Auf die ersten beiden Fragen gibt es eine Antwort im Lexikon. Über die dritte kann man streiten.' },
      { kind: 'read', title: 'Was du besser weglässt', text: 'Sätze wie «Depuis toujours, l’homme se déplace» könnten vor jedem Text stehen. Auch «Dans ce texte, je vais parler de …» kostet nur Wörter. Beginne näher am Thema.' },
      { kind: 'sort', ask: 'Guter Einstieg oder leerer Satz?', buckets: ['gut', 'leer'], items: [['Hier matin, mon train a été annulé pour la quatrième fois.', 0], ['Depuis la nuit des temps, l’homme voyage.', 1], ['De nos jours, il y a beaucoup de choses.', 1], ['Dans mon immeuble, personne ne connaît mon prénom.', 0], ['Ce sujet est très intéressant.', 1]], why: 'Ein guter Einstieg passt nur zu diesem einen Thema. Ein leerer passt überall.' },
    ],
  },
  {
    id: 'th-3',
    skill: 'writing',
    title: 'Ein Argument, das hält',
    minutes: 5,
    cards: [
      { kind: 'read', title: 'Vier Stufen', text: 'Ein Absatz trägt ein Argument. Er besteht aus Behauptung, Begründung, Beispiel und Folge. Lässt du das Beispiel weg, bleibt es eine blosse Meinung. Lässt du die Folge weg, fragt man sich: Und jetzt?' },
      { kind: 'order', ask: 'Behauptung, Begründung, Beispiel, Folge: Ordne den Absatz.', lines: ['Un jardin partagé rapproche les habitants.', 'En effet, on s’y retrouve sans avoir besoin d’une invitation.', 'Ma voisine, arrivée de Turquie en mars, y a rencontré ses premières amies.', 'Supprimer ce lieu reviendrait donc à isoler ceux qui viennent d’arriver.'], why: '«En effet» leitet die Begründung ein, «donc» die Folge. Dazwischen steht der Mensch, an den man sich erinnert.' },
      { kind: 'choice', ask: 'Welches Beispiel überzeugt am meisten?', options: ['Beaucoup de gens ont ce problème.', 'Mon voisin Paul, chauffeur de bus, se lève à quatre heures et dort trois heures par nuit.', 'Par exemple, le bruit est un problème.'], answer: 1, why: 'Name, Beruf, Uhrzeit: Genauigkeit wirkt. Du darfst Beispiele erfinden, niemand prüft sie nach.' },
      { kind: 'read', title: 'Das Gegenargument als Trumpf', text: 'Wer die andere Seite nennt und beantwortet, wirkt sicherer. Das Muster: «Certes, … Toutefois, …». Halte das Zugeständnis kurz und deine Antwort länger.' },
      { kind: 'sort', ask: 'Zugeständnis oder Widerspruch?', buckets: ['Zugeständnis', 'Widerspruch'], items: [['Certes, …', 0], ['Il est vrai que …', 0], ['Or, …', 1], ['Je reconnais que …', 0], ['Il n’en reste pas moins que …', 1], ['C’est oublier que …', 1]], why: 'Lerne sie in Paaren, zum Beispiel «Il est vrai que … Il n’en reste pas moins que …».' },
    ],
  },
  {
    id: 'th-4',
    skill: 'writing',
    title: 'Der richtige Ton im Brief',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Höflich heisst nicht unterwürfig', text: 'Du darfst klar sagen, was du willst. Drei Werkzeuge machen es höflich: das Conditionnel, «cela» statt «ça» und eine Frage statt eines Befehls.', examples: ['Vous devez changer cela. → Ne pourriez-vous pas revoir cette décision ?'] },
      { kind: 'sort', ask: 'Passt der Satz in einen formellen Brief?', buckets: ['passt', 'passt nicht'], items: [['Je souhaiterais obtenir une réponse.', 0], ['Ça va pas du tout.', 1], ['Je vous serais reconnaissante de …', 0], ['Répondez vite !', 1], ['Nous regrettons cette décision.', 0], ['C’est vraiment nul.', 1]], why: 'Achte auf drei Zeichen: fehlendes «ne», «ça» und Befehle.' },
      { kind: 'choice', ask: 'Welche Grussformel ist richtig, wenn die Anrede «Madame la Directrice,» lautet?', options: ['Je vous prie d’agréer, Madame, mes salutations.', 'Je vous prie d’agréer, Madame la Directrice, mes salutations distinguées.', 'Cordialement, bisous'], answer: 1, why: 'Die Anrede wird wörtlich wiederholt, zwischen zwei Kommas.' },
      { kind: 'choice', ask: 'Was ist an diesem Satz falsch?', fr: 'Dans l’attente de votre réponse, veuillez agréer mes salutations.', german: true, options: ['«veuillez» ist zu unhöflich', 'Wer wartet, bist du. Es muss mit «je» weitergehen.', 'Nach «attente» steht «sur»'], answer: 1, why: '«Dans l’attente de» bezieht sich auf das Subjekt des Hauptsatzes. Deshalb: «Dans l’attente de votre réponse, je vous prie d’agréer …». Viele Leute machen es falsch, du nicht.' },
      { kind: 'order', ask: 'Ordne den Briefrahmen von oben nach unten.', lines: ['Lea Keller, pour les locataires', 'Objet : bruit dans l’immeuble', 'Monsieur,', 'Je me permets de vous écrire au sujet du bruit.', 'Je vous prie d’agréer, Monsieur, mes salutations distinguées.'], why: 'Diesen Rahmen kannst du blind schreiben, bevor du die Aufgabe ganz durchdacht hast. Das beruhigt.' },
    ],
  },
  {
    id: 'th-5',
    skill: 'writing',
    title: 'Verbinden, ohne zu kleben',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Zwei Arten von Verbindung', text: 'Verbindungswörter sind nur die eine Hälfte. Die andere: Nimm etwas aus dem letzten Satz wieder auf, mit «ce», «cette», einem Nomen oder «cela».', examples: ['La ville a supprimé trois lignes de bus. Cette décision a surpris tout le monde.'] },
      { kind: 'choice', ask: 'Womit knüpfst du am besten an?', fr: 'Les loyers ont doublé en dix ans. … touche surtout les jeunes.', options: ['Cette hausse', 'Cette loyer élevé', 'La question'], answer: 0, why: '«Cette hausse» fasst den ganzen Satz in einem Nomen zusammen. «Loyer» ist männlich.' },
      { kind: 'sort', ask: 'Grund oder Folge?', buckets: ['Grund', 'Folge'], items: [['puisque', 0], ['si bien que', 1], ['faute de', 0], ['c’est pourquoi', 1], ['étant donné que', 0], ['d’où', 1]], why: 'Nach «faute de» und «d’où» folgt ein Nomen: «faute de temps», «d’où notre inquiétude».' },
      { kind: 'choice', ask: 'Welches Wort passt?', fr: 'Le projet est cher. …, il est utile.', options: ['Par conséquent', 'Néanmoins', 'En effet'], answer: 1, why: 'Teuer und nützlich stehen im Gegensatz. «En effet» würde begründen, «par conséquent» eine Folge zeigen.' },
      { kind: 'read', title: 'Weniger ist mehr', text: 'Beginnt jeder Satz mit einem Verbindungswort, klingt der Text wie eine Einkaufsliste. Als Faustregel genügen ein bis zwei pro Absatz, über den Text verteilt etwa sechs verschiedene.' },
    ],
  },
  {
    id: 'th-6',
    skill: 'writing',
    title: 'Fehler finden, bevor es andere tun',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Dreimal lesen, dreimal anders', text: 'Wer alles auf einmal sucht, findet wenig. Lies zuerst nur die Verben, dann nur die Endungen von Nomen und Adjektiven, zuletzt die kleinen Wörter und Akzente.' },
      { kind: 'choice', ask: 'Erste Runde, die Verben. Wo steckt der Fehler?', fr: 'Bien que la mairie a promis des travaux, rien n’a changé.', options: ['a promis', 'des travaux', 'n’a changé'], answer: 0, why: 'Nach «bien que» steht der Subjonctif: «bien que la mairie ait promis».' },
      { kind: 'choice', ask: 'Zweite Runde, die Endungen. Wo steckt der Fehler?', fr: 'Les mesures que la ville a pris sont insuffisantes.', options: ['Les mesures', 'a pris', 'insuffisantes'], answer: 1, why: 'Das Objekt «les mesures» steht vor dem Verb, also «a prises».' },
      { kind: 'choice', ask: 'Dritte Runde, die kleinen Wörter. Wo steckt der Fehler?', fr: 'Beaucoup des habitants ont participé à la réunion.', options: ['Beaucoup des', 'ont participé', 'à la'], answer: 0, why: 'Nach «beaucoup» steht «de»: «beaucoup d’habitants».' },
      { kind: 'choice', ask: 'Du bist bei einem Satz unsicher und hast noch zwei Minuten. Was tust du?', german: true, options: ['stehen lassen und hoffen', 'einfacher schreiben, was sicher stimmt', 'den ganzen Absatz streichen'], answer: 1, why: 'Ein richtiger einfacher Satz ist mehr wert als ein falscher schwieriger. Streichen kostet dich Länge.' },
    ],
  },
  {
    id: 'th-7',
    skill: 'speaking',
    title: 'Ein Vortrag aus zwölf Stichwörtern',
    minutes: 5,
    cards: [
      { kind: 'read', title: 'Der Zettel', text: 'Wer Sätze aufschreibt, liest ab. Schreib pro Teil höchstens drei Stichwörter, dazu den ersten und den letzten Satz ganz. Lass viel Platz und nummeriere die Teile.', examples: ['1. village, 140 hab. / 3000 visiteurs / jardin Lucienne', '2. MAIS : emplois, Karim, resto'] },
      { kind: 'choice', ask: 'Welche Notiz hilft beim Sprechen am meisten?', options: ['Je pense que les notes sont mauvaises parce que les enfants ont peur.', 'notes = peur (cahier sous le lit)', 'Partie 2'], answer: 1, why: 'Zwei Wörter und ein Bild: Daraus machst du jedes Mal einen neuen Satz. Den fertigen Satz würdest du ablesen.' },
      { kind: 'order', ask: 'Ordne den Vortrag.', lines: ['Le document présente un village envahi par les touristes.', 'On peut se demander si un lieu appartient d’abord à ses habitants.', 'Il faut reconnaître que le tourisme fait vivre la région.', 'Cependant, la vie quotidienne y devient presque impossible.', 'Pour conclure, je dirais qu’il faut accueillir moins, mais mieux.'], why: 'Thema, Leitfrage, erste Seite, zweite Seite, Antwort. Dieser Bogen passt auf fast jedes Dokument.' },
      { kind: 'read', title: 'Wegweiser', text: 'Zuhörende können nicht zurückblättern. Sag deshalb laut, wo du bist. Diese Sätze geben dir ausserdem eine Sekunde zum Atmen.', examples: ['J’aborderai d’abord …, puis …', 'J’en viens à mon deuxième point.', 'Pour terminer, je voudrais répondre à la question de départ.'] },
      { kind: 'sort', ask: 'Anfang oder Schluss des Vortrags?', buckets: ['Anfang', 'Schluss'], items: [['Le document que j’ai choisi traite de …', 0], ['En somme, …', 1], ['Cela m’amène à la question suivante : …', 0], ['Je vous remercie de votre attention.', 1], ['Tout bien réfléchi, …', 1], ['Je commencerai par …', 0]], why: 'Lerne je einen Satz für Anfang und Schluss auswendig. Dann sitzen die zwei nervösesten Momente.' },
    ],
  },
  {
    id: 'th-8',
    skill: 'speaking',
    title: 'Einwände auffangen',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Aufnehmen, Stellung nehmen, belegen', text: 'Die Prüfenden widersprechen, weil es zur Aufgabe gehört. Nimm den Einwand auf, sag deine Meinung und gib ein neues Beispiel. Drei bis vier Sätze genügen.', examples: ['Je comprends cette crainte.', 'Je reste pourtant convaincue que c’est possible.', 'Dans ma commune, par exemple, on l’a fait il y a deux ans.'] },
      { kind: 'choice', ask: 'Welche Antwort bringt am meisten Punkte?', fr: 'Mais tout le monde n’a pas les moyens d’acheter bio !', options: ['Oui, c’est vrai.', 'Non, je ne suis pas d’accord.', 'C’est exact, et c’est justement pourquoi je propose de commencer par les cantines : là, le prix est partagé.'], answer: 2, why: 'Zustimmen allein beendet das Gespräch. Hier wird der Einwand zum Sprungbrett für eine neue Idee.' },
      { kind: 'order', ask: 'Ordne die Antwort.', lines: ['Vous touchez là un point important.', 'Il est vrai que cette mesure coûterait cher au début.', 'Mais ne rien faire coûterait encore davantage.', 'Je pense par exemple aux soins, que nous payons tous.'], why: 'Zuerst aufnehmen, dann zugeben, dann wenden, dann belegen.' },
      { kind: 'sort', ask: 'Gibst du nach oder bleibst du dabei?', buckets: ['nachgeben', 'dabei bleiben'], items: [['Sur ce point, je vous rejoins.', 0], ['Je maintiens que …', 1], ['Vous m’avez presque convaincue.', 0], ['Je reste persuadée que …', 1], ['J’admets que je n’y avais pas pensé.', 0], ['Ce n’est pas une raison pour …', 1]], why: 'Beides gibt Punkte. Wer nur nachgibt, hat keine Position. Wer nie nachgibt, hört nicht zu.' },
      { kind: 'choice', ask: 'Du hast die Frage nicht verstanden. Was sagst du?', options: ['Quoi ?', 'Pourriez-vous reformuler votre question, s’il vous plaît ?', 'Oui, tout à fait, je suis entièrement d’accord avec vous sur ce point.'], answer: 1, why: 'Nachfragen ist erlaubt. Auf gut Glück zuzustimmen, führt oft am Thema vorbei.' },
    ],
  },
  {
    id: 'th-9',
    skill: 'speaking',
    title: 'Weitersprechen, wenn ein Wort fehlt',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Umschreiben zählt als Können', text: 'Im Raster steht ausdrücklich, dass du fehlende Wörter umschreiben darfst. Drei Wege führen fast immer zum Ziel: wozu es dient, was das Gegenteil ist, wo man es findet.', examples: ['C’est un appareil qui sert à …', 'C’est le contraire de …', 'On en trouve dans toutes les cuisines.'] },
      { kind: 'choice', ask: 'Welches Wort wird hier umschrieben?', fr: 'C’est l’argent que l’on donne chaque mois pour habiter dans un appartement.', options: ['le loyer', 'le salaire', 'la facture'], answer: 0, why: '«Le loyer» ist die Miete. Siehst du, wie schnell man es errät?' },
      { kind: 'choice', ask: 'Und dieses?', fr: 'C’est une personne qui travaille sans être payée, parce qu’elle veut aider.', options: ['un chômeur', 'un bénévole', 'un stagiaire'], answer: 1, why: '«Un bénévole» arbeitet freiwillig und ohne Lohn.' },
      { kind: 'read', title: 'Pausen füllen auf Französisch', text: 'Ein deutsches «ähm» oder «also» verrät, dass du übersetzt. Mit «alors», «disons», «comment dire» oder «c’est-à-dire» denkst du auf Französisch nach und klingst flüssiger.' },
      { kind: 'sort', ask: 'Zeit gewinnen oder sich verbessern?', buckets: ['Zeit gewinnen', 'verbessern'], items: [['Laissez-moi réfléchir un instant.', 0], ['Pardon, je voulais dire …', 1], ['Comment dire ?', 0], ['Ou plutôt, …', 1], ['C’est une bonne question.', 0], ['Je reprends ma phrase.', 1]], why: 'Wer sich selbst verbessert, zeigt Kontrolle. Mach es kurz und sprich gleich weiter.' },
    ],
  },
  {
    id: 'th-10',
    skill: 'speaking',
    title: 'So klingt Französisch flüssig',
    minutes: 4,
    cards: [
      { kind: 'read', title: 'Wortgruppen statt Wörter', text: 'Deutsch betont einzelne Wörter, Französisch die letzte Silbe einer ganzen Gruppe. Sprich deshalb in Gruppen und mach nur dazwischen kleine Pausen.', examples: ['Dans mon quartier / il y a un jardin / que tout le monde adore.'] },
      { kind: 'choice', ask: 'Welche Einteilung klingt natürlich?', options: ['Je pense que / les gens d’ici / sont fatigués.', 'Je / pense que les / gens d’ici sont / fatigués.', 'Je pense / que les gens / d’ici sont / fatigués.'], answer: 0, why: 'Was zusammengehört, bleibt zusammen: Artikel und Nomen, Verb und Ergänzung.' },
      { kind: 'read', title: 'Bindungen, die sein müssen', text: 'Nach «les, des, mes, nous, vous, ils, deux, trois» und nach «en, dans, chez, très» bindest du vor Vokal: «les‿amis», «nous‿avons», «très‿important». Nach «et» bindest du nie.' },
      { kind: 'sort', ask: 'Binden oder nicht?', buckets: ['binden', 'nicht binden'], items: [['les enfants', 0], ['et il parle', 1], ['nous avons', 0], ['les héros', 1], ['très utile', 0], ['un chat et un oiseau', 1]], why: '«Héros» beginnt mit einem h, vor dem nicht gebunden wird. Sonst klänge es wie «les zéros». «Et» bindet nie, auch nicht vor «un».' },
      { kind: 'choice', ask: 'Was hilft dir am schnellsten zu einer besseren Melodie?', german: true, options: ['langsam Wort für Wort lesen', 'gleichzeitig mit einer Aufnahme mitsprechen', 'nur leise üben'], answer: 1, why: 'Beim Mitsprechen übernimmst du Tempo und Pausen, ohne darüber nachzudenken. Nimm dazu die Modellvorträge.' },
    ],
  },
]
