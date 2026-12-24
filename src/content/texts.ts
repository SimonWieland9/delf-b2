import type { Dictation, SpeakingPrompt, TextExercise, WritingPrompt } from '../lib/types'

/** Alle Texte sind selbst verfasst. Personen, Orte und Zahlen darin sind erfunden. */

export const placementTexts: TextExercise[] = [
  {
    id: 'read-b1',
    skill: 'reading',
    level: 'B1',
    title: 'Une bibliothèque pas comme les autres',
    text: `À Montbrey, une petite ville de 8 000 habitants, la bibliothèque municipale ne prête plus seulement des livres. Depuis deux ans, on peut aussi y emprunter une perceuse, une tente de camping ou une machine à coudre. L’idée vient de Claire Dumas, la directrice. « J’ai remarqué que beaucoup d’objets ne servent qu’une ou deux fois par an. Pourquoi chacun devrait-il les acheter ? », explique-t-elle.

Au début, la mairie hésitait : elle craignait que les objets soient rendus en mauvais état. Mais les habitants se sont montrés soigneux, et seuls trois objets sur deux cents ont dû être remplacés. Le service est gratuit pour les personnes inscrites à la bibliothèque, et le nombre d’inscrits a augmenté d’un tiers.

Un samedi par mois, des bénévoles apprennent aussi au public à réparer des appareils en panne. Pour Marc, retraité, c’est surtout l’occasion de rencontrer du monde : « Je viens pour réparer un grille-pain et je repars avec de nouveaux amis. » D’autres communes de la région souhaitent maintenant copier le modèle.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'De quoi parle principalement cet article ?', options: ['De la fermeture d’une bibliothèque', 'D’un service de prêt d’objets', 'D’un nouveau magasin de bricolage'], answer: 1, evidence: 'on peut aussi y emprunter une perceuse, une tente de camping ou une machine à coudre' },
      { id: 'q2', kind: 'detail', prompt: 'Pourquoi la mairie hésitait-elle au début ?', options: ['Le projet coûtait trop cher.', 'Les habitants étaient contre.', 'Elle avait peur que les objets soient abîmés.'], answer: 2, evidence: 'elle craignait que les objets soient rendus en mauvais état' },
      { id: 'q3', kind: 'detail', prompt: 'Qui peut utiliser le service gratuitement ?', options: ['Les personnes inscrites à la bibliothèque', 'Les retraités', 'Tous les habitants de la région'], answer: 0, evidence: 'Le service est gratuit pour les personnes inscrites à la bibliothèque' },
      { id: 'q4', kind: 'opinion', prompt: 'Qu’est-ce que Marc apprécie le plus ?', options: ['Économiser de l’argent', 'Faire des rencontres', 'Apprendre un métier'], answer: 1, evidence: 'c’est surtout l’occasion de rencontrer du monde' },
    ],
  },
  {
    id: 'read-b2',
    skill: 'reading',
    level: 'B2',
    title: 'La semaine de quatre jours, une fausse bonne idée ?',
    text: `Travailler quatre jours au lieu de cinq sans perte de salaire : la formule séduit. Les entreprises qui l’ont adoptée mettent en avant une baisse de l’absentéisme et des candidatures plus nombreuses. Faut-il pour autant y voir la solution à tous les maux du monde du travail ? Rien n’est moins sûr.

D’abord, le terme recouvre des réalités fort différentes. Dans certains cas, le temps de travail est véritablement réduit ; dans d’autres, les salariés effectuent le même nombre d’heures en quatre jours, au prix de journées interminables. Or, pour un parent qui doit récupérer ses enfants à dix-sept heures, une journée de dix heures n’a rien d’un progrès.

Ensuite, tous les métiers ne s’y prêtent pas. Si un cabinet de conseil peut réorganiser ses réunions, un hôpital, lui, ne saurait fermer ses portes le vendredi. Le risque est donc de voir se creuser l’écart entre les cadres, qui profitent déjà du télétravail, et ceux dont la présence est indispensable.

Cela ne signifie pas qu’il faille renoncer à toute expérimentation. Plusieurs études laissent penser que la fatigue diminue lorsque la charge de travail est réellement allégée. Encore faut-il que les employeurs acceptent de supprimer des tâches, et non de les comprimer. À défaut, la semaine de quatre jours ne sera qu’un argument de recrutement de plus.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle est la position de l’auteur ?', options: ['Il rejette totalement la semaine de quatre jours.', 'Il la soutient sans réserve.', 'Il y est ouvert, mais sous certaines conditions.'], answer: 2, evidence: 'Cela ne signifie pas qu’il faille renoncer à toute expérimentation' },
      { id: 'q2', kind: 'detail', prompt: 'Quel problème la formule peut-elle poser aux parents ?', options: ['Les journées de travail peuvent être trop longues.', 'Le salaire est réduit.', 'Les écoles ferment le vendredi.'], answer: 0, evidence: 'pour un parent qui doit récupérer ses enfants à dix-sept heures, une journée de dix heures n’a rien d’un progrès' },
      { id: 'q3', kind: 'detail', prompt: 'Pourquoi l’auteur cite-t-il l’hôpital ?', options: ['Pour montrer que le personnel y est moins fatigué', 'Pour montrer que la formule ne convient pas à tous les métiers', 'Pour critiquer les conditions de travail des médecins'], answer: 1, evidence: 'tous les métiers ne s’y prêtent pas' },
      { id: 'q4', kind: 'opinion', prompt: 'Selon l’auteur, quel risque social existe-t-il ?', options: ['Une hausse du chômage', 'Une baisse générale des salaires', 'Un écart plus grand entre deux groupes de salariés'], answer: 2, evidence: 'Le risque est donc de voir se creuser l’écart entre les cadres' },
      { id: 'q5', kind: 'opinion', prompt: 'À quelle condition la mesure peut-elle réussir ?', options: ['Si des tâches sont réellement supprimées', 'Si les salariés travaillent plus vite', 'Si l’État verse des aides'], answer: 0, evidence: 'Encore faut-il que les employeurs acceptent de supprimer des tâches, et non de les comprimer' },
    ],
  },
  {
    id: 'listen-b1',
    skill: 'listening',
    level: 'B1',
    title: 'Annonce à la radio locale',
    plays: 2,
    text: `Bonjour à toutes et à tous. Vous écoutez Radio Rivière, il est huit heures. Ce week-end, la fête du vélo revient dans notre ville. Attention, cette année, le départ ne se fera pas place de la gare, à cause des travaux, mais devant la piscine municipale. Le parcours familial, de douze kilomètres, commence à dix heures. Les plus sportifs partiront une heure plus tôt pour une boucle de cinquante kilomètres. L’inscription est gratuite, mais obligatoire, sur le site de la mairie, jusqu’à vendredi soir. Le casque est obligatoire pour les enfants, et vivement conseillé aux adultes. En cas de forte pluie, la fête sera reportée au dimanche suivant.`,
    questions: [
      { id: 'q1', kind: 'detail', prompt: 'D’où part-on cette année ?', options: ['De la place de la gare', 'De la piscine municipale', 'De la mairie'], answer: 1, evidence: 'devant la piscine municipale' },
      { id: 'q2', kind: 'detail', prompt: 'À quelle heure part la boucle de cinquante kilomètres ?', options: ['À huit heures', 'À neuf heures', 'À dix heures'], answer: 1, evidence: 'Les plus sportifs partiront une heure plus tôt' },
      { id: 'q3', kind: 'detail', prompt: 'Que faut-il faire pour participer ?', options: ['S’inscrire avant la fin de la semaine de travail', 'Payer sur place', 'Téléphoner à la radio'], answer: 0, evidence: 'L’inscription est gratuite, mais obligatoire, sur le site de la mairie, jusqu’à vendredi soir' },
      { id: 'q4', kind: 'main', prompt: 'Que se passe-t-il s’il pleut beaucoup ?', options: ['La fête est annulée.', 'La fête a lieu à la piscine.', 'La fête a lieu une semaine plus tard.'], answer: 2, evidence: 'la fête sera reportée au dimanche suivant' },
    ],
  },
  {
    id: 'listen-b2',
    skill: 'listening',
    level: 'B2',
    title: 'Chronique : le téléphone au restaurant',
    plays: 1,
    text: `Un restaurateur de Bordeaux vient de prendre une décision qui fait parler d’elle : chez lui, les téléphones restent à l’entrée, dans une petite boîte. Il ne s’agit pas d’une interdiction, précise-t-il, puisque chacun reste libre de refuser. Mais ceux qui acceptent se voient offrir le café. Résultat : près de huit clients sur dix jouent le jeu. Le patron affirme que les tables parlent davantage, et surtout que le service est plus rapide, car on ne photographie plus les plats. Tout le monde n’est pas convaincu pour autant. Une cliente nous a confié qu’elle trouvait la démarche un peu infantilisante, même si elle reconnaît avoir passé une excellente soirée. Pour ma part, je me demande s’il faut vraiment un café gratuit pour que nous acceptions de nous regarder dans les yeux.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que propose ce restaurateur ?', options: ['D’interdire les téléphones', 'De laisser volontairement son téléphone à l’entrée', 'De commander avec son téléphone'], answer: 1, evidence: 'puisque chacun reste libre de refuser' },
      { id: 'q2', kind: 'detail', prompt: 'Pourquoi le service est-il plus rapide ?', options: ['Il y a moins de clients.', 'Le café est offert.', 'Les clients ne prennent plus de photos des plats.'], answer: 2, evidence: 'car on ne photographie plus les plats' },
      { id: 'q3', kind: 'opinion', prompt: 'Que pense la cliente interrogée ?', options: ['Elle critique l’idée, mais a apprécié sa soirée.', 'Elle est entièrement convaincue.', 'Elle ne reviendra pas.'], answer: 0, evidence: 'elle trouvait la démarche un peu infantilisante, même si elle reconnaît avoir passé une excellente soirée' },
      { id: 'q4', kind: 'opinion', prompt: 'Quel est le ton du journaliste à la fin ?', options: ['Enthousiaste', 'Légèrement ironique', 'En colère'], answer: 1, evidence: 'je me demande s’il faut vraiment un café gratuit' },
    ],
  },
]

export const placementDictation: Dictation = {
  id: 'dict-placement',
  level: 'B2',
  title: 'Un nouveau départ',
  sentences: [
    'Il y a trois ans, Sophie a quitté la grande ville où elle était née.',
    'Fatiguée par le bruit et les longs trajets, elle rêvait d’une vie plus calme.',
    'Avec son mari, elle a acheté une vieille maison qu’ils ont entièrement rénovée.',
    'Les premiers mois ont été difficiles, car ils ne connaissaient personne.',
    'Peu à peu, les voisins sont venus leur proposer de l’aide.',
    'Aujourd’hui, Sophie travaille à distance et cultive ses propres légumes.',
    'Elle avoue que les musées lui manquent parfois.',
    'Pourtant, elle ne regrette pas la décision qu’elle a prise.',
  ],
}

export const dictations: Dictation[] = [
  {
    id: 'dict-1',
    level: 'B1',
    title: 'Au marché',
    sentences: [
      'Chaque samedi matin, les producteurs de la région installent leurs étals sur la place.',
      'On y trouve des fruits mûrs, des fromages variés et du pain frais.',
      'Les clients fidèles discutent longtemps avec les vendeurs.',
      'Certains produits sont plus chers qu’au supermarché, mais ils ont meilleur goût.',
    ],
  },
  {
    id: 'dict-2',
    level: 'B2',
    title: 'Le retour du train de nuit',
    sentences: [
      'Longtemps abandonnés, les trains de nuit connaissent un nouveau succès.',
      'De nombreux voyageurs, soucieux de l’environnement, les préfèrent à l’avion.',
      'Les compagnies ont donc commandé des voitures plus confortables.',
      'Il faut toutefois réserver tôt, car les places les moins chères sont vite vendues.',
    ],
  },
  {
    id: 'dict-3',
    level: 'B2',
    title: 'Lettre à la mairie',
    sentences: [
      'Madame la Maire, je me permets de vous écrire au sujet du parc municipal.',
      'Les travaux que vous avez annoncés inquiètent les habitants du quartier.',
      'Nous souhaiterions que les arbres les plus anciens soient conservés.',
      'Dans l’attente de votre réponse, je vous prie d’agréer mes salutations distinguées.',
    ],
  },
  {
    id: 'dict-4',
    level: 'B2',
    title: 'Apprendre à tout âge',
    sentences: [
      'Bien qu’elle ait soixante-dix ans, Jeanne s’est inscrite à l’université.',
      'Les cours d’histoire qu’elle a suivis l’ont passionnée.',
      'Elle s’étonne que si peu de retraités osent franchir le pas.',
      'Selon elle, la curiosité est le meilleur remède contre l’ennui.',
    ],
  },
  {
    id: 'dict-5',
    level: 'B2',
    title: 'Le télétravail, un an après',
    sentences: [
      'Depuis que l’entreprise a adopté le télétravail, les employés se disent moins fatigués.',
      'Les réunions qu’ils avaient trouvées interminables durent désormais une demi-heure.',
      'Certains regrettent cependant les discussions qu’ils avaient à la pause.',
      'La directrice a donc proposé que chacun revienne au bureau deux jours par semaine.',
    ],
  },
  {
    id: 'dict-6',
    level: 'B2',
    title: 'Les abeilles des toits',
    sentences: [
      'Des ruches ont été installées sur le toit de l’opéra il y a quelques années.',
      'Contrairement à ce que l’on croyait, les abeilles se sont très bien adaptées à la ville.',
      'Elles y trouvent des fleurs variées et souffrent moins des pesticides.',
      'Le miel récolté chaque été est vendu au profit d’une association.',
    ],
  },
  {
    id: 'dict-7',
    level: 'B2',
    title: 'Un loyer trop élevé',
    sentences: [
      'Voilà six mois que Karim et Sophie cherchent un appartement plus grand.',
      'Les logements qu’ils ont visités étaient soit trop chers, soit mal situés.',
      'Malgré tous leurs efforts, leur dossier n’est jamais retenu.',
      'S’ils avaient su, ils n’auraient pas déménagé.',
    ],
  },
  {
    id: 'dict-8',
    level: 'B2',
    title: 'La boîte à livres',
    sentences: [
      'Devant la gare, une vieille cabine téléphonique a été transformée en bibliothèque.',
      'Chacun peut y prendre un livre, à condition d’en déposer un autre.',
      'Les romans que les voyageurs y ont laissés sont parfois annotés.',
      'Ces quelques mots écrits dans la marge créent un lien entre des inconnus.',
    ],
  },
  {
    id: 'dict-9',
    level: 'B2',
    title: 'Une réclamation',
    sentences: [
      'Monsieur, j’ai bien reçu la commande que j’avais passée le mois dernier.',
      'Malheureusement, deux des assiettes étaient cassées et la notice manquait.',
      'Je vous saurais gré de bien vouloir me les remplacer dans les plus brefs délais.',
      'À défaut, je n’hésiterais pas à demander un remboursement.',
    ],
  },
  {
    id: 'dict-10',
    level: 'B2',
    title: 'Courir après le temps',
    sentences: [
      'Nous n’avons jamais eu autant d’appareils censés nous faire gagner du temps.',
      'Pourtant, la plupart des gens ont l’impression d’en manquer sans cesse.',
      'Selon une sociologue, ce sentiment vient des tâches que nous accumulons.',
      'Elle conseille de laisser chaque jour quelques heures tout à fait vides.',
    ],
  },
  {
    id: 'dict-11',
    level: 'B2',
    title: 'Le permis de conduire',
    sentences: [
      'Autrefois, les jeunes attendaient avec impatience de passer leur permis de conduire.',
      'Aujourd’hui, beaucoup d’entre eux s’en passent, surtout dans les grandes villes.',
      'Les transports en commun se sont développés et les voitures coûtent de plus en plus cher.',
      'À la campagne, en revanche, il est difficile de s’en sortir sans véhicule.',
    ],
  },
  {
    id: 'dict-12',
    level: 'B2',
    title: 'Changer de métier à quarante ans',
    sentences: [
      'Après avoir travaillé quinze ans dans une banque, Hélène est devenue boulangère.',
      'Ses proches s’étaient inquiétés lorsqu’elle leur avait annoncé sa décision.',
      'La formation qu’elle a suivie était exigeante, mais elle ne l’a jamais regrettée.',
      'Bien que ses journées soient longues, elle se sent enfin à sa place.',
    ],
  },
]

export const writingPrompts: WritingPrompt[] = [
  { id: 'w-placement', type: 'contribution', title: 'Vivre à la campagne ou en ville', task: 'Un magazine en ligne demande à ses lecteurs : « Vaut-il mieux vivre en ville ou à la campagne ? » Vous participez au débat. Vous présentez votre point de vue de manière claire, avec des arguments et des exemples tirés de votre expérience. (200 à 250 mots)', ideas: ['qualité de vie', 'travail et transports', 'lien social', 'coût du logement'] },
  { id: 'w-1', type: 'lettre formelle', title: 'La fermeture de la bibliothèque de quartier', task: 'La mairie de votre ville a décidé de fermer la bibliothèque de votre quartier pour faire des économies. Au nom des habitants, vous écrivez au maire pour contester cette décision. Vous exposez les conséquences de la fermeture et proposez d’autres solutions. (250 mots minimum)', ideas: ['accès à la culture', 'lieu de rencontre', 'enfants et étudiants', 'horaires réduits ou bénévoles'] },
  { id: 'w-2', type: 'lettre formelle', title: 'La suppression du télétravail', task: 'Votre directeur a annoncé la fin du télétravail dans votre entreprise. En tant que représentant(e) du personnel, vous lui écrivez pour défendre le télétravail. Vous expliquez ses avantages et répondez à ses craintes. (250 mots minimum)', ideas: ['temps de transport', 'concentration', 'confiance', 'jours fixes au bureau'] },
  { id: 'w-3', type: 'article', title: 'Les portables à l’école', task: 'Le journal de votre ville consacre un dossier à l’interdiction du téléphone portable à l’école. Vous écrivez un article dans lequel vous donnez votre opinion, en l’illustrant par des exemples précis. (250 mots minimum)', ideas: ['concentration', 'harcèlement', 'sécurité', 'éducation au numérique'] },
  { id: 'w-4', type: 'contribution', title: 'La gratuité des transports publics', task: 'Sur un forum, des internautes débattent : « Faut-il rendre les transports en commun gratuits ? » Vous rédigez une contribution argumentée. (250 mots minimum)', ideas: ['environnement', 'pouvoir d’achat', 'financement', 'qualité du service'] },
  { id: 'w-5', type: 'lettre formelle', title: 'Le bruit causé par un établissement', task: 'Un bar a ouvert dans votre immeuble et reste bruyant jusque tard dans la nuit. Vous écrivez au nom des locataires au responsable de la mairie. Vous décrivez la situation, ses conséquences et demandez des mesures. (250 mots minimum)', ideas: ['sommeil et santé', 'démarches déjà faites', 'horaires', 'médiation'] },
  { id: 'w-6', type: 'article', title: 'Voyages et climat', task: 'Un magazine de voyage pose la question : « Peut-on encore prendre l’avion pour partir en vacances ? » Vous écrivez un article pour défendre votre position. (250 mots minimum)', ideas: ['empreinte carbone', 'ouverture au monde', 'train', 'tourisme local'] },
  { id: 'w-7', type: 'lettre formelle', title: 'Une journée de bénévolat dans l’entreprise', task: 'Vous souhaitez que votre entreprise accorde à chaque salarié une journée par an pour faire du bénévolat. Vous écrivez à la direction pour la convaincre. (250 mots minimum)', ideas: ['esprit d’équipe', 'image de l’entreprise', 'utilité sociale', 'organisation'] },
  { id: 'w-8', type: 'contribution', title: 'Les réseaux sociaux dès 15 ans', task: 'Un site d’information demande : « Faut-il interdire les réseaux sociaux aux moins de quinze ans ? » Vous donnez votre avis dans un texte construit et illustré d’exemples. (250 mots minimum)', ideas: ['santé mentale', 'rôle des parents', 'contrôle réel', 'droit à l’information'] },
]

export const speakingPrompts: SpeakingPrompt[] = [
  { id: 's-placement', title: 'Le travail le dimanche', text: 'De plus en plus de magasins demandent à ouvrir le dimanche. Pour leurs patrons, c’est une réponse aux achats en ligne. Pour les syndicats, ce jour doit rester consacré au repos et à la famille.', debate: ['Les étudiants ne profitent-ils pas du travail du dimanche ?', 'Et les hôpitaux, les restaurants : pourquoi eux et pas les magasins ?', 'Que répondez-vous à ceux qui n’ont pas d’autre moment pour faire leurs courses ?'] },
  { id: 's-1', title: 'Des robots pour tenir compagnie', text: 'Des maisons de retraite utilisent des robots pour parler avec les résidents. Les familles sont partagées : certaines y voient un remède contre la solitude, d’autres une solution de facilité.', debate: ['Un robot vaut-il mieux que personne ?', 'Qui serait responsable en cas de problème ?', 'Accepteriez-vous cela pour vos propres parents ?'] },
  { id: 's-2', title: 'Payer pour entrer en ville', text: 'Plusieurs grandes villes envisagent un péage pour les voitures qui entrent dans le centre. L’objectif est de réduire la pollution, mais des associations dénoncent une mesure injuste.', debate: ['N’est-ce pas une mesure réservée aux riches ?', 'Que faites-vous des artisans qui ont besoin de leur véhicule ?', 'Les transports publics suffisent-ils ?'] },
  { id: 's-3', title: 'Une année de pause avant les études', text: 'Beaucoup de jeunes prennent une année de pause après le lycée pour voyager ou travailler. Certaines universités encouragent cette pratique, tandis que des parents craignent une perte de temps.', debate: ['Ne risque-t-on pas de ne jamais reprendre ses études ?', 'Est-ce possible sans l’aide financière des parents ?', 'Qu’apprend-on en voyage que l’école n’enseigne pas ?'] },
  { id: 's-4', title: 'Des repas sans viande à la cantine', text: 'Une ville a décidé de servir un menu végétarien unique deux jours par semaine dans ses cantines scolaires. La mesure plaît aux écologistes, mais divise les parents.', debate: ['Est-ce à l’école de décider de ce que mangent les enfants ?', 'Que dites-vous aux éleveurs de la région ?', 'Un choix entre deux menus ne serait-il pas plus juste ?'] },
  { id: 's-5', title: 'Apprendre une langue avec une application', text: 'Les applications de langues comptent des millions d’utilisateurs. Leurs créateurs promettent des progrès rapides en dix minutes par jour. Les enseignants restent prudents.', debate: ['Un professeur est-il encore nécessaire ?', 'Dix minutes par jour, est-ce sérieux ?', 'Peut-on apprendre à débattre avec une machine ?'] },
]

/** Kriterien in Anlehnung an das offizielle Raster, eigene Formulierungen. */
export const speakingChecklist = [
  { id: 'monologue', title: 'Vortrag', levels: ['Kein erkennbarer Standpunkt', 'Standpunkt da, aber kaum begründet oder schwer zu folgen', 'Klarer Standpunkt mit Argumenten und Beispielen, meist gut gegliedert', 'Viele Argumente, flüssig aufgebaut, vielfältige Verbindungen'] },
  { id: 'debate', title: 'Fragen beantworten', levels: ['Kann nicht antworten', 'Kurze Antworten, weicht aus oder braucht viel Hilfe', 'Geht auf Fragen und Einwände ein und verteidigt den Standpunkt', 'Reagiert überzeugend, auch auf Unerwartetes, und bringt neue Ideen ein'] },
  { id: 'lexis', title: 'Wortschatz', levels: ['Fast nur einzelne Wörter', 'Einfache Wörter, sucht oft lange', 'Breiter Wortschatz, umschreibt fehlende Wörter', 'Sehr reicher und genauer Wortschatz'] },
  { id: 'grammar', title: 'Grammatik', levels: ['Kaum verständliche Sätze', 'Viele Fehler, nur einfache Sätze', 'Gute Beherrschung, einige Fehler ohne Missverständnisse', 'Sicher und vielfältig, nur vereinzelte Fehler'] },
  { id: 'phonology', title: 'Aussprache', levels: ['Kaum verständlich', 'Oft nachfragen nötig', 'Klar verständlich, Akzent hörbar', 'Natürliche Satzmelodie, sehr angenehm zu folgen'] },
] as const

export const checklistPoints = [0, 1, 3, 5] as const
