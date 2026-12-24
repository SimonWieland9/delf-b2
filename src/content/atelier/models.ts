import type { ModelDebate, ModelTalk } from './types'

/** Ganze Vorträge auf Prüfungsniveau zum Hören und Mitsprechen. Bewusst B2, nicht Literatur. */
export const modelTalks: ModelTalk[] = [
  {
    id: 'mv-1',
    title: 'Trois cents visiteurs par jour, pas un de plus',
    trigger: 'sp-2',
    voice: 'claire',
    parts: [
      { label: 'Einstieg', text: 'Bonjour. Le document que j’ai choisi parle d’un petit village de cent quarante habitants, Roquelune, qui est devenu célèbre à cause d’une vidéo. L’été dernier, jusqu’à trois mille personnes par jour sont venues le visiter. Une habitante de quatre-vingt-un ans raconte même que des touristes lui ont demandé de sortir de leur photo, alors qu’elle se trouvait devant sa propre maison. La mairie a donc décidé de n’accepter que trois cents visiteurs par jour.', note: 'Der Text wird in vier Sätzen vorgestellt, nicht nacherzählt. Lucienne kommt vor, weil man sich an sie erinnert.' },
      { label: 'Leitfrage und Plan', text: 'Cet exemple pose une question plus générale : comment accueillir des visiteurs sans chasser les habitants ? Je montrerai d’abord pourquoi cette limite me paraît justifiée. Ensuite, je parlerai de ses inconvénients. Enfin, je proposerai une solution un peu plus souple.', note: 'Die Leitfrage löst sich vom Dorf. Der Plan in drei Sätzen hilft den Prüfenden und dir selbst.' },
      { label: 'Erster Teil', text: 'Commençons par les habitants. Un village, ce n’est pas un décor, c’est un endroit où l’on dort, où l’on fait ses courses, où l’on va à l’école. Quand la boulangerie devient un magasin de souvenirs, la vie quotidienne disparaît peu à peu. J’ai vécu une situation semblable, à une échelle plus petite. Près de chez moi, il y a un lac que tout le monde photographie. Le dimanche, les gens se garent n’importe où, et un jour, l’ambulance n’a pas pu passer. Heureusement, il ne s’est rien passé de grave. Mais depuis, je comprends mieux ceux qui demandent des règles.', note: 'Behauptung, Begründung, eigenes Beispiel, Folge. Der Satz mit dreimal «où l’on» gibt Rhythmus.' },
      { label: 'Überleitung', text: 'J’en viens maintenant aux difficultés.', note: 'Ein kurzer Wegweiser. Danach eine Sekunde Pause machen.' },
      { label: 'Zweiter Teil', text: 'Tout le monde ne profite pas de cette décision. Dans le document, un restaurateur qui a investi toutes ses économies a peur de devoir licencier. Sa réaction est normale : pendant des années, on lui a dit que le tourisme était une chance. De plus, une limite fixe avantage ceux qui planifient tout six mois à l’avance. Moi, par exemple, je décide souvent le matin où je vais l’après-midi. Avec un tel système, je ne verrais jamais ce village. Enfin, il y a un risque dont on parle trop peu : si un village ferme sa porte, la foule va simplement dans le village voisin. Le problème n’est donc pas résolu, il est déplacé.', note: 'Drei Nachteile, jeder anders eingeleitet: «Dans le document», «De plus», «Enfin». «Dont» ist ein kleiner Strukturpunkt.' },
      { label: 'Eigener Vorschlag', text: 'Alors, que faire ? À mon avis, il ne faut pas choisir entre tout ouvrir et tout fermer. On pourrait garder la réservation, mais seulement pendant l’été et les week-ends. Une partie des places serait réservée à ceux qui viennent le jour même. Et surtout, il faudrait que les villages de la région décident ensemble, pour que les visiteurs découvrent aussi d’autres endroits. Si l’on organisait les choses ainsi, le restaurateur garderait ses clients, et Lucienne retrouverait son jardin.', note: 'Hier stehen die besten Strukturen: Conditionnel, «il faudrait que», «pour que», «si» mit Imparfait. Der Rückgriff auf Lucienne schliesst den Kreis.' },
      { label: 'Schluss', text: 'Pour conclure, je dirais que ces trois cents visiteurs ne sont pas trois cents ennemis. Ce sont des gens curieux, comme vous et moi. Un lieu magnifique appartient d’abord à ceux qui y vivent, mais ils peuvent le partager, à condition qu’on leur demande leur avis. Et peut-être que la prochaine fois que je verrai un beau coucher de soleil sur mon téléphone, je me demanderai si j’ai vraiment besoin d’y aller. Je vous remercie de votre attention.', note: 'Klare Antwort auf die Leitfrage, dann ein persönlicher Ausblick. Den letzten Satz kannst du immer brauchen.' },
    ],
  },
  {
    id: 'mv-2',
    title: 'La fin des devoirs à la maison',
    trigger: 'sp-23',
    voice: 'claire',
    parts: [
      { label: 'Einstieg', text: 'Bonjour. J’ai choisi le sujet sur les devoirs à la maison, parce qu’il m’a rappelé beaucoup de souvenirs, et pas seulement des bons. Le document présente une école primaire qui a supprimé les devoirs. Les élèves travaillent maintenant une demi-heure par jour en classe, avec l’aide de leur enseignante, et le soir, dans une famille, on fait des crêpes au lieu de faire des divisions.', note: 'Persönlicher Grund für die Wahl, dann das Dokument in zwei Sätzen.' },
      { label: 'Leitfrage und Plan', text: 'Cela m’amène à la question suivante : les devoirs aident-ils vraiment les enfants à apprendre, ou est-ce qu’ils fatiguent surtout les familles ? Pour ma part, je suis favorable à cette réforme, mais avec une limite. Je vais vous expliquer pourquoi.', note: '«Cela m’amène à la question suivante» passt zu jedem Thema. Der Standpunkt ist sofort klar.' },
      { label: 'Erster Teil', text: 'Mon premier argument, c’est la justice. Tous les enfants n’ont pas les mêmes conditions à la maison. Certains ont un bureau et des parents disponibles. D’autres font leurs devoirs dans la cuisine, avec un petit frère qui pleure. Quand j’avais neuf ans, ma voisine de classe avait toujours tout juste. J’ai compris plus tard que sa mère était professeure et qu’elle corrigeait tout avant l’école. Moi, mes parents travaillaient le soir, alors je me débrouillais. La maîtresse nous donnait des notes différentes, mais en réalité, elle notait nos parents.', note: 'Eine Geschichte mit Pointe. Das Imparfait beschreibt, das Passé composé («j’ai compris») bringt die Wende.' },
      { label: 'Zweiter Teil', text: 'Mon deuxième argument concerne la vie de famille. Après une longue journée, les parents et les enfants ont peu de temps ensemble. Si ce temps est occupé par des disputes à cause des mathématiques, tout le monde y perd. Un enfant a aussi besoin de jouer, de bouger et même de s’ennuyer. D’ailleurs, faire des crêpes, c’est mesurer, compter et lire une recette. On apprend donc quand même, mais sans s’en apercevoir.', note: 'Der Schwenk zu den Crêpes ist witzig und zugleich ein Argument. «Sans s’en apercevoir» ist eine Wendung zum Merken.' },
      { label: 'Gegenseite', text: 'Bien sûr, je comprends les inquiétudes de certains parents. S’ils ne voient plus de cahiers, ils ont l’impression de ne plus rien savoir. Et il est vrai qu’au collège, les élèves doivent être capables de travailler seuls. On ne peut pas passer de zéro à une heure par jour du jour au lendemain. C’est pourquoi je ne supprimerais pas les devoirs pour toujours.', note: '«Bien sûr, je comprends …» gibt der Gegenseite Raum. Der letzte Satz führt schon zum Vorschlag.' },
      { label: 'Eigener Vorschlag', text: 'Voici ce que je propose. Jusqu’à neuf ans, pas de devoirs, sauf dix minutes de lecture pour le plaisir. Ensuite, un petit travail par semaine, que l’enfant peut faire quand il veut. Ainsi, il apprendrait à s’organiser avant d’arriver au collège. Et pour les parents, il suffirait que l’école envoie chaque vendredi un court message qui explique ce que la classe a appris.', note: 'Drei konkrete Regeln. «Il suffirait que» mit Subjonctif: «envoie» sieht hier gleich aus wie der Indikativ.' },
      { label: 'Schluss', text: 'En résumé, je pense que l’école doit s’occuper de l’école, et la famille de la famille. Les devoirs ne sont pas mauvais en eux-mêmes, mais ils arrivent souvent trop tôt et ils demandent trop à ceux qui ont le moins. Pour terminer, je me pose une question : si nous trouvons normal que les enfants travaillent après l’école, est-ce que ce n’est pas parce que nous-mêmes, nous n’arrivons plus à fermer notre ordinateur ? Je vous remercie.', note: 'Bilanz in einem Satz, dann eine Frage, die über das Thema hinausgeht.' },
    ],
  },
  {
    id: 'mv-3',
    title: 'Mes meilleurs amis sont dans mon téléphone',
    trigger: 'sp-26',
    voice: 'marc',
    parts: [
      { label: 'Einstieg', text: 'Bonjour. Le document que je vais vous présenter raconte une amitié un peu particulière. Salomé vit en Suisse, Idriss vit au Sénégal. Ils se parlent tous les jours depuis quatre ans, mais ils ne se sont jamais rencontrés. Ils se sont connus dans un jeu en ligne.', note: 'Vier kurze Sätze genügen. Namen und Orte machen es anschaulich.' },
      { label: 'Leitfrage und Plan', text: 'On peut se demander si une telle relation mérite vraiment le nom d’amitié. Je vais d’abord expliquer pourquoi je la prends au sérieux, puis je parlerai de ce qui lui manque, et je terminerai par mon opinion personnelle.', note: 'Achtung: «On peut se demander si» führt eine indirekte Frage ein, also ohne Umstellung.' },
      { label: 'Erster Teil', text: 'Premièrement, la distance n’empêche pas d’être sincère. Je dirais même que c’est parfois le contraire. Quand on ne voit pas l’autre, on a moins peur d’être jugé. Il y a deux ans, je traversais une période difficile et je n’en parlais à personne au travail. C’est à un collègue canadien, que je connaissais seulement par écrit, que j’en ai parlé en premier. Il m’a posé de bonnes questions, et cela m’a beaucoup aidé. Bien entendu, ces rencontres nous ouvrent aussi au monde. Sans Internet, Salomé n’aurait jamais eu d’ami à Dakar.', note: 'Hervorhebung mit «c’est à … que», dazu das Pronomen «en» und ein Conditionnel passé am Schluss.' },
      { label: 'Zweiter Teil', text: 'Cependant, il manque quelque chose à cette amitié. Dans le texte, Salomé se casse la jambe. Idriss lui parle trois heures par soir, ce qui est formidable. Mais c’est la voisine qui lui apporte de la soupe. J’aime beaucoup cette image. Un ami, c’est aussi quelqu’un qui porte vos cartons quand vous déménagez. De plus, sur un écran, on choisit ce que l’on montre. On peut cacher sa mauvaise humeur, son appartement en désordre, sa tristesse. Or, c’est souvent dans ces moments-là qu’une vraie amitié commence.', note: '«Or» bringt das entscheidende Argument ins Spiel. Das Bild der Suppe trägt den ganzen Absatz.' },
      { label: 'Eigene Meinung', text: 'Alors, faut-il choisir entre Idriss et la voisine ? Je ne le pense pas. À mon avis, ce sont deux relations différentes, et nous avons besoin des deux. Le danger, ce n’est pas d’avoir des amis à distance. Le danger, ce serait de ne plus avoir que ceux-là. Si je passais toutes mes soirées devant un écran, je finirais par oublier le prénom de mes voisins. Il faudrait donc que chacun fasse attention à garder un équilibre.', note: 'Zweimal «le danger, c’est …», einmal real, einmal vorgestellt: So klingt eine Unterscheidung klar.' },
      { label: 'Schluss', text: 'Pour conclure, je répondrais oui à la question du début : on peut être très proche de quelqu’un sans l’avoir jamais vu. Mais une amitié devient complète, selon moi, le jour où l’on partage aussi un repas. J’espère donc que Salomé et Idriss se rencontreront un jour, et qu’ils inviteront la voisine. Merci de votre attention.', note: 'Klare Antwort, eine Einschränkung und ein Schluss zum Lächeln.' },
    ],
  },
]

export const modelDebates: ModelDebate[] = [
  {
    id: 'md-1',
    title: 'Débat : trois cents visiteurs par jour',
    position: 'Je suis favorable à une limite, mais seulement en haute saison.',
    turns: [
      { who: 'jury', text: 'Merci pour votre exposé. Vous avez parlé d’un lac près de chez vous. Est-ce que vous y allez encore ?' },
      { who: 'candidate', text: 'Oui, mais plus le dimanche ! J’y vais tôt le matin, en semaine. C’est beaucoup plus beau, d’ailleurs. Je sais que c’est un privilège, parce que j’habite tout près.', note: 'Antwort plus kleine Selbstkritik: So wirkt man glaubwürdig.' },
      { who: 'jury', text: 'Justement. N’êtes-vous pas en train de défendre les habitants, et donc vous-même ?' },
      { who: 'candidate', text: 'Un peu, je l’avoue. Mais je suis aussi touriste quatre semaines par an, et je connais donc les deux côtés. Je demande simplement que l’on respecte chez les autres ce que l’on voudrait chez soi.', note: 'Angriff aufnehmen («je l’avoue»), dann wenden. Nicht verteidigen, sondern erklären.' },
      { who: 'jury', text: 'Admettons. Mais ne craignez-vous pas une forme de muséification du village ?' },
      { who: 'candidate', text: 'Excusez-moi, je ne suis pas sûre d’avoir compris. Vous voulez dire que le village deviendrait comme un musée ?', note: 'Unbekanntes Wort: nachfragen und die eigene Vermutung gleich mitliefern. Das kostet keinen Punkt.' },
      { who: 'jury', text: 'Oui, exactement. Un bel endroit, bien protégé, mais sans vie.' },
      { who: 'candidate', text: 'Ah, d’accord. C’est un vrai risque, en effet. Mais à mon avis, c’est le tourisme de masse qui transforme les villages en musées. Quand il n’y a plus de boulangerie, il n’y a plus de vie. Une limite permettrait au contraire aux habitants de rester.', note: 'Das Argument der Prüferin wird umgedreht: «au contraire».' },
      { who: 'jury', text: 'Et le restaurateur ? Vous lui dites quoi, concrètement ? Il a investi toutes ses économies.' },
      { who: 'candidate', text: 'Je lui dirais d’abord que je comprends sa colère. Ensuite, il faudrait que la commune l’aide pendant la première année, par exemple en baissant son… comment dit-on… l’argent qu’il paie pour le local. Son loyer, voilà. Et je pense qu’avec moins de monde, les gens restent plus longtemps à table.', note: 'Wort gesucht, umschrieben, gefunden. Genau das verlangt das Raster.' },
      { who: 'jury', text: 'Vous êtes optimiste. Et si les visiteurs vont tout simplement ailleurs ?' },
      { who: 'candidate', text: 'C’est possible, et je l’ai dit tout à l’heure. C’est pourquoi une seule commune ne peut pas décider toute seule. Il faut que toute la région se mette d’accord, sinon on déplace le problème sans le résoudre.', note: 'Verweis auf den eigenen Vortrag («je l’ai dit tout à l’heure») und dann ein Schritt weiter.' },
      { who: 'jury', text: 'Dernière question. La vidéo qui a tout déclenché, faudrait-il l’interdire ?' },
      { who: 'candidate', text: 'Non, je ne crois pas qu’on puisse interdire un coucher de soleil ! Mais ceux qui publient des images pourraient réfléchir avant d’indiquer le lieu exact. Moi, par exemple, je ne vous dirai pas le nom de mon lac.', note: 'Humor am Ende, mit Rückgriff auf den Anfang. «Je ne crois pas que» mit Subjonctif: «puisse».' },
    ],
  },
  {
    id: 'md-2',
    title: 'Débat : la fin des devoirs',
    position: 'Je suis pour la suppression des devoirs jusqu’à neuf ans, puis pour un apprentissage progressif.',
    turns: [
      { who: 'jury', text: 'Vous dites que la maîtresse notait les parents. C’est une formule un peu dure, non ?' },
      { who: 'candidate', text: 'Oui, peut-être un peu. Je ne critique pas ma maîtresse, qui était très gentille. Je voulais dire que l’aide des parents se voit dans les résultats, et que ce n’est pas juste pour ceux qui n’en ont pas.', note: '«Je voulais dire que …» präzisiert, ohne alles zurückzunehmen.' },
      { who: 'jury', text: 'Mais aider son enfant, c’est aussi un beau moment. Vous voulez priver les parents de cela ?' },
      { who: 'candidate', text: 'Pas du tout. Ils peuvent lire avec lui, cuisiner, réparer un vélo. Ce sont de beaux moments aussi, et personne ne pleure à la fin. Enfin, sauf si la recette est ratée.', note: 'Drei Beispiele in einem Satz statt einer langen Erklärung.' },
      { who: 'jury', text: 'Dans beaucoup de pays, les élèves travaillent énormément à la maison, et ils ont d’excellents résultats.' },
      { who: 'candidate', text: 'C’est exact, on cite souvent ces exemples. Mais il faudrait savoir à quel prix. Est-ce que ces enfants dorment assez ? Est-ce qu’ils ont envie d’apprendre plus tard ? Un bon résultat à dix ans ne dit pas tout.', note: 'Den Fakt anerkennen, dann nach dem Preis fragen. Fragen sind auch Argumente.' },
      { who: 'jury', text: 'Vous n’avez pas de chiffres, donc.' },
      { who: 'candidate', text: 'Non, je n’en ai pas, et je préfère ne pas en inventer. Je parle de ce que j’ai observé. Ma nièce, par exemple, a eu deux enseignantes différentes : l’une donnait beaucoup de devoirs, l’autre presque pas. Avec la deuxième, elle s’est remise à lire toute seule.', note: 'Ehrlich zugeben und auf eigene Beobachtung ausweichen. In der Prüfung brauchst du keine Statistik.' },
      { who: 'jury', text: 'Une demi-heure en classe, cela fait une demi-heure de moins pour autre chose. Qu’est-ce que vous supprimez ?' },
      { who: 'candidate', text: 'Bonne question, je n’y avais pas pensé. Laissez-moi réfléchir. Je dirais qu’on ne supprime rien, on utilise mieux le temps. Au lieu de corriger les devoirs le matin, ce qui prend facilement vingt minutes, on ferait directement les exercices ensemble.', note: 'Zeit gewinnen, dann eine Idee, die beim Sprechen entsteht. Das zeigt echte Interaktion.' },
      { who: 'jury', text: 'Et à quinze ans ? Vous continuez à protéger les élèves ?' },
      { who: 'candidate', text: 'Non, là, je vous rejoins. À quinze ans, il faut qu’un élève sache s’organiser. Mais même à cet âge, je préférerais un projet par mois à dix pages d’exercices par jour.', note: 'Zustimmen und trotzdem eine eigene Bedingung setzen.' },
      { who: 'jury', text: 'Pour finir : est-ce que vous travaillez, vous, le soir, à la maison ?' },
      { who: 'candidate', text: 'Malheureusement oui. J’ai préparé cet examen le soir, dans ma cuisine. Mais c’est moi qui l’ai choisi, et c’est toute la différence. Et je vous promets que ce soir, je fais des crêpes.', note: 'Der Schluss greift das Bild vom Anfang auf. So bleibt man in Erinnerung.' },
    ],
  },
]
