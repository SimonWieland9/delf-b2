import type { ReadingExercise } from '../../lib/types'

/** Alle Texte sind selbst verfasst. Personen, Firmen, kleine Orte und Zahlen darin sind erfunden. */

export const reading: ReadingExercise[] = [
  {
    id: 're-1',
    format: 'text',
    title: 'Le mercredi du silence',
    theme: 'Travail',
    text: `Chez Vandeloo, un fabricant de luminaires installé près de Liège, le mercredi commence par un geste presque solennel : à neuf heures, quelqu’un accroche une petite pancarte rouge à la porte de la grande salle de réunion. Jusqu’au soir, personne n’a le droit d’y entrer. Les convocations sont interdites, les visioconférences aussi. « La première semaine, je tournais en rond comme un lion en cage, avoue Benoît Sart, responsable des ventes. Je ne savais plus à quoi je servais. »

L’idée n’est pourtant pas venue d’un cabinet de conseil. C’est Nadia Hamdi, comptable depuis douze ans dans la maison, qui a fait ses calculs un soir d’hiver. En additionnant les heures que ses collègues et elle passaient autour d’une table, elle est arrivée à un résultat embarrassant : près de deux jours par semaine et par personne. Elle en a tiré un simple tableau, sans commentaire, qu’elle a envoyé à toute l’équipe. « Je m’attendais à des reproches, raconte-t-elle. Le directeur m’a répondu qu’il en avait honte et qu’il fallait essayer quelque chose. »

Les débuts ont été laborieux. Faute de pouvoir se réunir le mercredi, certains services ont tout simplement déplacé leurs rendez-vous au mardi, qui est devenu infernal. D’autres se sont mis à envoyer des courriels interminables, de sorte qu’on lisait au lieu d’écouter, sans y gagner une minute. Il a fallu trois mois et quelques disputes pour que la règle soit complétée : désormais, toute réunion, quel que soit le jour, doit avoir un ordre du jour, une heure de fin et six participants au maximum.

Un an plus tard, le bilan est encourageant, bien qu’il ne fasse pas l’unanimité. À en croire la direction, les erreurs de commande ont nettement diminué et l’atelier livre plus souvent dans les délais. Les employés, eux, parlent surtout de concentration retrouvée. « J’ai de nouveau le temps de finir une phrase », plaisante une dessinatrice. En revanche, les plus jeunes se montrent parfois réservés. Embauché en septembre, Robin, vingt-trois ans, estime que ces moments collectifs, si ennuyeux soient-ils, l’aidaient à comprendre le fonctionnement de l’entreprise. « Quand on débute, on apprend aussi en écoutant les autres se contredire », observe-t-il.

La remarque a été entendue. Depuis le printemps, un café est proposé chaque jeudi à ceux qui le souhaitent. On n’y prend aucune décision et personne n’en rédige le compte rendu. Nadia Hamdi, que plusieurs entreprises de la région ont invitée à raconter son expérience, refuse d’ailleurs de passer pour une ennemie des réunions. « Le problème n’a jamais été de se parler, corrige-t-elle. Le problème, c’était de se parler par habitude. » Avant d’accepter ces invitations, elle a posé une seule condition : que sa présentation ne dépasse pas vingt minutes. Quant à Benoît Sart, il a fini par s’habituer au calme. Il reconnaît même, un peu gêné, que ses meilleurs contrats de l’année ont été préparés un mercredi.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que montre surtout ce reportage ?', options: ['Qu’une petite entreprise a renoncé à toute forme de réunion', 'Qu’une règle simple a dû être ajustée avant de porter ses fruits', 'Qu’une direction a imposé une réforme contre l’avis du personnel'], answer: 1, evidence: 'Il a fallu trois mois et quelques disputes pour que la règle soit complétée', explain: 'Die Regel hat erst nach Anpassungen funktioniert. Sitzungen gibt es weiterhin, und die Idee kam von einer Angestellten, nicht von oben.' },
      { id: 'q2', kind: 'detail', prompt: 'Comment Nadia Hamdi a-t-elle attiré l’attention sur le problème ?', options: ['En diffusant à tous un relevé du temps passé en réunion', 'En adressant au directeur une lettre pleine de reproches', 'En faisant appel à des spécialistes de l’organisation'], answer: 0, evidence: 'Elle en a tiré un simple tableau, sans commentaire, qu’elle a envoyé à toute l’équipe', explain: 'Sie schickte allen eine kommentarlose Tabelle. Vorwürfe hat sie nur erwartet, nicht gemacht, und eine Beratungsfirma war nicht beteiligt.' },
      { id: 'q3', kind: 'detail', prompt: 'Quel effet inattendu la mesure a-t-elle d’abord produit ?', options: ['Les commandes ont pris un retard important pendant plusieurs mois.', 'Les salariés ont commencé à travailler tard le mercredi.', 'La surcharge s’est reportée sur un autre jour de la semaine.'], answer: 2, evidence: 'certains services ont tout simplement déplacé leurs rendez-vous au mardi, qui est devenu infernal', explain: 'Die Sitzungen rutschten auf den Dienstag. Von Verspätungen oder Überstunden steht nichts, die Lieferungen wurden sogar pünktlicher.' },
      { id: 'q4', kind: 'opinion', prompt: 'Pourquoi Robin est-il réservé ?', options: ['Il juge les échanges du jeudi trop peu sérieux.', 'Il a du mal à se concentrer dans un bureau trop calme.', 'Il voyait dans les réunions une façon de se former.'], answer: 2, evidence: 'Quand on débute, on apprend aussi en écoutant les autres se contredire', explain: 'Für Robin waren Sitzungen ein Ort zum Lernen. Der Donnerstagskaffee kam erst nach seiner Bemerkung, er kritisiert ihn nicht.' },
      { id: 'q5', kind: 'detail', prompt: 'Qu’est-ce qui caractérise le café du jeudi ?', options: ['On y vient librement, sans objectif précis.', 'On y résume les décisions de la semaine.', 'On y accueille des entreprises de la région.'], answer: 0, evidence: 'On n’y prend aucune décision et personne n’en rédige le compte rendu', explain: 'Der Kaffee ist freiwillig und ohne Beschlüsse oder Protokoll. Die Firmen der Region laden Nadia ein, sie kommen nicht zum Kaffee.' },
      { id: 'q6', kind: 'opinion', prompt: 'Quelle est la position de Nadia Hamdi sur les réunions ?', options: ['Elle les considère comme une perte de temps inévitable.', 'Elle les accepte pourvu qu’elles aient une vraie raison d’être.', 'Elle les trouve utiles uniquement pour les employés récemment arrivés.'], answer: 1, evidence: 'Le problème, c’était de se parler par habitude', explain: 'Sie kritisiert nur Sitzungen aus Gewohnheit. Der Nutzen für Neue ist Robins Argument, nicht ihres.' },
    ],
    words: [
      { fr: 'la pancarte', de: 'das Schild' },
      { fr: 'le cabinet de conseil', de: 'die Beratungsfirma' },
      { fr: 'l’ordre du jour (m.)', de: 'die Traktandenliste, die Tagesordnung' },
      { fr: 'le compte rendu', de: 'das Protokoll' },
      { fr: 'le délai', de: 'die Frist' },
      { fr: 'faire l’unanimité', de: 'alle überzeugen' },
      { fr: 'laborieux, laborieuse', de: 'mühsam' },
      { fr: 'à en croire', de: 'wenn man … glauben darf' },
    ],
  },
  {
    id: 're-2',
    format: 'text',
    title: 'Les gardiennes de la mangrove',
    theme: 'Environnement',
    text: `À marée basse, dans le delta du Saloum, au Sénégal, il faut accepter de perdre une chaussure. La vase monte jusqu’aux mollets et chaque pas réclame un effort. Penchée en avant, Awa Sarr enfonce de longues tiges vertes dans la boue, à un mètre les unes des autres. « Les jeunes de Dakar viennent planter une matinée, prennent des photos et repartent, dit-elle en riant. Nous, on reste pour voir ce qui pousse. »

À Ndiorane, village de pêcheurs où elle est née, la mangrove avait presque disparu dans les années quatre-vingt-dix. La sécheresse avait rendu l’eau trop salée et l’on coupait les palétuviers pour fumer le poisson. Personne ne s’en inquiétait vraiment, jusqu’à ce que les prises se mettent à diminuer. Or c’est entre les racines de ces arbres que les poissons se reproduisent et que les huîtres s’accrochent. « Nous avions brûlé notre propre garde-manger », résume Awa Sarr.

En 2009, une première campagne de plantation, financée de l’extérieur, s’est soldée par un échec cuisant. Les responsables, pressés d’annoncer des chiffres, avaient fait planter des milliers de tiges sur un banc de sable où rien ne pouvait tenir. Deux ans plus tard, il n’en restait pratiquement aucune. Les femmes du village, qui récoltent les coquillages et connaissent chaque bras d’eau, avaient pourtant signalé que l’endroit était mal choisi. On ne les avait pas consultées ; on les avait seulement payées à la journée.

C’est de cette déception qu’est né leur groupement. Elles sont aujourd’hui quarante-deux à décider elles-mêmes où planter, à quel moment et avec quelle espèce. Elles ont surtout imposé une règle qui a fait grincer des dents : pendant quatre mois, la récolte des huîtres est interdite dans certaines zones. Les premières saisons ont été difficiles, car il fallait bien vivre. Pour compenser, le groupement a installé des ruches dans les palétuviers, dont le miel, légèrement salé, se vend désormais jusque dans les hôtels de la côte.

Les résultats sont visibles, même s’il convient de rester prudent. Les arbres ont recolonisé plusieurs kilomètres de rives, les huîtres sont plus grosses et des oiseaux que les enfants ne connaissaient que par les récits de leurs grands-parents sont revenus. Mais la mer, elle, continue de monter, et aucune plantation ne suffira à l’arrêter. « Certains visiteurs voudraient entendre que nous avons sauvé la planète, soupire Awa Sarr. Nous avons gagné du temps, ce qui n’est déjà pas si mal. »

Le groupement reçoit maintenant des délégations venues d’autres régions, voire d’autres pays. Il leur demande deux choses : des bottes et de la patience. Quant aux entreprises qui proposent de financer des arbres en échange d’un panneau à leur nom, elles ne sont pas forcément éconduites. Elles doivent toutefois s’engager à payer également l’entretien pendant cinq ans. Jusqu’à présent, une seule a signé.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle idée se dégage de l’ensemble du texte ?', options: ['Le savoir et la persévérance des habitantes ont fait la différence.', 'L’argent des entreprises est indispensable pour protéger la nature.', 'Les plantations permettront d’arrêter la montée des eaux.'], answer: 0, evidence: 'Elles sont aujourd’hui quarante-deux à décider elles-mêmes où planter, à quel moment et avec quelle espèce', explain: 'Erfolg kam, als die Frauen selbst entschieden. Die Firmen spielen kaum eine Rolle, und den Meeresanstieg stoppt laut Text keine Pflanzung.' },
      { id: 'q2', kind: 'opinion', prompt: 'Que laisse entendre Awa Sarr au sujet des jeunes de Dakar ?', options: ['Ils plantent mieux que les habitantes du village.', 'Ils devraient être payés pour le travail accompli.', 'Ils s’engagent de manière plutôt superficielle.'], answer: 2, evidence: 'viennent planter une matinée, prennent des photos et repartent', explain: 'Ein Morgen, ein paar Fotos, dann weg: Das ist freundlicher Spott. Von Bezahlung ist nur bei den Frauen im Jahr 2009 die Rede.' },
      { id: 'q3', kind: 'detail', prompt: 'Qu’est-ce qui a alerté les habitants dans les années quatre-vingt-dix ?', options: ['Le manque de bois nécessaire pour fumer le poisson', 'La baisse des quantités de poisson pêchées', 'Le goût trop salé de l’eau du village'], answer: 1, evidence: 'jusqu’à ce que les prises se mettent à diminuer', explain: '«Les prises» sind die Fänge. Holz und Salzwasser erklären, warum die Mangrove verschwand, aber beunruhigt hat erst der Rückgang der Fische.' },
      { id: 'q4', kind: 'detail', prompt: 'Pourquoi la campagne de 2009 a-t-elle échoué ?', options: ['Les femmes du village refusaient d’y participer.', 'Le financement s’est arrêté au bout de deux ans.', 'Le terrain choisi ne convenait pas aux arbres.'], answer: 2, evidence: 'avaient fait planter des milliers de tiges sur un banc de sable où rien ne pouvait tenir', explain: 'Die Sandbank war ungeeignet. Die Frauen haben mitgearbeitet, man hörte nur nicht auf sie.' },
      { id: 'q5', kind: 'detail', prompt: 'À quoi sert la production de miel ?', options: ['À attirer de nouveau les oiseaux disparus', 'À remplacer une partie des revenus perdus', 'À financer l’accueil des délégations étrangères'], answer: 1, evidence: 'Pour compenser, le groupement a installé des ruches dans les palétuviers', explain: 'Der Honig gleicht die vier Monate ohne Austernernte aus. Vögel und Delegationen kommen im Text vor, haben aber nichts mit dem Honig zu tun.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que suggère la dernière phrase du texte ?', options: ['Peu d’entreprises sont prêtes à s’engager durablement.', 'Le groupement refuse par principe l’argent du privé.', 'Les conditions du groupement sont jugées illégales.'], answer: 0, evidence: 'Jusqu’à présent, une seule a signé', explain: 'Fünf Jahre Unterhalt schrecken fast alle ab. Das Geld wird aber nicht grundsätzlich abgelehnt: «pas forcément éconduites».' },
    ],
    words: [
      { fr: 'la vase', de: 'der Schlick, der Schlamm' },
      { fr: 'le palétuvier', de: 'der Mangrovenbaum' },
      { fr: 'le garde-manger', de: 'die Vorratskammer' },
      { fr: 'l’échec cuisant (m.)', de: 'der bittere Misserfolg' },
      { fr: 'le coquillage', de: 'die Muschel' },
      { fr: 'la ruche', de: 'der Bienenstock' },
      { fr: 'faire grincer des dents', de: 'Unmut auslösen' },
      { fr: 'éconduire', de: 'abweisen' },
      { fr: 'l’entretien (m.)', de: 'die Pflege, der Unterhalt' },
    ],
  },
  {
    id: 're-3',
    format: 'text',
    title: 'J’ai arrêté de tout savoir',
    theme: 'Médias',
    text: `Il y a six mois, j’ai commis un acte que mes confrères jugent inavouable : j’ai supprimé de mon téléphone toutes les alertes d’information. Je suis pourtant journaliste. C’est un peu comme si un boulanger annonçait qu’il ne digère plus le pain.

Qu’on se rassure, je n’ai pas rejoint ceux qui déclarent, avec un brin de fierté, qu’ils « ne suivent plus l’actualité ». Leur fatigue, je la comprends ; leur solution me gêne. On peut difficilement se plaindre d’être mal gouverné et refuser de savoir par qui. Fermer les yeux est un luxe réservé à ceux que les décisions politiques ne touchent guère. La voisine qui attend une place en crèche, elle, a tout intérêt à lire ce que prépare sa commune.

Ce que j’ai quitté, ce n’est donc pas l’information, mais son bruit. Pendant des années, mon téléphone a vibré trente fois par jour pour m’apprendre qu’un ministre allait peut-être parler, qu’il parlait, puis qu’il avait parlé. Chaque message se présentait comme urgent, et aucun ne m’expliquait quoi que ce soit. J’étais au courant de tout et je ne comprenais rien. Le soir, lorsque ma fille me demandait ce qui s’était passé dans le monde, je pouvais réciter dix titres sans être capable d’en commenter un seul.

Désormais, je lis un journal le matin et j’écoute une longue émission le soir. J’ai découvert avec une certaine honte que la plupart des nouvelles supportent très bien d’attendre douze heures. Certaines, d’ailleurs, meurent en chemin : la polémique qui enflammait les réseaux à dix heures n’intéresse plus personne au dîner. Bien sûr, il m’arrive d’être le dernier à apprendre une démission ou une victoire. Mes collègues me regardent alors comme si je sortais d’une grotte. Je m’en remets assez vite.

On m’objectera que tout le monde n’a pas une heure à consacrer à la lecture, et que ces alertes sont parfois le seul lien de gens pressés avec l’actualité. L’argument est sérieux. Il m’arrive même de penser que ma cure ressemble à ces régimes que seuls suivent ceux qui mangent déjà bien. Mais à qui la faute, si l’on ne propose aux gens pressés que des miettes ? Un bon résumé de cinq minutes, clair et vérifié, leur rendrait davantage service que trente frissons par jour.

C’est là que ma profession devrait balayer devant sa porte. Nous accusons volontiers les plateformes de voler l’attention du public, alors que nos propres rédactions mesurent le succès d’un article au nombre de clics obtenus en une heure. Tant que nous récompenserons la vitesse, nous fabriquerons de l’inquiétude plutôt que du savoir, et nous nous étonnerons ensuite que les lecteurs nous fuient.

Je n’ai pas de recette miracle, et je me garderai bien de donner des leçons. Il se peut même que je réactive un jour une alerte, une seule : celle de la météo. Au moins, quand elle se trompe, tout le monde en rit.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle thèse l’auteur défend-il ?', options: ['Il faut se protéger de l’actualité en cessant de la suivre.', 'Il faut confier l’information à des plateformes spécialisées.', 'Il faut s’informer moins souvent, mais plus en profondeur.'], answer: 2, evidence: 'Ce que j’ai quitté, ce n’est donc pas l’information, mais son bruit', explain: 'Er will weniger Lärm, nicht weniger Information. Wer gar nichts mehr verfolgt, wird im zweiten Absatz ausdrücklich kritisiert.' },
      { id: 'q2', kind: 'opinion', prompt: 'Pourquoi l’auteur parle-t-il du boulanger ?', options: ['Pour souligner avec humour ce que son geste a de paradoxal', 'Pour dénoncer la baisse de qualité dans tous les métiers', 'Pour comparer le prix d’un journal à celui du pain'], answer: 0, evidence: 'C’est un peu comme si un boulanger annonçait qu’il ne digère plus le pain', explain: 'Ein Journalist ohne Nachrichten ist so paradox wie ein Bäcker, der kein Brot verträgt. Es geht um Selbstironie, nicht um Qualität oder Preise.' },
      { id: 'q3', kind: 'opinion', prompt: 'Que reproche-t-il à ceux qui ne suivent plus l’actualité ?', options: ['De propager des informations qu’ils n’ont pas pris la peine de vérifier', 'D’oublier les gens dont la vie dépend des décisions politiques', 'D’inventer une fatigue qu’ils ne ressentent pas réellement'], answer: 1, evidence: 'Fermer les yeux est un luxe réservé à ceux que les décisions politiques ne touchent guère', explain: 'Wegschauen ist ein Luxus. Die Müdigkeit dieser Leute nimmt er ernst: «Leur fatigue, je la comprends».' },
      { id: 'q4', kind: 'detail', prompt: 'Qu’a-t-il constaté depuis qu’il a changé ses habitudes ?', options: ['Beaucoup de nouvelles perdent leur importance en quelques heures.', 'Ses collègues commencent peu à peu à suivre son exemple.', 'Sa fille s’intéresse davantage à ce qui se passe ailleurs dans le monde.'], answer: 0, evidence: 'la polémique qui enflammait les réseaux à dix heures n’intéresse plus personne au dîner', explain: 'Viele Meldungen sterben «en chemin». Die Kollegen staunen über ihn, sie machen es nicht nach.' },
      { id: 'q5', kind: 'opinion', prompt: 'Comment réagit-il à l’objection sur les gens pressés ?', options: ['Il la rejette, car chacun peut selon lui trouver une heure par jour.', 'Il la reconnaît, puis réclame pour eux une offre de meilleure qualité.', 'Il l’accepte et admet que les alertes restent pour eux la meilleure solution.'], answer: 1, evidence: 'Un bon résumé de cinq minutes, clair et vérifié, leur rendrait davantage service que trente frissons par jour', explain: 'Typische Konzession: «L’argument est sérieux», dann folgt «Mais». Er verlangt gute Kurzformate, keine Rückkehr zu den Alerts.' },
      { id: 'q6', kind: 'detail', prompt: 'Que reproche-t-il à sa propre profession ?', options: ['De ne pas assez utiliser les outils des grandes plateformes', 'De mépriser les lecteurs qui manquent de culture politique', 'De critiquer chez les autres ce qu’elle pratique elle-même'], answer: 2, evidence: 'alors que nos propres rédactions mesurent le succès d’un article au nombre de clics obtenus en une heure', explain: '«Balayer devant sa porte» heisst: vor der eigenen Tür kehren. Die Redaktionen jagen selbst nach Klicks, genau wie die Plattformen.' },
    ],
    words: [
      { fr: 'l’alerte (f.)', de: 'die Push-Meldung, der Alarm' },
      { fr: 'inavouable', de: 'nicht einzugestehen, beschämend' },
      { fr: 'un brin de', de: 'ein Hauch von' },
      { fr: 'la crèche', de: 'die Kita' },
      { fr: 'la polémique', de: 'der öffentliche Streit' },
      { fr: 'la miette', de: 'der Krümel' },
      { fr: 'la rédaction', de: 'die Redaktion' },
      { fr: 'balayer devant sa porte', de: 'vor der eigenen Tür kehren' },
      { fr: 'se garder de (faire)', de: 'sich hüten (etwas zu tun)' },
    ],
  },
  {
    id: 're-4',
    format: 'text',
    title: 'Les mathématiques par moins dix',
    theme: 'Éducation',
    text: `Il fait moins dix degrés ce matin-là à Sainte-Ursanne-du-Lac, au nord de Québec, et la classe de quatrième année de Maude Tremblay est dehors depuis une heure. Assis sur des bûches, vingt-deux enfants emmitouflés jusqu’aux yeux calculent la hauteur d’un sapin à l’aide de son ombre. Le crayon est attaché à la mitaine. « L’encre gèle, le crayon jamais », explique un garçon avec le sérieux d’un vieux professeur.

L’école du village passe deux matinées par semaine en forêt, de septembre à juin. En dessous de moins vingt, ou lorsque le vent se lève, tout le monde rentre. Le reste du temps, on y apprend ce qui figure au programme, ni plus ni moins : les fractions avec des pommes de pin, l’histoire en suivant une ancienne route de bûcherons. L’enseignante insiste sur ce point, car on la soupçonne régulièrement d’organiser des promenades. « Si mes élèves reviennent avec les joues rouges, tant mieux, mais ils doivent surtout revenir avec un problème résolu. »

L’expérience a commencé il y a quatre ans, presque par accident. À la suite d’une fuite d’eau, une partie du bâtiment avait dû être fermée pendant plusieurs semaines. Plutôt que d’entasser les élèves dans le gymnase, Maude Tremblay les avait emmenés sous les arbres. Les enfants agités s’étaient calmés, tandis que des élèves très discrets s’étaient mis à prendre la parole. Une fois les travaux terminés, personne n’avait eu envie de revenir à l’ancien horaire.

Personne, ou presque. Certains parents s’inquiétaient pour les résultats, d’autres pour les rhumes. Martin Gagnon, père de deux filles, faisait partie des sceptiques. Il raconte qu’il avait même menacé de changer d’établissement. Ce qui l’a fait évoluer n’est pas un discours, mais une journée passée sur place, au cours de laquelle il a vu sa cadette, qui détestait lire, déchiffrer pendant vingt minutes un guide des champignons. Il n’est pas devenu pour autant un défenseur aveugle du projet : à ses yeux, il reste à prouver que ces acquis se maintiennent au secondaire.

La directrice partage en partie cette prudence. Les évaluations internes montrent que les élèves ont progressé en sciences et que les absences pour maladie sont moins nombreuses qu’auparavant. En orthographe, toutefois, aucun changement notable n’a été observé. Elle se refuse d’ailleurs à présenter la forêt comme un remède universel : « Une mauvaise leçon reste une mauvaise leçon, même sous un joli arbre. »

L’obstacle principal est ailleurs. Pour sortir en toute sécurité, il faut deux adultes par classe, donc un salaire supplémentaire, que des dons privés ont couvert jusqu’ici. En outre, toutes les familles n’ont pas les moyens d’acheter des vêtements adaptés. L’école a donc ouvert une armoire où chacun peut emprunter bottes et manteaux sans avoir à se justifier. D’autres établissements, y compris en plein centre de Montréal, songent à s’en inspirer. À défaut de forêt, l’un d’eux envisage de commencer par le parc d’à côté.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel est l’objectif de cet article ?', options: ['Convaincre les parents d’inscrire leurs enfants dans cette école', 'Présenter une expérience prometteuse sans en cacher les limites', 'Critiquer le manque de moyens des écoles situées à la campagne'], answer: 1, evidence: 'En orthographe, toutefois, aucun changement notable n’a été observé', explain: 'Der Artikel zeigt Fortschritte und Grenzen nebeneinander. Er wirbt nicht, und die Geldfrage ist nur ein Aspekt am Schluss.' },
      { id: 'q2', kind: 'opinion', prompt: 'Contre quelle idée Maude Tremblay se défend-elle ?', options: ['Ses sorties seraient de simples moments de détente.', 'Ses élèves seraient exposés à un danger permanent.', 'Ses cours suivraient de trop près le programme.'], answer: 0, evidence: 'on la soupçonne régulièrement d’organiser des promenades', explain: 'Man verdächtigt sie, nur Spaziergänge zu machen. Dass sie dem Lehrplan folgt, betont sie selbst, das ist kein Vorwurf.' },
      { id: 'q3', kind: 'detail', prompt: 'Comment le projet a-t-il débuté ?', options: ['Une demande de plusieurs parents a convaincu l’école.', 'Un don privé a permis d’engager un second adulte.', 'Un problème dans les locaux a obligé à improviser.'], answer: 2, evidence: 'À la suite d’une fuite d’eau, une partie du bâtiment avait dû être fermée pendant plusieurs semaines', explain: 'Ein Wasserschaden war der Auslöser, «presque par accident». Die Spenden zahlen das Projekt heute, sie haben es nicht gestartet.' },
      { id: 'q4', kind: 'detail', prompt: 'Qu’est-ce qui a fait changer d’avis Martin Gagnon ?', options: ['Ce qu’il a observé lui-même chez sa fille', 'Les arguments présentés par la directrice', 'Les bons résultats obtenus au secondaire'], answer: 0, evidence: 'Ce qui l’a fait évoluer n’est pas un discours, mais une journée passée sur place', explain: 'Er sah seine Tochter freiwillig lesen. Reden haben ihn gerade nicht überzeugt, und für die Sekundarstufe fehlen ihm noch die Beweise.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que veut dire la directrice en parlant d’« une mauvaise leçon » ?', options: ['Les leçons en forêt sont souvent moins bien préparées.', 'La forêt convient mal à l’enseignement de l’orthographe.', 'Le lieu ne remplace pas la qualité de l’enseignement.'], answer: 2, evidence: 'Une mauvaise leçon reste une mauvaise leçon, même sous un joli arbre', explain: 'Der schöne Ort allein genügt nicht. Sie sagt nicht, dass die Lektionen im Wald schlecht seien.' },
      { id: 'q6', kind: 'detail', prompt: 'Quelle est la difficulté majeure du projet ?', options: ['L’opposition persistante de nombreuses familles', 'Le coût de l’encadrement nécessaire à chaque sortie', 'L’absence d’espaces naturels à proximité des écoles'], answer: 1, evidence: 'il faut deux adultes par classe, donc un salaire supplémentaire', explain: '«L’obstacle principal» ist der zweite Lohn. Fehlender Wald betrifft nur interessierte Stadtschulen, und die behelfen sich mit einem Park.' },
    ],
    words: [
      { fr: 'emmitouflé, emmitouflée', de: 'dick eingepackt' },
      { fr: 'la bûche', de: 'das Holzscheit, der Holzklotz' },
      { fr: 'la mitaine (Québec)', de: 'der Fäustling' },
      { fr: 'la fuite d’eau', de: 'das Wasserleck' },
      { fr: 'entasser', de: 'zusammenpferchen' },
      { fr: 'la cadette', de: 'die jüngere Tochter' },
      { fr: 'les acquis (m. pl.)', de: 'das Gelernte, die Errungenschaften' },
      { fr: 'à défaut de', de: 'mangels, in Ermangelung von' },
    ],
  },
  {
    id: 're-5',
    format: 'text',
    title: 'Le retour gratuit coûte cher',
    theme: 'Consommation',
    text: `Ma belle-sœur est une femme raisonnable. Elle trie ses déchets, elle éteint la lumière en sortant et elle regarde de travers ceux qui prennent l’ascenseur pour un étage. La semaine dernière, elle a commandé sept robes pour un mariage. Elle en a gardé une. Les six autres sont reparties le lendemain, dans le même carton, « puisque c’est gratuit ».

Je ne lui jetterai pas la pierre : j’ai fait la même chose avec des chaussures de randonnée. Le système est conçu pour que nous n’y pensions pas. Une étiquette est déjà imprimée, le colis se dépose au coin de la rue, l’argent revient en trois jours. Tout est fait pour que l’hésitation ne coûte rien, du moins en apparence. Car gratuit signifie rarement que personne ne paie. Cela signifie, en général, qu’on a oublié de nous dire qui.

Le chauffeur-livreur, par exemple, qui passe deux fois au lieu d’une et dont le salaire, lui, ne double pas. L’air que nous respirons, évidemment. Le petit commerçant du centre, qui conseille, repasse, range, et ne peut pas se permettre de racheter les erreurs de ses clients. Et, pour finir, nous tous, puisque les frais de retour sont discrètement intégrés dans les prix. Celui qui choisit avec soin finance ainsi celui qui transforme son salon en cabine d’essayage.

Quant aux articles renvoyés, on imagine volontiers qu’ils retrouvent sagement leur place dans un rayon. Une ancienne employée d’un entrepôt, que j’ai rencontrée à Mons, m’a décrit une réalité moins rassurante. Il faut ouvrir, vérifier, nettoyer, plier, emballer de nouveau. Pour un tee-shirt vendu au prix d’un sandwich, l’opération n’en vaut pas la peine. Elle m’a confié que des vêtements parfaitement neufs finissaient dans des sacs destinés à la destruction.

Faut-il alors interdire les retours ? Ce serait oublier un peu vite pourquoi ils existent. Acheter à distance sans pouvoir changer d’avis reviendrait à signer un chèque en blanc, et les premières victimes seraient les personnes qui n’ont pas d’autre choix : celles qui vivent loin de tout, celles qui se déplacent difficilement, celles dont la taille n’est jamais en magasin. Pour elles, la vente en ligne n’est pas un caprice, mais une liberté.

La solution me paraît plus modeste. Que l’on conserve le droit de renvoyer, mais que l’on cesse de le présenter comme un cadeau. Quelques francs ou quelques euros suffiraient, à condition d’être remboursés lorsque l’article est défectueux ou mal décrit. Les vendeurs auraient par ailleurs intérêt à indiquer de vraies mesures, plutôt que des tailles qui varient d’une marque à l’autre comme la météo en avril.

J’ai soumis cette idée à ma belle-sœur. Elle m’a répondu qu’avec trois francs par robe, elle en aurait commandé deux. C’est exactement ce que je voulais entendre. Elle a ajouté que mes chaussures de randonnée, je les avais tout de même renvoyées deux fois. Cela, en revanche, je m’en serais bien passé.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle mesure l’auteur propose-t-il ?', options: ['Faire participer légèrement les clients aux frais de retour', 'Réserver les retours aux personnes éloignées des magasins', 'Supprimer le droit de retour pour les vêtements bon marché'], answer: 0, evidence: 'Quelques francs ou quelques euros suffiraient, à condition d’être remboursés lorsque l’article est défectueux ou mal décrit', explain: 'Er will einen kleinen Betrag, kein Verbot und keine Sonderrechte. Menschen fern der Läden nennt er nur als Argument gegen ein Verbot.' },
      { id: 'q2', kind: 'opinion', prompt: 'Quel ton l’auteur adopte-t-il envers sa belle-sœur ?', options: ['Sévère, car il condamne son égoïsme', 'Moqueur, mais il s’inclut dans la critique', 'Admiratif, car elle respecte l’environnement'], answer: 1, evidence: 'Je ne lui jetterai pas la pierre : j’ai fait la même chose avec des chaussures de randonnée', explain: '«Jeter la pierre» heisst verurteilen, und genau das tut er nicht. Das Lob am Anfang ist ironisch und bereitet den Widerspruch vor.' },
      { id: 'q3', kind: 'detail', prompt: 'Selon l’auteur, pourquoi le système est-il injuste envers certains clients ?', options: ['Les remboursements arrivent trop tard pour les plus modestes.', 'Les meilleurs conseils sont réservés aux clients réguliers.', 'Les acheteurs attentifs paient pour ceux qui renvoient beaucoup.'], answer: 2, evidence: 'Celui qui choisit avec soin finance ainsi celui qui transforme son salon en cabine d’essayage', explain: 'Die Rücksendekosten stecken in allen Preisen. Das Geld kommt laut Text schon nach drei Tagen zurück.' },
      { id: 'q4', kind: 'detail', prompt: 'Qu’apprend-on grâce à l’ancienne employée de Mons ?', options: ['Remettre un article en vente coûte parfois plus qu’il ne rapporte.', 'Beaucoup de vêtements sont renvoyés sales ou très abîmés.', 'Les entrepôts manquent de personnel pour vérifier tous les colis renvoyés.'], answer: 0, evidence: 'Pour un tee-shirt vendu au prix d’un sandwich, l’opération n’en vaut pas la peine', explain: 'Bei Billigware lohnt sich das Aufbereiten nicht. Vernichtet werden gerade «parfaitement neufs», also einwandfreie Kleider.' },
      { id: 'q5', kind: 'opinion', prompt: 'Pourquoi s’oppose-t-il à l’interdiction des retours ?', options: ['Elle ferait disparaître les emplois des chauffeurs-livreurs.', 'Elle pousserait les vendeurs à augmenter encore une fois tous leurs prix.', 'Elle pénaliserait ceux pour qui la vente en ligne est essentielle.'], answer: 2, evidence: 'les premières victimes seraient les personnes qui n’ont pas d’autre choix', explain: 'Es geht um Leute, die auf den Onlinehandel angewiesen sind. Fahrer und Preise kommen vor, aber nicht als Grund gegen ein Verbot.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que montre la réponse finale de la belle-sœur ?', options: ['Elle juge la proposition trop coûteuse pour les familles aux revenus modestes.', 'Elle confirme l’idée de l’auteur, tout en le remettant à sa place.', 'Elle promet de ne plus jamais acheter de vêtements en ligne.'], answer: 1, evidence: 'Elle a ajouté que mes chaussures de randonnée, je les avais tout de même renvoyées deux fois', explain: 'Mit Gebühr hätte sie weniger bestellt, das stützt ihn. Dann erinnert sie ihn an seine eigenen Rücksendungen.' },
    ],
    words: [
      { fr: 'le colis', de: 'das Paket' },
      { fr: 'jeter la pierre à qn', de: 'jemanden verurteilen' },
      { fr: 'le chauffeur-livreur', de: 'der Paketbote, der Lieferfahrer' },
      { fr: 'l’entrepôt (m.)', de: 'die Lagerhalle' },
      { fr: 'la cabine d’essayage', de: 'die Umkleidekabine' },
      { fr: 'défectueux, défectueuse', de: 'fehlerhaft, defekt' },
      { fr: 'signer un chèque en blanc', de: 'einen Blankoscheck ausstellen' },
      { fr: 'le caprice', de: 'die Laune' },
      { fr: 's’en passer', de: 'darauf verzichten' },
    ],
  },
  {
    id: 're-6',
    format: 'text',
    title: 'La paix se joue à la buanderie',
    theme: 'Vivre ensemble',
    text: `Les étrangers qui s’installent en Suisse s’attendent à tout : aux loyers, au prix du café, au silence du dimanche. Rien, en revanche, ne les prépare à la buanderie. Dans mon immeuble, à Lausanne, elle se trouve au sous-sol, entre les vélos et les caves. Deux machines, un séchoir, et surtout un calendrier. C’est là, et non au Parlement, que se négocie la vie en société.

Le principe paraît simple : chaque ménage dispose d’un jour. Le mien tombe un mardi sur deux. Le mardi en question, je suis la reine du sous-sol ; le mercredi matin, je ne suis plus rien. Malheur à celui qui oublie une chaussette dans le tambour ! Il retrouvera l’objet du délit sur sa boîte aux lettres, accompagné d’un petit mot. Ces billets forment un genre littéraire à part entière. Ils commencent par « Chers voisins » et se terminent par « Merci de votre compréhension », formule qui signifie, comme chacun sait, qu’on n’en aura aucune.

J’ai longtemps ri de ce système. Arrivée de Marseille, où ma machine tournait dans la cuisine à toute heure, j’y voyais la preuve d’un goût maladif pour le règlement. Avec les années, je me suis mise à en douter. Car enfin, que fait un groupe d’inconnus lorsqu’il doit partager une ressource limitée ? Il se bat ou il s’organise. Mon immeuble compte onze ménages, sept langues et au moins trois conceptions du mot « propre ». Or, en quatorze ans, personne n’y a jamais élevé la voix. On a certes beaucoup soupiré.

La buanderie a surtout un mérite que l’on ne soupçonne pas : elle oblige à se parler. L’hiver où je me suis cassé le bras, monsieur Pereira, du troisième, a proposé d’échanger son samedi contre mon mardi, puis de porter ma corbeille. Nous nous étions jusque-là contentés d’un bonjour dans l’escalier. C’est également au sous-sol que j’ai appris une naissance, deux divorces et la recette du poulet yassa. Aucune application de voisinage ne m’en aurait dit autant.

Je sais bien que cette histoire a son revers. Une infirmière qui travaille de nuit n’a que faire d’un créneau fixé par l’ancienneté, et l’on ne peut pas exiger d’une famille de cinq personnes qu’elle ne se salisse qu’une fois par quinzaine. Dans bien des maisons, la règle sert moins à partager qu’à surveiller, et ceux qui parlent mal la langue en font souvent les frais. Une règle que l’on n’a pas le droit de discuter cesse d’être une politesse.

La régie nous a annoncé le mois dernier son intention d’installer une petite machine dans chaque appartement. Ce sera pratique, et je serais de mauvaise foi si je prétendais le contraire. Pourtant, l’enthousiasme a été étonnamment tiède. Monsieur Pereira a demandé, l’air de rien, ce que deviendrait le local. J’ai suggéré qu’on y mette une table et quelques chaises. Un voisin a aussitôt voulu savoir comment on répartirait les jours.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel est le message principal de cette chronique ?', options: ['Les règles de voisinage devraient être abolies partout.', 'Une contrainte agaçante peut aussi créer du lien social.', 'Les immeubles suisses sont plus bruyants qu’on ne le croit.'], answer: 1, evidence: 'elle oblige à se parler', explain: 'Die Waschküche nervt, bringt die Leute aber ins Gespräch. Die Autorin kritisiert starre Regeln, will sie aber nicht abschaffen.' },
      { id: 'q2', kind: 'opinion', prompt: 'Que pense l’auteure de la formule « Merci de votre compréhension » ?', options: ['Elle y voit une menace polie plutôt qu’un remerciement.', 'Elle la trouve touchante et typique de l’humour local.', 'Elle regrette que les voisins l’emploient trop rarement.'], answer: 0, evidence: 'formule qui signifie, comme chacun sait, qu’on n’en aura aucune', explain: 'Ironie: Gemeint ist, dass es kein Verständnis geben wird. Als rührend empfindet sie die Zettel nicht.' },
      { id: 'q3', kind: 'opinion', prompt: 'Comment son regard sur le système a-t-il évolué ?', options: ['D’abord enthousiaste, elle s’est peu à peu lassée.', 'D’abord indifférente, elle a fini par s’y opposer.', 'D’abord moqueuse, elle en a reconnu l’efficacité.'], answer: 2, evidence: 'J’ai longtemps ri de ce système', explain: 'Zuerst lachte sie darüber, dann kamen Zweifel an ihrem Urteil: 14 Jahre ohne lauten Streit. «En douter» bezieht sich auf ihre alte Meinung, nicht auf das System.' },
      { id: 'q4', kind: 'detail', prompt: 'Qu’a fait monsieur Pereira lorsqu’elle était blessée ?', options: ['Il a modifié son propre tour pour lui rendre service.', 'Il lui a apporté chaque semaine un repas préparé.', 'Il a réclamé à la régie un horaire plus souple pour elle.'], answer: 0, evidence: 'a proposé d’échanger son samedi contre mon mardi', explain: 'Er tauschte seinen Waschtag. Das Pouletrezept hat sie ebenfalls im Keller erfahren, aber nicht als Hilfe nach dem Unfall.' },
      { id: 'q5', kind: 'opinion', prompt: 'Quelle critique du système l’auteure admet-elle ?', options: ['Il coûte trop cher aux familles nombreuses.', 'Il encourage certains voisins à se disputer.', 'Il s’adapte mal à la vie réelle de certains.'], answer: 2, evidence: 'Une infirmière qui travaille de nuit n’a que faire d’un créneau fixé par l’ancienneté', explain: 'Schichtarbeit und Kinder passen nicht zum starren Plan. Von Kosten ist keine Rede, und in ihrem Haus gab es nie lauten Streit.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que suggère la question du voisin à la fin du texte ?', options: ['Les locataires refuseront sans doute la nouvelle installation.', 'Le goût de l’organisation survivra à la buanderie.', 'Le local vide risque de provoquer un conflit grave.'], answer: 1, evidence: 'Un voisin a aussitôt voulu savoir comment on répartirait les jours', explain: 'Kaum ist der Raum frei, soll es wieder einen Plan geben: eine liebevolle Pointe. Einen ernsten Konflikt deutet nichts an.' },
    ],
    words: [
      { fr: 'la buanderie', de: 'die Waschküche' },
      { fr: 'le ménage', de: 'der Haushalt' },
      { fr: 'à part entière', de: 'vollwertig, eigenständig' },
      { fr: 'le créneau', de: 'das Zeitfenster' },
      { fr: 'l’ancienneté (f.)', de: 'die Dauer der Zugehörigkeit' },
      { fr: 'en faire les frais', de: 'die Leidtragenden sein' },
      { fr: 'la régie (Suisse)', de: 'die Liegenschaftsverwaltung' },
      { fr: 'être de mauvaise foi', de: 'unehrlich argumentieren' },
      { fr: 'l’air de rien', de: 'ganz beiläufig' },
    ],
  },
  {
    id: 're-7',
    format: 'text',
    title: 'Une chorale sur ordonnance',
    theme: 'Santé',
    mock: 1,
    text: `Le jeudi, à quatorze heures, une étrange rumeur monte du deuxième étage d’un centre de santé de Namur. On dirait une ruche, puis une sirène de bateau. « Tenez la note, sans forcer ! », lance Sophie Lambert, cheffe de chœur, à une vingtaine de personnes assises en demi-cercle. Certaines ont une petite bouteille d’oxygène posée à côté de leur chaise. Toutes souffrent d’une maladie chronique des poumons, et c’est leur médecin qui leur a conseillé de venir chanter.

L’initiative est née de la frustration d’une kinésithérapeute, Inès Delvaux. Ses patients connaissaient parfaitement les exercices de respiration qu’elle leur enseignait ; ils ne les faisaient simplement pas. « Souffler dans une paille devant un mur, avouez qu’il y a plus excitant », admet-elle. Un jour, elle a remarqué que l’un d’eux, d’ordinaire très essoufflé, fredonnait sans difficulté en remettant son manteau. Elle s’est alors renseignée, a découvert que des groupes semblables existaient à l’étranger et a convaincu une amie musicienne de tenter l’aventure.

Trois ans après, le groupe a même une liste d’attente. Chanter oblige en effet à inspirer rapidement et à expirer lentement, ce qui est précisément le but recherché. Les participants ne guérissent pas, et personne ne leur fait croire le contraire. Mais beaucoup disent monter plus facilement un escalier et, surtout, paniquer moins quand le souffle leur manque. Le docteur Karim Benali, pneumologue, suit l’expérience avec un intérêt mêlé de retenue. Il souligne que le nombre de personnes observées est encore trop faible pour que l’on puisse en tirer des conclusions définitives. Il recommande néanmoins l’activité, à condition qu’elle s’ajoute au traitement et ne le remplace en aucun cas.

Ce qui frappe le visiteur, c’est toutefois moins la technique que l’ambiance. Ancien maçon, Luc Romain était venu à reculons, persuadé de chanter comme une casserole. Depuis la mort de sa femme, il ne sortait plus guère que pour se rendre à la pharmacie. « Ici, quand je tousse, personne ne se retourne », dit-il. Il a fini par rejoindre le petit comité qui choisit le répertoire, où il défend avec passion les vieux succès de bal contre les amateurs d’opéra. Les deux camps ont conclu une trêve : une semaine sur deux.

Reste la question de l’argent. La séance n’est pas remboursée, si bien que le centre demande une contribution de trois euros, et que Sophie Lambert travaille en partie bénévolement. Elle s’en accommode pour le moment, tout en rappelant que l’enthousiasme n’est pas un modèle économique. Une demande de subvention a été déposée ; la réponse se fait attendre.

En juin, le groupe donnera son premier concert public dans la cour du centre. Certains ont le trac, d’autres ont déjà acheté leur tenue. Inès Delvaux, elle, ne chantera pas. Elle affirme que ses patients ont suffisamment souffert.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'De quoi traite principalement cet article ?', options: ['D’un nouveau traitement qui remplace peu à peu les médicaments', 'D’un chœur amateur formé par les médecins et le personnel d’un centre de santé', 'D’une activité artistique qui complète la prise en charge de malades'], answer: 2, evidence: 'à condition qu’elle s’ajoute au traitement et ne le remplace en aucun cas', explain: 'Das Singen ergänzt die Behandlung. Es ersetzt keine Medikamente, und es singen die Kranken, nicht das Personal.' },
      { id: 'q2', kind: 'detail', prompt: 'Quel problème Inès Delvaux rencontrait-elle avec ses patients ?', options: ['Ils négligeaient des exercices qu’ils savaient pourtant faire.', 'Ils avaient du mal à comprendre ce qu’elle leur expliquait.', 'Ils refusaient de venir au centre parce qu’ils étaient timides.'], answer: 0, evidence: 'ils ne les faisaient simplement pas', explain: 'Sie kannten die Übungen «parfaitement», machten sie aber nicht. Verständnis war also nicht das Problem.' },
      { id: 'q3', kind: 'detail', prompt: 'Quel changement les participants constatent-ils ?', options: ['Leur maladie recule au bout de quelques mois.', 'Ils gèrent mieux les moments où ils étouffent.', 'Ils n’ont plus besoin de leur bouteille d’oxygène.'], answer: 1, evidence: 'paniquer moins quand le souffle leur manque', explain: 'Sie geraten weniger in Panik. Der Text sagt klar, dass niemand geheilt wird, und die Sauerstoffflaschen stehen noch da.' },
      { id: 'q4', kind: 'opinion', prompt: 'Quelle est l’attitude du docteur Benali ?', options: ['Favorable, mais il réclame davantage de preuves', 'Sceptique, au point de déconseiller l’activité', 'Enthousiaste, car les résultats sont déjà établis'], answer: 0, evidence: 'le nombre de personnes observées est encore trop faible pour que l’on puisse en tirer des conclusions définitives', explain: '«Un intérêt mêlé de retenue»: Er empfiehlt das Singen, bleibt aber vorsichtig. Definitive Ergebnisse gibt es für ihn noch nicht.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que représente surtout ce groupe pour Luc Romain ?', options: ['Une chance de réaliser un ancien rêve de chanteur', 'Un moyen de discuter gratuitement avec un médecin', 'Un endroit où sa maladie ne le met plus à l’écart'], answer: 2, evidence: 'Ici, quand je tousse, personne ne se retourne', explain: 'Er fühlt sich nicht mehr angestarrt und kommt wieder unter Leute. Einen Sängertraum hatte er nie, er kam «à reculons».' },
      { id: 'q6', kind: 'opinion', prompt: 'Que veut dire Sophie Lambert au sujet de l’enthousiasme ?', options: ['Il diminue dès que les séances deviennent payantes pour tous.', 'Il ne permet pas à lui seul de faire durer le projet.', 'Il suffit pour attirer de nouveaux donateurs.'], answer: 1, evidence: 'l’enthousiasme n’est pas un modèle économique', explain: 'Begeisterung bezahlt auf Dauer keine Löhne. Über sinkende Motivation wegen der drei Euro sagt sie nichts.' },
    ],
    words: [
      { fr: 'le poumon', de: 'die Lunge' },
      { fr: 'le / la kinésithérapeute', de: 'der Physiotherapeut, die Physiotherapeutin' },
      { fr: 'fredonner', de: 'summen, vor sich hin singen' },
      { fr: 'à reculons', de: 'widerwillig, rückwärts' },
      { fr: 'chanter comme une casserole', de: 'schrecklich falsch singen' },
      { fr: 'la trêve', de: 'der Waffenstillstand' },
      { fr: 's’accommoder de', de: 'sich abfinden mit' },
      { fr: 'la subvention', de: 'der Förderbeitrag, die Subvention' },
      { fr: 'avoir le trac', de: 'Lampenfieber haben' },
    ],
  },
  {
    id: 're-8',
    format: 'text',
    title: 'Mes condoléances, signé : personne',
    theme: 'Technologie',
    mock: 1,
    text: `À la mort de mon père, j’ai reçu une quarantaine de messages. L’un d’eux était remarquable. Trois paragraphes équilibrés, pas une répétition, une citation bien choisie sur l’absence. Il m’avait émue, jusqu’à ce que je découvre le même texte, à deux mots près, sous la plume d’une autre connaissance. Ni l’une ni l’autre ne l’avait écrit. Elles l’avaient commandé à une machine, comme on commande une pizza.

Je précise d’emblée que je ne suis pas une nostalgique de la plume d’oie. Traductrice de métier, j’utilise chaque jour des outils d’intelligence artificielle, et je serais malhonnête de prétendre qu’ils ne me rendent aucun service. Pour rédiger un règlement, résumer un rapport ou répondre à un assureur, pourquoi se priver ? Personne n’a jamais pleuré en lisant une déclaration de sinistre, du moins pas à cause du style.

Mais certaines lettres ne servent pas à transmettre une information. Quand un ami m’écrit qu’il pense à moi, il ne m’apprend rien que je ne sache déjà. Ce qui compte, c’est qu’il se soit assis, qu’il ait cherché ses mots, qu’il les ait peut-être barrés. La maladresse est la trace de ce temps offert. Le plus beau billet que j’ai reçu cet hiver-là tenait en une ligne : « Je ne sais pas quoi te dire, alors je passe dimanche avec une soupe. » Aucun logiciel ne l’aurait proposé, ne serait-ce que parce qu’il aurait fallu apporter la soupe.

On me répondra que tout le monde n’est pas à l’aise avec l’écriture. C’est vrai, et j’ai trop fréquenté les bureaux pour ignorer combien une faute d’orthographe peut coûter à celui qui la commet. Mon voisin, arrivé d’Érythrée il y a cinq ans, se fait aider par son téléphone pour écrire à la maîtresse de son fils. Il sait très exactement ce qu’il veut dire ; il lui manque la forme. Dans son cas, l’outil n’efface pas une voix, il la rend audible. Je n’ai aucune envie de faire la morale à cet homme.

La frontière ne passe donc pas entre ceux qui utilisent la machine et ceux qui s’en abstiennent. Elle passe entre ceux qui ont quelque chose à dire et ceux qui s’en remettent à elle pour ne pas avoir à y penser. Les premiers corrigent, protestent, ajoutent un détail. Les seconds copient, collent et s’estiment quittes.

Faudrait-il signaler ces textes par une mention obligatoire ? L’idée circule, et elle part d’une bonne intention. Je doute cependant qu’on puisse régler la sincérité par décret. On a toujours pu acheter des cartes de vœux déjà imprimées, et nul n’y voyait un scandale ; au moins, elles ne faisaient pas semblant.

Je suggère plutôt une règle personnelle, que chacun peut suivre sans loi ni police : si l’idée que le destinataire apprenne comment le message a été écrit vous met mal à l’aise, recommencez. Ce sera plus court, sans doute moins élégant. Et si vraiment rien ne vient, il reste la soupe.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle est la thèse de l’auteure ?', options: ['Les outils d’écriture automatique devraient être réservés aux professionnels.', 'Dans les messages personnels, l’effort compte plus que la perfection.', 'Les textes produits par des machines manquent toujours de style.'], answer: 1, evidence: 'La maladresse est la trace de ce temps offert', explain: 'Entscheidend ist die geschenkte Zeit. Den Stil der Maschine lobt sie sogar: Der Text war «remarquable».' },
      { id: 'q2', kind: 'detail', prompt: 'Qu’est-ce qui a changé son regard sur le message reçu ?', options: ['La citation était attribuée au mauvais écrivain.', 'L’expéditrice lui a avoué ne pas en être l’auteure.', 'Une autre lettre reçue était quasiment identique.'], answer: 2, evidence: 'jusqu’à ce que je découvre le même texte, à deux mots près, sous la plume d’une autre connaissance', explain: 'Sie fand fast denselben Text bei einer anderen Bekannten. Ein Geständnis kommt im Text nicht vor.' },
      { id: 'q3', kind: 'opinion', prompt: 'Comment juge-t-elle l’usage de l’intelligence artificielle au travail ?', options: ['Elle l’accepte sans difficulté pour les textes pratiques.', 'Elle s’en méfie, car il menace le métier de traductrice.', 'Elle s’y résigne, faute de pouvoir faire autrement.'], answer: 0, evidence: 'Pour rédiger un règlement, résumer un rapport ou répondre à un assureur, pourquoi se priver ?', explain: '«Pourquoi se priver ?» ist eine rhetorische Frage und heisst: gern benutzen. Eine Bedrohung für ihren Beruf erwähnt sie nicht.' },
      { id: 'q4', kind: 'opinion', prompt: 'Pourquoi évoque-t-elle son voisin ?', options: ['Pour regretter que l’école communique mal avec les familles', 'Pour montrer que l’outil peut aider quelqu’un à s’exprimer', 'Pour prouver que les fautes d’orthographe sont sans importance'], answer: 1, evidence: 'l’outil n’efface pas une voix, il la rend audible', explain: 'Der Nachbar weiss, was er sagen will, ihm fehlt nur die Form. Dass Fehler teuer sein können, betont sie ausdrücklich.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que pense-t-elle d’une mention obligatoire ?', options: ['Elle la juge bien intentionnée, mais inefficace.', 'Elle la réclame pour les messages de condoléances.', 'Elle la considère comme une atteinte à la liberté.'], answer: 0, evidence: 'Je doute cependant qu’on puisse régler la sincérité par décret', explain: 'Gute Absicht, aber Ehrlichkeit lässt sich nicht verordnen. Von Freiheit oder Zensur spricht sie nicht.' },
      { id: 'q6', kind: 'opinion', prompt: 'Comment comprendre la dernière phrase ?', options: ['Mieux vaut offrir un cadeau qu’écrire à un proche.', 'Il est inutile d’écrire quand on manque vraiment de talent.', 'Un geste concret peut remplacer les mots qui manquent.'], answer: 2, evidence: 'Et si vraiment rien ne vient, il reste la soupe', explain: 'Die Suppe steht für echte Anwesenheit. Schreiben bleibt sinnvoll, auch unbeholfen, und die Suppe ist kein Ersatz aus Bequemlichkeit.' },
    ],
    words: [
      { fr: 'les condoléances (f. pl.)', de: 'das Beileid' },
      { fr: 'd’emblée', de: 'gleich zu Beginn' },
      { fr: 'la déclaration de sinistre', de: 'die Schadenmeldung' },
      { fr: 'la maladresse', de: 'die Unbeholfenheit' },
      { fr: 'barrer', de: 'durchstreichen' },
      { fr: 's’en remettre à', de: 'sich verlassen auf, überlassen' },
      { fr: 's’estimer quitte', de: 'meinen, seine Schuldigkeit getan zu haben' },
      { fr: 'faire semblant', de: 'so tun als ob' },
      { fr: 'le / la destinataire', de: 'der Empfänger, die Empfängerin' },
    ],
  },
  {
    id: 're-9',
    format: 'text',
    title: 'Le village qui a déplacé son banc',
    theme: 'Voyages',
    mock: 2,
    text: `Pendant un siècle, le banc rouge de Praz-Riond, en Valais, n’a intéressé que des promeneurs fatigués. Puis une voyageuse suivie par des centaines de milliers de personnes s’y est photographiée au lever du soleil, face au glacier. C’était en juin, il y a trois ans. En août, on faisait la queue dès cinq heures du matin pour s’asseoir trente secondes sur quelques planches de bois.

Le hameau compte soixante-quatre habitants, une chapelle et une fontaine. Il a vu arriver jusqu’à neuf cents visiteurs par jour, dont la plupart repartaient sans même avoir bu un café. Les prés étaient piétinés, les voitures bloquaient le tracteur et l’on retrouvait des inconnus en train de pique-niquer dans les jardins. « Un monsieur m’a demandé de rentrer mon linge, parce qu’il gâchait la vue », raconte Odile Favre, soixante-dix-huit ans, qui hésite encore entre la colère et le fou rire.

La commune a d’abord réagi comme on le fait partout : des panneaux, puis des barrières, enfin des amendes. Rien n’y a fait. Les panneaux eux-mêmes sont devenus des sujets de photo. Certains réclamaient la fermeture pure et simple de la route aux non-résidents, tandis que l’aubergiste, qui avait enfin remboursé ses dettes, suppliait qu’on n’en fasse rien. Les réunions se terminaient tard et mal.

C’est un adolescent, Loïc, qui a débloqué la situation en posant une question que chacun jugeait trop bête pour être formulée : pourquoi ne pas enlever le banc ? L’objet a donc été démonté un soir de novembre, sans annonce. On l’a installé à quarante-cinq minutes de marche, dans un endroit que la commune indique volontiers à qui le demande, à la mairie ou à l’auberge, mais jamais en ligne. Au village, un simple panneau explique : « Le banc est parti se reposer. Vous pouvez le rejoindre à pied. »

L’effet a dépassé les attentes. Les visiteurs sont environ cinq fois moins nombreux, mais ils restent plus longtemps. Obligés de demander leur chemin, ils engagent la conversation, déjeunent sur place et, parfois, réservent une chambre. À la surprise générale, le chiffre d’affaires de l’auberge n’a baissé que légèrement. Odile Favre a même accepté de guider quelques groupes, à condition que les téléphones demeurent dans les sacs jusqu’à l’arrivée.

Tout n’est pas réglé pour autant. Des coordonnées finissent toujours par circuler, et la commune s’attend à devoir déplacer le banc de nouveau. Une spécialiste du tourisme, consultée à titre amical, met par ailleurs en garde contre un excès d’optimisme : ce qui fonctionne pour un banc ne s’applique ni à une cascade ni à une cathédrale. Des villages voisins craignent en outre d’hériter des foules que Praz-Riond ne veut plus. On leur a proposé de réfléchir ensemble à des navettes et à un accueil commun ; une première rencontre est prévue au printemps. Loïc y est invité. Il a prévenu qu’il viendrait avec d’autres questions bêtes.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel titre résumerait le mieux cet article ?', options: ['Comment un village a découragé les visites trop rapides', 'Comment un village a interdit son accès aux touristes', 'Comment un village s’est enrichi grâce à une photo'], answer: 0, evidence: 'Les visiteurs sont environ cinq fois moins nombreux, mais ils restent plus longtemps', explain: 'Der Massenandrang ging zurück, Gäste sind weiter willkommen. Die Sperrung der Strasse wurde nur diskutiert.' },
      { id: 'q2', kind: 'detail', prompt: 'Que reprochait-on surtout aux visiteurs de la première période ?', options: ['Ils abîmaient volontairement le banc et la chapelle.', 'Ils gênaient la vie locale sans apporter grand-chose au village.', 'Ils dépensaient trop et faisaient monter tous les prix.'], answer: 1, evidence: 'la plupart repartaient sans même avoir bu un café', explain: 'Zertrampelte Wiesen, blockierter Traktor, kaum Konsum. Absichtliche Schäden oder steigende Preise erwähnt der Text nicht.' },
      { id: 'q3', kind: 'opinion', prompt: 'Quelle est la réaction d’Odile Favre à la demande du touriste ?', options: ['Elle a fini par lui donner entièrement raison.', 'Elle en garde une profonde tristesse.', 'Elle la trouve aussi choquante que comique.'], answer: 2, evidence: 'qui hésite encore entre la colère et le fou rire', explain: '«Le fou rire» ist der Lachanfall: Sie schwankt zwischen Wut und Lachen. Trauer oder Zustimmung zeigt sie nicht.' },
      { id: 'q4', kind: 'opinion', prompt: 'Pourquoi l’aubergiste s’opposait-il à la fermeture de la route ?', options: ['L’affluence lui avait permis d’assainir ses finances.', 'La route était nécessaire au passage des tracteurs.', 'La mesure lui semblait contraire à l’esprit du village.'], answer: 0, evidence: 'l’aubergiste, qui avait enfin remboursé ses dettes, suppliait qu’on n’en fasse rien', explain: 'Dank der Gäste war er seine Schulden los. Der Traktor kommt nur vor, weil parkierte Autos ihn blockierten.' },
      { id: 'q5', kind: 'detail', prompt: 'Comment peut-on aujourd’hui trouver le banc ?', options: ['En suivant les indications publiées en ligne par la commune', 'En consultant le plan affiché à l’entrée du village', 'En s’adressant directement aux gens sur place'], answer: 2, evidence: 'la commune indique volontiers à qui le demande, à la mairie ou à l’auberge, mais jamais en ligne', explain: 'Man muss vor Ort fragen. Online steht nichts, und die Tafel im Dorf verrät nur, dass man die Bank zu Fuss erreicht.' },
      { id: 'q6', kind: 'opinion', prompt: 'Quelle réserve la spécialiste du tourisme exprime-t-elle ?', options: ['Les visiteurs finiront par se lasser de cette région.', 'La solution ne peut pas être copiée n’importe où.', 'Les villages voisins refuseront toute coopération.'], answer: 1, evidence: 'ce qui fonctionne pour un banc ne s’applique ni à une cascade ni à une cathédrale', explain: 'Eine Bank lässt sich verschieben, ein Wasserfall nicht. Die Nachbardörfer haben zwar Bedenken, aber ein Treffen ist geplant.' },
    ],
    words: [
      { fr: 'le hameau', de: 'der Weiler' },
      { fr: 'piétiner', de: 'zertrampeln' },
      { fr: 'l’amende (f.)', de: 'die Busse' },
      { fr: 'gâcher', de: 'verderben' },
      { fr: 'supplier', de: 'anflehen' },
      { fr: 'débloquer', de: 'lösen, in Gang bringen' },
      { fr: 'le chiffre d’affaires', de: 'der Umsatz' },
      { fr: 'mettre en garde contre', de: 'warnen vor' },
      { fr: 'la navette', de: 'der Pendelbus' },
    ],
  },
  {
    id: 're-10',
    format: 'text',
    title: 'Dix mille pas, et après ?',
    theme: 'Sport',
    mock: 2,
    text: `Dimanche dernier, au bord du lac, j’ai vu un homme marcher en rond autour d’une poubelle. Il tenait son poignet devant lui, l’air soucieux. Il lui manquait, m’a-t-il expliqué, quatre cents pas pour atteindre son objectif du jour. Il a fait onze fois le tour de la poubelle, puis il est rentré chez lui, soulagé. Le coucher de soleil, qui était splendide, n’a pas eu droit à un regard.

J’entraîne des coureurs amateurs depuis vingt ans, et je serais mal placée pour dire du mal du mouvement. Je reconnais même volontiers une qualité à ces montres bavardes : elles ont fait bouger des gens qu’aucun discours médical n’avait tirés de leur canapé. Pour une personne qui reprend une activité après une longue pause, voir une courbe monter est un encouragement réel. Je l’ai constaté trop souvent pour le nier.

Le problème commence quand le chiffre cesse d’accompagner l’effort et se met à le commander. J’ai vu arriver à l’entraînement des coureurs incapables de me dire s’ils étaient fatigués : ils devaient d’abord consulter leur écran. L’une de mes élèves, Camille, s’était réveillée en pleine forme un samedi matin. Sa montre lui a annoncé une nuit « médiocre ». À midi, elle bâillait. Avons-nous vraiment besoin d’un appareil pour apprendre comment nous allons ?

Il y a plus sournois. Ce qui se mesure devient peu à peu la seule chose qui compte. La promenade avec un enfant qui s’arrête devant chaque escargot ne vaut rien, puisque le rythme cardiaque reste bas. La partie de pétanque non plus. On finit par rayer de sa semaine les plaisirs qui ne rapportent pas de points. Le sport, qui devait nous libérer du bureau, en adopte ainsi les pires habitudes : objectifs, rapports, comparaisons et sentiment de n’en avoir jamais fait assez.

Certains de mes collègues me trouvent injuste. Selon eux, une montre n’est qu’un outil, et c’est à chacun d’apprendre à s’en servir. Ils ont raison sur le principe. Ils oublient toutefois que ces objets n’ont rien de neutre : ils sonnent, félicitent, grondent, et sont conçus par des entreprises qui ont intérêt à ce qu’on ne les enlève jamais. On n’a jamais vu un marteau se plaindre qu’on ne tape pas assez.

Que faire, alors ? Certainement pas jeter toutes les montres dans le lac, qui a bien assez de soucis comme cela. J’ai simplement instauré, une fois par semaine, une sortie sans aucun appareil. Les premières fois, plusieurs coureurs avaient l’impression d’être sortis sans pantalon. Ils ont ensuite redécouvert des choses oubliées : le bruit des pas sur le gravier, l’envie de ralentir, celle d’accélérer sans raison. Leurs performances, soit dit en passant, n’en ont pas souffert. Mais si je m’en servais comme argument, je retomberais dans le piège que je dénonce.

Quant à l’homme à la poubelle, je l’ai recroisé hier. Il m’a saluée d’un geste de la main. Sa montre a sans doute compté un pas de plus.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle est la position de l’auteure sur les montres connectées ?', options: ['Elle les juge inutiles, même pour les personnes peu sportives.', 'Elle les recommande, à condition de bien choisir le modèle et la marque.', 'Elle admet leur utilité, mais refuse qu’elles dictent nos choix.'], answer: 2, evidence: 'Le problème commence quand le chiffre cesse d’accompagner l’effort et se met à le commander', explain: 'Begleiten ja, befehlen nein. Für Wiedereinsteiger findet sie die Uhren ausdrücklich ermutigend, also nicht nutzlos.' },
      { id: 'q2', kind: 'opinion', prompt: 'Que cherche-t-elle à montrer avec la scène de la poubelle ?', options: ['Le chiffre peut faire oublier le plaisir d’être dehors.', 'Les bords du lac manquent de vrais chemins de promenade.', 'Marcher un peu chaque jour demande une grande volonté.'], answer: 0, evidence: 'Le coucher de soleil, qui était splendide, n’a pas eu droit à un regard', explain: 'Der Mann sieht nur seine Zahl, nicht den Sonnenuntergang. Bewunderung für seinen Willen liest man da nur, wenn man die Ironie übersieht.' },
      { id: 'q3', kind: 'detail', prompt: 'Qu’illustre l’exemple de Camille ?', options: ['Le manque de sommeil nuit à la qualité de l’entraînement.', 'Les données peuvent influencer ce que nous ressentons.', 'Les appareils détectent la fatigue avant le corps lui-même.'], answer: 1, evidence: 'Sa montre lui a annoncé une nuit « médiocre ». À midi, elle bâillait.', explain: 'Sie fühlte sich fit, bis die Uhr das Gegenteil meldete. Die Autorin meint nicht, dass die Uhr recht hatte: Die rhetorische Frage danach zeigt es.' },
      { id: 'q4', kind: 'opinion', prompt: 'Quel parallèle établit-elle entre le sport et le bureau ?', options: ['On y passe désormais autant d’heures par semaine.', 'On y perd peu à peu le contact avec ses collègues.', 'On y retrouve la même obsession du résultat.'], answer: 2, evidence: 'objectifs, rapports, comparaisons et sentiment de n’en avoir jamais fait assez', explain: 'Ziele, Berichte, Vergleiche: Der Leistungsdruck wandert in die Freizeit. Um Stundenzahlen oder Kontakte geht es nicht.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que répond-elle à ses collègues ?', options: ['Ces objets sont faits pour nous retenir, donc ils ne sont pas neutres.', 'Les utilisateurs sont seuls responsables de leurs mauvaises habitudes.', 'Les entreprises devraient former leurs clients avant toute vente.'], answer: 0, evidence: 'sont conçus par des entreprises qui ont intérêt à ce qu’on ne les enlève jamais', explain: 'Ein Hammer beschwert sich nie, eine Uhr schon. Die Verantwortung der Nutzer ist das Argument der Kollegen, das sie nur teilweise annimmt.' },
      { id: 'q6', kind: 'opinion', prompt: 'Pourquoi hésite-t-elle à parler des performances de ses coureurs ?', options: ['Leurs résultats ont légèrement baissé depuis le début de l’expérience.', 'Elle se contredirait en justifiant sa méthode par des mesures.', 'Certains coureurs lui ont demandé de rester discrète.'], answer: 1, evidence: 'si je m’en servais comme argument, je retomberais dans le piège que je dénonce', explain: 'Mit Zahlen gegen Zahlen zu argumentieren, wäre widersprüchlich. Die Leistungen haben laut Text nicht gelitten.' },
    ],
    words: [
      { fr: 'le poignet', de: 'das Handgelenk' },
      { fr: 'bavard, bavarde', de: 'geschwätzig' },
      { fr: 'bâiller', de: 'gähnen' },
      { fr: 'sournois, sournoise', de: 'heimtückisch' },
      { fr: 'rayer', de: 'streichen' },
      { fr: 'gronder', de: 'schimpfen' },
      { fr: 'le gravier', de: 'der Kies' },
      { fr: 'soit dit en passant', de: 'nebenbei gesagt' },
      { fr: 'le piège', de: 'die Falle' },
    ],
  },
  {
    id: 're-11',
    format: 'text',
    title: 'Bienvenue à la campagne, coqs compris',
    theme: 'Ville et campagne',
    mock: 3,
    text: `La brochure compte douze pages et porte un titre sans détour : « Vous avez bien réfléchi ? » On la remet à toute personne qui envisage de s’installer à Saint-Amand-des-Prés, dans la Drôme, avant la signature chez le notaire. On y apprend à quelle heure sonnent les cloches, combien de semaines dure l’odeur du fumier et à quel moment de l’hiver la route du col devient impraticable. Le chapitre consacré au coq tient en une ligne : « Il ne se règle pas. »

L’auteure de ce texte est la maire du village, Hélène Roussel, une ancienne avocate qui a elle-même quitté Lyon il y a quinze ans. Elle l’a rédigé après une saison particulièrement éprouvante. Avec l’essor du télétravail, une trentaine de ménages s’étaient installés en moins de deux ans dans cette commune de quatre cents habitants. Les lettres de réclamation avaient suivi : contre les tracteurs, contre les grenouilles, et même contre la nuit, jugée trop noire par un couple qui demandait davantage de lampadaires. « Je passais mes soirées à défendre des batraciens », se souvient-elle.

Il serait pourtant trop facile de rire uniquement des nouveaux venus. Sans eux, l’école aurait perdu une classe, et le café, fermé depuis 2015, n’aurait jamais rouvert. Hélène Roussel le rappelle volontiers à ceux de ses administrés qui soupirent en voyant passer une poussette de marque. La brochure s’adresse d’ailleurs aussi à eux. Les deux dernières pages, moins souvent citées par la presse, les invitent à faire le premier pas, à expliquer plutôt qu’à ricaner et à ne pas attendre trois générations pour inviter quelqu’un à l’apéritif.

Julien et Nora Marchetti ont failli renoncer après l’avoir lue. Ils en ont discuté tout un week-end, puis ils sont venus dormir une semaine au village, en février, comme le conseille la page quatre. Il a plu sans interruption. « On s’est dit que si on aimait l’endroit dans ces conditions, on ne risquait plus grand-chose », sourit Nora, graphiste. Depuis, elle a appris à reconnaître les voisins au bruit de leur moteur. Elle avoue cependant que la solitude lui a pesé pendant les premiers mois et que, sur ce point, aucune brochure ne prépare vraiment.

Du côté des agriculteurs, l’initiative est bien accueillie, avec quelques nuances. Éleveur de brebis, Michel Vernet se félicite que les plaintes aient presque disparu. Il regrette seulement que l’on parle davantage du chant du coq que du prix des maisons, qui a doublé en dix ans. Son fils, qui souhaite reprendre l’exploitation, ne trouve rien à louer à moins de vingt kilomètres. « Le bruit, on s’y fait, remarque-t-il. L’absence de toit, moins. »

La maire reconnaît que sa brochure n’y changera rien. Elle prépare donc un projet moins amusant, mais plus ambitieux : la transformation de l’ancien presbytère en six logements destinés en priorité à ceux qui travaillent sur place. En attendant, une vingtaine de communes lui ont demandé l’autorisation de reproduire son petit guide. Elle a dit oui à toutes, en leur recommandant de vérifier d’abord l’heure à laquelle chante leur propre coq.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel est le but principal de la brochure ?', options: ['Attirer dans la commune davantage de familles venues de la ville', 'Dissuader les citadins de s’installer dans le village', 'Éviter les malentendus entre nouveaux et anciens habitants'], answer: 2, evidence: 'les invitent à faire le premier pas, à expliquer plutôt qu’à ricaner', explain: 'Die Broschüre spricht beide Seiten an und soll Konflikten vorbeugen. Der Titel klingt abschreckend, doch die Bürgermeisterin schätzt die Zugezogenen.' },
      { id: 'q2', kind: 'detail', prompt: 'Qu’est-ce qui a poussé Hélène Roussel à l’écrire ?', options: ['Les protestations répétées de résidents récents', 'Le départ de plusieurs familles déçues par la région', 'La demande des agriculteurs, lassés des critiques'], answer: 0, evidence: 'Les lettres de réclamation avaient suivi : contre les tracteurs, contre les grenouilles', explain: 'Die Beschwerdebriefe der Neuen waren der Anlass. Die Bauern finden die Broschüre gut, haben sie aber nicht verlangt.' },
      { id: 'q3', kind: 'opinion', prompt: 'Que souligne l’article à propos des nouveaux habitants ?', options: ['Ils refusent de participer à la vie du village.', 'Ils ont contribué à maintenir des services locaux.', 'Ils ont obtenu un meilleur éclairage des rues du village.'], answer: 1, evidence: 'Sans eux, l’école aurait perdu une classe', explain: 'Schule und Café verdanken ihnen viel. Mehr Strassenlampen wurden nur verlangt, von einer Zusage steht nichts.' },
      { id: 'q4', kind: 'detail', prompt: 'Pourquoi Julien et Nora ont-ils séjourné au village en février ?', options: ['Pour profiter d’un loyer plus avantageux', 'Pour faire tranquillement connaissance avec leurs voisins', 'Pour découvrir l’endroit sous son jour le moins flatteur'], answer: 2, evidence: 'si on aimait l’endroit dans ces conditions, on ne risquait plus grand-chose', explain: 'Test unter schlechtesten Bedingungen: Regen und Winter. Die Nachbarn lernte Nora erst später kennen.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que regrette Michel Vernet ?', options: ['On néglige un problème plus grave que le bruit.', 'On accorde trop d’avantages aux jeunes éleveurs.', 'On continue à recevoir beaucoup de plaintes.'], answer: 0, evidence: 'Il regrette seulement que l’on parle davantage du chant du coq que du prix des maisons', explain: 'Das wahre Problem ist der Wohnraum. Die Klagen sind fast verschwunden, darüber freut er sich.' },
      { id: 'q6', kind: 'opinion', prompt: 'Comment la maire considère-t-elle son guide ?', options: ['Comme une plaisanterie que la presse a mal comprise', 'Comme un outil utile qui ne résout pas tout', 'Comme un modèle à appliquer partout sans modification'], answer: 1, evidence: 'La maire reconnaît que sa brochure n’y changera rien', explain: '«Y» meint das Wohnungsproblem, dafür plant sie sechs Wohnungen. Andere Gemeinden sollen den Text zuerst an ihre Lage anpassen.' },
    ],
    words: [
      { fr: 'le fumier', de: 'der Mist' },
      { fr: 'éprouvant, éprouvante', de: 'aufreibend' },
      { fr: 'l’essor (m.)', de: 'der Aufschwung' },
      { fr: 'le lampadaire', de: 'die Strassenlampe' },
      { fr: 'les administrés (m. pl.)', de: 'die Einwohnerinnen und Einwohner der Gemeinde' },
      { fr: 'ricaner', de: 'spöttisch lachen' },
      { fr: 'la brebis', de: 'das Mutterschaf' },
      { fr: 'l’exploitation (f.)', de: 'der (Bauern-)Betrieb' },
      { fr: 'se faire à', de: 'sich gewöhnen an' },
    ],
  },
  {
    id: 're-12',
    format: 'text',
    title: 'Le musée gratuit et la porte invisible',
    theme: 'Culture',
    mock: 3,
    text: `C’est décidé : à partir de janvier, l’entrée des trois musées de notre ville sera gratuite, tous les jours et pour tous. Le conseil municipal a voté la mesure à l’unanimité, ce qui ne lui arrive guère que pour les décorations de Noël. Il faudrait avoir le cœur bien sec pour s’en plaindre. Nous ne nous en plaindrons donc pas. Nous nous permettrons seulement de poser une question : gratuite pour qui ?

L’intention mérite d’être saluée. Une œuvre achetée avec l’argent du public appartient au public, et il est sain qu’il puisse la voir sans sortir son portefeuille. Une famille de quatre personnes déboursait jusqu’ici quarante-deux euros pour une heure de peinture, glace non comprise. On ne peut raisonnablement pas appeler cela une politique d’ouverture.

Pourtant, l’expérience de villes comparables devrait nous inviter à la modestie. Là où la gratuité a été introduite sans autre mesure, la fréquentation a certes bondi. Mais ce sont, pour l’essentiel, les habitués qui sont venus plus souvent. Ceux qui passaient devant le bâtiment sans y entrer ont continué à passer devant. Le prix n’était pour eux qu’un obstacle parmi d’autres, et sans doute pas le plus haut.

Il existe en effet, à l’entrée de nos musées, une porte que personne ne voit. Elle est faite de silence, de cartels incompréhensibles et du regard d’un gardien quand un enfant parle trop fort. Une lectrice, aide-soignante, nous écrivait récemment qu’elle n’avait jamais osé franchir le seuil du musée des Beaux-Arts, « de peur de ne pas savoir quoi penser ». Aucun tarif, fût-il nul, ne répondra à cette phrase.

Or la gratuité a un coût, que le conseil évalue à six cent mille euros par an. Où les trouvera-t-on ? La réponse, glissée à la page trente du rapport, laisse songeur : on réduira le budget des médiateurs, ces professionnels qui accueillent les classes, animent des ateliers et installent des reproductions dans les maisons de quartier. On supprimerait ainsi le guide pour offrir le billet. Autant distribuer des partitions et licencier le professeur de piano.

Les défenseurs du projet nous répondront qu’il faut bien commencer quelque part et qu’une mesure imparfaite vaut mieux qu’un beau discours. Nous leur donnons volontiers raison sur ce point. Un droit simple, que l’on n’a pas à demander ni à justifier, a une force que n’auront jamais les tarifs réduits, avec leurs formulaires et leurs justificatifs. C’est pourquoi nous ne réclamons pas l’abandon de la gratuité, mais son complément.

Que l’on fasse payer les visiteurs de passage, comme cela se pratique ailleurs, et que cette recette serve à maintenir les médiateurs. Que l’on ouvre un soir par semaine jusqu’à vingt-deux heures, puisque les aides-soignantes ne sont pas libres le mardi à quinze heures. Que l’on écrive, enfin, des cartels qui n’exigent pas un doctorat.

Le jour de l’inauguration, il y aura des discours et du vin blanc. Nous y serons, et nous applaudirons. Puis nous sortirons un instant sur le trottoir, pour voir qui passe devant sans entrer.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle position ce journal défend-il ?', options: ['Il approuve la gratuité, mais la juge insuffisante à elle seule.', 'Il s’oppose à la gratuité, qu’il estime beaucoup trop coûteuse.', 'Il soutient sans réserve le projet voté par le conseil municipal.'], answer: 0, evidence: 'nous ne réclamons pas l’abandon de la gratuité, mais son complément', explain: 'Der Leitartikel will ergänzen, nicht abschaffen. Die Kosten kritisiert er nur, weil bei der Kunstvermittlung gespart wird.' },
      { id: 'q2', kind: 'opinion', prompt: 'Quel effet produit la remarque sur les décorations de Noël ?', options: ['Elle rappelle que les fêtes coûtent cher à la commune.', 'Elle se moque gentiment des désaccords habituels du conseil.', 'Elle dénonce un vote organisé trop vite avant les vacances.'], answer: 1, evidence: 'ce qui ne lui arrive guère que pour les décorations de Noël', explain: 'Einstimmig ist der Rat sonst nur bei der Weihnachtsbeleuchtung: leiser Spott. Über deren Kosten steht nichts.' },
      { id: 'q3', kind: 'detail', prompt: 'Qu’a-t-on observé dans d’autres villes ?', options: ['La fréquentation est vite retombée à son niveau initial.', 'Les personnes aux revenus modestes sont devenues les plus assidues.', 'La hausse des visites est surtout due au public déjà conquis.'], answer: 2, evidence: 'ce sont, pour l’essentiel, les habitués qui sont venus plus souvent', explain: '«Les habitués» sind die Stammgäste. Der Besuch ist gestiegen, aber die Passanten gingen weiterhin vorbei.' },
      { id: 'q4', kind: 'opinion', prompt: 'Que représente la « porte invisible » ?', options: ['Le sentiment de ne pas être à sa place dans un musée', 'L’absence de panneaux pour indiquer l’entrée du bâtiment', 'La sévérité des contrôles imposés aux jeunes visiteurs'], answer: 0, evidence: 'de peur de ne pas savoir quoi penser', explain: 'Gemeint ist eine Hemmschwelle. Der strenge Blick des Wärters ist nur ein Beispiel dafür, nicht das ganze Bild.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que critique le journal avec l’image du professeur de piano ?', options: ['Le manque de cours de musique dans les quartiers', 'Le licenciement annoncé des gardiens des musées', 'Le choix de sacrifier l’accompagnement du public'], answer: 2, evidence: 'On supprimerait ainsi le guide pour offrir le billet', explain: 'Noten ohne Lehrer sind wie ein Gratisbillett ohne Vermittlung. Gespart wird bei den «médiateurs», nicht bei den Wärtern.' },
      { id: 'q6', kind: 'detail', prompt: 'Laquelle de ces propositions figure dans l’éditorial ?', options: ['Accorder des tarifs réduits sur présentation d’un formulaire', 'Financer l’accueil grâce aux personnes extérieures à la ville', 'Fermer un après-midi par semaine pour ouvrir plus tard le soir'], answer: 1, evidence: 'Que l’on fasse payer les visiteurs de passage, comme cela se pratique ailleurs', explain: 'Touristen sollen zahlen. Formulare lehnt der Text gerade ab, und ein Abend soll zusätzlich geöffnet sein, ohne dass etwas dafür schliesst.' },
    ],
    words: [
      { fr: 'débourser', de: 'ausgeben, hinblättern' },
      { fr: 'la fréquentation', de: 'die Besucherzahl' },
      { fr: 'les habitués (m. pl.)', de: 'die Stammgäste' },
      { fr: 'le cartel', de: 'das Schild neben einem Kunstwerk' },
      { fr: 'franchir le seuil', de: 'über die Schwelle treten' },
      { fr: 'laisser songeur', de: 'nachdenklich stimmen' },
      { fr: 'le médiateur culturel', de: 'der Kunstvermittler' },
      { fr: 'le justificatif', de: 'der Beleg, der Nachweis' },
      { fr: 'la recette', de: 'die Einnahme (hier nicht: das Rezept)' },
    ],
  },
]
