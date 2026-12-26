import type { ReadingExercise } from '../../lib/types'

/** Texte zu Themen aus den offiziellen Mustern, die bisher fehlten. Selbst verfasst, Personen, Firmen, kleine Orte und Zahlen sind erfunden. */
export const reading: ReadingExercise[] = [
  {
    id: 're-23',
    format: 'text',
    title: 'Trois filles et vingt-six écrans',
    theme: 'Éducation',
    text: `Lorsque Mathilde Aubry a poussé la porte de la salle 104, le jour de la rentrée, elle a compté. Vingt-six ordinateurs, vingt-trois garçons, deux filles, et elle. « J’ai vérifié le numéro sur la porte, raconte-t-elle. Je pensais m’être trompée de cours. » Elle avait pourtant bien choisi l’option informatique du lycée Jean-Rostand, à Marsac.

Son professeur, Hugo Lemoine, connaît cette scène par cœur. Depuis onze ans qu’il enseigne cette matière, il n’a jamais eu plus de quatre filles par classe. Pendant longtemps, il a cru que le sujet ne les attirait pas, tout simplement. Puis il a distribué un questionnaire à tous les élèves de seconde, avant qu’ils ne fassent leur choix. Les réponses l’ont surpris : les filles étaient presque aussi nombreuses que les garçons à trouver la matière intéressante. En revanche, une sur deux ajoutait qu’elle n’avait « pas le niveau ». Or leurs notes en mathématiques étaient légèrement meilleures.

Le problème n’était donc ni le goût ni les capacités, mais l’image. Dans les réponses, le bon informaticien portait un pull à capuche, mangeait des pizzas froides et avait commencé à programmer à huit ans. « Aucune de ces trois choses n’est au programme », fait remarquer Hugo Lemoine.

Il a alors changé peu de chose. L’affiche de présentation, sur laquelle on voyait un robot, montre désormais une application qui aide les personnes aveugles à prendre le bus. Le premier trimestre commence par un projet auquel personne n’est préparé, afin que ceux qui programment depuis l’enfance ne prennent pas toute la place. Enfin, d’anciennes élèves viennent parler de leur métier. L’une d’elles travaille dans un hôpital, une autre calcule les horaires d’une compagnie de trains.

Deux ans plus tard, la classe compte neuf filles. Le lycée s’en félicite, mais l’enseignant reste prudent. Neuf sur vingt-huit, ce n’est pas la moitié, et rien ne dit que l’effet durera. Il a d’ailleurs refusé l’idée de réserver des places aux filles, que lui proposait la direction. « Mathilde aurait passé l’année à se demander si elle était là pour ses résultats ou pour les statistiques », explique-t-il. Certaines de ses collègues ne partagent pas cet avis : selon elles, sans règle claire, il faudra encore trente ans.

Un résultat, en tout cas, n’était pas prévu. Depuis que les projets ont changé, davantage de garçons qui n’avaient jamais programmé s’inscrivent eux aussi. L’un d’eux, Bastien, se destinait à la cuisine. Il développe aujourd’hui un outil qui calcule les restes d’une cantine pour éviter le gaspillage.

Mathilde, elle, termine sa dernière année. À la rentrée, elle est retournée dans la salle 104 pour accueillir les nouveaux. Près de la porte, une élève hésitait, son sac serré contre elle, et regardait le numéro. « Je lui ai dit que c’était bien ici, raconte Mathilde. Elle m’a demandé comment j’avais deviné. »`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que montre surtout cet article ?', options: ['Les filles s’intéressent peu à l’informatique.', 'Une matière peut attirer plus de monde si son image change.', 'Les garçons quittent peu à peu les cours d’informatique.'], answer: 1, evidence: 'Le problème n’était donc ni le goût ni les capacités, mais l’image', explain: 'Interesse und Können waren da, abschreckend wirkte das Klischee. Am Ende kommen mehr Mädchen und auch andere Jungen.' },
      { id: 'q2', kind: 'detail', prompt: 'Que révèle le questionnaire à propos des filles ?', options: ['Beaucoup d’entre elles se sous-estiment.', 'Leurs notes en mathématiques sont insuffisantes.', 'Elles trouvent la matière ennuyeuse.'], answer: 0, evidence: 'une sur deux ajoutait qu’elle n’avait « pas le niveau »', explain: 'Jede Zweite hält sich für zu schwach, dabei sind ihre Mathematiknoten sogar etwas besser als die der Jungen.' },
      { id: 'q3', kind: 'opinion', prompt: 'Que veut dire Hugo Lemoine avec la phrase « Aucune de ces trois choses n’est au programme » ?', options: ['Le programme officiel devrait être modernisé.', 'Les élèves connaissent mal le contenu du cours.', 'Le cliché n’a rien à voir avec ce qu’il faut savoir faire.'], answer: 2, evidence: 'le bon informaticien portait un pull à capuche', explain: 'Kapuzenpulli, kalte Pizza und früher Beginn sind ein Klischee. Mit den Anforderungen des Fachs hat es nichts zu tun.' },
      { id: 'q4', kind: 'detail', prompt: 'Pourquoi le premier projet est-il nouveau pour tout le monde ?', options: ['Pour que les plus expérimentés ne dominent pas la classe', 'Pour que les élèves travaillent moins à la maison', 'Pour que le professeur puisse mieux noter les élèves'], answer: 0, evidence: 'afin que ceux qui programment depuis l’enfance ne prennent pas toute la place', explain: 'Alle sollen am gleichen Punkt beginnen. Von Hausaufgaben oder Noten ist nicht die Rede.' },
      { id: 'q5', kind: 'opinion', prompt: 'Pourquoi le professeur refuse-t-il de réserver des places aux filles ?', options: ['Il pense que la moitié de filles est déjà atteinte.', 'Il craint qu’elles ne doutent de leur propre mérite.', 'Il veut suivre l’avis de toutes ses collègues.'], answer: 1, evidence: 'se demander si elle était là pour ses résultats ou pour les statistiques', explain: 'Mit einer Quote würde sich Mathilde fragen, ob sie wegen ihrer Leistung da ist. Einige Kolleginnen sehen das anders.' },
      { id: 'q6', kind: 'detail', prompt: 'Quel effet inattendu le changement a-t-il eu ?', options: ['Les anciens élèves reviennent donner des cours.', 'La cantine du lycée a réduit ses prix.', 'Des garçons sans expérience choisissent aussi cette option.'], answer: 2, evidence: 'davantage de garçons qui n’avaient jamais programmé s’inscrivent eux aussi', explain: 'Auch Jungen ohne Vorkenntnisse melden sich nun an, zum Beispiel Bastien. Die Kantine kommt nur in seinem Projekt vor.' },
    ],
    words: [
      { fr: 'la seconde', de: 'die erste Klasse des Lycée (15 bis 16 Jahre)' },
      { fr: 'le pull à capuche', de: 'der Kapuzenpulli' },
      { fr: 'légèrement', de: 'leicht, ein wenig' },
      { fr: 'aveugle', de: 'blind' },
      { fr: 'se féliciter de', de: 'erfreut sein über' },
      { fr: 'se destiner à', de: 'einen Beruf anstreben' },
      { fr: 'le gaspillage', de: 'die Verschwendung' },
      { fr: 'deviner', de: 'erraten' },
    ],
  },
  {
    id: 're-24',
    format: 'text',
    title: 'Rendez-moi mon lundi matin',
    theme: 'Travail',
    text: `Mon entreprise veut mon bonheur. Je le sais, car elle me l’écrit chaque lundi, à huit heures deux, dans un courriel orné d’un soleil. La semaine dernière, on nous invitait à une séance de rire collectif dans la salle de réunion B. J’avais un dossier à rendre à midi. J’ai donc ri moins longtemps que prévu, ce que l’on m’a gentiment fait remarquer.

Qu’on ne se méprenne pas : je n’ai aucune nostalgie des bureaux gris où un chef surveillait sa montre. Mon père a travaillé trente ans dans un endroit pareil. Il rentrait le dos courbé et ne racontait rien. Que les entreprises se soucient enfin de la santé de leurs employés est un immense progrès, et j’aurais mauvaise grâce à m’en plaindre.

Seulement, je me demande si l’on ne confond pas deux choses. Les conditions de travail, ce sont les horaires, le salaire, le bruit, le nombre de dossiers que l’on empile sur une même table. Tout cela dépend de l’employeur, qui peut le mesurer et le changer. L’humeur, en revanche, m’appartient. J’ai le droit d’être triste un mardi sans que cela figure dans un tableau.

Or il est nettement plus facile d’acheter un baby-foot que d’embaucher une personne supplémentaire. Le premier coûte six cents euros et se photographie très bien. La seconde coûte cher chaque mois et n’impressionne aucun visiteur. Dans mon service, nous étions sept il y a deux ans. Nous sommes cinq, avec un baby-foot auquel personne n’a le temps de jouer.

Il y a plus gênant. Dès lors que le bonheur est offert, celui qui n’est pas heureux devient suspect. On ne se demande plus ce qui ne va pas dans l’organisation, mais ce qui ne va pas chez lui. Une collègue, épuisée après des mois de remplacements, s’est vu recommander une application de méditation. Elle a médité, puis elle a démissionné. Dans son nouveau poste, il n’y a ni fruits ni coussins. Il y a un chef qui répond aux questions, et l’on part à dix-sept heures trente. Elle m’assure qu’elle ne rit jamais collectivement et qu’elle se porte à merveille.

On m’objectera que ces activités rapprochent les gens. C’est parfois vrai. J’ai découvert, lors d’un atelier de poterie obligatoire, que notre comptable avait un humour redoutable. Mais nous aurions pu le découvrir à table, si la pause de midi n’avait pas été réduite à une demi-heure pour des raisons d’efficacité.

Je propose donc un marché. Que l’entreprise s’occupe de ce qui la regarde : assez de personnel, des objectifs réalistes, un merci de temps en temps. Du reste, je me charge. Je trouverai mon bonheur où je peux, dans un jardin, dans un livre ou, qui sait, dans un dossier bien fait. Et si je ne le trouve pas, qu’on me laisse au moins être de mauvaise humeur en paix, le lundi, à huit heures deux.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle est la thèse de l’auteur ?', options: ['L’entreprise doit améliorer le travail, pas l’humeur des gens.', 'L’entreprise ne doit pas se soucier de la santé des employés.', 'L’entreprise doit proposer des activités plus variées.'], answer: 0, evidence: 'Que l’entreprise s’occupe de ce qui la regarde', explain: 'Personal, realistische Ziele und Dank sind Sache der Firma, die Stimmung ist Privatsache. Den Gesundheitsschutz begrüsst er ausdrücklich.' },
      { id: 'q2', kind: 'opinion', prompt: 'Pourquoi parle-t-il de son père ?', options: ['Pour montrer qu’autrefois on travaillait dans la bonne humeur', 'Pour reconnaître que la situation s’est améliorée', 'Pour expliquer son propre choix de métier'], answer: 1, evidence: 'est un immense progrès', explain: 'Das ist ein Zugeständnis: Die grauen Büros von früher wünscht er sich nicht zurück. Danach folgt sein Einwand.' },
      { id: 'q3', kind: 'opinion', prompt: 'Que critique-t-il avec l’exemple du baby-foot ?', options: ['Le manque d’intérêt des employés pour le jeu', 'Le prix trop élevé des équipements de loisir', 'Le choix d’une solution visible plutôt qu’utile'], answer: 2, evidence: 'il est nettement plus facile d’acheter un baby-foot que d’embaucher une personne supplémentaire', explain: 'Der Tischfussball ist billig und macht sich gut auf Fotos, löst den Personalmangel aber nicht. Zu teuer findet er ihn nicht.' },
      { id: 'q4', kind: 'opinion', prompt: 'Selon lui, quel est le danger du « bonheur offert » ?', options: ['On rend l’individu responsable de ce qui va mal.', 'On oublie de féliciter les meilleurs employés.', 'On perd trop d’argent en applications.'], answer: 0, evidence: 'mais ce qui ne va pas chez lui', explain: 'Wer trotz Angeboten unglücklich ist, gilt selbst als das Problem. Fehler in der Organisation geraten aus dem Blick.' },
      { id: 'q5', kind: 'detail', prompt: 'Que sait-on du nouveau poste de sa collègue ?', options: ['On y propose des activités mieux organisées.', 'On y travaille dans un cadre simple mais correct.', 'On y gagne plus qu’auparavant.'], answer: 1, evidence: 'Il y a un chef qui répond aux questions, et l’on part à dix-sept heures trente', explain: 'Keine Früchte, keine Kissen, dafür ein ansprechbarer Chef und ein klarer Feierabend. Über den Lohn erfährt man nichts.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que pense-t-il de l’argument selon lequel ces activités rapprochent les gens ?', options: ['Il le juge entièrement faux.', 'Il le trouve amusant, mais hors sujet.', 'Il l’admet, mais une vraie pause aurait le même effet.'], answer: 2, evidence: 'Mais nous aurions pu le découvrir à table', explain: '«C’est parfois vrai», räumt er ein. Eine längere Mittagspause hätte aber genügt, um die Kollegen kennenzulernen.' },
    ],
    words: [
      { fr: 'orné de', de: 'verziert mit' },
      { fr: 'se méprendre', de: 'sich täuschen, etwas falsch verstehen' },
      { fr: 'avoir mauvaise grâce à', de: 'keinen Grund haben zu' },
      { fr: 'empiler', de: 'stapeln' },
      { fr: 'le baby-foot', de: 'der Tischfussball' },
      { fr: 'suspect', de: 'verdächtig' },
      { fr: 'se porter à merveille', de: 'sich bestens fühlen' },
      { fr: 'redoutable', de: 'gefürchtet, umwerfend' },
    ],
  },
]
