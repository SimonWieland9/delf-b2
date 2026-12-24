import type { Move, ParagraphTask } from './types'

const thesis = { label: 'Behauptung', tip: 'Ein Satz, der sagt, worum es im Absatz geht. Noch keine Begründung.' }
const reason = { label: 'Begründung', tip: 'Warum ist das so? Ein bis zwei Sätze.' }
const example = { label: 'Beispiel', tip: 'Eine Person, ein Ort, eine Zahl von Tagen: Je genauer, desto überzeugender.' }
const effect = { label: 'Folge', tip: 'Was heisst das für die Frage? Schliess den Kreis zu deiner Behauptung.' }

const argument = (texts: [string[], string][]): Move[] => [thesis, reason, example, effect].map((move, index) => ({ ...move, starters: texts[index][0], model: texts[index][1] }))

const lead = { label: 'Hinführung', tip: 'Eine Beobachtung oder eine kleine Szene. Nicht «Depuis toujours, l’homme …».' }
const problem = { label: 'Leitfrage', tip: 'Eine echte Frage, auf die man mit Ja oder Nein antworten könnte und es doch nicht so einfach ist.' }
const stance = { label: 'Standpunkt', tip: 'Sag, wohin dein Text geht. Ein Satz genügt.' }

const opening = (texts: [string[], string][]): Move[] => [lead, problem, stance].map((move, index) => ({ ...move, starters: texts[index][0], model: texts[index][1] }))

const concede = { label: 'Gegenargument nennen', tip: 'Gib der anderen Seite fair das Wort, in einem Satz.' }
const limit = { label: 'Entkräften', tip: 'Zeig, was das Argument übersieht. Hier kommt «toutefois», «or» oder «cela dit».' }
const back = { label: 'Zurück zu deiner Meinung', tip: 'Schliess mit deinem Standpunkt, nicht mit dem der anderen.' }

const rebuttal = (texts: [string[], string][]): Move[] => [concede, limit, back].map((move, index) => ({ ...move, starters: texts[index][0], model: texts[index][1] }))

/** Absatzwerkstatt. Personen und Orte sind erfunden. */
export const paragraphTasks: ParagraphTask[] = [
  {
    id: 'ab-1',
    kind: 'Argument',
    title: 'Le télétravail fait gagner du temps',
    situation: 'Votre directeur veut supprimer le télétravail. Écrivez le paragraphe qui défend cet argument : le télétravail fait gagner du temps.',
    moves: argument([
      [['Tout d’abord, …', 'Le premier avantage est …'], 'Tout d’abord, le télétravail permet de gagner un temps précieux.'],
      [['En effet, …', 'Cela s’explique par …'], 'En effet, chaque trajet supprimé rend au salarié une ou deux heures qu’il peut consacrer à son travail, à sa famille ou à son sommeil.'],
      [['C’est le cas de …', 'Prenons l’exemple de …'], 'C’est le cas de ma collègue Sandra, qui passait trois heures par jour dans le train et qui commence aujourd’hui sa journée reposée, dès sept heures et demie.'],
      [['Résultat : …', 'C’est pourquoi …'], 'Moins fatigués, les employés commettent moins d’erreurs, ce qui profite aussi à l’entreprise.'],
    ]),
  },
  {
    id: 'ab-2',
    kind: 'Argument',
    title: 'Une bibliothèque, c’est plus que des livres',
    situation: 'La bibliothèque de votre quartier va fermer. Écrivez le paragraphe qui montre que c’est aussi un lieu de rencontre.',
    moves: argument([
      [['Par ailleurs, …', 'Il ne faut pas oublier que …'], 'Par ailleurs, une bibliothèque de quartier est bien plus qu’une salle remplie de livres : c’est un lieu de rencontre.'],
      [['On y …', 'Contrairement à …'], 'Contrairement à un café, on peut y passer des heures sans rien dépenser, quel que soit son âge ou son revenu.'],
      [['Je pense notamment à …', 'Dans mon immeuble, …'], 'Je pense notamment à mon voisin, veuf depuis peu, qui y retrouve chaque mercredi un groupe de lecture et qui n’a pas d’autre rendez-vous dans la semaine.'],
      [['Fermer ce lieu reviendrait à …', 'Sans cet endroit, …'], 'Fermer ce lieu reviendrait donc à isoler ceux qui sont déjà les plus seuls.'],
    ]),
  },
  {
    id: 'ab-3',
    kind: 'Argument',
    title: 'Réparer coûte souvent trop cher',
    situation: 'Dans un article sur les objets que l’on jette, vous expliquez pourquoi si peu de gens font réparer leurs appareils.',
    moves: argument([
      [['Si nous ne réparons plus, c’est d’abord …', 'La première raison est …'], 'Si nous ne réparons plus, c’est d’abord une question de prix.'],
      [['Il faut payer …', 'Le problème vient de ce que …'], 'Il faut payer le déplacement, le temps de travail et les pièces, si bien que la facture dépasse parfois le prix d’un appareil neuf.'],
      [['L’hiver dernier, …', 'J’en ai moi-même fait l’expérience : …'], 'J’en ai moi-même fait l’expérience : pour changer le bouton de ma cafetière, on m’a demandé soixante francs, alors qu’elle en avait coûté cinquante.'],
      [['Dans ces conditions, …', 'Voilà pourquoi …'], 'Dans ces conditions, comment reprocher aux gens de choisir la solution la moins chère, même quand elle leur déplaît ?'],
    ]),
  },
  {
    id: 'ab-4',
    kind: 'Argument',
    title: 'Apprendre à cuisiner à l’école',
    situation: 'Sur un forum, vous défendez l’idée d’introduire des cours de cuisine à l’école.',
    moves: argument([
      [['À mon sens, …', 'Savoir cuisiner, c’est …'], 'À mon sens, savoir cuisiner est une forme de liberté.'],
      [['Celui qui …', 'En effet, …'], 'Celui qui sait préparer trois plats simples dépense moins, mange mieux et ne dépend ni de ses parents ni des repas tout prêts.'],
      [['Quand j’ai quitté la maison, …', 'Mon frère, par exemple, …'], 'Quand mon frère a commencé ses études, il s’est nourri pendant six mois de pâtes au ketchup, simplement parce que personne ne lui avait montré autre chose.'],
      [['Une heure par semaine suffirait …', 'C’est justement le rôle de l’école que de …'], 'Une heure de cuisine par semaine suffirait pour éviter cela, et le mercredi sentirait enfin autre chose que la craie.'],
    ]),
  },
  {
    id: 'ab-5',
    kind: 'Einleitung',
    title: 'Interdire les voitures au centre-ville ?',
    situation: 'Vous écrivez un article sur l’interdiction des voitures au centre-ville. Rédigez l’introduction.',
    moves: opening([
      [['Samedi, dix heures, …', 'Il suffit de … pour …'], 'Samedi, dix heures, au centre-ville : on n’entend ni les cloches ni les conversations, seulement les moteurs.'],
      [['Faut-il pour autant … ?', 'Peut-on … sans … ?'], 'Faut-il pour autant fermer toutes nos rues aux voitures ?'],
      [['À mon avis, …', 'Je voudrais montrer que …'], 'Je suis convaincue qu’une ville peut respirer sans punir ceux qui ont besoin de leur véhicule.'],
    ]),
  },
  {
    id: 'ab-6',
    kind: 'Einleitung',
    title: 'Faut-il payer pour entrer au musée ?',
    situation: 'Un site d’information demande à ses lecteurs si les musées devraient être gratuits. Rédigez l’introduction de votre contribution.',
    moves: opening([
      [['Dimanche dernier, …', 'La plupart d’entre nous …'], 'Dimanche dernier, j’ai fait demi-tour devant un musée : pour une famille de quatre personnes, l’entrée coûtait plus cher que le repas de midi.'],
      [['La culture doit-elle … ?', 'Dès lors, on peut se demander si …'], 'La culture doit-elle rester un luxe, ou devrait-elle être offerte à tous ?'],
      [['Pour ma part, …', 'Il me semble que …'], 'Pour ma part, je suis favorable à la gratuité, à condition qu’elle soit bien pensée.'],
    ]),
  },
  {
    id: 'ab-7',
    kind: 'Einleitung',
    title: 'Un parc menacé par des bureaux',
    situation: 'La ville veut construire des bureaux dans un parc. Au nom des habitants, vous écrivez à la maire. Rédigez le premier paragraphe de la lettre.',
    moves: [
      { label: 'Anlass', tip: 'Woher weisst du davon, und worum geht es? Nimm «apprendre», «annoncer» oder «suite à».', starters: ['C’est avec inquiétude que …', 'Suite à l’article paru …'], model: 'C’est avec inquiétude que nous avons appris votre projet de construire des bureaux à la place du parc des Tilleuls.' },
      { label: 'Rolle', tip: 'Wer bist du, und für wen sprichst du?', starters: ['Au nom de …, je …', 'En tant que …, je …'], model: 'Au nom des trois cents familles du quartier, je me permets de m’adresser à vous.' },
      { label: 'Ziel', tip: 'Was möchtest du erreichen? Höflich, aber eindeutig.', starters: ['Nous souhaitons …', 'Je vous écris afin de …'], model: 'Nous souhaitons vous exposer les conséquences de cette décision et vous proposer une autre solution.' },
    ],
  },
  {
    id: 'ab-8',
    kind: 'Gegenargument',
    title: 'Les réseaux sociaux isolent, dit-on',
    situation: 'Vous défendez les réseaux sociaux. Répondez à ceux qui disent qu’ils isolent les jeunes.',
    moves: rebuttal([
      [['On entend souvent dire que …', 'Certes, …'], 'On entend souvent dire que les réseaux sociaux enferment les jeunes dans leur chambre.'],
      [['Or, …', 'C’est oublier que …'], 'C’est oublier que beaucoup s’en servent justement pour se retrouver : ma fille organise en deux minutes un match de volley que nous aurions mis une semaine à préparer.'],
      [['Ce n’est donc pas … qui …, mais …', 'Le vrai problème, c’est …'], 'Ce n’est donc pas l’outil qui isole, mais l’usage que l’on en fait.'],
    ]),
  },
  {
    id: 'ab-9',
    kind: 'Gegenargument',
    title: 'Le train est trop cher',
    situation: 'Vous défendez le train contre l’avion pour les voyages en Europe. Répondez à l’argument du prix.',
    moves: rebuttal([
      [['Il est vrai que …', 'Bien que …'], 'Il est vrai qu’un billet de train coûte parfois deux fois plus cher qu’un vol.'],
      [['Toutefois, …', 'Mais a-t-on compté … ?'], 'Toutefois, a-t-on compté la navette jusqu’à l’aéroport, le supplément pour la valise et le sandwich à douze francs ?'],
      [['Tout bien compté, …', 'C’est pourquoi …'], 'Tout bien compté, la différence se réduit, et l’on arrive en plein centre-ville, reposé, avec un livre terminé.'],
    ]),
  },
  {
    id: 'ab-10',
    kind: 'Vorschlag',
    title: 'Un bar trop bruyant',
    situation: 'Un bar empêche tout l’immeuble de dormir. Vous écrivez à la mairie. Rédigez le paragraphe où vous proposez des solutions.',
    moves: [
      { label: 'Vorschlag', tip: 'Etwas Konkretes, das die andere Seite wirklich tun kann.', starters: ['Ne pourrait-on pas … ?', 'Nous vous proposons de …'], model: 'Plutôt que de demander la fermeture du bar, nous vous proposons de limiter l’ouverture de la terrasse à vingt-deux heures en semaine.' },
      { label: 'Vorteil', tip: 'Was haben beide Seiten davon?', starters: ['Cette solution permettrait de …', 'Ainsi, …'], model: 'Cette solution permettrait aux locataires de dormir sans que le patron perde sa clientèle du week-end.' },
      { label: 'Nächster Schritt', tip: 'Wer macht was, bis wann? Das macht den Vorschlag glaubwürdig.', starters: ['Une rencontre … pourrait …', 'Dans un premier temps, …'], model: 'Dans un premier temps, une rencontre entre le patron, les habitants et un représentant de la mairie pourrait avoir lieu avant l’été.' },
    ],
  },
  {
    id: 'ab-11',
    kind: 'Schluss',
    title: 'Vivre sans argent liquide ?',
    situation: 'Vous avez écrit un article contre la disparition de l’argent liquide. Rédigez la conclusion.',
    moves: [
      { label: 'Bilanz', tip: 'Fass das Ergebnis zusammen, ohne ganze Sätze zu wiederholen.', starters: ['En définitive, …', 'Tout bien réfléchi, …'], model: 'En définitive, payer avec son téléphone est pratique, mais cela ne doit pas devenir une obligation.' },
      { label: 'Antwort auf die Leitfrage', tip: 'Klar und in eigenen Worten.', starters: ['Tant que …, …', 'C’est pourquoi …'], model: 'Tant qu’une partie de la population aura besoin de billets et de pièces, chaque magasin devrait les accepter.' },
      { label: 'Ausblick', tip: 'Eine Frage oder ein Bild, das weiterführt. Kein neues Argument.', starters: ['Et si … ?', 'Reste à savoir …'], model: 'Et puis, que glisserait-on sous l’oreiller des enfants qui perdent une dent ?' },
    ],
  },
  {
    id: 'ab-12',
    kind: 'Schluss',
    title: 'La fin d’une lettre à la direction',
    situation: 'Vous avez demandé à votre directrice d’aménager une salle calme. Rédigez la fin de la lettre.',
    moves: [
      { label: 'Bitte', tip: 'Wiederhole dein Anliegen in einem Satz.', starters: ['Pour toutes ces raisons, …', 'J’espère que …'], model: 'Pour toutes ces raisons, j’espère que vous examinerez ma proposition avec bienveillance.' },
      { label: 'Gesprächsangebot', tip: 'Zeig, dass du bereit bist, mehr zu erklären.', starters: ['Je serais heureuse de …', 'Je reste à votre disposition …'], model: 'Je serais heureuse de vous la présenter plus en détail lors d’un entretien.' },
      { label: 'Grussformel', tip: 'Auswendig, mit der gleichen Anrede wie oben zwischen zwei Kommas.', starters: ['Dans l’attente de …, je vous prie d’agréer, …'], model: 'Dans l’attente de votre réponse, je vous prie d’agréer, Madame la Directrice, mes salutations distinguées.' },
    ],
  },
]
