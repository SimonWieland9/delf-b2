import type { SpeakingPrompt, WritingPrompt } from '../lib/types'

/** Schreib- und Sprechaufgaben der Probeprüfungen 4 bis 6, selbst verfasst. Personen, Firmen und kleine Orte sind erfunden. */

export const writingTraining: WritingPrompt[] = [
  { id: 'wr-12', type: 'lettre formelle', title: 'Des caméras dans la salle de pause', task: 'Après plusieurs vols, la direction de votre entreprise veut installer des caméras dans la salle de pause et dans les couloirs. Au nom de vos collègues, vous écrivez au directeur. Vous dites que vous comprenez le problème, vous expliquez pourquoi cette mesure vous inquiète et vous proposez d’autres solutions. (250 mots minimum)', ideas: ['confiance et ambiance', 'respect de la vie privée', 'casiers qui ferment à clé', 'discussion avec le personnel'], mock: 4 },
  { id: 'wr-13', type: 'article', title: 'Partir seul, revenir changé ?', task: 'Le magazine francophone « Escales » consacre un numéro aux nouvelles façons de voyager et invite ses lecteurs à lui envoyer un article. Thème : « Faut-il voyager seul au moins une fois dans sa vie ? » Vous écrivez un article dans lequel vous présentez les avantages et les difficultés d’une telle expérience. Vous défendez votre point de vue à l’aide d’exemples. (250 mots minimum)', ideas: ['liberté et rencontres', 'sécurité et solitude', 'mieux se connaître', 'conseils pour un premier départ'], mock: 5 },
  { id: 'wr-14', type: 'contribution', title: 'Une heure de sport au travail', task: 'Un journal en ligne pose cette semaine la question suivante à ses lecteurs : « Les entreprises devraient-elles offrir à leurs employés une heure de sport par semaine, sur leur temps de travail ? » Vous participez au débat sur le forum du journal. Vous exprimez clairement votre opinion, vous la justifiez à l’aide d’exemples et vous répondez à une objection possible. (250 mots minimum)', ideas: ['santé et absences', 'esprit d’équipe', 'coût pour l’entreprise', 'liberté de ne pas participer'], mock: 6 },
]

export const speakingTraining: SpeakingPrompt[] = [
  {
    id: 'sp-15',
    mock: 4,
    title: 'Où es-tu ? Ton téléphone me l’a déjà dit',
    text: `À seize heures douze, Karine sait que son fils a quitté le collège. À seize heures vingt, qu’il est à la boulangerie. À seize heures trente, qu’il y est encore. Comme des milliers de parents, cette mère de famille suit les déplacements de Théo, treize ans, grâce à une application installée sur son téléphone. « Je ne l’espionne pas, je me rassure », précise-t-elle.

Les fabricants de ces outils parlent de sécurité et de tranquillité. Il est vrai qu’un enfant perdu est vite retrouvé, et que certains parents accordent plus facilement des sorties à ceux qu’ils peuvent localiser.

Théo, lui, a trouvé la solution : il lui arrive de prêter son téléphone à un camarade qui rentre directement à la maison. La psychologue Anne Rivière n’en est pas surprise. « Grandir, c’est aussi avoir de petits secrets et rentrer dix minutes en retard. Un enfant que l’on surveille sans cesse apprend surtout à contourner la surveillance. » Elle conseille d’ailleurs aux parents de se poser une question simple : accepteraient-ils que leur enfant suive aussi leurs propres déplacements ?`,
    debate: [
      'À treize ans, vos parents savaient-ils toujours où vous étiez ?',
      'Et vous, partagez-vous votre position avec quelqu’un ? Pour quelles raisons ?',
      'Karine dit qu’elle n’espionne pas son fils. Êtes-vous d’accord avec elle ?',
      'Si cette application permet de retrouver un seul enfant en danger, ne se justifie-t-elle pas ?',
      'À partir de quel âge faudrait-il arrêter ce genre de contrôle ?',
      'Vous parlez de confiance. Mais Théo a menti à sa mère : ne mérite-t-il pas d’être surveillé ?',
      'Nos téléphones transmettent déjà notre position à des entreprises. Pourquoi serait-ce plus grave quand il s’agit des parents ?',
    ],
    pro: [
      'une aide précieuse en cas d’urgence',
      'des parents rassurés, donc plus de sorties autorisées',
      'un accord possible entre parents et enfant',
    ],
    contra: [
      'une atteinte à la vie privée de l’adolescent',
      'un faux sentiment de sécurité, car le téléphone n’est pas l’enfant',
      'un manque de confiance qui pousse à mentir',
      'un enfant qui n’apprend pas à se débrouiller seul',
    ],
    plan: [
      'Accroche : une mère qui suit son fils jusqu’à la boulangerie',
      'Problématique : surveiller un adolescent, est-ce le protéger ou l’empêcher de grandir ?',
      'Partie 1 : une inquiétude compréhensible et un outil parfois utile. Exemple : un enfant perdu lors d’une excursion',
      'Partie 2 : une surveillance permanente qui détruit la confiance. Exemple : le téléphone prêté par Théo',
      'Conclusion : l’utiliser rarement, avec l’accord de l’enfant et pour des situations précises',
      'Ouverture : accepterions-nous d’être suivis de la même façon par nos proches ?',
    ],
  },
  {
    id: 'sp-16',
    mock: 4,
    title: 'Ici, on ne sert pas les moins de dix ans',
    text: `La carte annonce un menu à prix fixe, des bougies et, en bas de la page, une phrase qui fait du bruit : « Pour la tranquillité de tous, nous n’accueillons pas les enfants de moins de dix ans. » Depuis que Sandro Bellini a pris cette décision dans son restaurant de Neuchâtel, il reçoit autant de félicitations que d’insultes.

« Mes clients paient une baby-sitter pour dîner au calme, et ils se retrouvent à côté des enfants des autres », explique-t-il. Son restaurant affiche complet le week-end, et plusieurs hôtels de la région songent à l’imiter.

Mélanie Roux, mère de jumeaux de quatre ans, a découvert la règle devant la porte. « On m’a regardée comme si j’arrivais avec deux chiens mouillés. Comment voulez-vous que les enfants apprennent à se tenir à table s’ils n’ont jamais le droit de s’y asseoir ? » Une association de familles va plus loin et parle de discrimination. Une société qui ne supporte plus le bruit des enfants, demande-t-elle, est-elle vraiment en bonne santé ?`,
    debate: [
      'Aimez-vous aller au restaurant ? Le bruit vous y dérange-t-il ?',
      'Qu’est-ce qui rend un repas agréable, selon vous ?',
      'Comprenez-vous la décision de Sandro Bellini ?',
      'Un patron n’a-t-il pas le droit de choisir sa clientèle ?',
      'Imaginez la même phrase à propos des personnes âgées. Qu’est-ce qui changerait ?',
      'Est-ce vraiment la faute des enfants, ou plutôt celle de parents qui ne disent rien ?',
      'Vous proposez un compromis. Mais qui le ferait respecter un samedi soir, dans une salle pleine ?',
    ],
    pro: [
      'le droit de passer une soirée au calme',
      'la liberté du commerçant de fixer ses règles',
      'd’autres restaurants existent pour les familles',
    ],
    contra: [
      'une forme d’exclusion des familles',
      'les enfants apprennent à se tenir en public',
      'le bruit vient aussi des adultes',
      'un premier pas vers d’autres interdictions',
    ],
    plan: [
      'Accroche : la phrase écrite en bas de la carte',
      'Problématique : peut-on exclure les enfants au nom de la tranquillité ?',
      'Partie 1 : un besoin de calme légitime. Exemple : les parents qui paient une baby-sitter',
      'Partie 2 : une règle injuste qui divise la société. Exemple : Mélanie, renvoyée à la porte',
      'Conclusion : préférer des horaires ou des espaces séparés à une interdiction',
      'Ouverture : quelle place donnons-nous aux enfants dans nos villes ?',
    ],
  },
  {
    id: 'sp-17',
    mock: 5,
    title: 'Le chat assigné à résidence',
    text: `Trois mois par an, de mai à juillet, les chats d’une petite commune d’Allemagne ne doivent plus mettre une patte dehors. La raison pèse à peine quarante grammes : un oiseau rare qui fait son nid par terre et dont il ne reste que quelques couples dans la région. Une commune belge envisage aujourd’hui de suivre cet exemple.

« Un chat est un chasseur, même quand il a le ventre plein », rappelle le biologiste Damien Collard. À ses yeux, trois mois de patience ne sont pas un drame comparés à la disparition d’une espèce.

Denise, qui vit avec trois chats, n’est pas du tout de cet avis. « Le mien miaule devant la porte dès cinq heures du matin. Qui viendra lui expliquer la biodiversité ? » Elle fait remarquer que les pesticides et les tondeuses détruisent bien plus de nids, et que l’on s’en prend au chat parce qu’il ne vote pas. D’autres habitants cherchent un compromis : une laisse, une clochette ou un grand enclos dans le jardin.`,
    debate: [
      'Avez-vous un animal, ou aimeriez-vous en avoir un ?',
      'Selon vous, un chat peut-il être heureux dans un appartement ?',
      'Denise dit que l’on s’en prend au chat parce qu’il ne vote pas. Que veut-elle dire ?',
      'Trois mois seulement, pour sauver une espèce. N’est-ce pas un effort raisonnable ?',
      'Comment contrôler une telle règle ? Faut-il envoyer la police chez Denise ?',
      'Vous dites que l’agriculture est plus responsable. Est-ce une raison pour ne rien faire soi-même ?',
      'Au fond, avons-nous le droit de choisir quelles espèces méritent d’être protégées ?',
    ],
    pro: [
      'une espèce menacée mérite une protection rapide',
      'une mesure limitée dans le temps',
      'les chats domestiques tuent beaucoup d’oiseaux',
    ],
    contra: [
      'un animal habitué à sortir souffre enfermé',
      'd’autres causes plus graves : pesticides, tondeuses, béton',
      'une règle presque impossible à contrôler',
    ],
    plan: [
      'Accroche : l’interdiction de sortie la plus étrange de l’année',
      'Problématique : peut-on limiter la liberté d’un animal domestique pour en protéger un autre ?',
      'Partie 1 : une mesure justifiée par l’urgence. Exemple : l’oiseau dont il ne reste que quelques couples',
      'Partie 2 : une solution difficile à appliquer et incomplète. Exemple : le chat de Denise à cinq heures du matin',
      'Conclusion : combiner des gestes simples des propriétaires et des règles pour l’agriculture',
      'Ouverture : quelle place laissons-nous à la nature sauvage près de chez nous ?',
    ],
  },
  {
    id: 'sp-18',
    mock: 5,
    title: 'Au programme : maths, histoire et ratatouille',
    text: `Dans la cuisine du collège Jean-Moulin, vingt-quatre élèves de treize ans épluchent des carottes avec un sérieux de chirurgien. Ici, la cuisine n’est pas une récompense de fin d’année : c’est une matière obligatoire, deux heures par semaine, avec une note.

« Certains n’avaient jamais tenu un couteau », raconte Farid Benslimane, leur professeur. Selon lui, savoir préparer un repas simple protège la santé et le porte-monnaie, et l’on y apprend aussi à calculer des proportions. Une députée propose d’étendre l’expérience à tout le pays.

L’idée fait grincer des dents. Des parents rappellent que les élèves ont déjà des semaines très chargées et que l’on devra bien supprimer quelque chose. « Mon fils a des difficultés en français, et on lui apprend à couper des oignons », s’étonne l’un d’eux. D’autres estiment que ce rôle appartient aux familles. Farid Benslimane sourit : « C’est vrai. Mais quand les parents rentrent à vingt heures, c’est souvent le micro-ondes qui fait l’éducation. » Reste à savoir qui paiera les cuisines, car beaucoup d’écoles n’en ont pas.`,
    debate: [
      'Aimez-vous cuisiner ? Qui vous a appris ?',
      'Qu’avez-vous appris à l’école qui vous sert vraiment tous les jours ?',
      'Si l’on ajoute la cuisine au programme, quelle matière faudrait-il réduire ?',
      'Est-ce à l’école ou aux parents d’enseigner ces choses-là ?',
      'Pourquoi mettre une note ? On ne va tout de même pas rater son année à cause d’une ratatouille !',
      'On trouve des milliers de recettes en vidéo. A-t-on encore besoin d’un professeur ?',
      'Et ensuite ? Faudra-t-il aussi enseigner le ménage, les impôts et le bricolage ?',
    ],
    pro: [
      'une compétence utile toute la vie',
      'de meilleures habitudes alimentaires',
      'une chance pour les élèves moins à l’aise avec les livres',
      'une façon concrète de faire des mathématiques',
    ],
    contra: [
      'des semaines déjà trop chargées',
      'un coût élevé pour les écoles sans cuisine',
      'un rôle qui revient aux familles',
    ],
    plan: [
      'Accroche : vingt-quatre élèves face à des carottes',
      'Problématique : l’école doit-elle préparer aux examens ou à la vie quotidienne ?',
      'Partie 1 : des bénéfices pour la santé et pour l’égalité. Exemple : les enfants dont les parents rentrent tard',
      'Partie 2 : des obstacles de temps et d’argent. Exemple : l’élève en difficulté en français',
      'Conclusion : proposer quelques semaines de cuisine par an plutôt qu’un cours toute l’année',
      'Ouverture : que devrait savoir faire tout le monde à la fin de l’école ?',
    ],
  },
  {
    id: 'sp-19',
    mock: 6,
    title: 'À la crèche, les plus grands ont quatre-vingt-dix ans',
    text: `À dix heures, dans la salle commune, Louise, quatre-vingt-neuf ans, lit une histoire de loup. Autour d’elle, sept enfants de trois ans. L’un d’eux s’est endormi sur ses genoux, et Louise n’ose plus tourner la page. Dans cet établissement de Namur, la crèche et la maison de retraite partagent le même bâtiment, le même jardin et, deux fois par jour, les mêmes activités.

« Depuis l’arrivée des petits, certains résidents recommencent à s’habiller le matin », constate la directrice, Hélène Mertens. Les enfants, de leur côté, apprennent à parler plus lentement et à ne pas avoir peur d’une canne.

Pourtant, le projet a failli échouer. Des familles s’inquiétaient des microbes, et quelques résidents se plaignaient du bruit. « J’ai élevé quatre enfants, j’ai bien mérité le silence », grogne monsieur Aerts, qui ferme sa porte à dix heures précises. Il y a aussi des moments difficiles à expliquer, comme cette chaise restée vide un lundi. « Nous leur avons dit la vérité, raconte la directrice. Ils ont fait un dessin. Ce sont les parents qui ont pleuré. »`,
    debate: [
      'Quels souvenirs gardez-vous de vos grands-parents ?',
      'Que peuvent apprendre les enfants auprès de personnes très âgées ?',
      'Comprenez-vous monsieur Aerts, qui ferme sa porte ?',
      'Faut-il vraiment parler de la mort à des enfants de trois ans ?',
      'N’est-ce pas une façon de demander aux personnes âgées de garder les enfants gratuitement ?',
      'Pourquoi a-t-on besoin d’un établissement pour réunir des générations qui, autrefois, vivaient ensemble ?',
      'Et vous, où aimeriez-vous vivre à quatre-vingt-dix ans ?',
    ],
    pro: [
      'moins de solitude pour les personnes âgées',
      'des enfants plus à l’aise avec la vieillesse',
      'des locaux et un jardin partagés, donc moins de frais',
      'un but pour la journée',
    ],
    contra: [
      'la fatigue et le bruit pour certains résidents',
      'des risques pour la santé des plus fragiles',
      'une organisation compliquée pour le personnel',
    ],
    plan: [
      'Accroche : Louise, qui n’ose plus tourner la page',
      'Problématique : réunir les âges sous un même toit profite-t-il vraiment à tous ?',
      'Partie 1 : des bienfaits pour les deux générations. Exemple : les résidents qui s’habillent de nouveau',
      'Partie 2 : des limites à respecter. Exemple : monsieur Aerts et son besoin de silence',
      'Conclusion : oui à ces lieux, à condition que chacun puisse aussi dire non',
      'Ouverture : comment rapprocher les générations en dehors de ces établissements ?',
    ],
  },
  {
    id: 'sp-20',
    mock: 6,
    title: 'Voiture douze, on se tait',
    text: `« Chéri, je suis dans le train ! » Dans la voiture douze du Genève-Zurich imaginé par une association de voyageurs, cette phrase coûterait vingt francs. L’association réclame davantage de voitures silencieuses et, surtout, de véritables amendes pour ceux qui y téléphonent.

« Aujourd’hui, le panneau existe, mais tout le monde s’en moque, déplore sa présidente, Claudine Berset. La semaine dernière, j’ai tout appris sur le divorce d’un inconnu. » Beaucoup de voyageurs lui donnent raison : ils travaillent, lisent ou rattrapent une nuit trop courte.

L’idée ne plaît pas à tout le monde. Bastien, commercial, passe trois heures par jour dans les trains. « Pour moi, c’est un bureau. Si je n’appelle pas mes clients, je les perds. » Une contrôleuse, qui préfère rester anonyme, redoute quant à elle de devenir la police du bruit. « Où est la limite ? Un bébé qui pleure, on lui donne aussi une amende ? » Elle ajoute, avec un sourire, que les gens les plus sévères sont souvent ceux qui ronflent.`,
    debate: [
      'Prenez-vous souvent le train ? Que faites-vous pendant le trajet ?',
      'Avez-vous déjà demandé à quelqu’un de parler moins fort ? Comment a-t-il réagi ?',
      'Bastien dit que le train est son bureau. A-t-il tort ?',
      'Une amende de vingt francs, n’est-ce pas exagéré pour un appel de deux minutes ?',
      'Pourquoi une conversation au téléphone nous dérange-t-elle plus que deux personnes qui bavardent ?',
      'La contrôleuse demande où est la limite. Que lui répondez-vous ?',
      'Si la politesse a besoin d’amendes, n’est-ce pas le signe que l’on ne sait plus vivre ensemble ?',
    ],
    pro: [
      'le droit de lire, de travailler ou de dormir au calme',
      'une règle sans sanction reste sans effet',
      'les autres voitures restent libres pour téléphoner',
    ],
    contra: [
      'une charge de plus pour les contrôleurs',
      'une limite difficile à fixer',
      'le train est aussi un lieu de travail',
      'le dialogue vaut mieux que la punition',
    ],
    plan: [
      'Accroche : « Chéri, je suis dans le train ! »',
      'Problématique : faut-il punir pour obtenir le silence dans les transports ?',
      'Partie 1 : un besoin réel de calme et une règle ignorée. Exemple : le divorce raconté à toute la voiture',
      'Partie 2 : une sanction injuste et peu applicable. Exemple : le commercial et le bébé qui pleure',
      'Conclusion : des voitures mieux séparées et des rappels aimables avant toute amende',
      'Ouverture : quel bruit acceptons-nous parce qu’il est celui des autres et non le nôtre ?',
    ],
  },
]
