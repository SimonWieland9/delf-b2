import type { ReadingExercise } from '../../lib/types'

/** Alle Texte sind selbst verfasst. Personen, Firmen, kleine Orte und Zahlen darin sind erfunden. */
export const reading: ReadingExercise[] = [
  {
    id: 're-13',
    format: 'text',
    title: 'Les pommes que l’on croyait perdues',
    theme: 'Environnement',
    mock: 4,
    text: `Quand on demande à Lucien Aubry combien de variétés de pommes il connaît, il hésite, compte sur ses doigts, puis renonce. Au supermarché, on en trouve six ou sept, toujours les mêmes, brillantes et régulières comme des boules de billard. Dans son verger, sur les hauteurs du Jura, il y en a trois cent quarante. Certaines sont minuscules, d’autres ont la peau rugueuse d’une pomme de terre. L’une d’elles, la Belle de Mars, n’est bonne qu’après quatre mois passés à la cave.

Rien ne destinait cet ancien professeur de mathématiques à devenir le gardien d’un tel trésor. En 1998, il achète une maison abandonnée, au bout d’un chemin. Dans le pré pousse un vieux pommier que personne, au village, n’est capable de nommer. Intrigué, il envoie quelques fruits à une spécialiste belge. La réponse arrive deux semaines plus tard : cette variété était considérée comme éteinte depuis la guerre. « J’avais failli couper l’arbre pour mieux voir la vallée, reconnaît-il. Depuis, je me méfie des belles vues. »

Commence alors une véritable enquête. Le dimanche, il parcourt la région, frappe aux portes des fermes et interroge les plus âgés. Les noms des pommes varient d’une vallée à l’autre, si bien qu’il croit souvent avoir découvert une merveille et retrouve une vieille connaissance sous un autre nom. Il faut parfois arriver avant la pelleteuse : plus d’une fois, il a prélevé une branche la veille de la construction d’un lotissement. Il lui suffit ensuite de la greffer sur un jeune arbre pour que la variété soit sauvée.

Ce qui passait pour la manie d’un retraité intéresse désormais les scientifiques. Les pommiers modernes descendent presque tous de quelques variétés seulement, sélectionnées pour leur rendement et leur aspect. Ils sont donc fragiles : qu’une maladie apparaisse, et c’est tout un verger qui souffre. Or, plusieurs des arbres de Lucien Aubry fleurissent plus tard et échappent ainsi aux gels du printemps. D’autres n’ont jamais eu besoin du moindre traitement. Une équipe de l’université de Neuchâtel vient chaque année y prélever des échantillons, sans promettre pour autant de miracle. « Résister au froid ne suffit pas, encore faut-il que le fruit plaise », rappelle Inès Moret, qui dirige ces travaux.

C’est là que le bât blesse. Un pépiniériste de la vallée, séduit par le projet, a mis en vente douze variétés anciennes. Les clients les trouvent délicieuses, mais beaucoup reposent le sac en découvrant les taches sur la peau. « On a appris aux gens à acheter avec les yeux », soupire-t-il. Il vend finalement bien mieux le jus, dans lequel nul ne peut voir à quoi ressemblait la pomme.

À soixante-dix-huit ans, Lucien Aubry se préoccupe surtout de la suite. Ses enfants vivent à l’étranger et une association a déjà vu disparaître, faute de bras, un verger comparable au sien. Il a donc choisi de disperser sa collection plutôt que de la protéger derrière une clôture. Chaque automne, il offre de jeunes arbres à des écoles, à des communes, à de simples particuliers. Une seule condition : lui envoyer, à la première récolte, une photo et un avis sincère sur le goût. « On ne sauve pas une pomme en la mettant au musée, dit-il. On la sauve en la mangeant. »`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que raconte principalement cet article ?', options: ['Comment une passion privée est devenue utile à tous', 'Comment une université a créé un verger de recherche', 'Comment un village a relancé sa production de fruits'], answer: 0, evidence: 'Ce qui passait pour la manie d’un retraité intéresse désormais les scientifiques', explain: 'Aus dem Hobby eines Pensionierten wurde ein Schatz für Forschung und Gemeinden. Die Universität holt nur Proben, der Garten gehört ihm.' },
      { id: 'q2', kind: 'detail', prompt: 'Qu’a-t-il appris au sujet du premier pommier ?', options: ['On pensait que cette variété n’existait plus.', 'Ses fruits n’étaient pas bons à manger.', 'Il avait été planté par une spécialiste belge.'], answer: 0, evidence: 'cette variété était considérée comme éteinte depuis la guerre', explain: '«Éteinte» heisst hier ausgestorben. Die Belgierin hat die Früchte nur bestimmt, nicht den Baum gepflanzt.' },
      { id: 'q3', kind: 'detail', prompt: 'Quelle difficulté rencontre-t-il pendant ses recherches ?', options: ['Les agriculteurs refusent de lui ouvrir leur porte.', 'Les branches prélevées supportent mal le voyage.', 'Une même pomme peut porter plusieurs noms.'], answer: 2, evidence: 'Les noms des pommes varient d’une vallée à l’autre', explain: 'Dieselbe Sorte heisst in jedem Tal anders, darum täuscht er sich oft. Dass man ihn abweist, steht nirgends.' },
      { id: 'q4', kind: 'opinion', prompt: 'Quelle est la position d’Inès Moret sur ces arbres ?', options: ['Elle regrette qu’ils soient si sensibles au froid.', 'Elle s’y intéresse, mais reste mesurée.', 'Elle les croit capables de remplacer les autres.'], answer: 1, evidence: 'Résister au froid ne suffit pas, encore faut-il que le fruit plaise', explain: 'Sie forscht daran, verspricht aber kein Wunder. Die Bäume sind gerade nicht kälteempfindlich, sie blühen später.' },
      { id: 'q5', kind: 'opinion', prompt: 'Pourquoi le jus se vend-il mieux que les pommes ?', options: ['Son goût est meilleur que celui des pommes fraîches.', 'L’apparence du fruit n’y joue plus aucun rôle.', 'Son prix est plus avantageux que celui des fruits.'], answer: 1, evidence: 'dans lequel nul ne peut voir à quoi ressemblait la pomme', explain: 'Die Leute kaufen mit den Augen, Flecken schrecken sie ab. Geschmacklich finden sie auch die Äpfel köstlich, vom Preis steht nichts.' },
      { id: 'q6', kind: 'opinion', prompt: 'Pourquoi Lucien Aubry distribue-t-il ses arbres ?', options: ['Il n’a plus assez de place dans son propre verger.', 'Il espère que ses enfants reviendront s’en occuper.', 'Il pense que c’est la meilleure façon de les préserver.'], answer: 2, evidence: 'Il a donc choisi de disperser sa collection plutôt que de la protéger derrière une clôture', explain: 'Verteilt und gegessen überleben die Sorten eher als eingezäunt. Die Kinder leben im Ausland, eine Rückkehr wird nicht erwähnt.' },
    ],
    words: [
      { fr: 'le verger', de: 'der Obstgarten' },
      { fr: 'rugueux, rugueuse', de: 'rau' },
      { fr: 'faillir faire', de: 'beinahe tun' },
      { fr: 'la pelleteuse', de: 'der Bagger' },
      { fr: 'le lotissement', de: 'die Einfamilienhaussiedlung' },
      { fr: 'greffer', de: 'aufpfropfen, veredeln' },
      { fr: 'le rendement', de: 'der Ertrag' },
      { fr: 'c’est là que le bât blesse', de: 'da liegt das Problem' },
      { fr: 'le pépiniériste', de: 'der Baumschulbesitzer' },
    ],
  },
  {
    id: 're-14',
    format: 'text',
    title: 'Laissez-les s’ennuyer',
    theme: 'Éducation',
    mock: 4,
    text: `Le mercredi, le fils de ma voisine a judo à quatorze heures, anglais à quinze heures trente et guitare à dix-sept heures. Il a sept ans. L’autre jour, un cours a été annulé, et il est venu sonner chez moi, désemparé : « Je ne sais pas quoi faire, il n’y a rien sur mon planning. » J’ai failli lui répondre que c’était la meilleure nouvelle de la semaine.

Nous avons déclaré la guerre à l’ennui. Une salle d’attente ? On sort le téléphone. Un long trajet en voiture ? On allume un film. Dès qu’un enfant soupire, un adulte se précipite, comme s’il y avait le feu. Je comprends d’où vient ce réflexe. Les parents travaillent beaucoup, ils se sentent coupables de ne pas être là, et l’on ne cesse de leur répéter que tout se joue avant l’âge de six ans. Remplir l’emploi du temps, c’est se prouver que l’on fait de son mieux.

Le résultat est pourtant curieux. À force de vouloir tout leur offrir, nous privons nos enfants d’une chose qui ne coûte rien : un après-midi vide. Or, c’est là que beaucoup commence. On tourne en rond, on se plaint, on regarde une mouche. Puis, au bout d’un moment, une chaise renversée devient un bateau. Aucun animateur, si doué soit-il, n’aurait eu cette idée à la place de l’enfant, et c’est bien ce qui fait sa valeur.

Ayant enseigné pendant vingt ans à l’école primaire, je me souviens d’élèves brillants qui levaient la main pour savoir s’ils avaient le droit de changer de couleur. Ils exécutaient les consignes à merveille. Devant une feuille blanche, ils paniquaient. Je ne prétends pas que le judo en soit responsable. Mais comment apprendrait-on à choisir quand tout a toujours été choisi pour nous ?

Qu’on ne se méprenne pas : je ne plaide pas pour l’abandon. S’ennuyer dans une maison où il y a des crayons, un jardin et quelqu’un dans la pièce voisine n’a rien à voir avec traîner seul, faute de mieux, dans un quartier sans parc ni bibliothèque. Pour certains enfants, l’atelier du mercredi est une chance immense, parfois la seule de la semaine, et je me battrai toujours pour qu’il existe. L’ennui dont je parle est un luxe que l’on devrait pouvoir offrir à tous.

Certains me rétorqueront que les écrans ont changé la donne, et que l’enfant livré à lui-même ne construira pas un bateau, mais réclamera une tablette. C’est exact, pendant la première demi-heure. J’ai fait l’expérience avec mes petits-enfants. Il y a eu des larmes, une négociation digne d’un sommet international, puis un long silence suspect. Quand je suis allée voir, ils avaient ouvert un hôtel pour escargots.

Je propose donc aux familles une activité nouvelle, gratuite et sans inscription. Une fois par semaine, n’inscrivez rien dans la case. Résistez aux soupirs, ne proposez pas de solution, et profitez-en pour vous ennuyer un peu, vous aussi. Il se pourrait que nous en ayons encore plus besoin qu’eux.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Que défend l’auteure de ce texte ?', options: ['Le retour à une éducation plus sévère', 'La suppression des activités après l’école', 'Le droit des enfants à du temps non organisé'], answer: 2, evidence: 'nous privons nos enfants d’une chose qui ne coûte rien : un après-midi vide', explain: 'Sie wünscht freie Zeit ohne Programm. Die Kurse will sie nicht abschaffen, für manche Kinder verteidigt sie sie sogar.' },
      { id: 'q2', kind: 'opinion', prompt: 'Comment explique-t-elle l’attitude des parents ?', options: ['Ils veulent que leur enfant soit meilleur que les autres.', 'Ils cherchent à calmer leur mauvaise conscience.', 'Ils ont eux-mêmes souffert de l’ennui dans leur enfance.'], answer: 1, evidence: 'ils se sentent coupables de ne pas être là', explain: 'Schuldgefühle und gesellschaftlicher Druck füllen den Stundenplan. Konkurrenzdenken oder die eigene Kindheit nennt sie nicht.' },
      { id: 'q3', kind: 'opinion', prompt: 'Quel rôle joue l’exemple de la chaise renversée ?', options: ['Il illustre la créativité qui naît du vide.', 'Il rappelle les dangers d’un manque de surveillance.', 'Il montre l’utilité d’un bon animateur.'], answer: 0, evidence: 'une chaise renversée devient un bateau', explain: 'Aus der Langeweile entsteht ein eigenes Spiel. Ein Animator hätte diese Idee laut Text eben nicht für das Kind haben können.' },
      { id: 'q4', kind: 'detail', prompt: 'Qu’a-t-elle remarqué chez certains bons élèves ?', options: ['Ils étaient perdus dès qu’il fallait décider seuls.', 'Ils refusaient de suivre les consignes données.', 'Ils s’ennuyaient pendant les cours de dessin.'], answer: 0, evidence: 'Devant une feuille blanche, ils paniquaient', explain: 'Anweisungen führten sie perfekt aus, aber ohne Vorgabe gerieten sie in Panik. Verweigert haben sie nichts.' },
      { id: 'q5', kind: 'opinion', prompt: 'Quelle nuance apporte-t-elle à sa thèse ?', options: ['L’ennui convient surtout aux enfants les plus âgés.', 'L’ennui n’est bénéfique que dans un cadre favorable.', 'L’ennui devient nuisible au bout d’une demi-heure.'], answer: 1, evidence: 'n’a rien à voir avec traîner seul, faute de mieux, dans un quartier sans parc ni bibliothèque', explain: 'Langeweile mit Stiften, Garten und einem Erwachsenen nebenan ist etwas anderes als Vernachlässigung. Die halbe Stunde betrifft das Quengeln nach dem Tablet.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que veut-elle montrer avec l’histoire de ses petits-enfants ?', options: ['Les enfants d’aujourd’hui aiment moins la nature.', 'Les écrans calment mieux que les discussions.', 'L’imagination revient si l’on tient bon.'], answer: 2, evidence: 'ils avaient ouvert un hôtel pour escargots', explain: 'Nach Tränen und Verhandlungen erfanden die Kinder ein Schneckenhotel. Man muss die erste halbe Stunde aushalten.' },
    ],
    words: [
      { fr: 'désemparé, désemparée', de: 'ratlos, hilflos' },
      { fr: 'soupirer', de: 'seufzen' },
      { fr: 'la consigne', de: 'die Anweisung' },
      { fr: 'se méprendre', de: 'sich täuschen, etwas falsch verstehen' },
      { fr: 'plaider pour', de: 'sich einsetzen für' },
      { fr: 'traîner', de: 'herumhängen' },
      { fr: 'rétorquer', de: 'entgegnen' },
      { fr: 'changer la donne', de: 'die Lage grundlegend ändern' },
    ],
  },
  {
    id: 'op-8',
    format: 'opinions',
    title: 'Un dimanche aux urnes',
    theme: 'Société',
    mock: 4,
    topic: 'Faut-il rendre le vote obligatoire ?',
    people: [
      {
        name: 'Henri',
        text: `En Belgique, où j’ai grandi, on ne se demande pas si l’on ira voter, on se demande à quelle heure. Le dimanche des élections, mon père mettait une cravate, et nous mangions une tarte en revenant. Personne n’y voyait une atteinte à sa liberté. Je vis maintenant en France, et je suis frappé par ces soirs où les vainqueurs triomphent alors que la moitié du pays est restée au lit. À mes yeux, un élu choisi par presque tout le monde ne gouverne pas de la même façon : il doit aussi parler à ceux qui, ailleurs, ne se déplacent jamais. L’amende, chez nous, on en plaisantait. Ce qui comptait, c’était l’habitude.`,
      },
      {
        name: 'Océane',
        text: `J’ai vingt-six ans, je n’ai pas voté la dernière fois, et j’en ai assez qu’on me traite de paresseuse. J’avais lu les programmes, tous. Aucun ne parlait sérieusement de ce qui me concerne. Rester chez moi, c’était un message, le seul que j’avais à ma disposition. Si l’on m’obligeait à me déplacer, je mettrais un papier vide dans l’enveloppe, et qu’est-ce qu’on y gagnerait ? De belles statistiques. On soigne le thermomètre et on oublie la fièvre. Que les partis se demandent d’abord pourquoi ils n’intéressent plus personne. Le jour où l’un d’eux me donnera envie de sortir, il n’aura pas besoin d’un policier pour m’y aider.`,
      },
      {
        name: 'Rachid',
        text: `J’anime un centre social à Marseille et j’accompagne des gens au bureau de vote depuis quinze ans. Croyez-moi, ceux qui s’abstiennent ne sont pas tous des révoltés. Il y a la mère qui travaille le dimanche, le monsieur qui a honte de mal lire, le jeune qui a déménagé et ignore qu’il devait se réinscrire. Les punir serait injuste, et même absurde. Commençons par inscrire tout le monde automatiquement, ouvrons les bureaux deux jours au lieu d’un et envoyons des documents que l’on puisse comprendre. Après cela seulement, si les salles restent vides, je veux bien que l’on reparle d’obligation. Pour l’instant, on ferme la porte et on se plaint que personne n’entre.`,
      },
      {
        name: 'Béatrice',
        text: `J’enseigne l’histoire au lycée, et l’idée m’a longtemps tentée. Des gens sont morts pour obtenir ce droit, et l’on ne s’en sert que quand il fait beau ! Puis j’ai organisé un vote dans ma classe, avec participation obligatoire. Une partie des élèves a coché n’importe quel nom pour aller plus vite en récréation. Cela m’a guérie. Un bulletin rempli au hasard ne vaut pas mieux qu’une absence, il est même plus trompeur, car il ressemble à une opinion. Je préfère donc que l’on investisse dans l’éducation : apprendre à lire un programme, à débattre, à changer d’avis. C’est plus lent qu’une loi, je le reconnais, et cela ne fera jamais la une des journaux.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne a changé d’avis à la suite d’une expérience concrète.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 3, evidence: 'Cela m’a guérie', explain: 'Béatrice fand die Pflicht verlockend, bis die Abstimmung in ihrer Klasse sie vom Gegenteil überzeugte. Rachid stützt sich auf Erfahrung, hat aber nie die Meinung gewechselt.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne pense qu’une forte participation oblige les élus à s’adresser à tous.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 0, evidence: 'il doit aussi parler à ceux qui, ailleurs, ne se déplacent jamais', explain: 'Für Henri regiert anders, wer von fast allen gewählt wurde. Océane verlangt zwar auch mehr Einsatz der Parteien, aber ohne Wahlpflicht.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne souhaite que l’on supprime d’abord les obstacles pratiques.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 2, evidence: 'Commençons par inscrire tout le monde automatiquement', explain: 'Rachid nennt automatische Einschreibung, zwei Wahltage und verständliche Unterlagen. Erst danach würde er über eine Pflicht reden.' },
      { id: 'q4', kind: 'opinion', prompt: 'Cette personne considère son abstention comme une façon de s’exprimer.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 1, evidence: 'Rester chez moi, c’était un message', explain: 'Océane hat alle Programme gelesen und blieb bewusst zu Hause. Rachid spricht von Leuten, die aus praktischen Gründen fehlen.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne craint des votes exprimés sans aucune réflexion.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 3, evidence: 'Un bulletin rempli au hasard ne vaut pas mieux qu’une absence', explain: 'Béatrice stört sich an zufällig ausgefüllten Zetteln. Océane würde einen leeren Zettel abgeben, also bewusst und nicht zufällig.' },
      { id: 'q6', kind: 'opinion', prompt: 'Cette personne estime que l’obligation masquerait le vrai problème.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 1, evidence: 'On soigne le thermomètre et on oublie la fièvre', explain: 'Das Bild vom Thermometer heisst: Man behandelt das Symptom statt der Ursache. Für Océane ist die Ursache, dass die Parteien niemanden ansprechen.' },
      { id: 'q7', kind: 'detail', prompt: 'Cette personne associe les élections à une tradition familiale.', options: ['Henri', 'Océane', 'Rachid', 'Béatrice'], answer: 0, evidence: 'mon père mettait une cravate, et nous mangions une tarte en revenant', explain: 'Krawatte und Kuchen: Bei Henri war der Wahlsonntag ein Familienritual. Béatrice erinnert an die Geschichte, nicht an die eigene Familie.' },
    ],
    words: [
      { fr: 'l’urne (f.)', de: 'die Wahlurne' },
      { fr: 's’abstenir', de: 'nicht wählen, sich enthalten' },
      { fr: 'l’amende (f.)', de: 'die Busse' },
      { fr: 'l’atteinte (f.) à', de: 'der Eingriff in, die Verletzung von' },
      { fr: 'le bulletin (de vote)', de: 'der Stimmzettel' },
      { fr: 'cocher', de: 'ankreuzen' },
      { fr: 'trompeur, trompeuse', de: 'irreführend' },
      { fr: 'faire la une', de: 'auf der Titelseite stehen' },
    ],
  },
  {
    id: 're-15',
    format: 'text',
    title: 'Le facteur sonne toujours deux fois',
    theme: 'Vivre ensemble',
    mock: 5,
    text: `Il est dix heures vingt quand Christelle Vidal arrête sa camionnette jaune devant la dernière maison de Peyrelade, un hameau de l’Aveyron où l’on compte plus de vaches que d’habitants. Elle n’a ni lettre ni colis pour Marcelle Boyer, quatre-vingt-onze ans. Elle sonne quand même, attend le bruit des pantoufles dans le couloir, puis s’installe à la table de la cuisine. « Le café est toujours trop fort, chuchote-t-elle, mais je ne lui dirais pour rien au monde. »

Depuis trois ans, une vingtaine de facteurs du département rendent ainsi visite à des personnes isolées. Le service est payant, environ vingt-cinq euros par mois pour un passage hebdomadaire, dont une partie est prise en charge par certaines communes. La visite dure un quart d’heure. Le facteur pose quelques questions, vérifie que tout va bien, et envoie un court message à la famille. S’il remarque quelque chose d’inhabituel, un frigo vide ou des volets restés fermés, il prévient aussitôt.

L’idée n’a rien de désintéressé, et la direction de la poste locale ne s’en cache pas. En quinze ans, le nombre de lettres a été divisé par trois. Il fallait trouver une nouvelle raison d’être à des employés qui passent chaque jour devant chaque porte. « Nous avions un réseau que toutes les entreprises nous envient, et de moins en moins de choses à distribuer », résume Thierry Causse, responsable du projet.

Pour les familles, souvent installées à Toulouse ou à Paris, le soulagement est réel. Le fils de Marcelle Boyer avoue qu’il téléphonait autrefois tous les soirs, inquiet au moindre silence. Il appelle désormais moins souvent, mais plus longtemps, et l’on parle enfin d’autre chose que de tension et de médicaments. En novembre dernier, Christelle a trouvé une cliente au pied de son escalier, une hanche cassée. Sans sa visite, les secours ne seraient peut-être arrivés que le lendemain.

Tout le monde n’applaudit pas. Les syndicats rappellent que les facteurs n’ont reçu que deux jours de formation et que la tournée, elle, n’a pas été raccourcie. « On demande à des gens pressés de faire semblant d’avoir le temps », regrette une déléguée. D’autres posent une question plus gênante : est-il normal de payer pour ce que les voisins, ou les facteurs eux-mêmes, offraient autrefois spontanément ? Christelle hausse les épaules. Elle reconnaît avoir longtemps bu des cafés en cachette, au risque de se faire réprimander par ses chefs. « Aujourd’hui, au moins, je n’ai plus à courir pour rattraper mon retard. Et ceux qui ne paient pas, je les salue quand même. »

Une étude menée par l’université de Montpellier doit évaluer les effets du dispositif, notamment sur le nombre d’hospitalisations. Ses conclusions ne sont pas attendues avant l’an prochain. Marcelle Boyer, elle, n’a pas besoin de statistiques. Le mardi, elle met son collier et sort les biscuits. Elle a fini par avouer à sa visiteuse qu’elle n’était abonnée à aucun journal, qu’elle n’attendait aucun courrier et qu’elle n’avait, à vrai dire, aucun souci de santé. « Je paie pour qu’on me raconte le village, dit-elle. Le reste, c’est pour rassurer mon fils. »`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel aspect du service cet article met-il en évidence ?', options: ['Il répond à la fois à un besoin humain et à un intérêt économique.', 'Il a permis de réduire nettement le nombre d’hospitalisations.', 'Il remplace peu à peu le travail des médecins de campagne.'], answer: 0, evidence: 'L’idée n’a rien de désintéressé', explain: 'Die Post braucht neue Aufgaben, die alten Leute Gesellschaft. Ob es weniger Spitaleintritte gibt, soll die Studie erst noch zeigen.' },
      { id: 'q2', kind: 'detail', prompt: 'Pourquoi la poste a-t-elle lancé ce projet ?', options: ['Les familles se plaignaient de retards dans la distribution.', 'Les communes menaçaient de fermer plusieurs bureaux.', 'Les facteurs ont beaucoup moins de courrier à porter.'], answer: 2, evidence: 'le nombre de lettres a été divisé par trois', explain: 'Es gibt dreimal weniger Briefe, aber immer noch ein Netz von Briefträgern. Beschwerden oder Schliessungen werden nicht erwähnt.' },
      { id: 'q3', kind: 'detail', prompt: 'Qu’est-ce qui a changé pour le fils de Marcelle Boyer ?', options: ['Il reçoit chaque soir un message du facteur.', 'Ses conversations avec sa mère sont devenues plus riches.', 'Il rend visite à sa mère beaucoup plus régulièrement.'], answer: 1, evidence: 'l’on parle enfin d’autre chose que de tension et de médicaments', explain: 'Er ruft seltener an, aber länger und über schönere Themen. Der Bericht der Briefträgerin kommt nur nach dem wöchentlichen Besuch.' },
      { id: 'q4', kind: 'opinion', prompt: 'Que critiquent les syndicats ?', options: ['Le prix trop élevé demandé aux familles modestes', 'L’absence de contrôle médical avant chaque visite', 'Les conditions dans lesquelles les facteurs exercent cette mission'], answer: 2, evidence: 'On demande à des gens pressés de faire semblant d’avoir le temps', explain: 'Kurze Ausbildung und eine gleich lange Tour, das ist ihr Vorwurf. Dass man überhaupt zahlen muss, stört andere, und um die Höhe geht es nicht.' },
      { id: 'q5', kind: 'opinion', prompt: 'Que pense Christelle de la nouvelle organisation ?', options: ['Elle l’oblige à négliger les habitants qui ne paient pas.', 'Elle officialise ce qu’elle faisait déjà discrètement.', 'Elle lui fait prendre du retard sur sa tournée.'], answer: 1, evidence: 'Elle reconnaît avoir longtemps bu des cafés en cachette', explain: 'Früher trank sie heimlich Kaffee, heute darf sie es. Sie muss gerade nicht mehr rennen, und Nichtzahlende grüsst sie weiterhin.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que révèlent les paroles de Marcelle Boyer à la fin ?', options: ['C’est avant tout le contact qu’elle recherche.', 'Elle souhaite mettre fin à son abonnement.', 'Elle cache à sa famille un problème de santé.'], answer: 0, evidence: 'Je paie pour qu’on me raconte le village', explain: 'Sie zahlt für Gesellschaft und Neuigkeiten. Gesundheitlich fehlt ihr nichts, die Kontrolle beruhigt nur den Sohn.' },
    ],
    words: [
      { fr: 'le hameau', de: 'der Weiler' },
      { fr: 'chuchoter', de: 'flüstern' },
      { fr: 'hebdomadaire', de: 'wöchentlich' },
      { fr: 'prendre en charge', de: 'übernehmen (Kosten)' },
      { fr: 'le volet', de: 'der Fensterladen' },
      { fr: 'désintéressé, désintéressée', de: 'uneigennützig' },
      { fr: 'le soulagement', de: 'die Erleichterung' },
      { fr: 'la tournée', de: 'die Tour, die Zustellrunde' },
      { fr: 'en cachette', de: 'heimlich' },
      { fr: 'réprimander', de: 'tadeln' },
    ],
  },
  {
    id: 're-16',
    format: 'text',
    title: 'Rangez-moi ce concert',
    theme: 'Culture',
    mock: 5,
    text: `La chanteuse venait d’entrer en scène, seule, avec une guitare. Pendant trois secondes, il y a eu un silence magnifique. Puis deux mille bras se sont levés, et j’ai passé la soirée à regarder le concert sur le téléphone du monsieur de devant. L’image était un peu floue. Le son, lui, était excellent, puisqu’il venait de la salle.

Je me suis longtemps considéré comme un homme tolérant. Que chacun profite d’un spectacle à sa manière me paraissait aller de soi. Les uns dansent, les autres ferment les yeux, mon cousin pleure. Mais filmer n’est pas une manière de profiter, c’est une manière de remettre à plus tard. On ne regarde pas, on archive. Et quand reverra-t-on ces images ? J’ai posé la question autour de moi. Presque tous mes amis possèdent des dizaines de vidéos de concerts. Aucun n’a su me dire quand il en avait regardé une pour la dernière fois.

On m’expliquera que c’est un souvenir et que cela ne fait de mal à personne. Pour le souvenir, je suis sceptique. À force de surveiller le cadre, la lumière et la batterie, on se rappelle surtout avoir filmé. Quant à la gêne, il suffit de mesurer un mètre soixante, comme ma femme, pour savoir ce qu’est une forêt d’écrans. Son billet lui a coûté le même prix qu’aux autres.

Certains artistes ont choisi la méthode forte. À l’entrée de la salle, on glisse son téléphone dans une pochette qui se verrouille et ne s’ouvre qu’à la sortie. J’ai assisté à une soirée de ce genre. Je dois admettre que les vingt premières minutes ont été étranges : ma main partait toute seule vers ma poche, comme celle d’un ancien fumeur. Ensuite, j’ai vu des visages. Des inconnus se sont parlé pendant l’entracte, faute de mieux d’abord, puis avec plaisir.

Faut-il pour autant généraliser ces pochettes ? Je n’en suis pas partisan. Une mère qui laisse un bébé malade à la maison a le droit d’être jointe, et je n’aime guère l’idée que l’on m’enferme quoi que ce soit pour mon bien. Il y a, par ailleurs, une vérité que les gens de mon âge oublient volontiers : bien des musiciens inconnus ont trouvé leur public grâce à une vidéo tremblante tournée par un spectateur. Leur maison de disques n’en aurait pas fait autant.

Une chanteuse portugaise m’a paru avoir trouvé le ton juste. Au début de son concert, elle annonce : « La troisième chanson est pour vos téléphones. Je me suis coiffée exprès. Les autres sont pour vous. » Le public rit, filme la troisième chanson avec application, puis range ses appareils sans qu’on ait besoin de le lui demander. Il se produit alors ce que nul règlement n’obtiendra jamais : les gens se surveillent eux-mêmes, un peu honteux, comme des élèves à qui l’on a fait confiance.

Je ne me fais pas d’illusions, la forêt repoussera. Mais au prochain concert, avant de lever le bras, demandez-vous à qui vous destinez ces images. Si c’est à vous, dans dix ans, permettez-moi un pronostic : vous vous souviendrez de la chanson, de la chaleur, de la main de quelqu’un. Et certainement pas de l’endroit où vous avez rangé la vidéo.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle idée l’auteur défend-il ?', options: ['Les artistes devraient refuser toute image de leurs concerts.', 'Filmer un spectacle nous empêche de le vivre pleinement.', 'Les concerts coûtent trop cher pour ce qu’ils offrent.'], answer: 1, evidence: 'On ne regarde pas, on archive', explain: 'Wer filmt, verschiebt das Erleben auf später. Ein totales Bildverbot will er nicht, er lobt sogar den Kompromiss mit dem dritten Lied.' },
      { id: 'q2', kind: 'detail', prompt: 'Qu’a-t-il constaté en interrogeant ses amis ?', options: ['Ils ne regardent pratiquement jamais leurs vidéos.', 'Ils filment uniquement leurs chansons préférées.', 'Ils regrettent d’avoir gâché certaines soirées.'], answer: 0, evidence: 'Aucun n’a su me dire quand il en avait regardé une pour la dernière fois', explain: 'Dutzende Videos, aber niemand weiss, wann er zuletzt eines angesehen hat. Reue äussern die Freunde nicht.' },
      { id: 'q3', kind: 'opinion', prompt: 'Pourquoi parle-t-il de sa femme ?', options: ['Pour reconnaître que sa propre famille filme aussi', 'Pour se plaindre du mauvais placement dans les salles', 'Pour montrer que les écrans gênent les autres spectateurs'], answer: 2, evidence: 'pour savoir ce qu’est une forêt d’écrans', explain: 'Mit eins sechzig sieht sie nur Bildschirme, obwohl sie gleich viel bezahlt hat. Das widerlegt «cela ne fait de mal à personne».' },
      { id: 'q4', kind: 'detail', prompt: 'Comment a-t-il vécu la soirée sans téléphone ?', options: ['Un léger malaise a fait place à de vraies rencontres.', 'Une panne l’a empêché de récupérer son appareil.', 'L’ambiance est restée froide jusqu’à l’entracte.'], answer: 0, evidence: 'Des inconnus se sont parlé pendant l’entracte', explain: 'Zuerst griff die Hand automatisch in die Tasche, dann sah er Gesichter und Gespräche. Von einer Panne steht nichts.' },
      { id: 'q5', kind: 'opinion', prompt: 'Quel argument avance-t-il en faveur des vidéos de spectateurs ?', options: ['Elles sont de meilleure qualité que les disques.', 'Elles ont fait connaître des artistes débutants.', 'Elles permettent aux absents de voir le concert.'], answer: 1, evidence: 'bien des musiciens inconnus ont trouvé leur public grâce à une vidéo tremblante', explain: 'Verwackelte Videos haben Unbekannte berühmt gemacht. Die Qualität ist gerade schlecht: «tremblante».' },
      { id: 'q6', kind: 'opinion', prompt: 'Pourquoi approuve-t-il la chanteuse portugaise ?', options: ['Elle est la première à avoir interdit complètement les téléphones.', 'Elle surveille elle-même les spectateurs pendant le concert.', 'Elle obtient par l’humour ce qu’une règle n’obtiendrait pas.'], answer: 2, evidence: 'Il se produit alors ce que nul règlement n’obtiendra jamais', explain: 'Sie vertraut dem Publikum und erlaubt genau ein Lied. Die Leute überwachen sich danach selbst, nicht sie.' },
    ],
    words: [
      { fr: 'flou, floue', de: 'unscharf' },
      { fr: 'aller de soi', de: 'selbstverständlich sein' },
      { fr: 'remettre à plus tard', de: 'auf später verschieben' },
      { fr: 'verrouiller', de: 'verriegeln' },
      { fr: 'l’entracte (m.)', de: 'die Pause (im Konzert, Theater)' },
      { fr: 'généraliser', de: 'überall einführen' },
      { fr: 'la maison de disques', de: 'die Plattenfirma' },
      { fr: 'le pronostic', de: 'die Voraussage' },
    ],
  },
  {
    id: 'op-9',
    format: 'opinions',
    title: 'Vendredi, on ferme',
    theme: 'Travail',
    mock: 5,
    topic: 'Faut-il instaurer la semaine de quatre jours ?',
    people: [
      {
        name: 'Sabrina',
        text: `Dans mon entreprise de nettoyage, à Charleroi, on a essayé pendant six mois. Le même salaire, quatre jours, et les mêmes bureaux à faire. Résultat : on courait. Je rentrais le jeudi soir avec le dos en morceaux, et je passais mon vendredi allongée. Quand j’entends des cadres raconter à la télévision qu’ils ont supprimé deux réunions et que tout va mieux, je ris jaune. Moi, je n’ai pas de réunions à supprimer. Une poubelle met toujours le même temps à se vider. Je ne suis pas contre l’idée, elle me fait même rêver. Mais alors, qu’on embauche des collègues pour le cinquième jour. Sinon, c’est un cadeau que l’on reprend de l’autre main.`,
      },
      {
        name: 'Guillaume',
        text: `Je dirige un studio de jeux vidéo à Montpellier, et je ne reviendrais en arrière pour rien au monde. Avant, je perdais deux développeurs par an, partis chez des concurrents plus riches que moi. Depuis que nous fermons le vendredi, plus personne ne démissionne, et je reçois des candidatures de toute l’Europe. Je ne le fais donc pas par bonté d’âme. Nos délais sont respectés, car les gens reposés font moins de bêtises, et une bêtise, dans mon métier, c’est une semaine de corrections. J’ajoute que nous avons dû tout réorganiser, y compris nos mauvaises habitudes. Si vous gardez les mêmes et supprimez un jour, vous courez à la catastrophe.`,
      },
      {
        name: 'Mireille',
        text: `Je suis infirmière à l’hôpital, et mon médecin chef m’a demandé ce que je penserais des quatre jours. J’ai répondu : quatre jours de combien d’heures ? Chez nous, cela signifierait des journées de douze heures. J’en fais déjà. À la onzième, on relit trois fois l’étiquette d’un médicament, et je ne souhaite à aucun patient de tomber sur la douzième. On parle toujours du nombre de jours, parce que c’est plus vendeur, et jamais de leur longueur. Je préférerais cinq jours plus courts, qui me laisseraient aller chercher mes enfants à l’école. Le repos, cela ne se met pas en conserve jusqu’au week-end.`,
      },
      {
        name: 'Olivier',
        text: `Mon épicerie se trouve en face d’une grande administration, à Berne. Le jour où ses employés sont passés à quatre jours, j’ai perdu les cafés et les sandwichs du vendredi, un cinquième de mes ventes. Je ne leur en veux pas, je ferais pareil à leur place. Mais on oublie toujours ceux qui vivent autour des bureaux. Pour nous, indépendants, il n’y a pas de cinquième jour offert, il y a un jour de recettes en moins. Je ne réclame pas l’interdiction, ce serait ridicule. J’aimerais seulement que les grandes maisons répartissent les jours de congé sur la semaine, au lieu de vider le quartier d’un seul coup.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne juge la durée des journées plus importante que leur nombre.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 2, evidence: 'On parle toujours du nombre de jours, parce que c’est plus vendeur, et jamais de leur longueur', explain: 'Mireille möchte lieber fünf kürzere Tage. Sabrina klagt über das Tempo, nicht über die Länge der Tage.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne reconnaît agir dans son propre intérêt.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 1, evidence: 'Je ne le fais donc pas par bonté d’âme', explain: 'Guillaume behält so seine Leute und bekommt Bewerbungen. Olivier denkt auch ans Geschäft, hat die Viertagewoche aber nicht eingeführt.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne attire l’attention sur les effets de la mesure en dehors de l’entreprise.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 3, evidence: 'on oublie toujours ceux qui vivent autour des bureaux', explain: 'Olivier verkauft freitags keine Sandwiches mehr. Die anderen drei sprechen alle vom eigenen Arbeitsplatz.' },
      { id: 'q4', kind: 'opinion', prompt: 'Cette personne pense que la mesure n’a de sens que si l’on recrute.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 0, evidence: 'qu’on embauche des collègues pour le cinquième jour', explain: 'Ohne zusätzliche Leute muss dieselbe Arbeit in vier Tagen erledigt werden. Guillaume hat umorganisiert, von neuen Stellen sagt er nichts.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne affirme qu’il faut revoir toute sa façon de travailler.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 1, evidence: 'nous avons dû tout réorganiser, y compris nos mauvaises habitudes', explain: 'Für Guillaume klappt es nur mit neuen Abläufen. Sabrina zeigt den Gegenfall: In der Reinigung lässt sich nichts weglassen.' },
      { id: 'q6', kind: 'opinion', prompt: 'Cette personne craint que la fatigue ne mette d’autres gens en danger.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 2, evidence: 'je ne souhaite à aucun patient de tomber sur la douzième', explain: 'Nach elf Stunden drohen Fehler mit Medikamenten. Auch Sabrina ist erschöpft, gefährdet damit aber niemanden.' },
      { id: 'q7', kind: 'opinion', prompt: 'Cette personne propose que tous ne soient pas absents le même jour.', options: ['Sabrina', 'Guillaume', 'Mireille', 'Olivier'], answer: 3, evidence: 'répartissent les jours de congé sur la semaine', explain: 'Gestaffelte freie Tage würden das Quartier beleben. Bei Guillaume schliesst dagegen das ganze Studio am Freitag.' },
    ],
    words: [
      { fr: 'le cadre', de: 'die Führungskraft' },
      { fr: 'rire jaune', de: 'gequält lachen' },
      { fr: 'embaucher', de: 'einstellen' },
      { fr: 'démissionner', de: 'kündigen (als Angestellte)' },
      { fr: 'la bêtise', de: 'die Dummheit, der dumme Fehler' },
      { fr: 'l’étiquette (f.)', de: 'das Etikett' },
      { fr: 'en vouloir à quelqu’un', de: 'jemandem böse sein' },
      { fr: 'la recette', de: 'die Einnahme (hier nicht: das Rezept)' },
    ],
  },
  {
    id: 're-17',
    format: 'text',
    title: 'Premier arrivé, premier embauché',
    theme: 'Travail',
    mock: 6,
    text: `Sur la table de l’accueil, chez Lumat, une biscuiterie de Moselle, il y a un cahier à spirale et un stylo attaché à une ficelle. Quiconque souhaite travailler ici inscrit son nom, son numéro de téléphone et la date. Rien d’autre. Ni diplôme, ni expérience, ni lettre de motivation. Lorsqu’un poste se libère, on appelle la première personne de la liste. Si elle dit oui, elle commence le lundi.

Quand Sophie Marchal, la directrice, a présenté ce projet à son comité, un long silence a suivi. « On m’a demandé si j’étais souffrante », sourit-elle. L’entreprise perdait alors un employé sur trois au cours de la première année, et des entretiens interminables n’y changeaient rien. « Nous choisissions des gens qui savaient se vendre. Or, nous ne vendons pas des gens, nous fabriquons des biscuits. »

Sur les cinquante-huit personnes recrutées ainsi depuis quatre ans, quarante-six sont toujours là. Parmi elles, Idriss Diarra, trente-quatre ans, sorti de prison dix-huit mois plus tôt. À chaque entretien, raconte-t-il, la même question arrivait : que faisiez-vous entre 2016 et 2019 ? « J’ai essayé de mentir, j’ai essayé de dire la vérité. Dans les deux cas, on promettait de me rappeler. » Ici, nul ne lui a rien demandé. Il en a parlé de lui-même, au bout de six mois, devant la machine à café. Un collègue lui a répondu qu’il avait, quant à lui, un ulcère, et la conversation est passée au football.

Il serait pourtant trompeur de croire que l’on ouvre la porte et que tout s’arrange. Pendant les deux premières semaines, chaque nouvel arrivant est suivi par un ancien, qui abandonne en partie son propre poste. Une assistante sociale est présente deux jours par semaine pour régler les problèmes de logement, de garde d’enfants ou de permis de conduire. Tout cela a un prix, que Sophie Marchal estime à peu près équivalent à celui des anciennes procédures de recrutement. Certaines fonctions échappent en outre à la règle : on ne devient pas électricien en s’inscrivant dans un cahier.

Au sein même de l’usine, les débuts ont été tendus. Des salariés de longue date, embauchés après trois entretiens et un test, y ont vu une forme de mépris. « J’avais l’impression que mes efforts ne comptaient plus », admet Corinne Weber, chef d’équipe. Elle dit avoir changé de regard en formant une femme qui n’avait pas travaillé depuis onze ans et qui, au bout d’un mois, a trouvé comment réduire de moitié les biscuits cassés. « Dans un entretien, elle n’en aurait pas parlé. Elle n’aurait même pas eu d’entretien. »

Le modèle, inspiré d’une boulangerie américaine, intrigue. Des patrons viennent visiter l’usine, prennent des notes et repartent souvent en expliquant que, chez eux, ce serait différent. La directrice ne cherche pas à les convaincre. Elle leur montre le cahier. Il contient aujourd’hui deux cent douze noms, ce qui représente à peu près trois ans d’attente. C’est là, reconnaît-elle, la vraie limite de son système : « Nous avons supprimé la sélection, pas la file. »`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quel est le sujet principal de l’article ?', options: ['Une façon d’embaucher qui ne tient pas compte du passé', 'Un programme public destiné aux anciens détenus', 'Une usine qui se bat pour éviter la fermeture'], answer: 0, evidence: 'Ni diplôme, ni expérience, ni lettre de motivation', explain: 'Wer sich einträgt, bekommt der Reihe nach eine Stelle, ohne Fragen zur Vergangenheit. Der Haftentlassene ist nur ein Beispiel, und das Projekt ist privat.' },
      { id: 'q2', kind: 'detail', prompt: 'Pour quelle raison la directrice a-t-elle changé de méthode ?', options: ['Trop de nouveaux employés quittaient vite l’entreprise.', 'Trop de salariés manquaient de diplômes reconnus.', 'Trop peu de candidats se présentaient aux entretiens.'], answer: 0, evidence: 'L’entreprise perdait alors un employé sur trois au cours de la première année', explain: 'Ein Drittel ging im ersten Jahr wieder. An Bewerbungen fehlte es nicht, es gab sogar endlose Gespräche.' },
      { id: 'q3', kind: 'opinion', prompt: 'Que montre l’échange près de la machine à café ?', options: ['Idriss a été obligé de révéler son secret.', 'Le passé d’Idriss n’a pas choqué ses collègues.', 'Les collègues d’Idriss refusent les sujets personnels.'], answer: 1, evidence: 'la conversation est passée au football', explain: 'Der Kollege antwortet mit seinem Magengeschwür, dann reden sie über Fussball: Die Haft ist kein Drama. Idriss hat freiwillig erzählt.' },
      { id: 'q4', kind: 'detail', prompt: 'Quelle condition est nécessaire à la réussite du projet ?', options: ['Un contrôle régulier par des électriciens', 'Une réduction du salaire pendant deux semaines', 'Un accompagnement important des débutants'], answer: 2, evidence: 'chaque nouvel arrivant est suivi par un ancien', explain: 'Erfahrene Leute begleiten die Neuen, dazu kommt eine Sozialarbeiterin. Elektriker sind nur ein Beispiel für Stellen, die nicht über das Heft laufen.' },
      { id: 'q5', kind: 'opinion', prompt: 'Qu’est-ce qui a fait évoluer Corinne Weber ?', options: ['Une promotion au poste de chef d’équipe', 'Une discussion avec la directrice de l’usine', 'Le talent inattendu d’une nouvelle collègue'], answer: 2, evidence: 'a trouvé comment réduire de moitié les biscuits cassés', explain: 'Die Frau nach elf Jahren Pause löste ein Problem in einem Monat. Teamleiterin war Corinne schon vorher.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que veut dire la directrice par « Nous avons supprimé la sélection, pas la file » ?', options: ['Les entreprises voisines devraient ouvrir un cahier commun.', 'La méthode est juste, mais elle ne crée pas assez de places.', 'Les candidats doivent désormais passer plusieurs étapes.'], answer: 1, evidence: 'C’est là, reconnaît-elle, la vraie limite de son système', explain: '212 Namen bedeuten rund drei Jahre Wartezeit. Niemand wird aussortiert, aber viele warten.' },
    ],
    words: [
      { fr: 'quiconque', de: 'wer auch immer' },
      { fr: 'la ficelle', de: 'die Schnur' },
      { fr: 'se libérer', de: 'frei werden' },
      { fr: 'souffrant, souffrante', de: 'krank, unwohl' },
      { fr: 'l’ulcère (m.)', de: 'das (Magen-)Geschwür' },
      { fr: 'le permis de conduire', de: 'der Führerausweis' },
      { fr: 'le mépris', de: 'die Geringschätzung' },
      { fr: 'de longue date', de: 'langjährig' },
      { fr: 'intriguer', de: 'neugierig machen' },
    ],
  },
  {
    id: 're-18',
    format: 'text',
    title: 'Un accent de trop ?',
    theme: 'Culture',
    mock: 6,
    text: `Ma fille, neuf ans, est rentrée de l’école avec une question à laquelle je n’ai pas su répondre. « Pourquoi y a-t-il deux n à honneur et un seul à honorer ? » J’ai enseigné le français pendant dix-huit ans. J’ai pris l’air de quelqu’un qui connaît la réponse, et j’ai dit que c’était comme ça. Elle a hoché la tête, poliment, comme on le fait devant un adulte qui ment.

Je l’écris donc noir sur blanc, au risque de perdre quelques amis : notre orthographe est pleine de pièges inutiles, et nous devrions en supprimer une partie. Qu’on me comprenne bien. Je n’ai rien contre la difficulté. La conjugaison est exigeante, mais elle a un sens : elle me dit qui agit et à quel moment. Le double n d’honneur ne me dit rien du tout. Il me rappelle seulement qu’un imprimeur, il y a quelques siècles, a fait un choix et que son voisin en a fait un autre.

Les gardiens du temple répliquent que toucher à l’orthographe, c’est toucher à notre histoire. L’argument a de l’allure, mais il repose sur un oubli. Nos classiques, que l’on cite avec tant de respect, n’écrivaient pas comme nous. Ouvrez une édition ancienne de Molière, vous croirez y voir les dictées de mes élèves. On a modernisé ces textes plusieurs fois, sans que personne ne crie à la catastrophe. La langue n’est pas un musée, c’est une maison habitée, et dans une maison, il arrive que l’on déplace un meuble.

Il y a une autre raison, dont on parle moins volontiers. Chez nous, l’orthographe sert à trier les gens. Une faute dans une lettre, et l’on doute de votre sérieux, de votre éducation, parfois même de votre intelligence. J’ai connu un excellent mécanicien qui faisait relire ses devis par son fils de douze ans, de peur qu’un client ne se moque. Combien d’heures passons-nous à enseigner des exceptions, que nous pourrions consacrer à apprendre à construire un raisonnement ou, soyons fous, à lire pour le plaisir ?

J’entends l’objection la plus sérieuse : si l’on simplifie, il y aura pendant des années deux façons d’écrire, et les plus fragiles seront perdus les premiers. C’est un vrai risque. La réforme de 1990, qui proposait de modestes corrections, l’a bien montré : faute d’avoir été expliquée, elle a semé la confusion, et bien des enseignants l’ont découverte par la presse vingt-cinq ans plus tard. Une réforme timide et mal présentée est pire que l’immobilité. Il faudrait donc agir peu, mais clairement, et former les maîtres avant d’imprimer les manuels.

On m’accuse déjà de vouloir tirer tout le monde vers le bas. C’est curieux : quand on installe une rampe à l’entrée d’une bibliothèque, nul ne prétend que l’on dévalorise les livres.

Quant à ma fille, elle a trouvé sa propre solution. Dans sa dernière rédaction, elle a écrit « honeur », avec un seul n, puis elle a ajouté dans la marge : « Je sais. » Sa maîtresse a compté une faute. J’aurais, pour ma part, mis un point de plus.`,
    questions: [
      { id: 'q1', kind: 'main', prompt: 'Quelle est la position de l’auteur ?', options: ['Il faut revenir à l’orthographe des auteurs classiques.', 'Il faut simplifier l’orthographe avec mesure et méthode.', 'Il faut supprimer la dictée dans les petites classes.'], answer: 1, evidence: 'Il faudrait donc agir peu, mais clairement', explain: 'Er will wenige, gut erklärte Änderungen. Die Klassiker dienen nur als Beweis, dass sich die Schreibung schon immer verändert hat.' },
      { id: 'q2', kind: 'detail', prompt: 'Quelle différence voit-il entre la conjugaison et le double n ?', options: ['La première apporte une information, le second non.', 'La première s’apprend vite, le second très lentement.', 'La première a évolué, le second est resté identique.'], answer: 0, evidence: 'elle me dit qui agit et à quel moment', explain: 'Die Konjugation zeigt Person und Zeit, der Doppelkonsonant nichts. Schwierig ist beides, darum geht es ihm nicht.' },
      { id: 'q3', kind: 'opinion', prompt: 'Pourquoi mentionne-t-il Molière ?', options: ['Pour prouver que l’écriture a déjà été modifiée', 'Pour défendre le respect dû aux textes anciens', 'Pour regretter que les élèves ne le lisent plus'], answer: 0, evidence: 'On a modernisé ces textes plusieurs fois, sans que personne ne crie à la catastrophe', explain: 'Molières Originalausgaben sehen für uns voller Fehler aus, wir lesen modernisierte Fassungen. Damit entkräftet er das Argument der Tradition.' },
      { id: 'q4', kind: 'opinion', prompt: 'Quel effet social de l’orthographe dénonce-t-il ?', options: ['On décourage les parents d’aider leurs enfants.', 'On paie moins bien les métiers manuels.', 'On juge les personnes d’après leurs erreurs.'], answer: 2, evidence: 'l’orthographe sert à trier les gens', explain: 'Ein Fehler, und man zweifelt an der Intelligenz. Der Mechaniker hat Angst vor Spott, von seinem Lohn ist keine Rede.' },
      { id: 'q5', kind: 'detail', prompt: 'Que reproche-t-il à la réforme de 1990 ?', options: ['Elle a été abandonnée au bout de quelques mois.', 'Elle a changé beaucoup trop de mots.', 'Elle a été mal expliquée au public.'], answer: 2, evidence: 'faute d’avoir été expliquée, elle a semé la confusion', explain: 'Viele Lehrpersonen erfuhren erst Jahrzehnte später davon. Die Änderungen selbst nennt er bescheiden.' },
      { id: 'q6', kind: 'opinion', prompt: 'Que veut-il dire avec l’image de la rampe ?', options: ['Les livres simples attirent davantage de lecteurs.', 'Faciliter l’accès ne diminue pas la valeur du savoir.', 'Les bibliothèques devraient être mieux équipées.'], answer: 1, evidence: 'nul ne prétend que l’on dévalorise les livres', explain: 'Eine Rampe erleichtert den Zugang, die Bücher bleiben gleich wertvoll. Es ist ein Vergleich, kein Vorschlag für Bibliotheken.' },
    ],
    words: [
      { fr: 'hocher la tête', de: 'nicken' },
      { fr: 'exigeant, exigeante', de: 'anspruchsvoll' },
      { fr: 'l’imprimeur (m.)', de: 'der Drucker (Beruf)' },
      { fr: 'avoir de l’allure', de: 'etwas hermachen' },
      { fr: 'trier', de: 'aussortieren' },
      { fr: 'le devis', de: 'der Kostenvoranschlag' },
      { fr: 'semer la confusion', de: 'Verwirrung stiften' },
      { fr: 'la rampe', de: 'die Rampe' },
      { fr: 'dans la marge', de: 'am Rand' },
    ],
  },
  {
    id: 'op-10',
    format: 'opinions',
    title: 'Tous en bleu marine',
    theme: 'Éducation',
    mock: 6,
    topic: 'Faut-il imposer l’uniforme à l’école ?',
    people: [
      {
        name: 'Fabienne',
        text: `Mon fils a porté un uniforme pendant deux ans, quand nous vivions à l’île Maurice. J’étais très hostile à cette idée, elle me rappelait l’armée. Eh bien, je l’avoue, nos matins sont devenus merveilleux ! Plus de disputes devant l’armoire, plus de crise parce que le bon pull était au sale. Quant à l’égalité, j’ai vite déchanté. Les enfants comparaient les montres, les sacs, les chaussures, et savaient parfaitement qui habitait où. On ne cache pas une différence sociale sous une chemise bleue. Aujourd’hui, de retour à Lyon, je signerais donc tout de suite, mais pour ma tranquillité. Qu’on ne vienne pas me raconter que c’est pour la justice.`,
      },
      {
        name: 'Kévin',
        text: `Je suis en dernière année de lycée, et je remarque que ce débat passionne surtout des gens qui n’auront pas à porter le costume. On nous reproche de nous ressembler tous avec nos téléphones, et pour y remédier, on propose de nous habiller pareil. Il faudrait savoir ! À quinze ans, s’habiller, c’est essayer d’être quelqu’un. J’ai eu une période noire, puis une période chemises à fleurs, dont il reste hélas des photos. Je me suis trompé, et cela m’a appris quelque chose. Si l’on veut nous donner le sentiment d’appartenir à notre école, qu’on nous demande plutôt notre avis sur les horaires, la cantine ou l’état des toilettes.`,
      },
      {
        name: 'Monique',
        text: `J’ai dirigé un collège de banlieue pendant dix-neuf ans. Tous les lundis, je recevais des élèves en larmes à cause d’une marque de baskets, et des mères qui se privaient de repas pour l’acheter. Alors, quand on me parle de liberté, je demande : la liberté de qui ? Celle des fabricants, sans doute. Une tenue commune ne ferait pas disparaître la pauvreté, je ne suis pas naïve. Mais entre huit heures et seize heures, elle offrirait une trêve. Il faudrait bien sûr qu’elle soit gratuite et solide, et que les élèves participent au choix du modèle. Un uniforme payant et laid serait la pire des solutions, et c’est, je le crains, celle que l’on nous prépare.`,
      },
      {
        name: 'Tarek',
        text: `Je suis économiste, et je pose toujours la même question ennuyeuse : combien cela coûte-t-il, et que ferait-on d’autre avec cette somme ? Dans ma commune, habiller tous les élèves reviendrait chaque année au salaire de onze enseignants. Or, les études dont nous disposons se contredisent : les unes trouvent un petit effet sur la discipline, les autres aucun. En revanche, on sait depuis longtemps que des classes moins nombreuses aident les plus faibles. Je n’ai rien contre le bleu marine, il me va d’ailleurs très bien. Mais tant que des enfants seront trente par classe, je trouverai étrange que l’on commence par leur acheter des chemises.`,
      },
    ],
    questions: [
      { id: 'q1', kind: 'opinion', prompt: 'Cette personne pense que l’argent serait mieux utilisé autrement.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 3, evidence: 'tant que des enfants seront trente par classe, je trouverai étrange que l’on commence par leur acheter des chemises', explain: 'Tarek rechnet Uniformen in elf Lehrerlöhne um und zieht kleinere Klassen vor. Monique spricht von Kosten nur, weil die Kleidung gratis sein soll.' },
      { id: 'q2', kind: 'opinion', prompt: 'Cette personne y est favorable pour des raisons purement pratiques.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 0, evidence: 'je signerais donc tout de suite, mais pour ma tranquillité', explain: 'Fabienne schätzt die ruhigen Morgen und glaubt nicht an mehr Gerechtigkeit. Monique ist aus sozialen Gründen dafür.' },
      { id: 'q3', kind: 'opinion', prompt: 'Cette personne espère que la mesure soulagerait les familles modestes pendant la journée.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 2, evidence: 'entre huit heures et seize heures, elle offrirait une trêve', explain: 'Monique hat Mütter erlebt, die für Turnschuhe aufs Essen verzichteten. «Une trêve» ist eine Waffenruhe, keine endgültige Lösung.' },
      { id: 'q4', kind: 'opinion', prompt: 'Cette personne considère les erreurs vestimentaires comme une étape utile.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 1, evidence: 'Je me suis trompé, et cela m’a appris quelque chose', explain: 'Kévin denkt an seine schwarze Phase und die Blumenhemden. Ausprobieren gehört für ihn zum Erwachsenwerden.' },
      { id: 'q5', kind: 'opinion', prompt: 'Cette personne a constaté que les écarts de richesse restaient visibles.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 0, evidence: 'On ne cache pas une différence sociale sous une chemise bleue', explain: 'Fabienne sah auf Mauritius, wie Kinder Uhren und Schuhe verglichen. Monique gibt zu, dass Armut bleibt, hat die Uniform aber nicht erlebt.' },
      { id: 'q6', kind: 'opinion', prompt: 'Cette personne voudrait que les élèves soient consultés sur la vie de l’établissement.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 1, evidence: 'qu’on nous demande plutôt notre avis sur les horaires, la cantine ou l’état des toilettes', explain: 'Kévin will bei Stundenplan und Kantine mitreden, statt eine Uniform zu bekommen. Monique möchte die Jugendlichen nur beim Modell mitwählen lassen.' },
      { id: 'q7', kind: 'opinion', prompt: 'Cette personne redoute que le projet soit mal réalisé.', options: ['Fabienne', 'Kévin', 'Monique', 'Tarek'], answer: 2, evidence: 'c’est, je le crains, celle que l’on nous prépare', explain: 'Monique ist dafür, befürchtet aber eine hässliche Uniform, die man selbst bezahlt. Tarek kritisiert das Vorhaben an sich, nicht die Ausführung.' },
    ],
    words: [
      { fr: 'être hostile à', de: 'gegen etwas sein, ablehnen' },
      { fr: 'déchanter', de: 'ernüchtert werden' },
      { fr: 'remédier à', de: 'Abhilfe schaffen bei' },
      { fr: 'appartenir à', de: 'gehören zu' },
      { fr: 'la trêve', de: 'die Waffenruhe, die Atempause' },
      { fr: 'se priver de', de: 'verzichten auf' },
      { fr: 'revenir à', de: 'kosten, hinauslaufen auf' },
      { fr: 'se contredire', de: 'sich widersprechen' },
    ],
  },
]
