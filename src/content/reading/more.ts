import type { ReadingExercise } from '../../lib/types'

/** Alle Texte sind selbst verfasst. Personen, Firmen, kleine Orte und Zahlen darin sind erfunden. */
export const reading: ReadingExercise[] = [
  {
    id: 're-19',
    format: 'text',
    title: 'Le village où le téléphone se tait',
    theme: 'Technologie',
    text: `Le panneau est planté à l’entrée du village, juste sous le nom : « Ici, votre téléphone est en vacances. Profitez-en. » À Montclar-le-Haut, soixante-trois habitants, aucune antenne ne passe. Une montagne au nord, une autre au sud, et entre les deux, un silence numérique presque parfait. Pour appeler, il faut marcher jusqu’à la chapelle, monter sur le muret et tendre le bras. Les anciens appellent cet endroit « la cabine ».

Pendant des années, la commune s’est battue pour être raccordée. Le maire, Roland Pons, conserve dans un classeur vingt-sept lettres adressées à des ministres et à des opérateurs. Les réponses, polies, parlaient toutes de rentabilité. « Nous n’étions pas assez nombreux pour exister », résume-t-il. Le jeune médecin qui devait s’installer a renoncé, tout comme deux familles. Et le soir d’hiver où Mme Fabre est tombée dans son escalier, la neige avait coupé la ligne fixe : son mari a dû courir jusqu’au muret, en pantoufles.

C’est une journaliste de passage qui a tout changé, bien malgré elle. Bloquée une nuit par un orage, elle a raconté dans un magazine le bonheur inattendu de n’être joignable par personne. Trois semaines plus tard, les premiers visiteurs arrivaient. Des cadres épuisés, des couples, un écrivain en panne. Tous posaient la même question au téléphone fixe de l’auberge : « Vous êtes bien sûrs qu’il n’y a pas de réseau ? »

Céline Astruc, qui dirige l’auberge, a doublé son nombre de chambres. Elle observe ses clients avec tendresse. Le premier soir, dit-elle, ils posent leur appareil à côté de l’assiette, par habitude, comme un couvert de plus. Le deuxième jour, ils demandent s’il existe un jeu de cartes. Le troisième, ils dorment jusqu’à dix heures. Quelques-uns, il est vrai, repartent avant la fin du séjour, « vraiment malheureux, comme s’ils avaient oublié un enfant quelque part ».

L’histoire aurait pu s’arrêter là si, l’automne dernier, un opérateur n’avait enfin accepté d’installer une antenne. La nouvelle, tant espérée autrefois, a coupé le village en deux. Pour les uns, on allait tuer la poule aux œufs d’or. Pour les autres, il était indécent que des gens vivent dans l’inquiétude afin que des citadins se reposent. « Mon mari a le cœur fragile, a rappelé Mme Fabre lors d’une réunion agitée. Je veux bien être pittoresque, mais pas jusqu’à en mourir. » Dans la salle, dit-on, on aurait entendu une mouche voler.

La solution retenue, trouvée après quatre mois de discussions, ne satisfait entièrement personne, ce qui, selon le maire, est plutôt bon signe. L’antenne fonctionnera, mais avec une portée réduite : les maisons habitées à l’année seront couvertes, ainsi que la route. L’auberge et les sentiers resteront dans l’ombre. Pour les urgences, une borne d’appel a été installée devant la chapelle.

Reste à savoir si le charme opérera encore quand il suffira de faire deux cents mètres pour retrouver ses messages. Céline Astruc n’en est pas certaine. Elle a cependant remarqué que, depuis l’annonce, les réservations n’ont pas baissé. « Les gens ne cherchent pas un endroit où c’est impossible, pense-t-elle. Ils cherchent un endroit où quelqu’un les y autorise. »`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel dilemme cet article présente-t-il ?', options: ['La sécurité des habitants face à l’attrait touristique du lieu', 'Le confort des jeunes face aux habitudes des anciens', 'La protection de la nature face à la construction d’hôtels'], answer: 0, evidence: 'il était indécent que des gens vivent dans l’inquiétude afin que des citadins se reposent', explain: 'Die einen fürchten um den Tourismus, die anderen um ihre Gesundheit. Natur und Generationen spielen im Streit keine Rolle.' },
      { id: 'q2', kind: 'detail', prompt: 'Pourquoi les opérateurs refusaient-ils d’installer une antenne ?', options: ['Les montagnes rendaient les travaux impossibles.', 'Les habitants n’arrivaient pas à se mettre d’accord.', 'L’opération ne leur aurait rien rapporté.'], answer: 2, evidence: 'Les réponses, polies, parlaient toutes de rentabilité', explain: 'Für dreiundsechzig Leute lohnte es sich nicht. Die Berge erklären das Funkloch, waren aber nicht der Grund der Absage.' },
      { id: 'q3', kind: 'detail', prompt: 'Comment le village est-il devenu connu ?', options: ['Une visiteuse a écrit un article sans intention publicitaire.', 'L’aubergiste a lancé une campagne sur Internet.', 'Le maire a envoyé des lettres à plusieurs magazines.'], answer: 0, evidence: 'C’est une journaliste de passage qui a tout changé, bien malgré elle', explain: 'Die Journalistin sass wegen eines Gewitters fest und schrieb über ihr Erlebnis. Die Briefe des Bürgermeisters gingen an Minister und Anbieter.' },
      { id: 'q4', kind: 'opinion', prompt: 'Que montre la comparaison avec « un couvert de plus » ?', options: ['Les clients se plaignent de la simplicité des repas.', 'Le téléphone fait partie des gestes automatiques des clients.', 'L’aubergiste interdit les appareils pendant les repas.'], answer: 1, evidence: 'ils posent leur appareil à côté de l’assiette, par habitude', explain: 'Das Handy liegt neben dem Teller wie Messer und Gabel, obwohl es nichts nützt. Verboten hat es niemand.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que veut dire Mme Fabre avec le mot « pittoresque » ?', options: ['Les visiteurs ne respectent pas assez les habitants.', 'Le charme du village ne justifie pas de risquer sa vie.', 'Le village perdra sa beauté à cause de l’antenne.'], answer: 1, evidence: 'Je veux bien être pittoresque, mais pas jusqu’à en mourir', explain: 'Ihr herzkranker Mann braucht im Notfall Hilfe. Idyllisch sein ist recht, aber nicht um jeden Preis.' },
      { id: 'q6', kind: 'opinion', prompt: 'Selon Céline Astruc, qu’est-ce que les visiteurs recherchent vraiment ?', options: ['L’impossibilité totale de se connecter', 'La compagnie d’habitants chaleureux', 'La permission de ne pas être joignables'], answer: 2, evidence: 'Ils cherchent un endroit où quelqu’un les y autorise', explain: 'Es geht um die Erlaubnis zum Abschalten, nicht um die technische Unmöglichkeit. Darum gehen die Buchungen trotz Antenne nicht zurück.' },
    ],
    words: [
      { fr: 'le muret', de: 'das Mäuerchen' },
      { fr: 'raccorder', de: 'anschliessen' },
      { fr: 'l’opérateur (m.)', de: 'der (Telefon-)Anbieter' },
      { fr: 'la rentabilité', de: 'die Rentabilität' },
      { fr: 'joignable', de: 'erreichbar' },
      { fr: 'le couvert', de: 'das Besteck, das Gedeck' },
      { fr: 'tuer la poule aux œufs d’or', de: 'das Huhn schlachten, das goldene Eier legt' },
      { fr: 'indécent, indécente', de: 'unanständig' },
      { fr: 'la portée', de: 'die Reichweite' },
    ],
  },
  {
    id: 're-20',
    format: 'text',
    title: 'Je n’ai pas vu la cascade',
    theme: 'Voyages',
    text: `En revenant de Lisbonne, j’ai commis l’erreur de dire que j’avais passé un bon séjour. « Tu as vu la tour ? » m’a-t-on demandé. Non. « Et le petit restaurant derrière le marché, celui qui n’est dans aucun guide ? » Pas davantage. J’ai senti que je baissais dans l’estime de mes interlocuteurs. J’avais passé quatre jours dans une ville merveilleuse, et je rentrais apparemment les mains vides.

Il fut un temps où l’on partait en voyage. À présent, on exécute un programme. Des listes circulent, intitulées « Les cinquante lieux à voir avant de mourir », ce qui donne tout de suite une ambiance de fête. Chacun coche, photographie, court vers la case suivante. Une étudiante rencontrée dans le train m’a avoué qu’elle avait trouvé la célèbre cascade « un peu décevante », parce que l’eau était plus bleue sur l’écran. Elle avait fait onze heures de route pour vérifier une photo.

Je ne voudrais pas passer pour un de ces snobs qui se disent voyageurs et traitent les autres de touristes. Nous sommes tous le touriste de quelqu’un. Je ne prétends pas non plus que la tour soit laide ni que la cascade ne mérite pas le détour. Un lieu célèbre l’est souvent pour d’excellentes raisons, et celui qui n’a qu’une semaine de congé par an a bien le droit de ne pas vouloir la passer sur un banc.

Ce qui me gêne, c’est que nous ayons confié notre curiosité à d’autres. La liste nous rassure : si des milliers de gens ont aimé, nous ne pouvons pas nous tromper. Mais voyager, c’est justement accepter de se tromper. Mon meilleur souvenir de Lisbonne est une laverie automatique où j’ai attendu une heure que sèche mon unique pantalon. Un vieux monsieur m’y a expliqué, dans un français de 1960, comment plier un drap tout seul. Aucun site ne lui a donné d’étoiles.

Ces itinéraires ont d’ailleurs un effet que l’on voit à l’œil nu. Trois rues débordent, les loyers y flambent, les épiceries y cèdent la place à des boutiques d’aimants pour frigo. Deux rues plus loin, on s’ennuie, les commerçants bâillent sur le pas de leur porte. Il suffirait parfois de tourner à gauche plutôt qu’à droite pour que tout le monde respire mieux, visiteurs compris.

On me dira que l’improvisation est un luxe d’homme seul, en bonne santé et sans poussette. J’en conviens : avec trois enfants affamés, on est bien content de savoir où l’on mange. Je ne recommande donc pas de brûler les guides. Je suggère de leur voler une journée. Une seule, sans rien réserver, sans rien chercher, avec pour toute consigne de suivre ce qui nous intrigue : une odeur, une musique, un chat.

Vous ne verrez peut-être rien de remarquable. À votre retour, on vous demandera si vous avez vu la cascade, et vous sentirez peser sur vous un regard de pitié. Souriez, et parlez-leur du drap. En ce qui me concerne, je sais maintenant le plier. J’ignore toujours à quoi ressemble la tour, mais il paraît qu’elle est très bien sur les photos.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle thèse l’auteur défend-il ?', options: ['Il faut renoncer aux villes trop fréquentées.', 'Il faut laisser une place au hasard quand on voyage.', 'Il faut préparer son voyage avec plus de soin.'], answer: 1, evidence: 'Je suggère de leur voler une journée', explain: 'Ein Tag ohne Plan genügt ihm. Reiseführer und berühmte Orte lehnt er nicht grundsätzlich ab.' },
      { id: 'q2', kind: 'opinion', prompt: 'Pourquoi évoque-t-il l’étudiante du train ?', options: ['Pour conseiller aux lecteurs d’éviter les longs trajets', 'Pour montrer que l’image a remplacé la découverte', 'Pour critiquer la qualité des photos en ligne'], answer: 1, evidence: 'Elle avait fait onze heures de route pour vérifier une photo', explain: 'Sie vergleicht die Wirklichkeit mit dem Bildschirm und ist enttäuscht. Weder die lange Fahrt an sich noch die Bildqualität ist sein Thema.' },
      { id: 'q3', kind: 'opinion', prompt: 'Quelle concession fait-il aux touristes ordinaires ?', options: ['Les voyageurs expérimentés font plus d’erreurs.', 'Les vacances d’une semaine sont les meilleures.', 'Les lieux connus ont en général un réel intérêt.'], answer: 2, evidence: 'Un lieu célèbre l’est souvent pour d’excellentes raisons', explain: 'Er will kein Snob sein und gibt zu, dass Berühmtes oft zu Recht berühmt ist. Danach folgt sein eigentlicher Einwand.' },
      { id: 'q4', kind: 'opinion', prompt: 'Que représente la laverie automatique dans son raisonnement ?', options: ['Une rencontre que l’on ne peut pas planifier', 'Un lieu qui mériterait de figurer dans les guides', 'Un désagrément qui a gâché une partie du séjour'], answer: 0, evidence: 'Aucun site ne lui a donné d’étoiles', explain: 'Der alte Mann und das Leintuch stehen für das Unerwartete, seine schönste Erinnerung. In einen Führer gehört so etwas gerade nicht.' },
      { id: 'q5', kind: 'detail', prompt: 'Quel effet des itinéraires tout faits décrit-il ?', options: ['Les visiteurs se concentrent dans quelques rues.', 'Les commerçants s’enrichissent dans toute la ville.', 'Les habitants vendent leurs appartements aux touristes.'], answer: 0, evidence: 'Trois rues débordent, les loyers y flambent', explain: 'Drei Strassen sind überfüllt, zwei weiter langweilen sich die Läden. Profitieren tut also gerade nicht die ganze Stadt.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que laisse entendre la dernière phrase ?', options: ['Il trouve les photos de la tour peu réussies.', 'Il a prévu de retourner bientôt voir la tour.', 'Il ne regrette pas d’avoir manqué ce monument.'], answer: 2, evidence: 'J’ignore toujours à quoi ressemble la tour, mais il paraît qu’elle est très bien sur les photos', explain: 'Das ist Ironie: Die Fotos genügen ihm. Wichtiger ist ihm, dass er nun ein Leintuch falten kann.' },
    ],
    words: [
      { fr: 'l’estime (f.)', de: 'die Wertschätzung' },
      { fr: 'l’interlocuteur (m.)', de: 'der Gesprächspartner' },
      { fr: 'cocher', de: 'ankreuzen, abhaken' },
      { fr: 'le détour', de: 'der Umweg' },
      { fr: 'flamber', de: 'in die Höhe schiessen (Preise)' },
      { fr: 'bâiller', de: 'gähnen' },
      { fr: 'la poussette', de: 'der Kinderwagen' },
      { fr: 'en convenir', de: 'das zugeben' },
      { fr: 'la pitié', de: 'das Mitleid' },
    ],
  },
  {
    id: 're-21',
    format: 'text',
    title: 'L’air de la cour de récréation',
    theme: 'Environnement',
    text: `À huit heures cinq, tous les matins, Lina Kovacs, treize ans, relève un chiffre sur un petit boîtier gris fixé à la grille de son collège. À huit heures vingt-cinq, elle recommence. Entre les deux, une centaine de voitures se sont arrêtées devant l’entrée, moteur allumé, le temps d’une bise et d’un « tu as ton goûter ? ». Le second chiffre est presque toujours le double du premier.

Le boîtier a été construit par la classe elle-même. Il mesure les particules fines, ces poussières invisibles que rejettent notamment les moteurs et les chauffages. L’idée revient à leur professeur de physique, Hugo Lemoine, qui cherchait une façon de rendre ses cours moins abstraits. « Je pensais leur apprendre à souder des composants, dit-il. Je n’avais pas prévu qu’ils me demanderaient une audience avec le maire. »

Il faut dire que les débuts n’ont pas été glorieux. Pendant trois semaines, l’appareil a affiché des valeurs dignes d’une mine de charbon. La classe préparait déjà une lettre indignée au journal local lorsqu’une élève a découvert que le concierge fumait sa pipe à moins d’un mètre du capteur. On a déplacé le boîtier, jeté les premières données et tout repris à zéro. Hugo Lemoine considère cet épisode comme le plus instructif de l’année : « Ils ont compris qu’un chiffre peut être exact et ne rien prouver du tout. »

Prudents, les élèves ont ensuite comparé leurs mesures à celles d’une station officielle, située à deux kilomètres. Une chercheuse de l’agence régionale de l’air, Maud Ferrier, les a aidés à corriger les écarts. Elle est la première à souligner les limites de ces capteurs à bas prix, sensibles à l’humidité et peu fiables pour une valeur isolée. En revanche, répétés pendant des mois au même endroit, leurs relevés dessinent une tendance que les stations, trop peu nombreuses, ne voient pas. « Nous savions ce qui se passe en moyenne dans la ville. Eux savent ce qui se passe à hauteur d’enfant, à huit heures dix. »

Restait à convaincre les adultes. Lors d’une soirée de parents, Lina a projeté une courbe. Elle n’a accusé personne ; elle a simplement montré le mardi où, à cause d’une grève des bus, il y avait eu deux fois plus de voitures, puis le jour de la course à pied, où il n’y en avait eu aucune. Un père s’est levé, plutôt agacé, pour rappeler que certains habitaient loin et commençaient tôt. La remarque a été notée, et elle a pesé dans la suite.

Car on n’a finalement pas interdit les voitures. La commune a aménagé un point de dépose à trois cents mètres, d’où des élèves plus âgés accompagnent les petits à pied. Ceux qui ne peuvent faire autrement continuent de venir jusqu’à la grille, moteur coupé. Au bout de six mois, le pic du matin a diminué d’un tiers environ. Il n’a pas disparu, et Lina le regrette ouvertement.

Depuis, quatre écoles des environs ont commandé les plans du boîtier. La classe les fournit gratuitement, avec un mode d’emploi rédigé par les élèves. Il commence par cette recommandation, soulignée deux fois : « Avant de vous fâcher, cherchez la pipe. »`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que montre cet article ?', options: ['Une agence a confié ses mesures à des élèves.', 'Un collège a obtenu l’interdiction des voitures.', 'Un projet scolaire a abouti à un changement concret.'], answer: 2, evidence: 'Au bout de six mois, le pic du matin a diminué d’un tiers environ', explain: 'Aus einem Physikprojekt wurde ein Absetzplatz und bessere Luft. Verboten sind Autos nicht, und die Agentur hat nur geholfen.' },
      { id: 'q2', kind: 'detail', prompt: 'Quel était l’objectif de départ du professeur ?', options: ['Sensibiliser les parents à la pollution', 'Rendre son enseignement plus concret', 'Préparer une rencontre avec le maire'], answer: 1, evidence: 'qui cherchait une façon de rendre ses cours moins abstraits', explain: 'Er wollte löten statt nur Theorie. Den Termin beim Bürgermeister verlangten die Jugendlichen, das hatte er nicht geplant.' },
      { id: 'q3', kind: 'detail', prompt: 'Pourquoi les premières mesures étaient-elles inutilisables ?', options: ['Une source de fumée se trouvait tout près de l’appareil.', 'La station officielle avait fourni de fausses valeurs.', 'Le boîtier avait été mal assemblé par les élèves.'], answer: 0, evidence: 'le concierge fumait sa pipe à moins d’un mètre du capteur', explain: 'Der Hauswart rauchte neben dem Sensor. Das Gerät selbst zeigte richtig an, nur eben den Pfeifenrauch.' },
      { id: 'q4', kind: 'opinion', prompt: 'Quel est, selon Maud Ferrier, l’intérêt des relevés des élèves ?', options: ['Ils permettent de calculer la moyenne de la ville.', 'Ils sont plus exacts que ceux des stations.', 'Ils renseignent sur un lieu et un moment précis.'], answer: 2, evidence: 'Eux savent ce qui se passe à hauteur d’enfant, à huit heures dix', explain: 'Die billigen Sensoren sind ungenau, zeigen aber am selben Ort über Monate einen Trend. Den Stadtdurchschnitt kennt die Agentur schon.' },
      { id: 'q5', kind: 'opinion', prompt: 'Comment Lina s’y est-elle prise devant les parents ?', options: ['Elle a laissé les faits parler sans faire de reproches.', 'Elle a demandé aux parents de venir à vélo.', 'Elle a reconnu que ses résultats étaient incertains.'], answer: 0, evidence: 'Elle n’a accusé personne', explain: 'Sie zeigte einen Streiktag mit vielen und einen Lauftag ohne Autos. Forderungen stellte sie nicht.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que signifie le conseil « cherchez la pipe » ?', options: ['Trouvez rapidement le responsable de la pollution.', 'Vérifiez vos données avant de tirer des conclusions.', 'Interdisez de fumer aux abords de l’école.'], answer: 1, evidence: 'Avant de vous fâcher, cherchez la pipe', explain: 'Die Pfeife steht für die Fehlerquelle, die man zuerst ausschliessen muss. Um Rauchverbote oder Schuldige geht es nicht.' },
    ],
    words: [
      { fr: 'le boîtier', de: 'das Gehäuse, das Kästchen' },
      { fr: 'la poussière', de: 'der Staub' },
      { fr: 'souder', de: 'löten' },
      { fr: 'le capteur', de: 'der Sensor' },
      { fr: 'l’écart (m.)', de: 'die Abweichung' },
      { fr: 'le relevé', de: 'die Messung, die Ablesung' },
      { fr: 'la courbe', de: 'die Kurve' },
      { fr: 'la grève', de: 'der Streik' },
      { fr: 'le pic', de: 'die Spitze, der Höchstwert' },
    ],
  },
  {
    id: 're-22',
    format: 'text',
    title: 'Pour une ville où l’on peut s’arrêter',
    theme: 'Ville',
    text: `Il existe un sujet dont aucun candidat ne parle, qui ne figure sur aucune affiche et auquel nous pensons pourtant tous, au moins une fois par jour, avec une intensité croissante. Je veux parler des toilettes publiques. Vous souriez ? C’est bien le problème.

Ma tante a soixante-seize ans, une excellente mémoire et de bonnes jambes. Depuis deux ans, elle ne va plus au marché du centre. Elle a mis longtemps à m’en donner la raison, à voix basse. Les toilettes de la place ont été fermées « provisoirement » pour travaux. Elle connaît désormais la ville comme un marin connaît la côte : ici, une bibliothèque, là, un grand magasin, au troisième étage, derrière la literie. Entre deux ports, elle ne s’aventure plus.

On aurait tort d’y voir une petite histoire de vieille dame. Demandez à une femme enceinte, à un père qui se promène avec une enfant de trois ans, à un chauffeur-livreur, à quelqu’un qui souffre d’une maladie des intestins. Tous dessinent leurs trajets autour de cette question, et tous croient être les seuls. La honte est très commode pour les finances publiques : ceux qui ont un besoin urgent n’organisent pas de manifestation.

La réponse que l’on entend partout tient en une phrase : « Il y a les cafés. » Admettons. Il faut donc commander une boisson pour avoir le droit d’aller aux toilettes, ce qui, chacun l’aura remarqué, ne règle le problème que pour une heure. Quant aux cafetiers, on leur demande de rendre gratuitement un service que la commune a supprimé. J’en connais une qui a fini par accrocher une affichette : « Nos toilettes sont réservées à la clientèle. Nous en sommes désolés, la mairie aussi, sans doute. »

Je n’ignore pas les objections. Ces lieux coûtent cher, ils sont parfois dégradés, et leur nettoyage est un travail pénible que l’on paie mal. Tout cela est vrai. Mais on pourrait en dire autant des parcs, des arrêts de bus et des écoles, et personne n’en conclut qu’il faudrait les fermer. Une ville qui dépense une petite fortune en décorations de Noël devrait pouvoir s’offrir un robinet et une porte qui ferme.

Des solutions existent, d’ailleurs, et elles n’ont rien de révolutionnaire. Certaines communes allemandes versent une modeste somme mensuelle aux restaurants qui ouvrent leurs toilettes à tous, sans obligation d’achat, et qui le signalent par un autocollant. C’est moins coûteux que de construire, et cela profite aux commerces : on entre par nécessité, on ressort parfois avec un croissant. Encore faut-il que la commune complète ce réseau là où il n’y a pas de restaurant, et pendant les heures où ils sont fermés.

On juge souvent une ville à ses musées, à ses tours, à la rapidité de ses trains. J’ai fini par adopter un critère plus modeste. Une ville accueillante est une ville où l’on peut rester longtemps, à tout âge, sans calculer. Les bancs, l’ombre, l’eau potable et, oui, les toilettes en disent plus long sur le respect des habitants que n’importe quelle statue.

Les travaux de la place du marché devraient s’achever au printemps, paraît-il. Ma tante n’y croit pas trop. Elle a cependant ressorti son panier.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que réclame l’auteure ?', options: ['Des loisirs mieux adaptés aux personnes âgées', 'Des cafés moins chers dans le centre des villes', 'Des équipements qui permettent à tous de vivre la ville'], answer: 2, evidence: 'Une ville accueillante est une ville où l’on peut rester longtemps, à tout âge, sans calculer', explain: 'Öffentliche Toiletten stehen für eine Stadt, in der sich alle aufhalten können. Die Tante ist nur ein Beispiel, es geht um jedes Alter.' },
      { id: 'q2', kind: 'detail', prompt: 'Pourquoi sa tante ne va-t-elle plus au marché ?', options: ['Elle ne se souvient plus du chemin.', 'Elle n’y trouve plus de toilettes ouvertes.', 'Elle a du mal à marcher aussi longtemps.'], answer: 1, evidence: 'Les toilettes de la place ont été fermées « provisoirement » pour travaux', explain: 'Gedächtnis und Beine sind ausdrücklich gut. Die Anführungszeichen zeigen, dass das «Provisorium» schon zwei Jahre dauert.' },
      { id: 'q3', kind: 'opinion', prompt: 'Selon elle, pourquoi ce problème reste-t-il ignoré ?', options: ['Les personnes concernées sont gênées d’en parler.', 'Les personnes concernées sont trop peu nombreuses.', 'Les personnes concernées ne votent presque jamais.'], answer: 0, evidence: 'La honte est très commode pour les finances publiques', explain: 'Aus Scham protestiert niemand, und jeder glaubt, der Einzige zu sein. In Wirklichkeit sind es sehr viele.' },
      { id: 'q4', kind: 'opinion', prompt: 'Que pense-t-elle de la réponse « Il y a les cafés » ?', options: ['Elle convient aux habitants les plus jeunes.', 'Elle serait suffisante si les prix baissaient.', 'Elle fait porter la responsabilité à d’autres.'], answer: 2, evidence: 'on leur demande de rendre gratuitement un service que la commune a supprimé', explain: 'Die Wirte sollen gratis tun, was die Gemeinde gestrichen hat. Dazu ist das Getränk ironisch gesehen keine Lösung für lange.' },
      { id: 'q5', kind: 'opinion', prompt: 'Comment réfute-t-elle l’argument du coût ?', options: ['D’autres services coûteux ne sont pas remis en cause.', 'Les décorations de Noël rapportent de l’argent.', 'Le nettoyage pourrait être assuré par des bénévoles.'], answer: 0, evidence: 'on pourrait en dire autant des parcs, des arrêts de bus et des écoles', explain: 'Auch Parks und Schulen kosten, trotzdem schliesst man sie nicht. Die Weihnachtsdekoration nennt sie als Beispiel für unnötige Ausgaben.' },
      { id: 'q6', kind: 'detail', prompt: 'Quel est l’avantage du système allemand, selon elle ?', options: ['Il rend inutile toute installation publique.', 'Il est économique et amène des clients aux restaurants.', 'Il oblige les passants à acheter quelque chose.'], answer: 1, evidence: 'on entre par nécessité, on ressort parfois avec un croissant', explain: 'Es kostet weniger als ein Neubau und bringt Kundschaft, ohne Kaufzwang. Ergänzende Anlagen braucht es aber trotzdem.' },
    ],
    words: [
      { fr: 'croissant, croissante', de: 'zunehmend' },
      { fr: 'provisoirement', de: 'vorübergehend' },
      { fr: 'la literie', de: 'die Bettwaren' },
      { fr: 's’aventurer', de: 'sich vorwagen' },
      { fr: 'enceinte', de: 'schwanger' },
      { fr: 'commode', de: 'bequem, praktisch' },
      { fr: 'dégradé, dégradée', de: 'beschädigt' },
      { fr: 'le robinet', de: 'der Wasserhahn' },
      { fr: 'l’autocollant (m.)', de: 'der Kleber' },
      { fr: 'l’eau potable (f.)', de: 'das Trinkwasser' },
    ],
  },
  {
    id: 'op-11',
    format: 'opinions',
    title: 'Le docteur est sur l’écran',
    theme: 'Santé',
    topic: 'La consultation à distance peut-elle remplacer le médecin de famille ?',
    people: [
      {
        name: 'Noémie',
        text: `J’habite une vallée où le dernier médecin a pris sa retraite il y a quatre ans. Le suivant est à cinquante minutes, quand la route n’est pas fermée par la neige. Alors, quand on me demande si l’écran remplace un vrai docteur, je réponds que chez nous, il ne remplace personne : il n’y avait plus rien. Le mois dernier, mon fils avait une éruption sur le bras. En dix minutes, une dermatologue de Lyon nous avait rassurés. J’entends les gens des villes parler de contact humain, et je les trouve charmants. Ils ont trois cabinets dans leur rue. Qu’ils viennent donc passer un hiver ici, nous en reparlerons.`,
      },
      {
        name: 'Docteur Vallier',
        text: `Je pratique la médecine générale depuis trente et un ans, et je propose des consultations vidéo le mercredi. Pour renouveler une ordonnance ou discuter de résultats, c’est parfait, et cela libère ma salle d’attente. Mais permettez-moi de vous dire ce qu’un écran ne montre pas. Il ne montre pas que le patient a mis dix minutes à monter mon escalier. Il ne sent pas l’alcool. Il ne voit pas la main posée sur la poignée de la porte, au moment où l’on se retourne pour dire : « Au fait, docteur… » Or, c’est là que commence la vraie consultation. J’utilise donc cet outil, à condition de connaître déjà la personne.`,
      },
      {
        name: 'Abdel',
        text: `J’ai longtemps cru que ce n’était pas pour moi. Je parle bien français, mais dès qu’il s’agit de santé, les mots m’échappent, et l’image se fige toujours au mauvais moment. Un jour, j’ai répondu oui à une question que je n’avais pas comprise, simplement parce que le son avait coupé et que je n’osais pas faire répéter. On m’a prescrit un médicament auquel je suis allergique. Le pharmacien, heureusement, me connaît depuis dix ans. Je ne suis pas contre le progrès. Mais que l’on n’oublie pas ceux qui ont un vieux téléphone, une mauvaise connexion ou un accent. Pour nous, la distance est double.`,
      },
      {
        name: 'Laetitia',
        text: `Je vais vous choquer : je préfère l’écran, même avec un cabinet au coin de ma rue. Pendant des années, j’ai évité les médecins, car je suis très ronde et l’on me parlait de mon poids avant même que je me sois assise. J’aurais pu venir avec une flèche dans l’épaule. Chez moi, dans mon fauteuil, avec mon chat sur les genoux, j’ai enfin osé raconter mes crises d’angoisse à une psychiatre. Je crois que je n’aurais jamais franchi sa porte. Il y a des choses que l’on dit mieux de loin. Ce n’est pas froid, c’est protégé. J’ai fini par la rencontrer en vrai, un an plus tard, sans trembler.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne accepte cet outil seulement avec des patients qu’elle a déjà rencontrés.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 1, evidence: 'à condition de connaître déjà la personne', explain: 'Der Arzt macht Videosprechstunden, aber nur mit Leuten, die er kennt. Bei Laetitia war es umgekehrt: zuerst der Bildschirm, dann das Treffen.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne reproche à certains de parler sans connaître sa situation.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 0, evidence: 'Qu’ils viennent donc passer un hiver ici', explain: 'Noémie findet die Stadtleute mit drei Praxen in der Strasse ahnungslos. «Charmants» ist ironisch gemeint.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne se sent plus libre de parler à distance.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 3, evidence: 'Il y a des choses que l’on dit mieux de loin', explain: 'Von zu Hause aus konnte Laetitia über ihre Angst sprechen. Abdel erlebt das Gegenteil: Am Bildschirm fehlen ihm die Worte.' },
      { id: 'q4', kind: 'detail', prompt: 'Cette personne a couru un risque à cause d’un problème de communication.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 2, evidence: 'On m’a prescrit un médicament auquel je suis allergique', explain: 'Der Ton fiel aus, Abdel sagte einfach Ja und bekam das falsche Medikament. Der Apotheker hat es bemerkt.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne pense que les moments les plus importants échappent à la caméra.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 1, evidence: 'c’est là que commence la vraie consultation', explain: 'Der Satz an der Türklinke, das mühsame Treppensteigen: Das sieht man nur in der Praxis. Abdel spricht von Technik und Sprache, nicht davon.' },
      { id: 'q6', kind: 'opinion', prompt: 'Cette personne s’est sentie jugée lors de consultations classiques.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 3, evidence: 'l’on me parlait de mon poids avant même que je me sois assise', explain: 'Laetitia mied Praxen, weil man sofort über ihr Gewicht sprach. Abdel schämt sich nachzufragen, wurde aber nicht verurteilt.' },
      { id: 'q7', kind: 'opinion', prompt: 'Cette personne s’inquiète pour ceux qui sont mal équipés.', options: ['Noémie', 'Docteur Vallier', 'Abdel', 'Laetitia'], answer: 2, evidence: 'que l’on n’oublie pas ceux qui ont un vieux téléphone, une mauvaise connexion ou un accent', explain: 'Abdel denkt an Leute mit altem Handy oder schlechtem Netz. Noémie lebt abgelegen, bei ihr klappt die Verbindung aber.' },
    ],
    words: [
      { fr: 'l’éruption (f.)', de: 'der Ausschlag' },
      { fr: 'le cabinet', de: 'die Praxis' },
      { fr: 'l’ordonnance (f.)', de: 'das Rezept (vom Arzt)' },
      { fr: 'renouveler', de: 'erneuern' },
      { fr: 'la poignée', de: 'der Griff, die Klinke' },
      { fr: 'se figer', de: 'einfrieren, erstarren' },
      { fr: 'prescrire', de: 'verschreiben' },
      { fr: 'franchir', de: 'überschreiten' },
      { fr: 'l’angoisse (f.)', de: 'die Angst, die Beklemmung' },
    ],
  },
  {
    id: 'op-12',
    format: 'opinions',
    title: 'Lire ou écouter',
    theme: 'Culture',
    topic: 'Faut-il regarder les films étrangers en version originale ?',
    people: [
      {
        name: 'Jeanne',
        text: `Au ciné-club de Tournai, que j’anime depuis vingt ans, nous n’avons jamais projeté un film doublé, et tant que je tiendrai la clé, cela ne changera pas. Une voix, c’est la moitié d’un acteur. Que diriez-vous si l’on remplaçait son visage par celui d’un autre, sous prétexte que l’on y est plus habitué ? J’ai vu un même comédien français prêter sa voix à trois vedettes américaines ; à la longue, on a l’impression qu’elles sont cousines. Oui, lire demande un effort, au début. Au bout d’un quart d’heure, on n’y pense plus. Ceux qui prétendent le contraire n’ont en général pas dépassé les dix premières minutes.`,
      },
      {
        name: 'Sylvain',
        text: `Je double des films, et je suis habitué à ce que l’on me présente comme un voleur de voix. Venez donc me voir travailler ! Il faut traduire, respecter le mouvement des lèvres, jouer la colère à neuf heures du matin, debout, dans une cabine sans fenêtre. Un bon doublage est une interprétation, comme au théâtre lorsqu’une pièce de Shakespeare est jouée en français, et nul ne crie au scandale. Je reconnais que l’on produit aussi des horreurs, faites en deux jours pour des séries que l’on consomme en repassant. C’est contre ces conditions qu’il faut protester, et non contre le principe.`,
      },
      {
        name: 'Mei',
        text: `Le français est ma troisième langue, et je l’ai appris devant la télévision. Pas grâce aux films français, trop rapides pour moi, mais grâce aux séries que je connaissais déjà par cœur en chinois, et que j’ai regardées ensuite doublées en français. Je savais ce que les personnages allaient dire, il ne me restait plus qu’à écouter comment. Mes professeurs levaient les yeux au ciel. Ils voulaient du cinéma d’auteur ! Je recommande cette méthode à tous ceux qui débutent. Plus tard, bien sûr, j’ai voulu entendre les vraies voix. Mais on ne reproche pas à un enfant d’avoir eu des petites roues à son vélo.`,
      },
      {
        name: 'Grégoire',
        text: `Mon père est devenu presque aveugle à soixante ans, et ma fille de six ans ne lit pas encore assez vite. Chez nous, le débat est donc réglé : sans doublage, plus de cinéma en famille. Je suis surpris que l’on oublie toujours ces spectateurs-là quand on discute de la pureté des œuvres. Pour ma part, seul, le soir, je choisis la langue d’origine, et j’y prends un immense plaisir. Je ne vois là aucune contradiction. Ce qui m’agace, ce sont les salles de ma ville, qui décident à ma place : tout en français le samedi, tout en version originale le mardi à vingt-deux heures. Que l’on propose les deux, à des heures raisonnables.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne critique les mauvaises conditions de production plutôt que le procédé lui-même.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 1, evidence: 'C’est contre ces conditions qu’il faut protester, et non contre le principe', explain: 'Sylvain gibt zu, dass es schlechte, zu schnell gemachte Synchronisationen gibt. Jeanne lehnt dagegen das Prinzip ab.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne rappelle que certains publics ne peuvent pas lire les sous-titres.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 3, evidence: 'Mon père est devenu presque aveugle à soixante ans', explain: 'Der fast blinde Vater und die kleine Tochter können keine Untertitel lesen. Mei spricht vom Lernen, nicht vom Lesenkönnen.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne estime qu’on s’habitue vite à l’effort demandé.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 0, evidence: 'Au bout d’un quart d’heure, on n’y pense plus', explain: 'Für Jeanne vergisst man das Lesen nach fünfzehn Minuten. Grégoire geniesst die Originalfassung auch, spricht aber nicht von Gewöhnung.' },
      { id: 'q4', kind: 'opinion', prompt: 'Cette personne considère les films doublés comme une étape utile.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 2, evidence: 'on ne reproche pas à un enfant d’avoir eu des petites roues à son vélo', explain: 'Die Stützräder sind das Bild für die synchronisierten Serien am Anfang. Später wollte Mei die echten Stimmen hören.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne voudrait que les spectateurs aient réellement le choix.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 3, evidence: 'Que l’on propose les deux, à des heures raisonnables', explain: 'Grégoire ärgert sich über Kinos, die für ihn entscheiden. Jeanne zeigt in ihrem Klub nur Originalfassungen, da gibt es keine Wahl.' },
      { id: 'q6', kind: 'opinion', prompt: 'Cette personne compare ce travail à celui d’un acteur de théâtre.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 1, evidence: 'Un bon doublage est une interprétation, comme au théâtre', explain: 'Sylvain verweist auf Shakespeare in französischer Übersetzung. Jeanne spricht auch von Schauspielern, sieht in der fremden Stimme aber einen Verlust.' },
      { id: 'q7', kind: 'detail', prompt: 'Cette personne a profité d’histoires qu’elle connaissait déjà.', options: ['Jeanne', 'Sylvain', 'Mei', 'Grégoire'], answer: 2, evidence: 'Je savais ce que les personnages allaient dire, il ne me restait plus qu’à écouter comment', explain: 'Mei schaute Serien, die sie auf Chinesisch auswendig kannte, noch einmal auf Französisch. So konnte sie sich auf die Sprache konzentrieren.' },
    ],
    words: [
      { fr: 'doubler', de: 'synchronisieren' },
      { fr: 'sous prétexte que', de: 'unter dem Vorwand, dass' },
      { fr: 'la vedette', de: 'der Star' },
      { fr: 'à la longue', de: 'auf die Dauer' },
      { fr: 'la lèvre', de: 'die Lippe' },
      { fr: 'le doublage', de: 'die Synchronisation' },
      { fr: 'repasser', de: 'bügeln' },
      { fr: 'lever les yeux au ciel', de: 'die Augen verdrehen' },
      { fr: 'aveugle', de: 'blind' },
    ],
  },
  {
    id: 'op-13',
    format: 'opinions',
    title: 'Une clé sous le paillasson',
    theme: 'Voyages',
    topic: 'Faut-il limiter la location de logements aux touristes ?',
    people: [
      {
        name: 'Paola',
        text: `Dans mon immeuble, à Bruxelles, il y a douze appartements. Sept sont loués à la nuit. Je ne connais plus mes voisins, je connais leurs valises : elles roulent sur le carrelage à cinq heures du matin. Personne n’est désagréable, d’ailleurs, on me salue en six langues. Mais à qui demander du sel ? Qui s’apercevrait que je ne suis pas sortie depuis trois jours ? L’école du coin a perdu une classe, et le cordonnier est devenu un magasin de gaufres. Je ne demande pas que l’on ferme la ville aux visiteurs. Je voudrais simplement que l’on fixe un maximum par immeuble, avant que je sois la dernière à y habiter.`,
      },
      {
        name: 'Bertrand',
        text: `Je loue la chambre de ma fille depuis qu’elle étudie à l’étranger, une centaine de nuits par an. Sans cet argent, je ne pourrais plus payer les charges de ma maison, à Annecy, et c’est moi qui devrais partir. Je prépare le petit déjeuner, je donne mes adresses, j’ai même été invité à un mariage au Danemark. Et voilà qu’on me met dans le même sac que des sociétés qui possèdent quarante appartements et n’y ont jamais mis les pieds ! Que l’on s’attaque à ces professionnels, je serai le premier à applaudir. Mais une loi qui ne fait pas la différence entre un hôte et une usine à lits serait une loi paresseuse.`,
      },
      {
        name: 'Clément',
        text: `Je tiens un petit hôtel de quinze chambres. Extincteurs, contrôles d’hygiène, taxes, personnel de nuit : ma liste d’obligations remplit deux classeurs. L’appartement d’en face, lui, accueille autant de clients que ma plus grande chambre, sans rien de tout cela. Je n’ai pas peur de la concurrence, elle m’a même obligé à changer mes horribles rideaux. Je demande que nous jouions au même jeu, avec les mêmes règles. Plafonner le nombre de nuits ne m’intéresse guère, on trouvera toujours une astuce pour contourner la limite. Commencez par exiger les mêmes normes de sécurité, et vous verrez que beaucoup d’annonces disparaîtront toutes seules.`,
      },
      {
        name: 'Ingrid',
        text: `Avec trois enfants et un budget serré, l’hôtel, pour nous, c’est deux chambres et cinq petits déjeuners hors de prix. Grâce aux appartements, nous avons découvert Prague, Porto et Marseille. Alors, limiter, d’accord, mais sachez qui restera à la maison : pas les plus riches. Cela dit, à Porto, une vieille dame nous a crié quelque chose de sa fenêtre. Je me suis fait traduire : notre logement avait été celui de sa sœur. J’y pense encore. Depuis, je choisis des quartiers moins courus, ou des gens qui louent leur propre maison pendant leurs vacances. Je ne sais pas si cela suffit, mais je ne peux plus faire comme si je ne savais pas.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne souhaite que l’on distingue les particuliers des entreprises.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 1, evidence: 'une loi qui ne fait pas la différence entre un hôte et une usine à lits serait une loi paresseuse', explain: 'Bertrand vermietet ein Zimmer im eigenen Haus und will nicht wie eine Firma mit vierzig Wohnungen behandelt werden. Clément verlangt gleiche Regeln für alle.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne souffre surtout de la perte des liens de voisinage.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 0, evidence: 'Je ne connais plus mes voisins, je connais leurs valises', explain: 'Paola vermisst Nachbarn, die merken, wenn etwas nicht stimmt. Die Gäste selbst findet sie durchaus freundlich.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne juge inefficace de limiter le nombre de nuits.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 2, evidence: 'on trouvera toujours une astuce pour contourner la limite', explain: 'Clément glaubt, dass man die Grenze umgeht, und verlangt stattdessen gleiche Sicherheitsregeln. Paola wünscht sich gerade eine Obergrenze pro Haus.' },
      { id: 'q4', kind: 'opinion', prompt: 'Cette personne craint que la mesure ne touche les familles modestes.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 3, evidence: 'sachez qui restera à la maison : pas les plus riches', explain: 'Für Ingrid mit drei Kindern ist das Hotel zu teuer. Bertrand hat auch Geldsorgen, aber als Vermieter.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne admet que la concurrence l’a poussée à s’améliorer.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 2, evidence: 'elle m’a même obligé à changer mes horribles rideaux', explain: 'Clément nimmt es mit Humor: Dank der Konkurrenz hat er neue Vorhänge. Er will sie nicht verbieten, sondern gleich behandeln.' },
      { id: 'q6', kind: 'opinion', prompt: 'Cette personne a modifié ses habitudes après une rencontre marquante.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 3, evidence: 'Depuis, je choisis des quartiers moins courus', explain: 'Der Ruf der alten Frau in Porto hat Ingrid nachdenklich gemacht. Seither wählt sie ihre Unterkunft bewusster.' },
      { id: 'q7', kind: 'detail', prompt: 'Cette personne dépend de cette activité pour conserver son logement.', options: ['Paola', 'Bertrand', 'Clément', 'Ingrid'], answer: 1, evidence: 'Sans cet argent, je ne pourrais plus payer les charges de ma maison', explain: 'Ohne die Einnahmen müsste Bertrand selbst wegziehen. Paola fürchtet, die Letzte im Haus zu sein, hat aber keine Geldprobleme.' },
    ],
    words: [
      { fr: 'la valise', de: 'der Koffer' },
      { fr: 'le cordonnier', de: 'der Schuhmacher' },
      { fr: 'les charges (f. pl.)', de: 'die Nebenkosten' },
      { fr: 'mettre dans le même sac', de: 'in einen Topf werfen' },
      { fr: 'l’extincteur (m.)', de: 'der Feuerlöscher' },
      { fr: 'plafonner', de: 'nach oben begrenzen' },
      { fr: 'l’astuce (f.)', de: 'der Trick' },
      { fr: 'contourner', de: 'umgehen' },
      { fr: 'couru, courue', de: 'beliebt, gefragt' },
    ],
  },
  {
    id: 'op-14',
    format: 'opinions',
    title: 'Le ciel en feu',
    theme: 'Vivre ensemble',
    topic: 'Faut-il interdire les feux d’artifice ?',
    people: [
      {
        name: 'Marguerite',
        text: `Ma chienne Praline a neuf ans, et elle passe la nuit de la fête nationale dans la baignoire, à trembler. L’année dernière, elle s’est enfuie, et nous l’avons retrouvée le lendemain, à six kilomètres. La vétérinaire m’a confirmé que son cabinet était plein. Je ne veux pas gâcher la joie des enfants, j’ai moi aussi écarquillé les yeux sous ces lumières. Mais la joie est-elle vraiment dans le bruit ? Ma commune a essayé des fusées presque silencieuses. C’était tout aussi beau, et l’on entendait les gens dire « oh ! ». Pour ma part, j’interdirais les explosions, pas les couleurs.`,
      },
      {
        name: 'Yohan',
        text: `Je suis artificier, comme l’était mon père. Un spectacle de vingt minutes, ce sont trois mois de préparation, des autorisations, des pompiers et une équipe formée. Les accidents dont on parle dans les journaux, ce n’est pas nous. Ce sont des fusées achetées au supermarché et allumées par un monsieur qui a bu quatre bières. Que l’on interdise la vente aux particuliers, j’y suis favorable depuis longtemps, quitte à me fâcher avec quelques cousins. Mais si l’on supprime aussi les spectacles professionnels, on fera disparaître un métier et un art, et l’on aura puni les seuls qui respectaient les règles.`,
      },
      {
        name: 'Assia',
        text: `On pense toujours aux chiens, et c’est normal. Permettez-moi de parler de mon père. Il a fui une guerre il y a vingt-cinq ans. Le premier août, il ferme les volets, il monte le son de la télévision, et il prétend qu’il a mal à la tête. Il n’a jamais voulu nous gâcher la fête, et il a fallu que je devienne adulte pour comprendre. Je ne réclame pas une interdiction, il serait le premier à s’y opposer. Je demande que l’on annonce l’heure exacte et que l’on s’y tienne. Ce qui le terrifie, ce n’est pas le feu d’artifice de vingt-deux heures. C’est la fusée isolée, à deux heures du matin.`,
      },
      {
        name: 'Lionel',
        text: `Conseiller communal chargé des finances, je suis payé pour poser des questions désagréables. Notre feu d’artifice coûte vingt-huit mille francs. Il dure dix-huit minutes. Je vous laisse faire la division. L’année où il a été annulé à cause de la sécheresse, nous avons improvisé un grand bal avec un repas offert à tous. Les gens sont restés jusqu’à trois heures du matin, et des voisins qui ne s’étaient jamais parlé ont dansé ensemble. Je n’ai rien contre la tradition, mais devant un feu d’artifice, on regarde le ciel, chacun de son côté. Autour d’une table, on se regarde. À budget égal, mon choix est fait.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne accuse les amateurs d’être responsables des dangers.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 1, evidence: 'Ce sont des fusées achetées au supermarché et allumées par un monsieur qui a bu quatre bières', explain: 'Yohan trennt klar zwischen Profis und Privaten. Auch Assia stört die einzelne Rakete, aber wegen der Angst, nicht wegen Unfällen.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne pense qu’une autre forme de fête rapprocherait davantage les gens.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 3, evidence: 'Autour d’une table, on se regarde', explain: 'Beim Ball tanzten Nachbarn, die sich nicht kannten. Lionel würde das Geld lieber dafür ausgeben.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne demande avant tout que les horaires soient respectés.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 2, evidence: 'que l’on annonce l’heure exacte et que l’on s’y tienne', explain: 'Das Unerwartete macht Assias Vater Angst, nicht das angekündigte Feuerwerk. Ein Verbot verlangt sie ausdrücklich nicht.' },
      { id: 'q4', kind: 'opinion', prompt: 'Cette personne propose de garder la beauté du spectacle en supprimant le bruit.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 0, evidence: 'j’interdirais les explosions, pas les couleurs', explain: 'Marguerite hat fast lautlose Raketen erlebt und fand sie ebenso schön. Lionel würde das Feuerwerk ganz ersetzen.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne redoute la disparition d’un savoir-faire.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 1, evidence: 'on fera disparaître un métier et un art', explain: 'Yohan führt den Beruf seines Vaters weiter. Die anderen drei sprechen nicht über das Handwerk.' },
      { id: 'q6', kind: 'detail', prompt: 'Cette personne a compris tardivement la souffrance d’un proche.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 2, evidence: 'il a fallu que je devienne adulte pour comprendre', explain: 'Assias Vater schob Kopfschmerzen vor, um niemandem das Fest zu verderben. Erst als Erwachsene begriff sie den wahren Grund.' },
      { id: 'q7', kind: 'opinion', prompt: 'Cette personne juge la dépense trop élevée par rapport à la durée.', options: ['Marguerite', 'Yohan', 'Assia', 'Lionel'], answer: 3, evidence: 'Je vous laisse faire la division', explain: '28 000 Franken für achtzehn Minuten: Lionel lässt die Leute selber rechnen. Yohan nennt auch Zahlen, um den Aufwand zu rechtfertigen.' },
    ],
    words: [
      { fr: 'la baignoire', de: 'die Badewanne' },
      { fr: 's’enfuir', de: 'weglaufen' },
      { fr: 'écarquiller les yeux', de: 'die Augen aufreissen' },
      { fr: 'la fusée', de: 'die Rakete' },
      { fr: 'l’artificier (m.)', de: 'der Feuerwerker' },
      { fr: 'le particulier', de: 'die Privatperson' },
      { fr: 'quitte à', de: 'auch auf die Gefahr hin, dass' },
      { fr: 's’y tenir', de: 'sich daran halten' },
      { fr: 'la sécheresse', de: 'die Trockenheit' },
    ],
  },
]
