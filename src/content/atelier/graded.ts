import type { GradedSet } from './types'

/**
 * Drei Aufgaben, je drei Texte auf verschiedenen Punktestufen, zum Selberbewerten.
 * Texte und Punkte sind eigene Setzungen nach den fünf Kriterien, keine echten Prüfungsarbeiten.
 */
export const gradedSets: GradedSet[] = [
  {
    id: 'ju-1',
    type: 'lettre formelle',
    title: 'Des rues sans lumière après minuit',
    task: 'Pour économiser de l’énergie, votre commune a décidé d’éteindre l’éclairage public entre minuit et cinq heures. Au nom des habitants de votre rue, vous écrivez au maire. Vous exposez les problèmes que pose cette mesure et vous proposez d’autres solutions. (250 mots minimum)',
    versions: [
      {
        id: 'ju-1-a',
        text: `Bonjour Monsieur le Maire,

je vous écris parce que il n’y a plus de lumière dans notre rue depuis lundi. C’est un grand problème pour nous. Je suis pas d’accord avec cette décision et les autres habitants aussi ne sont pas d’accord.

La nuit c’est très noir. Ma fille travaille dans un restaurant et elle rentre à une heure. Elle a peur. Elle doit prendre son téléphone pour voir la rue. Il y a aussi des gens qui travaillent à l’hôpital et ils ont le même problème. Une personne vieille est tombée parce qu’elle n’a pas vu le trottoir. C’est dangereux.

Je comprends que l’énergie est cher et que il faut faire attention à l’environnement. Mais la sécurité est plus important que l’argent. Si il y aura un accident, ce sera votre faute.

Je pense que vous pouvez faire autre chose. Vous pouvez mettre des lampes qui consomment moins. Vous pouvez aussi mettre la lumière moins forte. Dans la ville de mon frère, il y a des lampes qui s’allument quand une personne passe. C’est bien et ça coûte pas beaucoup.

Il faut que vous changez cette décision vite. Merci de répondre.

Salutations,
Karin Meier`,
        points: { task: 3, coherence: 1, register: 1, lexis: 1, grammar: 1 },
        reasons: {
          task: 'Alle Punkte der Aufgabe kommen vor: Probleme, Verständnis, zwei Vorschläge und ein Beispiel. Der Text ist aber deutlich zu kurz, für 5 Punkte fehlt die Tiefe.',
          coherence: 'Absätze sind da, doch die Sätze stehen nebeneinander. Fast das einzige Verbindungswort ist «aussi».',
          register: 'Anrede mit «Bonjour», Drohung («ce sera votre faute»), Umgangssprache («ça coûte pas») und ein Schluss ohne Grussformel.',
          lexis: '«Problème», «mettre», «lampes» und «c’est» wiederholen sich. Genaue Wörter wie «l’éclairage» oder «éteindre» stehen sogar in der Aufgabe.',
          grammar: 'Einfache Sätze gelingen. Sobald es schwieriger wird, kommen Fehler: nach «si», nach «il faut que», bei Angleichungen und beim Apostroph.',
        },
        mistakes: [
          { wrong: 'parce que il', right: 'parce qu’il', rule: 'Vor Vokal wird «que» zu «qu’».' },
          { wrong: 'Je suis pas', right: 'Je ne suis pas', rule: 'In einem Brief gehört das «ne» immer dazu.' },
          { wrong: 'les autres habitants aussi ne sont pas d’accord', right: 'les autres habitants ne sont pas d’accord non plus', rule: 'In verneinten Sätzen heisst «auch nicht» «non plus», nicht «aussi».' },
          { wrong: 'Une personne vieille', right: 'Une personne âgée', rule: 'Für Menschen sagt man höflich «âgé».' },
          { wrong: 'l’énergie est cher', right: 'l’énergie est chère', rule: 'Das Adjektiv richtet sich nach dem weiblichen Nomen.' },
          { wrong: 'et que il faut', right: 'et qu’il faut', rule: 'Vor Vokal wird «que» zu «qu’».' },
          { wrong: 'plus important', right: 'plus importante', rule: '«La sécurité» ist weiblich.' },
          { wrong: 'Si il y aura', right: 'S’il y a', rule: 'Nach «si» steht kein Futur, und «si il» wird zu «s’il».' },
          { wrong: 'ça coûte pas', right: 'cela ne coûte pas', rule: 'Umgangssprache: im Brief «cela» und vollständige Verneinung.' },
          { wrong: 'Il faut que vous changez', right: 'Il faudrait que vous changiez', rule: 'Nach «il faut que» steht der Subjonctif, höflicher ist das Conditionnel davor.' },
        ],
        step: 'Der Briefrahmen ist der schnellste Gewinn: Anrede, erster Satz und Grussformel auswendig lernen. Das allein hebt das Register von 1 auf 3 Punkte.',
      },
      {
        id: 'ju-1-b',
        text: `Karin Meier, pour les habitants de la rue des Lilas

Objet : éclairage public

Monsieur le Maire,

Je me permets de vous écrire au nom des habitants de la rue des Lilas. Depuis une semaine, notre rue n’est plus éclairée entre minuit et cinq heures. Nous comprenons que la commune veut économiser de l’énergie, mais cette mesure nous pose plusieurs problèmes.

Tout d’abord, beaucoup de personnes rentrent tard à la maison. Ma fille, par exemple, travaille dans un restaurant et finit à une heure du matin. Depuis lundi, elle rentre avec la lampe de son téléphone et elle a peur. Il y a aussi deux infirmières dans notre rue qui sont dans la même situation.

Ensuite, l’obscurité est dangereuse pour les personnes âgées. La semaine dernière, notre voisin est sorti avec son chien et il est tombé parce qu’il n’avait pas vu le trottoir. Heureusement, ce n’était pas grave.

Certes, l’électricité coûte cher et il faut protéger l’environnement. Cependant, il existe d’autres solutions. On pourrait par exemple installer des lampes modernes qui consomment moins. Une autre possibilité serait de baisser la lumière pendant la nuit sans l’éteindre complètement. Dans la commune de mon frère, les lampes s’allument quand quelqu’un passe, et les habitants sont très contents.

Pour toutes ces raisons, nous vous demandons de changer votre décision. Nous serions heureux de vous rencontrer pour discuter de ces idées. Peut-être que vous pourriez venir un soir dans notre rue pour voir la situation.

Dans l’attente de votre réponse, je vous prie d’agréer, Monsieur le Maire, mes salutations distinguées.

Karin Meier`,
        points: { task: 3, coherence: 3, register: 3, lexis: 3, grammar: 3 },
        reasons: {
          task: 'Klarer Standpunkt, zwei Probleme mit Beispielen, drei Vorschläge. Die Argumente werden aber nur aufgezählt und kaum gewichtet.',
          coherence: 'Einleitung, Hauptteil, Schluss, klare Absätze und die üblichen Verbindungswörter: «tout d’abord», «ensuite», «certes … cependant».',
          register: 'Der Rahmen stimmt von der Anrede bis zur Grussformel, der Ton bleibt durchgehend höflich.',
          lexis: 'Der Wortschatz reicht gut für das Thema. «Lampes», «lumière» und «problèmes» kommen allerdings oft vor.',
          grammar: 'Fast fehlerfrei, aber vorsichtig. Es gibt ein Plus-que-parfait und das Conditionnel, doch kaum Subjonctif und keinen Bedingungssatz.',
        },
        mistakes: [
          { wrong: 'Nous comprenons que la commune veut', right: 'Nous comprenons que la commune veuille', rule: 'Im Sinn von «Verständnis haben» steht nach «comprendre que» meist der Subjonctif.' },
        ],
        step: 'Dieser Text besteht sicher. Für mehr als 15 Punkte braucht er zwei, drei mutigere Sätze, etwa «S’il y avait des détecteurs, …», und ein Argument, das wirklich zu Ende gedacht ist.',
      },
      {
        id: 'ju-1-c',
        text: `Karin Meier, pour les habitants de la rue des Lilas

Objet : extinction nocturne de l’éclairage public

Monsieur le Maire,

Lundi dernier, à une heure du matin, ma fille est rentrée du restaurant où elle travaille en éclairant le trottoir avec son téléphone. C’est ainsi que nous avons mesuré les conséquences de votre décision d’éteindre les lampadaires entre minuit et cinq heures. Au nom des habitants de la rue des Lilas, je me permets de vous faire part de notre inquiétude.

Nous ne contestons pas votre objectif. Réduire la consommation d’énergie est nécessaire, et une commune se doit de montrer l’exemple. Encore faut-il que l’effort soit bien réparti. Or, cette mesure pèse avant tout sur ceux qui n’ont pas le choix de leurs horaires : les deux infirmières de notre immeuble, le boulanger, les employés de la gare.

À cela s’ajoute un risque bien réel. Jeudi, notre voisin de soixante-dix-huit ans a manqué le bord du trottoir en promenant son chien. Il s’en est sorti avec une belle frayeur, mais s’il s’était cassé la hanche, l’économie réalisée aurait coûté bien cher.

Entre une rue éclairée comme un stade et l’obscurité totale, il existe pourtant un juste milieu. La commune voisine a fait installer des détecteurs de mouvement : la lumière, réduite la nuit, augmente dès que quelqu’un approche. Si un tel investissement vous paraissait trop lourd, on pourrait commencer par maintenir un lampadaire sur trois, de préférence près des passages pour piétons.

Nous serions heureux que vous veniez en juger par vous-même, un soir, vers minuit. Je vous promets un café chaud et, si nécessaire, une lampe de poche.

Dans l’attente de votre réponse, je vous prie d’agréer, Monsieur le Maire, l’expression de mes salutations distinguées.

Karin Meier`,
        points: { task: 5, coherence: 5, register: 5, lexis: 5, grammar: 5 },
        reasons: {
          task: 'Das Ziel der Gemeinde wird anerkannt und dann mit einem eigenen Gedanken widerlegt: Die Last ist ungerecht verteilt. Zwei machbare Vorschläge, abgestuft nach Kosten.',
          coherence: 'Jeder Absatz knüpft an den vorigen an: «À cela s’ajoute …», «Entre … et …, il existe pourtant …». Aufzählwörter braucht es gar nicht.',
          register: 'Höflich, bestimmt und mit einem kleinen Augenzwinkern am Schluss, das den Ton nicht verletzt.',
          lexis: 'Genaue Wörter: «les lampadaires», «l’extinction», «un détecteur de mouvement», «un juste milieu». Kaum etwas wiederholt sich.',
          grammar: 'Subjonctif nach «encore faut-il que» und «heureux que», Bedingungssatz in der Vergangenheit, Gérondif. Alles sitzt.',
        },
        mistakes: [],
        step: 'So viel ist gar nicht nötig: 19 Punkte sind schon ein gutes Ziel. Übernimm eine Sache aus diesem Text, zum Beispiel den Einstieg mit einer Szene.',
      },
    ],
  },
  {
    id: 'ju-2',
    type: 'article',
    title: 'Le livre papier va-t-il disparaître ?',
    task: 'Le magazine d’une librairie prépare un dossier intitulé : « Le livre papier va-t-il disparaître ? » Vous écrivez un article. Vous comparez les deux manières de lire, vous donnez votre opinion et vous l’illustrez par des exemples. (250 mots minimum)',
    versions: [
      {
        id: 'ju-2-a',
        text: `Le livre papier ou le livre électronique ?

De nos jours, il y a beaucoup de technologie. Les gens lisent sur le téléphone, sur la tablette et sur la liseuse. Le livre papier va disparaître ? C’est une question très intéressante.

D’une côté, le livre électronique a beaucoup des avantages. Il est petit et léger. On peut mettre beaucoup de livres dans un seul appareil. C’est pratique pour les vacances. En plus, c’est moins cher. Ma sœur a une liseuse et elle lit tous les soirs. Elle est très contente avec.

De l’autre côté, le livre papier a aussi beaucoup des avantages. On peut le toucher et il sent bon. On peut le donner à un ami. On peut le lire dans la baignoire et on n’a pas besoin de batterie. Les yeux sont moins fatigués aussi.

Moi, je préfère le livre papier parce que c’est plus beau. J’ai beaucoup de livres à la maison et j’aime les regarder. Quand j’étais petite, ma mère me lisait un livre chaque soir et c’était très beau. Avec une tablette c’est pas la même chose.

Les écoles utilisent aussi beaucoup les tablettes maintenant. Je trouve ça pas bien parce que les enfants regardent déjà trop des écrans.

En conclusion, les deux ont des avantages et des inconvénients. Je pense que le livre papier ne va pas disparaître. Chacun peut choisir ce qu’il aime le plus. Il faut lire, c’est le plus important.`,
        points: { task: 3, coherence: 3, register: 1, lexis: 1, grammar: 1 },
        reasons: {
          task: 'Beide Seiten, eine Meinung und Beispiele sind da. Die Position bleibt weich («les deux ont des avantages»), das reicht knapp für 3 Punkte.',
          coherence: 'Der Aufbau ist klar erkennbar. Der Absatz über die Schule fällt allerdings aus dem Rahmen.',
          register: 'Ein Artikel darf persönlich sein, aber «c’est pas» und «je trouve ça pas bien» gehören ins Gespräch.',
          lexis: '«Beaucoup» steht sechsmal, dazu viele «c’est» und «on peut». Genau hier gehen Punkte verloren.',
          grammar: 'Kurze, einfache Sätze und ein Fehler, der sich wiederholt: «beaucoup des». Kaum ein Satz ist zusammengesetzt.',
        },
        mistakes: [
          { wrong: 'D’une côté', right: 'D’un côté', rule: '«Côté» ist männlich.' },
          { wrong: 'beaucoup des avantages', right: 'beaucoup d’avantages', rule: 'Nach Mengenwörtern steht nur «de».' },
          { wrong: 'Elle est très contente avec', right: 'Elle en est très contente', rule: 'Man sagt «être content de», das Pronomen dazu ist «en».' },
          { wrong: 'c’est pas la même chose', right: 'ce n’est pas la même chose', rule: 'In einem Artikel steht das «ne».' },
          { wrong: 'Je trouve ça pas bien', right: 'Je le regrette', rule: 'Umgangssprache und falsche Stellung der Verneinung.' },
          { wrong: 'trop des écrans', right: 'trop d’écrans', rule: 'Nach Mengenwörtern steht nur «de».' },
        ],
        step: 'Such im fertigen Text jedes «beaucoup» und ersetze zwei von drei: «de nombreux», «bien des», «la plupart des». Das hebt den Wortschatz sofort.',
      },
      {
        id: 'ju-2-b',
        text: `Pourquoi je garde mes étagères

Dans le train, il y a dix ans, presque tout le monde tenait un livre ou un journal. Aujourd’hui, on voit surtout des écrans. Le livre papier est-il donc condamné ? Je ne le crois pas.

Il faut reconnaître que la lecture numérique a de vrais avantages. Une liseuse pèse moins qu’un roman et peut contenir une bibliothèque entière. C’est idéal pour les voyages. Elle permet aussi d’agrandir les lettres, ce qui aide les personnes qui voient mal. Ma grand-mère, par exemple, a recommencé à lire à quatre-vingts ans grâce à cet appareil dont elle ne voulait pas au début.

Pourtant, le papier offre quelque chose que l’écran ne remplacera pas. D’abord, un livre ne nous dérange jamais : il n’envoie pas de messages et n’a pas besoin de batterie. Sur ma tablette, je lis trois pages, puis je regarde mes courriels. Ensuite, un livre a une histoire. Dans mon salon, il y a un roman avec une tache de café qui me rappelle mes premières vacances au Portugal. Enfin, on peut le prêter, l’offrir ou le trouver par hasard dans une boîte à livres.

On dit parfois que les jeunes ne s’intéressent plus au papier. Mais il suffit d’entrer dans une librairie un samedi pour voir des adolescents assis par terre, une bande dessinée à la main.

Je suis donc convaincue que les deux vont continuer à exister, comme le vélo et la voiture. La vraie question n’est pas de savoir sur quoi nous lisons, mais si nous prenons encore le temps de lire.`,
        points: { task: 5, coherence: 5, register: 3, lexis: 3, grammar: 3 },
        reasons: {
          task: 'Titel, klare Position, eine Gegenmeinung, die ernst genommen wird, und Beispiele, die im Kopf bleiben. Der Schluss antwortet wirklich auf die Frage.',
          coherence: 'Vom Zug bis zum letzten Satz führt ein roter Faden. Die Verbindungen sind vielfältig und wirken nicht aufgesetzt.',
          register: 'Der lockere, gepflegte Ton passt zum Magazin. Für 5 Punkte könnte er die Leserinnen und Leser noch direkter ansprechen.',
          lexis: 'Gut und passend, mit schönen Bildern. «Avoir», «être» und «il y a» tragen aber noch viele Sätze.',
          grammar: 'Sicher, mit zwei gelungenen Relativsätzen («ce qui», «dont»). Subjonctif und Conditionnel fehlen ganz.',
        },
        mistakes: [],
        step: 'Das sind 19 Punkte, ein gutes Ergebnis. Achte darauf, womit sie erreicht werden: mit genauen Beispielen und einem klaren Aufbau, nicht mit seltenen Wörtern.',
      },
      {
        id: 'ju-2-c',
        text: `Le livre

Le livre est très important dans la vie des gens. Il existe depuis longtemps. L’imprimerie a été inventée par Gutenberg au quinzième siècle. Avant, les moines copiaient les livres à la main, ce qui demandait énormément de temps. Grâce à cette invention, le savoir s’est répandu dans toute l’Europe et de nombreuses personnes ont appris à lire.

Il existe plusieurs sortes de livres : les romans, les bandes dessinées, les livres de cuisine et les livres scolaires. Les romans racontent des histoires inventées. Les livres de cuisine contiennent des recettes. Les bandes dessinées sont particulièrement appréciées en Belgique, où elles ont même leur musée.

Au vingtième siècle, d’autres médias sont apparus, comme la radio, le cinéma et la télévision. Beaucoup pensaient alors que le livre allait disparaître, mais cela n’a pas été le cas. Plus tard, l’ordinateur et Internet ont transformé notre façon de communiquer. Le livre électronique est arrivé sur le marché, et certaines personnes l’utilisent.

Les bibliothèques jouent également un rôle essentiel. Elles permettent à chacun d’emprunter des ouvrages gratuitement ou pour une somme modeste. On y trouve aussi des journaux, des films et des jeux. Les bibliothécaires conseillent les lecteurs et organisent des animations pour les enfants.

Pour écrire un livre, un auteur a besoin de patience. Il envoie ensuite son manuscrit à un éditeur, qui décide de le publier ou non. Le livre est enfin imprimé, puis vendu dans les librairies.

En conclusion, on peut dire que le livre a une longue histoire et qu’il occupe une place importante dans notre société.`,
        points: { task: 1, coherence: 1, register: 3, lexis: 3, grammar: 3 },
        reasons: {
          task: 'Fast fehlerfrei und trotzdem schwach: Es gibt keine Meinung, keinen Vergleich und kein eigenes Beispiel. Die Frage der Aufgabe bleibt unbeantwortet.',
          coherence: 'Die Absätze könnte man vertauschen, ohne dass es auffällt. Es fehlt ein Gedanke, der sie verbindet.',
          register: 'Sachlich und korrekt, klingt aber eher nach Lexikon als nach Artikel.',
          lexis: 'Guter, genauer Wortschatz: «se répandre», «emprunter des ouvrages», «un manuscrit».',
          grammar: 'Komplexe Sätze gelingen, die Fehlerzahl ist sehr klein.',
        },
        mistakes: [],
        step: 'Dieser Text zeigt die teuerste Falle: am Thema entlangschreiben. Frag dich nach jedem Absatz: Hilft er mir, die Leitfrage zu beantworten?',
      },
    ],
  },
  {
    id: 'ju-3',
    type: 'contribution',
    title: 'Faut-il dire toute la vérité ?',
    task: 'Sur le forum d’une émission de radio, les auditeurs discutent de la question suivante : « Faut-il toujours dire la vérité à ses amis ? » Vous participez à la discussion. Vous défendez votre point de vue à l’aide d’arguments et d’exemples précis. (250 mots minimum)',
    versions: [
      {
        id: 'ju-3-a',
        text: `Salut tout le monde !

Je veux aussi dire quelque chose sur ce sujet parce que je le trouve super intéressant. Pour moi, un ami doit toujours dire la vérité. Si un ami ment, il n’est pas un vrai ami.

Je donne un exemple. L’année dernière, ma copine Lena a acheté une robe pour un mariage. La robe était moche. Je l’ai dit que la robe était moche. Au début elle était fâchée, mais après elle a acheté une autre robe et elle m’a remercié. Donc c’était bien de dire la vérité.

Un autre exemple c’est mon frère. Son meilleur ami savait que la copine de mon frère avait un autre mec. Mais il n’a rien dit. Mon frère l’a su trois mois plus tard et il était très en colère. Ils ne se sont pas parlé pendant un an. Si l’ami aurait dit la vérité, ils seraient encore amis aujourd’hui.

Mais je sais que c’est pas toujours facile. Des fois on a peur de blesser quelqu’un. Il faut choisir le bon moment et il faut être gentil. Par exemple on ne doit pas dire à quelqu’un devant tout le monde qu’il a pris du poids.

Alors je pense que la vérité c’est important mais il faut aussi réfléchir comment on la dit. Un ami qui dit toujours « c’est super » n’aide pas vraiment. Et vous, vous en pensez quoi ? Est-ce que vous avez déjà menti à un ami ? Je suis curieuse !

Bisous à tous !`,
        points: { task: 3, coherence: 3, register: 1, lexis: 1, grammar: 1 },
        reasons: {
          task: 'Klare Meinung, zwei sehr passende Beispiele und eine Einschränkung. Inhaltlich hätte der Text mehr verdient.',
          coherence: 'Man kann gut folgen: These, zwei Beispiele, Einschränkung, Schluss. Verbunden wird vor allem mit «mais» und «donc».',
          register: 'Auch im Forum gilt in der Prüfung gepflegte Sprache. «Salut», «mec», «moche», «des fois» und «bisous» kosten Punkte.',
          lexis: 'Alltagswörter und Wiederholungen: «robe» viermal in vier Sätzen, «dire» in fast jedem Absatz.',
          grammar: 'Mehrere Fehler bei wichtigen Strukturen: Conditionnel nach «si», direktes statt indirektes Pronomen, Verneinung ohne «ne».',
        },
        mistakes: [
          { wrong: 'Je l’ai dit que', right: 'Je lui ai dit que', rule: 'Man sagt etwas zu jemandem: «dire à quelqu’un», also «lui».' },
          { wrong: 'elle m’a remercié', right: 'elle m’a remerciée', rule: 'Das Partizip richtet sich nach «me», hier spricht eine Frau.' },
          { wrong: 'Si l’ami aurait dit', right: 'Si l’ami avait dit', rule: 'Nach «si» steht kein Conditionnel, hier Plus-que-parfait.' },
          { wrong: 'c’est pas toujours facile', right: 'ce n’est pas toujours facile', rule: 'In der Prüfung bleibt das «ne» stehen.' },
          { wrong: 'réfléchir comment on la dit', right: 'réfléchir à la manière de la dire', rule: 'Man sagt «réfléchir à quelque chose».' },
        ],
        step: 'Die Ideen sind gut. Schreib denselben Text ohne ein einziges Wort, das du nur unter Freundinnen verwendest, und das Register steigt von 1 auf 3.',
      },
      {
        id: 'ju-3-b',
        text: `Bonjour à toutes et à tous,

J’ai lu vos messages avec beaucoup d’intérêt. La plupart d’entre vous pensent qu’un véritable ami dit toujours la vérité. Je suis d’accord sur le principe, mais je voudrais apporter une nuance.

Bien sûr, le mensonge peut détruire une amitié. Mon frère l’a vécu : son meilleur ami savait que sa compagne le trompait, mais il n’a rien dit. Quand mon frère l’a appris, trois mois plus tard, il s’est senti trahi deux fois. Si son ami avait parlé, ils se verraient encore aujourd’hui. Dans une situation grave, se taire est donc aussi une façon de mentir.

Cependant, toutes les vérités ne sont pas bonnes à dire à n’importe quel moment. L’année dernière, une amie m’a demandé ce que je pensais de sa robe, cinq minutes avant son mariage. Elle ne me plaisait pas du tout. Qu’est-ce que j’aurais dû répondre ? Je lui ai dit qu’elle avait l’air heureuse, et c’était vrai.

Certains d’entre vous écrivent qu’un petit mensonge en entraîne toujours un grand. Je ne le pense pas. À mon avis, il faut se poser deux questions avant de parler : est-ce que mon ami peut encore changer quelque chose ? Et est-ce que je parle pour l’aider ou pour me soulager ? Si la réponse est non, il vaut mieux se taire ou attendre.

En conclusion, je dirais que la vérité est nécessaire entre amis, à condition qu’elle soit utile et dite avec tact. Et vous, avez-vous déjà regretté d’avoir été trop honnêtes ?`,
        points: { task: 5, coherence: 3, register: 3, lexis: 3, grammar: 3 },
        reasons: {
          task: 'Eigener Gedanke statt blosses Ja oder Nein, andere Beiträge werden aufgenommen und beantwortet, die Beispiele sind genau. Die zwei Prüffragen machen den Text stark.',
          coherence: 'Klar gegliedert. Der Satz «Si la réponse est non» passt aber nicht zur zweiten Frage, dort stolpert man.',
          register: 'Freundlich, persönlich und gepflegt: genau richtig für ein Forum.',
          lexis: 'Treffende Wörter wie «trahi», «apporter une nuance», «avec tact». «Dire» und «vérité» wiederholen sich, das ist beim Thema fast unvermeidlich.',
          grammar: 'Bedingungssatz und Subjonctif nach «à condition que» stimmen. Für 5 Punkte fehlt noch etwas mehr Abwechslung im Satzbau.',
        },
        mistakes: [],
        step: 'Von 17 auf 19 oder mehr: Lies jeden Übergang laut. Wo du selbst kurz stockst, fehlt ein Bindeglied.',
      },
      {
        id: 'ju-3-c',
        text: `Bonjour à toutes et à tous,

Cinq minutes avant de se marier, une amie m’a demandé si sa robe lui allait. Je la trouvais affreuse. Que fallait-il répondre ? Votre débat m’a rappelé cette scène, et je dois avouer que, ce jour-là, je n’ai pas dit toute la vérité.

Beaucoup d’entre vous affirment qu’une amitié sans franchise n’en est pas une. Je partage cette exigence dès que l’enjeu est sérieux. Le meilleur ami de mon frère, sachant que celui-ci était trompé, a préféré se taire pour ne pas s’en mêler. Lorsque la vérité a éclaté, ce silence a fait plus de dégâts que l’infidélité elle-même. S’il avait eu le courage de parler, ils joueraient encore aux échecs le jeudi soir.

Faut-il pour autant tout dire, tout le temps ? Je ne le crois pas. Il arrive que la franchise serve surtout à celui qui parle : on vide son sac, on se sent mieux, et l’autre reste seul avec sa peine. À quoi bon critiquer une robe que personne ne peut plus changer ? J’ai donc répondu à mon amie qu’elle rayonnait, ce qui était parfaitement exact.

À mes yeux, la bonne question n’est pas « est-ce vrai ? », mais « est-ce que cela peut l’aider ? ». Si la réponse est oui, il faut parler, même au risque de déplaire. Dans le cas contraire, on a le droit de choisir ce que l’on tait.

Je serais curieuse de savoir comment vous auriez réagi à ma place. Quant à mon amie, elle a revu les photos dix ans plus tard et m’a appelée en riant : « Tu aurais quand même pu me prévenir ! »`,
        points: { task: 5, coherence: 5, register: 5, lexis: 5, grammar: 5 },
        reasons: {
          task: 'Die Szene vom Anfang trägt den ganzen Text und liefert am Schluss die Pointe. Der Standpunkt ist klar und wird gegen die Mehrheit im Forum verteidigt.',
          coherence: 'Die Fragen führen von Absatz zu Absatz. Es braucht kaum klassische Konnektoren, weil jeder Gedanke aus dem vorigen folgt.',
          register: 'Persönlich und gepflegt, die anderen Schreibenden werden direkt angesprochen.',
          lexis: 'Reich und genau: «l’enjeu», «éclater», «vider son sac», «rayonner».',
          grammar: 'Partizip Präsens, Subjonctif nach «il arrive que», beide Arten des Bedingungssatzes. Sehr sicher.',
        },
        mistakes: [],
        step: 'Merk dir den Trick mit dem Rahmen: Beginne mit einer kleinen Szene und kehre im letzten Satz zu ihr zurück.',
      },
    ],
  },
]
