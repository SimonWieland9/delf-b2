import type { SpeakingPrompt } from '../../lib/types'

/** Weitere selbst verfasste Auslöser. Personen, Firmen, Umfragen und kleine Orte sind erfunden. */
export const moreSpeaking: SpeakingPrompt[] = [
  {
    id: 'sp-21',
    title: 'Le supermarché où l’on a le temps',
    text: `À la caisse numéro sept, personne ne regarde sa montre. Depuis l’automne, un supermarché de Vernay propose une « caisse bavarde » : on y pose ses courses, on raconte sa semaine, et la caissière a le droit de répondre. L’idée vient de Josiane Favre, qui y travaille depuis vingt-six ans. « Pour certains clients, je suis la seule personne à qui ils parlent de la journée », explique-t-elle.

Le succès a surpris tout le monde. Des retraités font un détour pour venir, mais aussi des étudiants et de jeunes parents. La direction, elle, parle d’un investissement : une caisse lente coûte un peu plus cher, mais les clients restent fidèles.

Au même moment, l’enseigne installe pourtant dans ses autres magasins des caisses automatiques, où l’on ne croise plus personne. Pour les syndicats, la caisse bavarde est un joli décor qui cache des suppressions d’emplois. D’autres se demandent s’il revient vraiment à un magasin de soigner la solitude. Et vous, où parlez-vous encore à des inconnus ?`,
    debate: [
      'Est-ce que vous discutez parfois avec les gens à la caisse ?',
      'Utilisez-vous les caisses automatiques ? Pourquoi ?',
      'À votre avis, pourquoi tant de gens se sentent-ils seuls aujourd’hui ?',
      'Est-ce vraiment le rôle d’un supermarché de lutter contre la solitude ?',
      'Les syndicats parlent d’un joli décor. N’ont-ils pas raison ?',
      'Et la caissière, dans tout cela ? On lui demande d’être psychologue pour le même salaire.',
      'Si l’on a besoin d’une caisse spéciale pour se parler, n’est-ce pas déjà trop tard ?',
    ],
    pro: ['un vrai contact pour les personnes isolées', 'un travail plus humain pour le personnel', 'des clients fidèles', 'une idée simple et peu coûteuse'],
    contra: ['une opération de publicité', 'des emplois supprimés ailleurs', 'une responsabilité qui dépasse le magasin', 'une charge émotionnelle pour la caissière'],
    plan: [
      'Accroche : la caisse numéro sept, où personne ne regarde sa montre',
      'Problématique : un magasin peut-il réparer ce que la société a perdu ?',
      'Partie 1 : ces petits échanges comptent vraiment. Exemple : la boulangère qui remarque l’absence d’un client âgé',
      'Partie 2 : ils ne remplacent ni des emplois ni une politique sociale. Exemple : les caisses automatiques des autres magasins',
      'Conclusion : oui à la caisse bavarde, mais avec du personnel formé et partout où l’on en a besoin',
      'Ouverture : et si nous redevenions tous un peu plus bavards ?',
    ],
  },
  {
    id: 'sp-22',
    title: 'Un an de vacances à cinquante ans',
    text: `Pourquoi attendre d’avoir mal au dos pour voyager ? C’est la question que pose Bertrand Collin, menuisier à Montclar, cinquante et un ans. Au lieu de partir à la retraite à soixante-cinq ans, il a obtenu de son patron le droit de prendre une année de pause maintenant et de travailler un an de plus à la fin. Il a appris le piano, traversé l’Italie à pied et, dit-il, « enfin vu ses enfants le mardi ».

Plusieurs entreprises de la région ont suivi l’exemple. Leurs dirigeants constatent que les employés reviennent reposés, avec des idées nouvelles, et qu’ils tombent moins souvent malades. Les jeunes collègues profitent aussi de l’occasion pour prendre des responsabilités.

Mais tout le monde ne peut pas s’offrir une telle parenthèse. Une année sans salaire, même à moitié compensée, reste un luxe. Et qui sait dans quel état on sera à soixante-six ans ? « On nous vend du repos aujourd’hui contre de la fatigue demain », critique une infirmière. Faut-il vraiment répartir autrement les âges de la vie ?`,
    debate: [
      'Si vous aviez une année libre, qu’en feriez-vous ?',
      'Connaissez-vous quelqu’un qui a pris une longue pause ? Comment cela s’est-il passé ?',
      'À quel âge a-t-on le plus besoin d’une pause, à votre avis ?',
      'Que répondez-vous à l’infirmière ?',
      'Et le petit patron qui n’a que trois employés, comment fait-il ?',
      'Au fond, n’est-ce pas une idée pour ceux qui gagnent bien leur vie ?',
      'Vous êtes sûre qu’on revient reposé ? Certains ne reviennent peut-être jamais.',
    ],
    pro: ['profiter de la vie quand on est en forme', 'revenir avec des idées nouvelles', 'donner une chance aux plus jeunes', 'éviter l’épuisement'],
    contra: ['une perte de salaire importante', 'travailler plus tard quand on est plus fragile', 'une organisation difficile pour les petites entreprises', 'le risque de perdre le contact avec son métier'],
    plan: [
      'Accroche : Bertrand, menuisier, qui a « enfin vu ses enfants le mardi »',
      'Problématique : faut-il attendre la retraite pour vivre ?',
      'Partie 1 : une pause au milieu de la vie fait du bien à tout le monde. Exemple : les jeunes collègues qui prennent des responsabilités',
      'Partie 2 : elle reste réservée à ceux qui en ont les moyens. Exemple : l’infirmière et ses nuits de travail',
      'Conclusion : une pause plus courte, mais payée, et accessible à tous les métiers',
      'Ouverture : pourquoi séparer si nettement travail et temps libre ?',
    ],
  },
  {
    id: 'sp-23',
    title: 'La fin des devoirs à la maison',
    text: `Dix-huit heures, dans la cuisine des Lambert. D’habitude, c’est l’heure des larmes et des divisions. Ce soir, on fait des crêpes. Depuis la rentrée, l’école primaire de Rocheval a supprimé les devoirs. Tout ce qui doit être appris l’est désormais en classe, où une demi-heure est réservée chaque jour au travail personnel, avec l’aide de l’enseignante.

Pour le directeur, il s’agit d’une question de justice. « Certains enfants ont une chambre, un bureau et une mère professeure. D’autres font leurs devoirs sur un coin de table, à côté de la télévision. » Les parents, dans leur majorité, respirent.

Quelques-uns s’inquiètent toutefois. Comment savoir ce que leur fils apprend, s’ils ne voient plus aucun cahier ? Une maîtresse retraitée craint, elle, que les élèves ne sachent plus travailler seuls quand ils arriveront au collège. Quant aux principaux intéressés, ils ont vite trouvé l’équilibre : interrogée sur ce qu’elle fait de son temps libre, la petite Zoé, huit ans, a répondu qu’elle jouait à l’école.`,
    debate: [
      'Gardez-vous un bon souvenir de vos devoirs ?',
      'Qui vous aidait quand vous ne compreniez pas ?',
      'Que pensez-vous de l’argument du directeur ?',
      'Comment les parents peuvent-ils suivre ce que leur enfant apprend ?',
      'Mais apprendre, c’est aussi répéter. Où trouvera-t-on le temps de le faire en classe ?',
      'Les familles aisées paieront des cours privés. N’allez-vous pas augmenter les inégalités que vous voulez réduire ?',
      'Et à quinze ans, vous supprimez aussi les devoirs ?',
    ],
    pro: ['plus de justice entre les enfants', 'des soirées plus calmes en famille', 'une aide de professionnels en classe', 'du temps pour jouer et bouger'],
    contra: ['moins de contrôle pour les parents', 'une autonomie apprise plus tard', 'moins de temps pour répéter', 'le risque de cours privés pour les plus riches'],
    plan: [
      'Accroche : des crêpes à la place des divisions',
      'Problématique : les devoirs apprennent-ils à travailler ou seulement à souffrir ?',
      'Partie 1 : ils creusent les inégalités. Exemple : le coin de table à côté de la télévision',
      'Partie 2 : il faut pourtant apprendre à travailler seul. Exemple : l’entrée au collège',
      'Conclusion : pas de devoirs pour les petits, puis un apprentissage progressif',
      'Ouverture : et nous, adultes, savons-nous laisser le travail au bureau ?',
    ],
  },
  {
    id: 'sp-24',
    title: 'Le restaurant sans carte et sans choix',
    text: `« Ce soir, c’est lentilles. » Chez Margot, à Bruges, le client ne choisit rien, sauf l’eau ou le vin. Un seul menu, le même pour tous, affiché à dix-huit heures sur la porte. La patronne, Margot Devos, achète le matin ce que les paysans des environs ont en trop et décide ensuite de la recette. Résultat : presque rien ne finit à la poubelle, et l’addition reste raisonnable.

Les tables sont complètes trois semaines à l’avance. Beaucoup de clients avouent qu’ils se sentent soulagés. « Toute la journée, je prends des décisions. Ici, on en prend une pour moi », confie un avocat, la bouche pleine.

La formule ne convient pas à tous. Les personnes allergiques doivent prévenir, les enfants boudent, et un critique gastronomique a parlé d’une « cantine pour gens chics ». Certains collègues de Margot remarquent aussi que, dans un quartier moins à la mode, personne n’accepterait de payer sans savoir ce qu’il va manger. Est-ce la fin de la carte de douze pages, ou un simple caprice de citadins fatigués ?`,
    debate: [
      'Aimeriez-vous manger dans ce restaurant ?',
      'Au restaurant, choisissez-vous vite ou hésitez-vous longtemps ?',
      'Pourquoi jette-t-on autant de nourriture, selon vous ?',
      'Que feriez-vous pour les clients allergiques ou végétariens ?',
      'Le critique parle d’une cantine pour gens chics. Il n’a pas un peu raison ?',
      'Quand je paie, je veux choisir. Le client n’est-il plus roi ?',
      'Si l’on est soulagé de ne plus décider, n’est-ce pas un peu inquiétant ?',
    ],
    pro: ['très peu de gaspillage', 'des produits frais et locaux', 'un prix raisonnable', 'le plaisir d’être surpris'],
    contra: ['difficile en cas d’allergie ou de régime', 'aucune liberté pour le client', 'une formule réservée aux quartiers à la mode', 'un risque de lassitude'],
    plan: [
      'Accroche : « Ce soir, c’est lentilles »',
      'Problématique : avons-nous vraiment besoin d’autant de choix ?',
      'Partie 1 : moins de choix, c’est moins de gaspillage et plus de qualité. Exemple : les légumes achetés le matin même',
      'Partie 2 : mais choisir reste une liberté, parfois une nécessité. Exemple : une personne allergique aux noix',
      'Conclusion : une carte courte, avec deux ou trois plats du jour',
      'Ouverture : pourrait-on simplifier de la même façon nos supermarchés ?',
    ],
  },
  {
    id: 'sp-25',
    title: 'Apprendre à perdre au stade',
    text: `Dimanche matin, terrain numéro trois. Un garçon de neuf ans manque un ballon. Depuis le bord, un père hurle. L’arbitre, seize ans, arrête le match, sort un carton d’une couleur inhabituelle, le vert, et le tend au père. La règle est simple : l’adulte doit quitter le stade pendant dix minutes et boire un café offert par le club.

Le carton vert a été inventé par la ligue des jeunes de Haute-Rive, après une saison où trois arbitres avaient abandonné. « Ce ne sont pas les enfants qui nous faisaient peur », raconte l’un d’eux. Depuis, le calme est revenu, et le café aussi a du succès.

Certains parents se sentent humiliés. Ils rappellent qu’ils paient la cotisation, lavent les maillots et conduisent l’équipe tous les week-ends. D’autres vont plus loin que la ligue : ils proposent de ne plus compter les buts avant douze ans. Sans score, pas de cris. Mais que reste-t-il alors du sport ? Un entraîneur a tranché : « Les enfants comptent de toute façon. Ce sont les adultes qui devraient apprendre à perdre. »`,
    debate: [
      'Avez-vous fait du sport quand vous étiez enfant ? Quel souvenir en gardez-vous ?',
      'Pourquoi certains parents crient-ils autant au bord du terrain ?',
      'Que pensez-vous de l’idée du carton vert ?',
      'Seriez-vous d’accord pour ne plus compter les buts avant douze ans ?',
      'Ces parents donnent tout leur temps libre au club. N’est-ce pas injuste de les mettre dehors ?',
      'La compétition prépare à la vie. À force de protéger les enfants, ne les rend-on pas fragiles ?',
      'Et vous, savez-vous perdre ? Même à un jeu de société, un dimanche en famille ?',
    ],
    pro: ['un climat plus calme pour les enfants', 'des arbitres respectés', 'une sanction pleine d’humour', 'un bon exemple donné aux jeunes'],
    contra: ['une humiliation devant tout le monde', 'des bénévoles découragés', 'un sport sans enjeu perd son intérêt', 'le problème des parents reste entier à la maison'],
    plan: [
      'Accroche : un carton vert, et c’est le père qui sort',
      'Problématique : à qui le sport des enfants doit-il servir ?',
      'Partie 1 : la pression des adultes gâche le plaisir. Exemple : trois arbitres qui abandonnent en une saison',
      'Partie 2 : supprimer toute compétition n’est pas la solution. Exemple : les enfants comptent les buts de toute façon',
      'Conclusion : garder le score, mais éduquer les adultes',
      'Ouverture : faudrait-il un carton vert dans les réunions de travail ?',
    ],
  },
  {
    id: 'sp-26',
    title: 'Mes meilleurs amis sont dans mon téléphone',
    text: `Ils se parlent tous les jours depuis quatre ans, connaissent leurs peines de cœur et leurs recettes de lasagnes. Pourtant, Salomé, vingt-six ans, et Idriss, trente et un ans, ne se sont jamais rencontrés. Elle vit à Neuchâtel, lui à Dakar. Ils se sont connus dans un jeu en ligne où ils construisaient ensemble une ville imaginaire. « Mes collègues trouvent cela triste, dit Salomé. Mais eux, à qui téléphonent-ils quand ils ne dorment pas ? »

De telles amitiés ne sont plus rares. Elles rassemblent des gens que tout séparait : l’âge, le pays, le milieu. À distance, beaucoup osent dire ce qu’ils n’avoueraient pas à leur voisin.

Les plus prudents rappellent qu’on ne montre sur un écran que ce que l’on veut bien montrer. Un ami, disent-ils, c’est aussi quelqu’un qui vient vous chercher à la gare ou qui porte votre canapé. Quand Salomé s’est cassé la jambe, Idriss lui a tenu compagnie trois heures par soir. La soupe, en revanche, c’est la voisine du dessous qui l’a apportée.`,
    debate: [
      'Avez-vous des amis que vous voyez très rarement ? Comment gardez-vous le contact ?',
      'Qu’est-ce qu’un véritable ami, pour vous ?',
      'Salomé devrait-elle rencontrer Idriss, ou vaut-il mieux que rien ne change ?',
      'Que pensez-vous de l’histoire de la soupe ?',
      'Sur un écran, on peut mentir sur tout. Comment faire confiance ?',
      'À force de parler à des gens au bout du monde, ne finit-on pas par oublier ceux d’à côté ?',
      'Demain, ce sera peut-être une machine qui répondra à la place d’Idriss. Verriez-vous la différence, et serait-ce grave ?',
    ],
    pro: ['des rencontres impossibles autrement', 'plus de liberté pour se confier', 'une aide pour les personnes isolées', 'une ouverture sur d’autres cultures'],
    contra: ['aucune aide concrète au quotidien', 'une image que chacun peut arranger', 'moins de temps pour les proches', 'une relation fragile, qui peut s’arrêter d’un clic'],
    plan: [
      'Accroche : quatre ans d’amitié et pas une seule poignée de main',
      'Problématique : peut-on être vraiment proche de quelqu’un qu’on n’a jamais vu ?',
      'Partie 1 : la distance n’empêche pas la sincérité. Exemple : trois heures de conversation par soir',
      'Partie 2 : mais une amitié a aussi besoin de gestes. Exemple : la soupe de la voisine',
      'Conclusion : ces amitiés sont réelles, mais ne remplacent pas les autres',
      'Ouverture : et si nous étions aussi attentifs à nos voisins qu’à nos écrans ?',
    ],
  },
  {
    id: 'sp-27',
    title: 'Une médecine qui prescrit des musées',
    text: `Deux fois par mois, le docteur Amélie Roy remplit une ordonnance un peu particulière. Elle n’y écrit pas le nom d’un médicament, mais celui d’un tableau. À Port-Clair, au Canada, les patients qui souffrent de stress ou de solitude peuvent visiter gratuitement le musée de la ville, seuls ou accompagnés. « Une heure devant la mer d’un vieux peintre, cela ne guérit pas tout, dit-elle. Mais personne n’a encore souffert d’effets secondaires. »

Le musée se réjouit de voir arriver des gens qui n’avaient jamais osé pousser sa porte. Un ancien chauffeur de poids lourds, envoyé là après la mort de sa femme, y est devenu guide bénévole.

La mesure fait aussi grincer des dents. Des médecins craignent que l’on ne confonde culture et traitement, et que des malades graves ne soient mal soignés. D’autres trouvent curieux qu’il faille être malade pour entrer gratuitement. Et pourquoi le musée, demandent-ils, plutôt que la piscine, le cinéma ou un cours de danse ?`,
    debate: [
      'Qu’est-ce qui vous fait du bien quand vous êtes stressée ?',
      'Allez-vous souvent au musée ? Pourquoi ?',
      'Seriez-vous contente si votre médecin vous donnait une telle ordonnance ?',
      'Le musée, la piscine, la danse : que choisiriez-vous de prescrire, vous ?',
      'Quelqu’un va vraiment mal, et on lui propose des tableaux. N’est-ce pas se moquer de lui ?',
      'Qui doit payer ces entrées : l’assurance, la ville ou le musée ?',
      'Pourquoi attendre que les gens soient malades ? Ne faudrait-il pas plutôt rendre la culture gratuite pour tous ?',
    ],
    pro: ['aucun effet secondaire', 'un pas hors de la solitude', 'un nouveau public pour le musée', 'moins de médicaments inutiles'],
    contra: ['le risque de négliger un vrai traitement', 'une efficacité difficile à mesurer', 'une injustice pour ceux qui ne sont pas malades', 'tout le monde n’aime pas les musées'],
    plan: [
      'Accroche : une ordonnance avec le nom d’un tableau',
      'Problématique : la culture peut-elle vraiment soigner ?',
      'Partie 1 : elle fait sortir de chez soi et crée des liens. Exemple : le chauffeur devenu guide',
      'Partie 2 : elle ne remplace pas un traitement. Exemple : une dépression grave',
      'Conclusion : un excellent complément, jamais une excuse pour économiser sur les soins',
      'Ouverture : pourquoi ne pas ouvrir les musées gratuitement un soir par semaine ?',
    ],
  },
  {
    id: 'sp-28',
    title: 'Le village qui paie ses nouveaux habitants',
    text: `L’école comptait encore cinq élèves, et la boulangerie avait fermé depuis longtemps. Pour ne pas disparaître, la commune de Valsèche, dans les montagnes, a décidé d’offrir vingt mille francs à chaque famille qui s’y installe pour au moins dix ans. En six mois, la secrétaire a reçu quatre cents lettres, dont une du Brésil.

Sept familles ont été choisies. Parmi elles, les Moreau, qui louaient trois pièces en banlieue et disposent maintenant d’un jardin, d’une grange et d’une connexion Internet étonnamment rapide. « Les enfants ont découvert le silence, raconte la mère. Au début, il les empêchait de dormir. »

Tous les anciens n’applaudissent pas. « Mon fils est resté ici sans rien recevoir », remarque un agriculteur. D’autres craignent que les nouveaux ne repartent dès le premier hiver sérieux. Une chercheuse, enfin, rappelle que l’argent attire, mais ne retient personne : ce qui fait rester, ce sont un médecin, un bus et un travail. À Valsèche, le bus passe deux fois par jour. Quand il n’a pas neigé.`,
    debate: [
      'Pourriez-vous vivre dans un village de montagne isolé ?',
      'Qu’est-ce qui vous manquerait le plus ?',
      'Pourquoi les jeunes quittent-ils ce genre d’endroits, à votre avis ?',
      'Que répondez-vous à l’agriculteur, dont le fils n’a rien reçu ?',
      'Une famille repart après deux ans. Doit-elle rembourser l’argent ?',
      'Ne vaudrait-il pas mieux dépenser cette somme pour un médecin et des bus ?',
      'Certains villages disparaissent, d’autres naissent, c’est l’histoire. Pourquoi vouloir sauver celui-ci à tout prix ?',
    ],
    pro: ['une école et des commerces sauvés', 'un logement abordable pour les familles', 'un peu de vie pour les habitants âgés', 'des villes moins pleines'],
    contra: ['une injustice envers ceux qui sont restés', 'le risque de départs après un hiver', 'peu d’emplois sur place', 'un argent qui manquera ailleurs'],
    plan: [
      'Accroche : cinq élèves, zéro boulangerie, quatre cents lettres',
      'Problématique : peut-on acheter l’avenir d’un village ?',
      'Partie 1 : l’argent donne envie de faire le premier pas. Exemple : les Moreau et leur jardin',
      'Partie 2 : il ne suffit pas pour rester. Exemple : le bus qui ne passe pas quand il neige',
      'Conclusion : une aide moins élevée, mais des services pour tous, anciens et nouveaux',
      'Ouverture : le télétravail va-t-il redonner vie aux montagnes ?',
    ],
  },
  {
    id: 'sp-29',
    title: 'Dites-le avec une vraie lettre',
    text: `Le facteur de Bellefontaine a retrouvé le sourire. Entre deux factures et trois publicités, il distribue de nouveau des enveloppes écrites à la main. L’origine du phénomène ? Un défi lancé par le lycée du village : pendant un mois, les élèves devaient envoyer chaque semaine une lettre à quelqu’un, sans jamais lui dire la même chose par message.

Les débuts ont été laborieux. Beaucoup ignoraient où coller le timbre, et un élève a demandé comment corriger une faute « sans la touche ». Puis les réponses sont arrivées. Une grand-mère a répondu sur huit pages. Un père en voyage a écrit à son fils ce qu’il n’avait jamais réussi à lui dire à table.

L’expérience n’a pas convaincu tout le monde. Une lettre coûte cher, voyage lentement et finit parfois sous la pluie. « Quand elle arrive, la nouvelle n’en est plus une », ironise un professeur d’informatique. Pour Jade, dix-sept ans, là n’est pas la question : « Un message, je le lis en trois secondes. Une lettre, je l’ai relue dix fois. Je sais même où elle est. »`,
    debate: [
      'Quand avez-vous écrit votre dernière lettre à la main ? À qui ?',
      'Gardez-vous des lettres ou des cartes anciennes ?',
      'Qu’est-ce qu’on dit dans une lettre et qu’on ne dit pas dans un message ?',
      'Que pensez-vous de la remarque du professeur d’informatique ?',
      'Les enfants devraient-ils encore apprendre à écrire à la main, alors que tout passe par le clavier ?',
      'N’est-ce pas simplement de la nostalgie ? On regrettait déjà la plume quand le stylo est arrivé.',
      'Si la lettre est si précieuse, pourquoi n’en écrivez-vous pas une ce soir ?',
    ],
    pro: ['un geste personnel que l’on garde', 'le temps de réfléchir à ce que l’on dit', 'une joie rare dans la boîte aux lettres', 'un lien entre les générations'],
    contra: ['lent et peu pratique', 'plus cher qu’un message', 'impossible à corriger proprement', 'une mode sans lendemain'],
    plan: [
      'Accroche : un élève cherche « la touche » pour corriger sa lettre',
      'Problématique : que perdons-nous en écrivant toujours plus vite ?',
      'Partie 1 : la lettre oblige à prendre son temps. Exemple : le père qui écrit ce qu’il n’a jamais pu dire',
      'Partie 2 : au quotidien, le message reste irremplaçable. Exemple : prévenir d’un retard',
      'Conclusion : garder la lettre pour ce qui compte vraiment',
      'Ouverture : que retrouveront nos petits-enfants de nos conversations ?',
    ],
  },
  {
    id: 'sp-30',
    title: 'Des applaudissements pour la pluie',
    text: `Le guide a levé son parapluie rouge, et les touristes ont applaudi. À Kerloanec, sur la côte bretonne, on ne s’excuse plus du mauvais temps : on le vend. Depuis deux ans, l’office du tourisme propose des « séjours sous l’averse », avec promenade dans le vent, soupe de poisson et lecture au coin du feu. En novembre, les hôtels autrefois déserts affichent complet.

L’idée est née d’un calcul simple. Au mois d’août, le village étouffe ; en automne, il s’endort. En attirant une partie des visiteurs hors saison, on espère créer des emplois à l’année et protéger les plages. « Le soleil, tout le monde en a. La pluie horizontale, c’est nous », plaisante la directrice, Maëlle Le Goff.

Quelques habitants regrettent leur tranquillité : novembre était le seul mois où le café leur appartenait. Des familles soulignent aussi que les vacances scolaires ne tombent pas en novembre. Reste une question que beaucoup de régions se posent : quand l’été devient trop chaud, la fraîcheur sera-t-elle le luxe de demain ?`,
    debate: [
      'Quel temps préférez-vous pour partir en vacances ?',
      'Avez-vous déjà passé de très bonnes vacances sous la pluie ? Racontez.',
      'Achèteriez-vous un « séjour sous l’averse » ?',
      'Que dites-vous aux habitants qui veulent garder leur mois de novembre ?',
      'Les familles avec des enfants ne peuvent pas partir hors saison. À qui profite donc cette idée ?',
      'On vend du soleil, puis de la pluie. Est-ce qu’on ne transforme pas tout en produit ?',
      'S’il fait trop chaud au sud, tout le monde viendra au nord. Le problème sera le même, avec un parapluie, non ?',
    ],
    pro: ['des emplois toute l’année', 'moins de foule en été', 'une autre façon de voyager', 'une région qui s’accepte comme elle est'],
    contra: ['la fin de la tranquillité pour les habitants', 'des dates impossibles pour les familles', 'la nature transformée en produit', 'une mode qui peut passer'],
    plan: [
      'Accroche : des touristes qui applaudissent la pluie',
      'Problématique : faut-il réinventer nos vacances ?',
      'Partie 1 : voyager hors saison profite à tous. Exemple : des emplois en novembre à Kerloanec',
      'Partie 2 : tout le monde ne peut pas choisir ses dates. Exemple : les familles et les vacances scolaires',
      'Conclusion : étaler les séjours sur l’année, sans prendre aux habitants leur dernier mois de calme',
      'Ouverture : la fraîcheur sera-t-elle le luxe de demain ?',
    ],
  },
]
