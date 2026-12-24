import type { SpeakingPrompt } from '../lib/types'

/** Selbst verfasste Auslöser im Stil der mündlichen Prüfung. Personen, Firmen, Umfragen und kleine Orte sind erfunden. */
export const speakingTraining: SpeakingPrompt[] = [
  {
    id: 'sp-1',
    title: 'Notez votre médecin de une à cinq étoiles',
    text: `« Accueil froid, mais diagnostic parfait : trois étoiles. » Ce commentaire ne concerne pas un hôtel, mais le cabinet du docteur Hélène Morand, généraliste à Saint-Aubry. Comme beaucoup de ses confrères, elle a découvert par hasard que ses patients la notaient sur Internet. « Le plus étrange, raconte-t-elle, c’est qu’une dame m’a retiré une étoile parce qu’il n’y avait pas de place pour se garer. »

Restaurants, coiffeurs, plombiers, professeurs de piano : aujourd’hui, presque tout le monde peut être évalué en quelques secondes. Pour les associations de consommateurs, ces avis protègent le public et obligent les professionnels à s’améliorer. Beaucoup de clients avouent d’ailleurs ne plus rien réserver sans les avoir consultés.

Mais certains métiers se prêtent mal à l’exercice. Que vaut l’opinion d’un patient mécontent parce qu’on lui a refusé un médicament inutile ? Et comment répondre à une critique anonyme quand on est tenu au secret médical ? À Saint-Aubry, le docteur Morand a trouvé sa propre réponse : elle a affiché dans sa salle d’attente une note pour ses patients. Ils ont obtenu quatre étoiles.`,
    debate: [
      'Vous-même, est-ce que vous lisez les avis en ligne avant de choisir un restaurant ou un médecin ?',
      'Avez-vous déjà laissé un commentaire négatif ? Racontez-moi.',
      'À votre avis, est-ce qu’on peut juger un médecin comme on juge un hôtel ?',
      'Si les avis étaient signés, est-ce que le problème serait réglé ?',
      'D’accord, mais avant Internet, les gens se plaignaient déjà au café du coin. Qu’est-ce que ça change, au fond ?',
      'Prenons un jeune artisan honnête : une seule mauvaise note peut le ruiner. Et à l’inverse, sans avis, personne ne le connaît. Comment sortir de là ?',
      'Et si demain, on vous notait, vous, chaque jour, dans votre travail ? Vous trouveriez cela juste ?',
    ],
    pro: ['une aide pour choisir quand on ne connaît personne', 'un moyen de pression sur les professionnels peu sérieux', 'une chance pour les petites adresses de qualité', 'le patient ou le client a enfin la parole'],
    contra: ['des avis anonymes, parfois faux ou achetés', 'le patient juge l’accueil, rarement la compétence', 'le secret médical empêche de se défendre', 'le risque de soigner pour plaire plutôt que pour guérir'],
    plan: [
      'Accroche : une étoile en moins pour une place de parking, le cas du docteur Morand',
      'Problématique : peut-on évaluer un soin comme on évalue un repas ?',
      'Partie 1 : les avis informent et protègent. Exemple : éviter un artisan qui ne termine jamais ses chantiers',
      'Partie 2 : ils deviennent injustes quand le client ne peut pas juger le fond. Exemple : l’antibiotique refusé avec raison',
      'Conclusion : oui aux avis, à condition qu’ils soient signés et vérifiés',
      'Ouverture : sommes-nous prêts à être notés à notre tour ?',
    ],
  },
  {
    id: 'sp-2',
    title: 'Trois cents visiteurs par jour, pas un de plus',
    text: `Il y a cinq ans, Roquelune était un village tranquille de cent quarante habitants, accroché à sa falaise. Puis une vidéo de coucher de soleil a fait le tour du monde. L’été dernier, jusqu’à trois mille personnes par jour ont envahi ses quatre rues. « J’ai trouvé des inconnus en train de pique-niquer dans mon jardin, raconte Lucienne, quatre-vingt-un ans. Ils m’ont demandé de sortir de la photo. »

La mairie a donc tranché : à partir de juin, il faudra réserver son entrée, et seuls trois cents visiteurs seront admis chaque jour. Les habitants, eux, recevront une carte. Beaucoup se disent soulagés, car ils espèrent retrouver leur boulangerie, transformée en magasin de souvenirs.

La décision ne plaît pourtant pas à tout le monde. Karim, qui a investi toutes ses économies dans un petit restaurant, craint de devoir licencier. Certains parlent d’un village sous cloche, ouvert seulement à ceux qui s’y prennent des mois à l’avance. D’autres communes, en montagne comme au bord de la mer, observent l’expérience avec attention. Un lieu magnifique appartient-il d’abord à ceux qui y vivent ?`,
    debate: [
      'Avez-vous déjà visité un endroit où il y avait vraiment trop de monde ? Qu’avez-vous ressenti ?',
      'Quand vous préparez vos vacances, est-ce que vous faites attention à ce genre de problème ?',
      'Que diriez-vous à Karim, qui risque de perdre son restaurant ?',
      'Est-ce qu’il ne suffirait pas de mieux informer les touristes, sans rien interdire ?',
      'La rue est à tout le monde. Est-ce qu’une mairie a le droit de fermer un village comme un musée ?',
      'Limiter ici, c’est envoyer la foule dans le village d’à côté. On ne fait que déplacer le problème, non ?',
      'Franchement, est-ce qu’on ne critique pas toujours les touristes en oubliant qu’on en est un soi-même ?',
    ],
    pro: ['protéger la vie quotidienne des habitants', 'préserver les bâtiments et la nature', 'offrir une visite plus agréable à ceux qui viennent', 'répartir les visites sur toute l’année'],
    contra: ['des emplois menacés dans les commerces', 'une atteinte à la liberté de circuler', 'un avantage pour ceux qui planifient des mois à l’avance', 'la foule se déplace vers les villages voisins'],
    plan: [
      'Accroche : Lucienne, priée de sortir de la photo devant chez elle',
      'Problématique : comment accueillir les visiteurs sans chasser les habitants ?',
      'Partie 1 : une limite est légitime quand la vie locale disparaît. Exemple : la boulangerie devenue magasin de souvenirs',
      'Partie 2 : mais elle doit être souple et juste. Exemple : des places gardées pour les visiteurs du jour même',
      'Conclusion : une réservation gratuite en haute saison, sans barrière le reste de l’année',
      'Ouverture : et si nous changions aussi notre manière de choisir nos vacances ?',
    ],
  },
  {
    id: 'sp-3',
    title: 'Un an sans acheter un seul vêtement neuf',
    text: `« Pas même une paire de chaussettes. » Le premier janvier, les vingt-six membres du club de couture de Vertbois, en Belgique, se sont lancé un défi : ne rien acheter de neuf pendant douze mois. On répare, on échange, on fouille dans les vide-greniers. Baptiste, trente-quatre ans, seul homme du groupe, porte fièrement un manteau taillé dans une couverture de sa tante.

Leur aventure, racontée chaque semaine en ligne, est suivie par des milliers de curieux. Les participants affirment avoir économisé de l’argent et découvert que leur armoire débordait. Ils rappellent aussi que fabriquer un simple jean demande des quantités d’eau considérables, et que beaucoup de vêtements ne sont portés que quelques fois.

Tout le monde n’applaudit pas. « Si chacun faisait comme eux, je fermerais demain », soupire la propriétaire d’une boutique du centre, qui vend des marques locales. D’autres soulignent que les prix de l’occasion augmentent depuis qu’elle est à la mode, au détriment des familles qui n’ont jamais eu d’autre choix. Faut-il vraiment renoncer au neuf pour s’habiller de façon responsable ?`,
    debate: [
      'Et vous, à quand remonte votre dernier achat de vêtement ? En aviez-vous besoin ?',
      'Seriez-vous capable de relever ce défi pendant un an ?',
      'Pourquoi achetons-nous autant, à votre avis ? Est-ce seulement la faute de la publicité ?',
      'Que répondez-vous à la commerçante qui vend des marques locales ?',
      'Quand on gagne peu, un tee-shirt à cinq euros est une solution. N’est-ce pas un discours de privilégiés ?',
      'Un club de vingt-six personnes face à une industrie mondiale : est-ce que cela sert vraiment à quelque chose ?',
      'Alors, faut-il interdire la mode à très bas prix, ou est-ce au client de décider ? Vous ne pouvez pas dire les deux !',
    ],
    pro: ['moins de déchets et moins d’eau gaspillée', 'des économies pour le ménage', 'le plaisir de réparer et de créer', 'une réflexion sur ses vrais besoins'],
    contra: ['un danger pour les petits commerces locaux', 'le prix de l’occasion augmente avec la demande', 'réparer demande du temps et du savoir-faire', 'l’effet reste faible sans règles pour l’industrie'],
    plan: [
      'Accroche : un manteau né d’une vieille couverture',
      'Problématique : le consommateur peut-il changer la mode à lui seul ?',
      'Partie 1 : acheter moins, c’est utile et souvent agréable. Exemple : une soirée d’échange de vêtements entre amis',
      'Partie 2 : le geste individuel a ses limites. Exemple : la boutique locale qui perd ses clients',
      'Conclusion : acheter moins, mais mieux, et fixer des règles aux fabricants',
      'Ouverture : pourrait-on tenir le même raisonnement pour nos téléphones ?',
    ],
  },
  {
    id: 'sp-4',
    title: 'Une ville sans affiches publicitaires',
    text: `À la place de la publicité pour un parfum, il y a maintenant un poème. Plus loin, un dessin d’enfant a remplacé une offre de crédit. Depuis le mois de mars, Montferrand-les-Eaux a retiré toutes les affiches commerciales de ses rues. La maire, Sophie Laurent, l’avait promis pendant sa campagne : « Personne n’a choisi de voir ces images. On peut éteindre sa télévision, pas son trottoir. »

Les premières réactions sont plutôt favorables. Des parents se réjouissent de ne plus devoir négocier devant chaque photo de hamburger, et plusieurs habitants ont l’impression de redécouvrir les façades. Dans les écoles, on discute déjà des prochains dessins à exposer.

Du côté des commerçants, l’enthousiasme est plus limité. Le directeur du petit cinéma, qui ne peut plus annoncer ses films, a perdu une partie de son public. La commune elle-même doit se passer des sommes versées par les annonceurs, qui finançaient l’entretien des abribus. Enfin, certains rappellent que la publicité a simplement déménagé : elle nous attend sur nos écrans, où elle nous connaît bien mieux. Faut-il alors étendre l’expérience ou y mettre fin ?`,
    debate: [
      'Est-ce que vous faites attention aux affiches quand vous vous promenez en ville ?',
      'Y a-t-il une publicité que vous avez trouvée drôle, ou même belle ?',
      'Pensez-vous que la publicité influence vraiment vos achats ?',
      'Comment le petit cinéma pourrait-il se faire connaître autrement ?',
      'Qui doit payer les abribus, alors ? Vous seriez d’accord pour une hausse des impôts ?',
      'Aujourd’hui, on interdit les parfums. Demain, les affiches de concert ? Qui décide de ce que nous avons le droit de voir ?',
      'Tout le monde a un écran dans la poche. Franchement, est-ce que ce n’est pas une bataille perdue d’avance ?',
    ],
    pro: ['un espace public plus beau et plus calme', 'une protection pour les enfants', 'moins de pression à consommer', 'de la place pour l’art et l’information locale'],
    contra: ['une perte de revenus pour la commune', 'les petits commerces deviennent invisibles', 'la publicité se déplace sur les écrans', 'une atteinte à la liberté du commerce'],
    plan: [
      'Accroche : un poème à la place d’un parfum',
      'Problématique : la rue doit-elle rester un espace sans message commercial ?',
      'Partie 1 : on ne peut pas éviter une affiche, il est donc juste de la limiter. Exemple : les abords des écoles',
      'Partie 2 : une interdiction totale punit les plus petits. Exemple : le cinéma de quartier',
      'Conclusion : supprimer les grands panneaux, garder des espaces pour la culture et les commerces locaux',
      'Ouverture : comment reprendre aussi le contrôle de nos écrans ?',
    ],
  },
  {
    id: 'sp-5',
    title: 'Cinquante francs pour venir en classe',
    text: `L’idée a d’abord fait rire, puis elle a fait débat. Dans l’école professionnelle de Bellerive, les élèves qui n’ont manqué aucun cours pendant un mois reçoivent désormais cinquante francs. La somme, financée par une fondation privée, est versée sur un compte et sert à payer le permis de conduire, un voyage ou du matériel de travail.

Le directeur, Yves Rochat, assume son choix. « Dans la vie active, on est payé pour être présent. Pourquoi serait-ce choquant ici ? » Selon lui, les absences ont nettement diminué depuis la rentrée. Mélanie, dix-sept ans, le reconnaît sans gêne : au début, elle venait pour l’argent ; maintenant, elle vient aussi parce qu’elle comprend enfin les maths.

Dans la salle des professeurs, l’ambiance est plus tendue. Certains refusent que le savoir devienne une marchandise et se demandent ce qui se passera quand la fondation cessera de payer. D’autres trouvent injuste que les élèves malades perdent leur prime. Quant aux parents, ils sont divisés : les uns y voient un coup de pouce, les autres un aveu d’échec. Peut-on acheter la motivation ?`,
    debate: [
      'Quand vous étiez à l’école, qu’est-ce qui vous donnait envie d’y aller ?',
      'Vos parents vous récompensaient-ils pour vos bonnes notes ?',
      'Que pensez-vous de la réaction de Mélanie ?',
      'Et l’élève qui a la grippe, vous lui retirez vraiment sa prime ?',
      'Le directeur dit qu’on est payé pour travailler. L’élève ne travaille-t-il pas, lui aussi ?',
      'Si cela fait revenir en classe des jeunes qui avaient décroché, est-ce que les grands principes comptent encore ?',
      'Bon, imaginons que vous dirigiez cette école. L’argent disparaît demain. Qu’est-ce que vous faites, concrètement, pour que les élèves reviennent ?',
    ],
    pro: ['un effet rapide sur les absences', 'une préparation aux règles du monde du travail', 'une aide concrète pour les familles modestes', 'une première étape avant le vrai intérêt'],
    contra: ['l’élève vient pour l’argent, non pour apprendre', 'une injustice pour ceux qui sont malades', 'un effet fragile si le financement s’arrête', 'on oublie de chercher les causes du décrochage'],
    plan: [
      'Accroche : cinquante francs pour s’asseoir sur une chaise',
      'Problématique : une récompense peut-elle faire naître une vraie motivation ?',
      'Partie 1 : l’argent peut provoquer un premier déclic. Exemple : Mélanie et les maths',
      'Partie 2 : mais il ne remplace ni le sens ni la relation. Exemple : un professeur qui donne confiance',
      'Conclusion : récompenser des projets collectifs plutôt que la simple présence',
      'Ouverture : et nous, adultes, travaillerions-nous sans salaire ?',
    ],
  },
  {
    id: 'sp-6',
    title: 'Voter à seize ans, trop tôt ou trop tard ?',
    text: `Dimanche dernier, à Courtelande, le bureau de vote sentait le chewing-gum à la fraise. Pour la première fois, les jeunes de seize et dix-sept ans pouvaient donner leur avis sur un projet de la commune : la rénovation de la piscine. Plus de la moitié d’entre eux se sont déplacés, une proportion plus élevée que chez leurs aînés de vingt à trente ans.

« On peut commencer un apprentissage, payer des impôts et conduire un scooter, mais pas choisir ceux qui décident de notre avenir », résume Noé, seize ans, à l’origine de la demande. Dans certains pays et dans quelques régions, dont le canton suisse de Glaris, cet âge est déjà la règle.

Les opposants ne manquent pourtant pas d’arguments. Pour eux, un droit aussi important doit aller de pair avec la majorité. Ils redoutent l’influence des parents, des professeurs et surtout des réseaux sociaux. Une enseignante de la région, elle, pose le problème autrement : « Mes élèves savent très bien ce qu’ils veulent. Ce qui leur manque, c’est l’habitude de discuter avec ceux qui ne pensent pas comme eux. » La commune décidera au printemps si l’expérience doit continuer.`,
    debate: [
      'À seize ans, vous intéressiez-vous déjà à la politique ?',
      'Selon vous, à quel âge devient-on vraiment adulte ?',
      'Les jeunes sont influencés par les réseaux sociaux, dit-on. Et les adultes, alors ?',
      'Est-ce que l’école prépare suffisamment les élèves à voter ?',
      'On ne peut pas signer un contrat seul à seize ans, mais on pourrait décider de l’avenir d’un pays ?',
      'Avec votre raisonnement, pourquoi s’arrêter à seize ans et pas à quatorze ? Où mettez-vous la limite, et pourquoi là ?',
      'Beaucoup d’adultes ne votent plus. N’est-ce pas le vrai problème, au lieu de discuter de deux années de plus ou de moins ?',
    ],
    pro: ['les jeunes vivront longtemps avec les décisions prises', 'prendre tôt l’habitude de voter', 'certains travaillent et paient déjà des impôts', 'obliger les partis à parler aux jeunes'],
    contra: ['un droit qui devrait aller avec la majorité', 'une influence possible des parents et des réseaux', 'un intérêt très inégal pour la politique', 'le risque de promesses faites pour séduire'],
    plan: [
      'Accroche : l’odeur du chewing-gum dans un bureau de vote',
      'Problématique : la maturité politique dépend-elle de l’âge ?',
      'Partie 1 : les jeunes sont concernés et capables de se mobiliser. Exemple : le vote sur la piscine',
      'Partie 2 : un droit sans préparation reste fragile. Exemple : une classe qui n’a jamais appris à débattre',
      'Conclusion : commencer par les votes locaux, avec de vrais débats à l’école',
      'Ouverture : comment faire revenir aussi les adultes qui ne votent plus ?',
    ],
  },
  {
    id: 'sp-7',
    title: 'Mon collègue a quatre pattes',
    text: `Il s’appelle Biscuit, il dort pendant les réunions et personne ne lui en veut. Chez Papyrus, une petite maison d’édition de Namur, chaque salarié peut venir travailler avec son chien. Au départ, il s’agissait d’une exception pour une collaboratrice qui ne trouvait personne pour garder le sien. Trois ans plus tard, ils sont cinq à se partager le tapis de l’entrée.

La direction ne regrette rien. Les pauses sont plus longues, certes, mais l’atmosphère s’est détendue, et des collègues qui ne se saluaient pas se promènent maintenant ensemble. Plusieurs candidats auraient même choisi l’entreprise pour cette raison.

Tout n’est pourtant pas rose. Une comptable allergique a dû changer d’étage, et un client important est reparti avec une chaussure mordue. Olivier, graphiste, a longtemps gardé le silence : enfant, il a été attaqué par un berger allemand. « Quand j’en ai parlé, on m’a répondu que Biscuit était gentil. Mais ce n’est pas la question. » Depuis, l’équipe cherche un compromis, entre jours sans chien et bureaux séparés. Jusqu’où une entreprise doit-elle s’adapter à la vie privée de chacun ?`,
    debate: [
      'Aimeriez-vous travailler dans un bureau où il y a des chiens ?',
      'Qu’est-ce qui crée une bonne ambiance au travail, selon vous ?',
      'Que pensez-vous de la réponse qu’on a faite à Olivier ?',
      'Quelles règles faudrait-il fixer pour que tout le monde s’y retrouve ?',
      'Pourquoi le chien, et pas le chat, le perroquet ou le serpent ? Où est-ce qu’on s’arrête ?',
      'Si la majorité est pour, faut-il vraiment renoncer à cause d’une seule personne ?',
      'Est-ce qu’on ne demande pas trop au travail ? Après tout, on y va pour gagner sa vie, pas pour se sentir comme à la maison.',
    ],
    pro: ['une ambiance plus détendue, moins de stress', 'des contacts entre collègues qui ne se parlaient pas', 'une solution pour les propriétaires de chiens', 'un atout pour attirer des candidats'],
    contra: ['les allergies et les peurs ne se discutent pas', 'du bruit et des distractions', 'une image peu sérieuse auprès des clients', 'une pression sur ceux qui n’osent pas dire non'],
    plan: [
      'Accroche : Biscuit, l’employé qui dort en réunion',
      'Problématique : comment concilier le bien-être des uns et le respect des autres ?',
      'Partie 1 : un animal peut rapprocher une équipe. Exemple : la promenade de midi entre collègues',
      'Partie 2 : mais personne ne devrait avoir à justifier sa peur. Exemple : le silence d’Olivier',
      'Conclusion : oui, à condition que chacun soit consulté de façon anonyme et que des zones soient réservées',
      'Ouverture : la frontière entre bureau et maison doit-elle encore exister ?',
    ],
  },
  {
    id: 'sp-8',
    title: 'Un loyer contre des soirées cartes',
    text: `Tous les mardis, Awa, étudiante en droit, perd aux cartes contre Marcel. Elle a vingt-deux ans, il en a quatre-vingt-quatre, et ils partagent le même appartement à Lausanne. Awa ne paie presque pas de loyer. En échange, elle dîne avec lui trois fois par semaine, fait quelques courses et dort sur place la nuit. L’association qui les a mis en relation reçoit de plus en plus de demandes.

La formule a de quoi séduire. Les étudiants peinent à se loger dans les grandes villes, alors que beaucoup de personnes âgées vivent seules dans des logements devenus trop grands. « Avant, je parlais à ma radio, dit Marcel. Maintenant, je dispute quelqu’un qui me répond. »

La cohabitation n’est cependant pas toujours aussi heureuse. Horaires différents, musique, chauffage : une partie des contrats s’arrête avant la fin de l’année. Des professionnels de l’aide à domicile s’inquiètent aussi : une étudiante n’est ni infirmière ni gardienne de nuit. Que se passe-t-il si Marcel tombe, le soir où Awa est sortie ? Entre générosité, échange de services et travail caché, la limite n’est pas toujours facile à tracer.`,
    debate: [
      'Pourriez-vous vivre avec une personne qui a soixante ans de plus ou de moins que vous ?',
      'Quelles règles fixeriez-vous dès le premier jour ?',
      'Qui profite le plus de cet arrangement, à votre avis ?',
      'Et les enfants de Marcel, dans cette histoire ? Ne serait-ce pas plutôt à eux d’être là ?',
      'Si l’étudiante est présente toutes les nuits, est-ce encore un échange, ou est-ce un emploi sans salaire ?',
      'L’État ne construit pas assez de logements, et on demande aux grands-parents de régler le problème. Cela ne vous dérange pas ?',
      'Imaginons un accident, un soir où elle est sortie. Qui est responsable ? Vous ne pouvez pas me répondre personne.',
    ],
    pro: ['un logement abordable pour les étudiants', 'un remède contre la solitude', 'un échange d’expériences entre générations', 'des logements mieux occupés'],
    contra: ['des rythmes de vie difficiles à accorder', 'une responsabilité trop lourde pour une jeune personne', 'le risque d’un travail non déclaré', 'une solution qui cache le manque de logements'],
    plan: [
      'Accroche : la défaite du mardi soir',
      'Problématique : cette cohabitation est-elle un beau projet ou un simple arrangement ?',
      'Partie 1 : chacun y gagne plus que de l’argent. Exemple : Marcel, qui ne parle plus seulement à sa radio',
      'Partie 2 : sans cadre clair, le service devient un poids. Exemple : la question des nuits',
      'Conclusion : un modèle à encourager, avec un contrat écrit et une période d’essai',
      'Ouverture : faudrait-il construire des immeubles pensés pour toutes les générations ?',
    ],
  },
  {
    id: 'sp-9',
    mock: 1,
    title: 'Vedette à six ans, sans l’avoir demandé',
    text: `Son premier bain, sa première dent, sa première colère au supermarché : tout est en ligne. À six ans, la petite Capucine compte plus d’abonnés que sa ville ne compte d’habitants. Ses parents, qui la filment presque chaque jour, ont quitté leur emploi. Ils l’assurent, tout se passe dans la bonne humeur, et une partie des revenus est mise de côté pour ses études.

Les familles de ce genre se multiplient, et leurs vidéos plaisent. Elles donnent des idées de jeux, rassurent de jeunes parents épuisés, font sourire. Pour leurs défenseurs, il n’y a là rien de nouveau : on montrait autrefois des albums photos aux voisins.

À ceci près que les voisins étaient trois, et qu’ils ne laissaient pas de commentaires. Camille, dix-neuf ans, a grandi devant une caméra. « Au collège, tout le monde avait vu ma crise de larmes le jour de mes huit ans. Je n’ai jamais donné mon accord », explique cette Lyonnaise, qui demande aujourd’hui le retrait de centaines de vidéos. Plusieurs pays commencent à encadrer ces pratiques. Mais que peut la loi quand le tournage a lieu dans la cuisine ?`,
    debate: [
      'Publiez-vous des photos de votre famille ou de vos amis ? Leur demandez-vous leur avis ?',
      'Pourquoi ces vidéos ont-elles autant de succès, à votre avis ?',
      'À partir de quel âge un enfant peut-il vraiment donner son accord ?',
      'Il y a toujours eu des enfants au cinéma. Quelle est la différence ?',
      'Les parents décident déjà de tout : l’école, la religion, le sport. Pourquoi pas de cela ?',
      'Vous voulez des règles, très bien. Mais qui va vérifier ce qui se passe dans une cuisine ?',
      'Et ceux qui regardent ? Au fond, est-ce que le vrai responsable, ce n’est pas le public, donc vous et moi ?',
    ],
    pro: ['un souvenir partagé et une activité en famille', 'des conseils utiles pour d’autres parents', 'des revenus qui peuvent servir aux études', 'la liberté des parents d’éduquer comme ils veulent'],
    contra: ['l’enfant ne peut pas donner un accord réel', 'des images impossibles à effacer complètement', 'un travail déguisé en jeu', 'un risque de moqueries à l’école'],
    plan: [
      'Accroche : célèbre avant de savoir lire',
      'Problématique : les parents sont-ils propriétaires de l’image de leur enfant ?',
      'Partie 1 : partager n’est pas forcément nuire. Exemple : une photo envoyée à la famille',
      'Partie 2 : tout change quand l’enfant devient une source de revenus. Exemple : le témoignage de Camille',
      'Conclusion : interdire l’usage commercial et garantir le droit d’effacer à la majorité',
      'Ouverture : quel souvenir de notre enfance voudrions-nous voir en ligne ?',
    ],
  },
  {
    id: 'sp-10',
    mock: 1,
    title: 'L’avion interdit quand le train suffit',
    text: `Cinquante minutes de vol, deux heures d’attente et un sandwich trop cher : chaque lundi, Fabrice Nollet prend l’avion pour rejoindre ses clients à cinq cents kilomètres de chez lui. Bientôt, il pourrait ne plus en avoir le droit. Plusieurs élus proposent en effet de supprimer les vols courts lorsqu’un train permet de faire le même trajet en moins de quatre heures.

Leur raisonnement est simple : l’avion pollue bien davantage que le rail, et ces trajets sont les plus faciles à remplacer. Une association de voyageurs les soutient : « Dans le train, on peut lire, travailler et même regarder les vaches. »

Fabrice, lui, n’est pas convaincu. Le train coûte parfois plus cher, dit-il, et le dernier retard lui a fait perdre un contrat. Les régions éloignées redoutent également d’être encore plus isolées, tandis que les employés du petit aéroport craignent pour leur poste. Certains spécialistes notent enfin que les vols courts ne représentent qu’une petite partie des émissions du secteur aérien, loin derrière les longs voyages. S’attaque-t-on au bon problème, ou seulement au plus visible ?`,
    debate: [
      'Pour vos voyages, préférez-vous le train ou l’avion ? Pourquoi ?',
      'Quel a été votre plus long voyage en train ? En gardez-vous un bon souvenir ?',
      'Fabrice a perdu un contrat à cause d’un retard. Que lui répondez-vous ?',
      'Pourquoi interdire ? Des billets d’avion plus chers ne suffiraient-ils pas ?',
      'Si les vols longs polluent beaucoup plus, est-ce qu’on ne se donne pas bonne conscience à peu de frais ?',
      'Les gens riches prendront leur avion privé, et les autres attendront sur le quai. C’est cela, votre justice ?',
      'Admettons que vous ayez raison. Renonceriez-vous, vous, à votre prochain voyage lointain ? Soyez sincère.',
    ],
    pro: ['une réduction immédiate de la pollution', 'une solution de remplacement existe déjà', 'le temps en train peut être utilisé', 'un signal clair pour changer les habitudes'],
    contra: ['un effet limité par rapport aux longs vols', 'des trains parfois chers, complets ou en retard', 'des régions plus isolées', 'des emplois menacés dans les petits aéroports'],
    plan: [
      'Accroche : un vol de cinquante minutes, mais une matinée perdue',
      'Problématique : faut-il interdire pour changer nos habitudes de voyage ?',
      'Partie 1 : l’avion n’a pas de sens quand le train est rapide. Exemple : le trajet de centre à centre',
      'Partie 2 : l’interdiction seule serait injuste. Exemple : une région sans ligne directe',
      'Conclusion : supprimer ces vols seulement là où le train est fiable et abordable',
      'Ouverture : oserons-nous ensuite parler des longs voyages ?',
    ],
  },
  {
    id: 'sp-11',
    mock: 2,
    title: 'Le roman primé était écrit par une machine',
    text: `Le jury avait salué « une voix d’une rare sensibilité ». Trois semaines plus tard, la gagnante du concours de nouvelles de Val-Joli, au Québec, a rendu son prix : son texte avait été rédigé en grande partie par une intelligence artificielle. « Je voulais voir si quelqu’un le remarquerait », a déclaré Florence Bédard, professeure de musique à la retraite. Personne n’avait rien remarqué.

L’affaire divise le petit monde des lettres. Pour certains, il s’agit d’une tricherie pure et simple, qui humilie ceux qui ont passé des mois sur leur manuscrit. D’autres rappellent que Florence a proposé l’idée, choisi parmi cinquante versions et corrigé chaque page. Un photographe, demandent-ils, fabrique-t-il lui-même la lumière ?

Dans la salle, une lectrice a résumé le malaise général : « J’ai pleuré à la dernière page. Maintenant, je me sens un peu bête. » Fallait-il pour autant lui rendre ses larmes ? Les organisateurs, eux, cherchent encore le règlement de l’année prochaine. Ils envisagent de faire écrire les candidats sur place, avec un stylo, ou d’ouvrir une catégorie réservée aux œuvres créées avec une machine. Une histoire a-t-elle besoin d’un auteur de chair et d’os pour nous toucher ?`,
    debate: [
      'Utilisez-vous parfois l’intelligence artificielle pour écrire ? Dans quelles situations ?',
      'Si un texte vous plaît, est-ce important pour vous de savoir qui l’a écrit ?',
      'Florence a-t-elle triché, selon vous, ou a-t-elle posé une bonne question ?',
      'Que proposeriez-vous comme règlement pour le prochain concours ?',
      'Les écrivains se sont toujours inspirés des autres. La machine fait la même chose, en plus rapide. Où est le problème ?',
      'La lectrice a pleuré. Ses larmes étaient vraies. Cela ne prouve-t-il pas que l’auteur n’a aucune importance ?',
      'Si je vous disais que l’article que vous venez de lire a été écrit par une machine, qu’est-ce que cela changerait à notre discussion ?',
    ],
    pro: ['un nouvel outil, comme l’appareil photo autrefois', 'l’écriture devient accessible à plus de gens', 'l’humain choisit, trie et corrige', 'seule compte l’émotion du lecteur'],
    contra: ['un manque d’honnêteté si on ne le dit pas', 'une concurrence injuste pour les auteurs', 'une machine n’a rien vécu', 'le risque de textes qui se ressemblent tous'],
    plan: [
      'Accroche : un prix rendu trois semaines après la fête',
      'Problématique : est-ce l’œuvre ou l’auteur qui nous touche ?',
      'Partie 1 : la machine peut être un outil de création. Exemple : la comparaison avec la photographie',
      'Partie 2 : un texte est aussi une rencontre avec quelqu’un. Exemple : la lectrice qui se sent trompée',
      'Conclusion : l’utiliser, oui, à condition de le dire clairement',
      'Ouverture : lirons-nous un jour avec plus de curiosité les textes pleins de défauts humains ?',
    ],
  },
  {
    id: 'sp-12',
    mock: 2,
    title: 'Six mois au service des autres, pour tout le monde ?',
    text: `À vingt ans, Thibault n’avait jamais parlé à un inconnu de plus de soixante-dix ans. Il vient de passer un semestre à livrer des repas à domicile, dans la campagne autour de Sainte-Orse. « J’ai appris à cuisiner trois soupes et à écouter », résume-t-il en riant. Son cas donne des idées à un groupe de députés : ils voudraient rendre obligatoire, pour tous les jeunes adultes, un service citoyen de six mois.

Entretien des forêts, aide dans les hôpitaux, soutien scolaire : les besoins sont immenses, et des jeunes de tous les milieux se rencontreraient enfin. Les partisans du projet y voient aussi une pause bienvenue avant les grands choix professionnels.

Les organisations étudiantes, elles, s’y opposent fermement. Elles dénoncent une main-d’œuvre bon marché et refusent que la solidarité soit imposée. « Pourquoi nous, et pas les gens de quarante-cinq ans ? » demande l’une de leurs porte-parole. Sur le terrain, certains responsables hésitent également : encadrer un volontaire motivé demande déjà beaucoup de temps ; qu’en serait-il de quelqu’un qui compte les jours ? Peut-on apprendre la générosité par obligation ?`,
    debate: [
      'Avez-vous déjà travaillé comme bénévole ? Qu’est-ce que cela vous a apporté ?',
      'Si vous deviez faire ce service demain, quel domaine choisiriez-vous ?',
      'Six mois, est-ce trop long, trop court, ou juste ce qu’il faut ?',
      'Pourquoi demander cet effort aux jeunes plutôt qu’aux adultes de quarante-cinq ans ?',
      'L’école aussi est obligatoire, et personne ne s’en plaint vraiment. Quelle différence faites-vous ?',
      'Si l’on n’oblige personne, ce sont toujours les mêmes qui aident. Cela vous paraît juste ?',
      'Soyons concrets : vous êtes à l’hôpital, et celui qui s’occupe de vous n’a aucune envie d’être là. Vous maintenez votre position ?',
    ],
    pro: ['une rencontre entre tous les milieux sociaux', 'une aide réelle là où les bras manquent', 'du temps pour mûrir avant de choisir un métier', 'une expérience utile dans la vie professionnelle'],
    contra: ['une solidarité imposée perd son sens', 'une main-d’œuvre bon marché qui remplace de vrais emplois', 'un retard dans les études ou la carrière', 'un encadrement coûteux et difficile'],
    plan: [
      'Accroche : trois soupes et une leçon d’écoute',
      'Problématique : l’engagement a-t-il encore une valeur quand il est obligatoire ?',
      'Partie 1 : un service commun crée des liens rares. Exemple : Thibault et les personnes isolées',
      'Partie 2 : la contrainte peut produire l’effet inverse. Exemple : un volontaire malgré lui dans un hôpital',
      'Conclusion : un service volontaire, mais reconnu par une indemnité correcte et des crédits pour les études',
      'Ouverture : pourquoi ne pas le proposer à tous les âges ?',
    ],
  },
  {
    id: 'sp-13',
    mock: 3,
    title: 'Dans cette entreprise, tout le monde connaît votre salaire',
    text: `La liste est affichée à côté de la machine à café. Chez Boréal, une entreprise genevoise qui fabrique des vélos pour enfants, les quarante-deux employés savent exactement combien gagne chacun, de l’apprenti à la patronne. « La première semaine, il y a eu un grand silence, se souvient Nadia, mécanicienne. La deuxième, trois personnes sont allées frapper à la porte de la direction. »

Deux d’entre elles ont été augmentées. Pour la fondatrice, Estelle Aubert, c’est la preuve que le secret arrange surtout ceux qui ont quelque chose à cacher. Plusieurs collègues ont ainsi découvert un écart inexpliqué entre des femmes et des hommes occupant le même poste.

Mais la transparence a aussi laissé des traces. Un vendeur, le mieux payé de l’équipe, a fini par démissionner, lassé des remarques à la cantine. D’autres se sentent jugés, ou découvrent avec amertume qu’ils valent moins, sur le papier, que leur voisin de bureau. Dans bien des familles, il est d’ailleurs plus facile de parler de maladie ou d’amour que d’argent. Faut-il briser ce tabou au travail, au risque d’abîmer les relations entre collègues ?`,
    debate: [
      'Dans votre pays, est-ce qu’on parle facilement de son salaire ?',
      'Et vous, sauriez-vous dire combien gagnent vos meilleurs amis ?',
      'Est-ce que vous aimeriez connaître le salaire de vos collègues ?',
      'Que pensez-vous de la démission du vendeur ?',
      'Est-ce qu’on ne pourrait pas publier seulement des moyennes, sans les noms ?',
      'Deux personnes ont été augmentées, une est partie. C’est un bon résultat, ça ? Pour qui ?',
      'Vous apprenez demain que votre collègue, moins expérimenté, gagne mille francs de plus. Vous restez calme, vraiment ?',
    ],
    pro: ['les injustices deviennent visibles', 'une aide pour négocier son salaire', 'la direction doit justifier ses choix', 'une confiance plus solide à long terme'],
    contra: ['une atteinte à la vie privée', 'de la jalousie entre collègues', 'le mérite est difficile à résumer en un chiffre', 'les mieux payés risquent de partir'],
    plan: [
      'Accroche : une liste à côté de la machine à café',
      'Problématique : la transparence rend-elle une entreprise plus juste ou plus méfiante ?',
      'Partie 1 : le secret protège les inégalités. Exemple : les deux augmentations chez Boréal',
      'Partie 2 : un chiffre sans explication blesse. Exemple : le vendeur et les remarques à la cantine',
      'Conclusion : publier les règles et les fourchettes de salaire plutôt que les noms',
      'Ouverture : pourquoi l’argent nous gêne-t-il plus que le reste ?',
    ],
  },
  {
    id: 'sp-14',
    mock: 3,
    title: 'Le coq, la cloche et les nouveaux voisins',
    text: `Il s’appelle Maurice, il pèse trois kilos et il aura bientôt un avocat. Ce coq de Saint-Loup-des-Prés chante tous les matins à cinq heures moins le quart. Ses nouveaux voisins, un couple venu de la ville pour trouver le calme, ont déposé une plainte. Ils demandent aussi que l’église cesse de sonner pendant la nuit.

Au village, la nouvelle a fait l’effet d’une bombe. « Ils ont acheté une maison entre une ferme et une église. Qu’est-ce qu’ils attendaient, le silence d’une bibliothèque ? » s’étonne la propriétaire de Maurice. Une pétition de soutien circule déjà, et même le facteur l’a signée.

Le couple, lui, se dit victime de moqueries. Il rappelle que le télétravail a permis de rouvrir l’école, grâce à des familles comme la sienne, et que le manque de sommeil n’a rien d’un caprice. D’autres habitants, installés depuis toujours, avouent d’ailleurs à voix basse que la cloche les dérange aussi. Le juge devra trancher en janvier. En attendant, une question demeure : quand on arrive quelque part, est-ce à soi de s’adapter, ou aux autres de faire une place ?`,
    debate: [
      'Préférez-vous vivre en ville ou à la campagne ? Pour quelles raisons ?',
      'Quel bruit vous dérange le plus dans la vie de tous les jours ?',
      'Si vous étiez à la place du juge, que décideriez-vous pour Maurice ?',
      'Est-ce qu’une simple conversation n’aurait pas suffi ? Pourquoi va-t-on si vite devant la justice ?',
      'Une tradition mérite-t-elle d’être protégée uniquement parce qu’elle est ancienne ?',
      'Sans ces nouvelles familles, l’école serait fermée. N’ont-elles pas aussi leur mot à dire ?',
      'Vous demandez donc aux nouveaux venus de s’adapter, ou au village de changer ? Il faut bien que quelqu’un cède. Qui, et pourquoi ?',
    ],
    pro: ['les bruits de la campagne font partie du lieu', 'on s’informe avant d’acheter une maison', 'un patrimoine sonore à préserver', 'une plainte détruit la confiance entre voisins'],
    contra: ['le sommeil est une question de santé', 'les villages ont besoin de nouveaux habitants', 'une tradition peut évoluer', 'certains anciens souffrent aussi en silence'],
    plan: [
      'Accroche : un coq bientôt célèbre au tribunal',
      'Problématique : qui doit s’adapter quand deux modes de vie se rencontrent ?',
      'Partie 1 : celui qui arrive accepte le lieu tel qu’il est. Exemple : une maison entre la ferme et l’église',
      'Partie 2 : mais un village vivant sait aussi changer. Exemple : une cloche qui se tait de minuit à six heures',
      'Conclusion : chercher un compromis autour d’une table avant d’aller devant le juge',
      'Ouverture : la même question se pose dans nos immeubles, et peut-être entre nos pays',
    ],
  },
]
