import { ask, choose, outing, stop, talk, words } from './build'
import type { Outing } from './types'

/** Nantes bis Paris. Orte und Zahlen sind nachgeschlagen, Personen und Begebenheiten erfunden. */
export const northern: Outing[] = [
  outing('m-7', 'hund', {
    title: 'Suivez la ligne verte, elle a un chien devant',
    intro: 'À Nantes, on peut se perdre sans se perdre : une ligne verte peinte au sol mène d’une surprise à l’autre. Mais d’abord, Cerise a rendez-vous avec quelqu’un de très, très grand.',
    stops: [
      stop(
        'm-7',
        'Le Grand Éléphant',
        'Un barrissement fait trembler l’île. Cerise se cache derrière tes jambes, puis regarde quand même.',
        [
          [308, 140, 'La trompe', 'Attention, il arrose les passants ! Et il choisit toujours ceux qui se croient trop loin.'],
          [207, 44, 'Le salon', 'L’éléphant mesure douze mètres de haut. Une cinquantaine de passagers peuvent se promener sur son dos.'],
          [58, 54, 'La grue', 'Autrefois, on construisait ici de grands navires. Cette grue des chantiers est restée en souvenir.'],
        ],
        ['Le machiniste', 'homme', 'marc'],
        [
          ask(
            'N’ayez pas peur, il est très doux. Par contre, ne restez pas devant la trompe, à moins que vous n’ayez pas encore pris votre douche.',
            'Que risque-t-on devant la trompe ?',
            ['De se faire arroser.', 'De se faire écraser par l’éléphant.', 'De se faire mordre.'],
            '«À moins que» heisst ausser wenn. Mit der Dusche spielt er darauf an, dass der Rüssel Wasser spritzt.',
          ),
          choose(
            'Tiens, votre chien ose s’approcher ! L’éléphant baisse la tête. Qu’est-ce qu’on fait ? On le fait barrir ou on le fait souffler tout doucement ?',
            'Que choisis-tu ?',
            ['Le faire barrir.', 'Attention aux oreilles… Et votre chien qui lui répond ! Quarante-huit tonnes contre dix kilos, et c’est lui qui recule.'],
            ['Le faire souffler tout doucement.', 'Oh, regardez, les oreilles de votre chien volent ! Elle ferme les yeux, on dirait qu’elle est à la mer.'],
          ),
        ],
        'gischt',
      ),
      stop(
        'ligneverte',
        'La ligne verte',
        'La ligne tourne à droite, traverse une place, passe devant une boulangerie. Cerise la suit au centimètre près. Sauf devant la boulangerie.',
        [
          [118, 180, 'La ligne', 'Elle fait plus de vingt kilomètres et relie des dizaines d’œuvres d’art et de monuments.'],
          [248, 112, 'L’enseigne', 'Des artistes ont créé des enseignes pour les commerçants. Certaines sont plus connues que la boutique.'],
          [276, 184, 'Le banc', 'Est-ce un banc ou une sculpture ? À Nantes, la réponse est souvent : les deux.'],
        ],
        ['Une artiste', 'ado', 'julie'],
        [
          ask(
            'Stop ! Ne bougez plus ! La peinture n’est pas encore sèche, je viens de refaire ce bout de ligne.',
            'Pourquoi faut-il s’arrêter ?',
            ['Parce que la peinture est encore fraîche.', 'Parce que la rue est fermée.', 'Parce que la ligne s’arrête ici.'],
            '«Venir de» heisst gerade eben etwas getan haben. «Pas encore sèche» bedeutet noch nass.',
          ),
          talk(
            'Trop tard… quatre pattes vertes, et une belle série de traces jusqu’au banc. Honnêtement, je trouve ça plutôt réussi. C’est de l’art, à votre avis ?',
            'Présente tes excuses et donne ton avis : est-ce de l’art ?',
            'Je vous présente toutes mes excuses, elle va toujours plus vite que moi. Mais puisque vous posez la question : oui, je crois que c’est de l’art. Une œuvre doit surprendre les gens et leur raconter quelque chose. Là, on comprend tout de suite l’histoire : un chien est passé, et il était de bonne humeur.',
            ['je vous présente mes excuses', 'puisque vous posez la question…', 'une œuvre doit…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Le pinceau vert', text: 'L’artiste l’a offert à Cerise, « de collègue à collègue ».' },
    words: words(['un pinceau', 'ein Pinsel'], ['une trompe', 'ein Rüssel'], ['arroser', 'nass spritzen, giessen'], ['une enseigne', 'ein Ladenschild'], ['à moins que', 'ausser wenn'], ['une œuvre', 'ein Werk']),
    end: 'Si un jour vous voyez des traces de pattes vertes à Nantes, suivez-les. Elles mènent à un banc, puis à une boulangerie.',
  }),
  outing('m-7', 'allein', {
    title: 'L’escalier de cinéma et le biscuit à 52 dents',
    intro: 'Pas de grande machine aujourd’hui, mais des détails. Un passage couvert plein de statues, puis un petit biscuit qui cache peut-être un calendrier.',
    stops: [
      stop(
        'pommeraye',
        'Le passage Pommeraye',
        'Tu voulais juste traverser. Une demi-heure plus tard, tu es encore au pied de l’escalier, la tête en l’air.',
        [
          [160, 122, 'L’escalier', 'La rue du bas et celle du haut ont neuf mètres de différence. On a donc construit un passage sur trois niveaux.'],
          [84, 126, 'Les statues', 'Ces jeunes gens de pierre représentent par exemple le Commerce, les Sciences et les Beaux-Arts.'],
          [160, 16, 'La verrière', 'Le passage a ouvert en 1843. Le cinéaste Jacques Demy y a tourné des scènes de « Lola ».'],
        ],
        ['Un photographe de mode', 'jeune', 'marc'],
        [
          ask(
            'Excuse-moi, tu pourrais te décaler un tout petit peu ? Tu es pile dans le cadre. Enfin… non, attends, reste, c’est mieux avec toi !',
            'Que veut-il finalement ?',
            ['Que tu restes sur la photo.', 'Que tu quittes l’escalier.', 'Que tu prennes la photo.'],
            '«Se décaler» heisst zur Seite rücken. Dann ändert er seine Meinung: «reste».',
          ),
          choose(
            'Alors, imagine : c’est la dernière scène du film. Tu descends l’escalier. Tu joues le bonheur total ou le cœur brisé ?',
            'Comment joues-tu la scène ?',
            ['Le bonheur total.', 'Magnifique ! Tu as même sauté la dernière marche. La dame de la chapellerie applaudit, écoute !'],
            ['Le cœur brisé.', 'Lentement… une main sur la rampe… Oh là là, j’en ai la chair de poule. Un monsieur vient de me demander si tu avais besoin d’aide.'],
          ),
        ],
      ),
      stop(
        'lu',
        'La tour LU',
        'Au bord de l’eau, une tour blanche porte un ange doré. Autrefois, tout le quartier sentait le beurre chaud.',
        [
          [206, 104, 'La tour', 'C’était l’entrée de la fabrique de biscuits. Aujourd’hui, c’est un centre culturel, le Lieu unique.'],
          [74, 104, 'Le petit-beurre', 'Il a 52 dents, 4 coins et 24 trous. Comme les semaines, les saisons et les heures ! C’est en tout cas ce qu’on raconte.'],
          [206, 16, 'L’ange', 'La marque LU porte les initiales de Lefèvre et Utile, le couple qui a fondé la maison.'],
        ],
        ['Une ancienne ouvrière', 'dame', 'julie'],
        [
          ask(
            'Ma mère disait toujours : on mange d’abord les quatre coins, et le milieu ensuite. Celui qui commence par le milieu, on ne peut pas lui faire confiance.',
            'Comment mange-t-on le biscuit, d’après sa mère ?',
            ['On commence par les coins.', 'On commence par le milieu.', 'On le trempe d’abord dans du café.'],
            '«D’abord … ensuite» gibt die Reihenfolge an: zuerst die vier Ecken.',
          ),
          talk(
            'Et chez vous, il y a bien un goût qui vous ramène directement à l’enfance ? Racontez-moi, j’adore ces histoires.',
            'Parle d’un goût ou d’une odeur de ton enfance.',
            'Oui, l’odeur des pommes au four ! Quand nous rentrions de l’école en hiver, ma grand-mère en préparait souvent. On ouvrait la porte et on savait tout de suite que la journée était sauvée. Encore aujourd’hui, dès que je sens la cannelle, j’ai de nouveau huit ans.',
            ['ça me rappelle l’époque où…', 'quand nous rentrions…, …', 'dès que je sens…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Le petit-beurre porte-bonheur', text: 'Tu as compté : il a bien 52 dents. Enfin, il en avait.' },
    words: words(['se décaler', 'zur Seite rücken'], ['avoir la chair de poule', 'eine Gänsehaut haben'], ['faire confiance à', 'vertrauen'], ['une ouvrière', 'eine Arbeiterin'], ['la cannelle', 'der Zimt'], ['une rampe', 'ein Treppengeländer']),
    end: 'J’ai joué dans un film qui n’existe pas et mangé un calendrier. Les coins d’abord, évidemment.',
  }),
  outing('m-8', 'hund', {
    title: 'La statue qui lève la patte',
    intro: 'Bruxelles ne se prend pas au sérieux, et Cerise non plus. Vous commencez par neuf boules géantes, puis vous cherchez le chien le plus célèbre de la ville.',
    stops: [
      stop(
        'm-8',
        'L’Atomium',
        'Neuf boules brillantes dans le ciel. Cerise les fixe sans cligner des yeux. Elle attend que quelqu’un les lance.',
        [
          [200, 36, 'La boule du haut', 'L’Atomium mesure 102 mètres. Depuis la boule la plus haute, on voit toute la ville.'],
          [236, 82, 'Un cristal géant', 'Il représente un cristal de fer agrandi 165 milliards de fois.'],
          [146, 146, 'L’Expo 58', 'On l’a construit pour l’Exposition universelle de 1958. Il devait disparaître ensuite, mais personne n’a voulu s’en séparer.'],
        ],
        ['Un guide', 'jeune', 'marc'],
        [
          ask(
            'Bonjour ! Non, peut-être, elle est mignonne, votre chienne ! Chez nous, « non, peut-être », ça veut dire « oui, évidemment ».',
            'Que veut dire « non, peut-être » à Bruxelles ?',
            ['Oui, bien sûr.', 'Non, jamais.', 'Je ne sais pas.'],
            'Belgischer Humor: «Non, peut-être!» bedeutet ein kräftiges Ja, «Oui, sans doute!» dagegen eher Nein.',
          ),
          choose(
            'Je crois que votre chienne veut jouer avec les boules. J’ai une balle dans mon sac, ou alors une frite. Qu’est-ce que je lui donne ?',
            'Que doit-il donner à Cerise ?',
            ['La balle.', 'Hop ! Oh non, elle a roulé dans la fontaine… et Cerise aussi. Bon, on dira que c’est la dixième boule de l’Atomium.'],
            ['La frite.', 'Une seule, et sans sel ! Elle la mange avec un respect, c’est beau à voir. Une vraie Bruxelloise.'],
          ),
        ],
      ),
      stop(
        'zinneke',
        'Zinneke Pis',
        'Au coin d’une rue tranquille, un chien en bronze lève la patte contre un poteau. Cerise s’arrête net. Ils se regardent.',
        [
          [214, 154, 'La statue', 'Le sculpteur Tom Frantzen a imaginé ce chien pour tenir compagnie au célèbre Manneken-Pis.'],
          [85, 88, 'La plaque', 'À Bruxelles, les noms de rues sont écrits en deux langues : en français et en néerlandais.'],
          [256, 150, 'Le poteau', 'En bruxellois, un « zinneke » est un chien sans race. Le mot désigne aussi, avec tendresse, un habitant venu d’ailleurs.'],
        ],
        ['Un habitué du café', 'monsieur', 'paul'],
        [
          ask(
            'Moi, mon père était flamand, ma mère espagnole, et ma femme vient de Liège. Je suis un vrai zinneke, et j’en suis fier !',
            'Pourquoi se compare-t-il à ce chien ?',
            ['Parce que sa famille a plusieurs origines.', 'Parce qu’il aime les animaux.', 'Parce qu’il n’a pas de maison.'],
            'Ein «zinneke» ist ein Mischling. Er meint seine Eltern: flämisch und spanisch.',
          ),
          talk(
            'Et vous alors, vous êtes d’où, au fond ? Il y a bien un petit mélange dans votre vie : une langue, un plat, une habitude ?',
            'Parle de ce qui vient d’ailleurs dans ta vie.',
            'Je viens de Suisse, et rien que ça, c’est déjà un mélange : je rêve en suisse allemand, je compte en allemand et je fais des fautes en français. Côté cuisine, ma famille est plutôt italienne, surtout le dimanche. Au fond, je suis un peu zinneke, moi aussi.',
            ['au fond, je suis un peu…', 'rien que ça, c’est déjà…', 'côté cuisine, …'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Le petit chien en bronze', text: 'Il garde ton étagère. Cerise le surveille du coin de l’œil.' },
    words: words(['mignon, mignonne', 'süss, niedlich'], ['un poteau', 'ein Pfosten'], ['un mélange', 'eine Mischung'], ['lever la patte', 'das Bein heben'], ['s’arrêter net', 'abrupt stehen bleiben'], ['tenir compagnie à', 'Gesellschaft leisten']),
    end: 'Deux chiens se sont regardés pendant cinq minutes. L’un des deux était en bronze. C’est Cerise qui a cligné des yeux la première.',
  }),
  outing('m-8', 'allein', {
    title: 'Un mur, une bulle et trop de chantilly',
    intro: 'À Bruxelles, les murs racontent des histoires et les gaufres divisent les familles. Tu pars avec un carnet, un crayon et un estomac vide.',
    stops: [
      stop(
        'bd',
        'Le parcours BD',
        'Au bout de la ruelle, un mur entier est devenu une page de bande dessinée. Il manque juste le bruit.',
        [
          [138, 88, 'La fresque', 'La ville compte plus de quatre-vingts fresques de ce genre, et la liste s’allonge depuis 1991.'],
          [304, 140, 'Tintin', 'Près du Manneken-Pis, une fresque montre Tintin, le capitaine Haddock et Milou sur un escalier de secours.'],
          [176, 48, 'La bulle', 'En français, le texte des personnages s’écrit dans une « bulle ». Une BD sans texte est « muette ».'],
        ],
        ['La dessinatrice', 'ado', 'julie'],
        [
          ask(
            'Je sèche complètement sur la dernière case. Le héros est coincé sur le toit, le chien aboie, et moi, je n’ai aucune idée pour la fin.',
            'Que veut dire « je sèche » ici ?',
            ['Je n’ai plus d’idée.', 'J’ai fini mon travail.', 'J’ai trop chaud.'],
            '«Sécher» heisst wörtlich trocknen, umgangssprachlich aber: nicht mehr weiterwissen.',
          ),
          choose(
            'Tu m’aides ? Je dois peindre avant la pluie. Il se sauve grâce à un parapluie, ou c’est le chien qui le sauve ?',
            'Quelle fin choisis-tu ?',
            ['Il se sauve grâce au parapluie.', 'Il s’envole, évidemment ! Et dans la bulle, j’écris : « Je savais bien qu’il pleuvrait. » Ton idée est géniale !'],
            ['C’est le chien qui le sauve.', 'Le chien apporte une échelle ! Il a l’air tellement fier. Je lui donne le nom de ton chien. Comment s’appelle-t-il ? Cerise ? Parfait.'],
          ),
        ],
      ),
      stop(
        'grandplace',
        'La Grand-Place',
        'L’or des façades brille même sous les nuages. Quelque part, quelqu’un fait chauffer un fer à gaufres.',
        [
          [142, 48, 'L’hôtel de ville', 'Regarde bien : la tour n’est pas au milieu. L’aile droite et l’aile gauche n’ont pas la même longueur.'],
          [44, 84, 'Les maisons', 'Chaque maison appartenait à un métier : boulangers, bateliers, brasseurs… Et chacun voulait la plus belle.'],
          [262, 152, 'Les gaufres', 'La gaufre de Bruxelles est rectangulaire et légère. Celle de Liège est plus petite, plus ronde, avec des perles de sucre.'],
        ],
        ['Le vendeur de gaufres', 'monsieur', 'paul'],
        [
          ask(
            'Un vrai Bruxellois la mange avec un peu de sucre glace, un point c’est tout. Mais bon, les touristes, il faut bien qu’ils s’amusent…',
            'Que pense-t-il de la chantilly et du chocolat ?',
            ['C’est surtout pour les touristes.', 'C’est la seule recette vraiment bruxelloise.', 'C’est interdit sur la place.'],
            '«Un point c’est tout» heisst: und damit basta. Alles andere überlässt er mit einem Seufzer den Touristen.',
          ),
          talk(
            'Alors, qu’est-ce que je vous mets dessus ? Et attention, votre voisine, là, vient de Liège. Défendez votre choix !',
            'Commande ta gaufre et défends ton choix avec humour.',
            'Une gaufre de Bruxelles, s’il vous plaît, avec du sucre glace et des fraises. Je sais que Madame n’est pas d’accord, mais une gaufre doit rester légère ! Avec celle de Liège, je peux courir un marathon ; avec celle-ci, je peux en manger une deuxième. Et entre nous, c’est le meilleur argument.',
            ['je sais que vous n’êtes pas d’accord, mais…', 'contrairement à…', 'entre nous, …'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'La gaufre de poche', text: 'En feutre, avec aimant pour le frigo. Celle en pâte n’a pas survécu à la place.' },
    words: words(['une bulle', 'eine Sprechblase'], ['coincé, coincée', 'eingeklemmt, festgefahren'], ['sécher (fam.)', 'nicht weiterwissen'], ['une fresque', 'ein Wandbild'], ['le sucre glace', 'der Puderzucker'], ['un point c’est tout', 'und damit basta']),
    end: 'Sur un mur de Bruxelles, un chien nommé Cerise sauve le héros. Et sur mon pull, il reste du sucre glace pour le prouver.',
  }),
  outing('m-9', 'hund', {
    title: 'Le bandit du mont Royal',
    intro: 'L’air est froid et sent les feuilles mortes. Vous saluez la grande boule de la Biosphère, puis vous montez au belvédère. Surveille bien ton sandwich.',
    stops: [
      stop(
        'm-9',
        'La Biosphère',
        'Une boule immense et transparente, plantée au milieu des érables. Cerise repense à Bruxelles et soupire : encore une balle trop grande.',
        [
          [208, 78, 'La sphère', 'C’était le pavillon des États-Unis à l’Exposition universelle de 1967. L’architecte s’appelait Buckminster Fuller.'],
          [240, 126, 'L’incendie', 'En 1976, un incendie a détruit l’enveloppe en acrylique. Il n’est resté que la structure en acier.'],
          [290, 140, 'Les érables', 'La feuille d’érable est l’emblème du Canada. Au printemps, la sève des érables devient du sirop.'],
        ],
        ['Une employée du parc', 'cadre', 'julie'],
        [
          ask(
            'Bienvenue ! Il fait frette à matin, hein ? Ici, « frette », c’est quand il fait vraiment, mais vraiment froid.',
            'Quel temps fait-il ?',
            ['Il fait très froid.', 'Il fait plutôt doux.', 'Il pleut.'],
            '«Frette» sagt man in Québec für sehr kalt, «à matin» für heute Morgen.',
          ),
          choose(
            'Votre chien a l’air gelé. J’ai une vieille tuque à lui prêter, ou bien on fait une course dans les feuilles pour la réchauffer ?',
            'Comment réchauffes-tu Cerise ?',
            ['Avec la tuque.', 'Une tuque, c’est un bonnet, au fait. Regardez-la, elle a l’air d’une vraie Montréalaise ! Gardez-la, elle lui va mieux qu’à moi.'],
            ['Avec une course dans les feuilles.', 'Un, deux, trois, go ! Elle a disparu dans le tas… Ah, voilà sa queue. Bon, il y a une feuille sur votre tête aussi.'],
          ),
        ],
        'blaetter',
      ),
      stop(
        'montroyal',
        'Le belvédère du mont Royal',
        'Les gratte-ciel, le fleuve, la lumière rose du soir. Derrière toi, quelqu’un ouvre ton sac avec de toutes petites mains.',
        [
          [260, 162, 'Le raton laveur', 'Il est très mignon et très bien organisé. Il ne faut pas le nourrir : cela le rend malade et trop familier.'],
          [150, 66, 'Les gratte-ciel', 'Le mont Royal s’élève au cœur de la ville, qui lui doit sans doute son nom.'],
          [208, 104, 'Le fleuve', 'Montréal est une île. Elle est entourée par le Saint-Laurent et une autre rivière.'],
        ],
        ['Un joggeur', 'jeune', 'marc'],
        [
          ask(
            'Ton lunch ! Vite, il se sauve avec ton lunch ! Ben voyons donc, il a même pris la serviette !',
            'Que fait le raton laveur ?',
            ['Il part avec ton repas.', 'Il t’apporte une serviette.', 'Il joue avec Cerise.'],
            '«Se sauver» heisst hier abhauen. «Ben voyons donc!» drückt in Québec Verblüffung aus.',
          ),
          talk(
            'Ton chien n’a même pas bougé ! Il faut que tu racontes ça à la police des sandwichs. Allez, je prends des notes : décris le voleur !',
            'Décris le voleur et raconte comment ça s’est passé.',
            'Le suspect est petit, plutôt rond, et il porte un masque noir. J’admirais la vue quand j’ai entendu un bruit de papier. J’ai tourné la tête trop tard : il avait déjà mon sandwich au fromage sous le bras. Mon chien a tout vu, mais il refuse de parler. Je crois qu’ils étaient complices.',
            ['le suspect portait…', 'j’admirais la vue quand…', 'il avait déjà…'],
          ),
        ],
        'blaetter',
      ),
    ],
    souvenir: { name: 'Une feuille d’érable', text: 'Rouge comme une cerise. Elle était cachée dans la fourrure du témoin principal.' },
    words: words(['un raton laveur', 'ein Waschbär'], ['un érable', 'ein Ahorn'], ['une tuque (québ.)', 'eine Wollmütze'], ['se sauver', 'abhauen, sich retten'], ['un voleur', 'ein Dieb'], ['un complice', 'ein Komplize']),
    end: 'Avis de recherche : petit, rond, masque noir, aime le fromage. Cerise n’a fait aucune déclaration.',
  }),
  outing('m-9', 'allein', {
    title: 'Sous la neige, une ville',
    intro: 'Dehors, il fait moins vingt. Qu’à cela ne tienne : à Montréal, on descend sous terre. Et quand on remonte, un four à bois nous attend.',
    stops: [
      stop(
        'reso',
        'La ville souterraine',
        'Tu enlèves ton bonnet, tes gants, ton écharpe, ton manteau. En bas, les gens se promènent en chemise, un café à la main.',
        [
          [154, 62, 'Le métro', 'Le réseau s’appelle RESO. Une trentaine de kilomètres de couloirs relient des stations, des bureaux et des magasins.'],
          [62, 104, 'Les boutiques', 'On peut passer la journée ici sans mettre le nez dehors : manger, travailler, aller au cinéma.'],
          [266, 62, 'L’hiver', 'Des centaines de milliers de personnes traversent le réseau chaque jour, surtout quand il neige.'],
        ],
        ['Une musicienne', 'ado', 'julie'],
        [
          ask(
            'Tu cherches la sortie, toi aussi ? T’inquiète, tout le monde se perd ici. Moi, ça fait deux ans que je joue à ce coin, et je sors encore du mauvais bord.',
            'Que raconte-t-elle ?',
            ['Elle se trompe encore de sortie.', 'Elle joue à cet endroit depuis hier.', 'Elle ne sort jamais.'],
            '«Du mauvais bord» sagt man in Québec für auf der falschen Seite. «Ça fait deux ans que» steht mit dem présent.',
          ),
          choose(
            'Reste un peu, il manque quelqu’un aux percussions. Tu prends les cuillères ou le tambourin ?',
            'De quoi joues-tu ?',
            ['Des cuillères.', 'Wow, comme au temps de nos grands-mères ! Les cuillères, c’est la tradition, ici. Regarde le monsieur en cravate, il tape du pied !'],
            ['Du tambourin.', 'Un peu trop vite… là, parfait ! Tu entends l’écho ? On dirait un orchestre. On vient de gagner deux dollars et une mitaine.'],
          ),
        ],
      ),
      stop(
        'bagel',
        'La fabrique de bagels',
        'Dès que tu pousses la porte, la vitre se couvre de buée derrière toi. Il est onze heures du soir et il y a la queue.',
        [
          [80, 98, 'Le four', 'Les bagels de Montréal cuisent dans un four à bois. C’est pour ça que leur croûte est dorée et un peu irrégulière.'],
          [267, 114, 'La marmite', 'Avant d’aller au four, ils passent dans de l’eau au miel. Voilà leur secret.'],
          [240, 148, 'La rivalité', 'Fairmount ou St-Viateur ? Deux boulangeries voisines, deux clans. Ne pose jamais la question à table.'],
        ],
        ['Le boulanger', 'homme', 'marc'],
        [
          ask(
            'Prenez-le tout de suite, pendant qu’il est chaud. Dans une heure, il sera bon. Demain, ce sera juste du pain.',
            'Quand faut-il le manger ?',
            ['Immédiatement.', 'Dans une heure.', 'Le lendemain.'],
            '«Pendant qu’il est chaud»: solange er warm ist, also sofort.',
          ),
          talk(
            'Vous venez de Suisse ? Alors, dites-moi : comment est-ce qu’on survit à l’hiver, chez vous ? Moi, j’ai mon four.',
            'Raconte comment tu passes l’hiver et compare avec Montréal.',
            'Chez nous, il fait moins froid qu’ici, mais il y a souvent du brouillard pendant des semaines. Alors on fait comme vous : on se réunit autour de quelque chose de chaud. Vous, c’est le four à bagels, nous, c’est la fondue. Et quand ça ne suffit plus, on monte au-dessus du brouillard pour revoir le soleil.',
            ['il fait moins froid que…', 'on fait comme vous : …', 'quand ça ne suffit plus, …'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Un bagel au sésame', text: 'Le treizième de la douzaine. Le boulanger a dit : « Celui-là, c’est pour la route. »' },
    words: words(['souterrain', 'unterirdisch'], ['faire la queue', 'anstehen'], ['une mitaine (québ.)', 'ein Fausthandschuh'], ['la buée', 'der Beschlag, das Kondenswasser'], ['une cuillère', 'ein Löffel'], ['survivre à', 'überleben']),
    end: 'Moins vingt dehors, deux dollars dans la poche et un bagel brûlant dans chaque main. L’hiver peut continuer.',
  }),
  outing('m-10', 'hund', {
    title: 'La pirogue, la vague et le chien',
    intro: 'À Dakar, l’océan est partout. Au retour des pêcheurs, vous découvrez les pirogues peintes. Ensuite, vous traversez vers la petite île de Ngor, où les vagues sont célèbres.',
    stops: [
      stop(
        'm-10',
        'La plage de Soumbédioune',
        'Les pirogues rentrent une à une, longues, colorées, chargées de poisson. Cerise n’a jamais senti autant de choses à la fois.',
        [
          [286, 176, 'Les pirogues', 'Chaque pirogue est peinte à la main. On y lit souvent un nom, une prière ou une date importante.'],
          [207, 74, 'Le baobab', 'Le baobab est l’un des symboles du Sénégal. Il peut vivre plusieurs siècles et garde de l’eau dans son tronc.'],
          [120, 146, 'L’océan', 'Dakar se trouve sur la presqu’île du Cap-Vert, le point le plus à l’ouest du continent africain.'],
        ],
        ['Un pêcheur', 'homme', 'marc'],
        [
          ask(
            'Nanga def ? Ça veut dire « comment vas-tu ? » en wolof. Et toi, tu réponds : « Mangi fi rekk. » Je suis là, tout simplement.',
            'Que veut dire « mangi fi rekk » ?',
            ['Je suis là, tout simplement.', 'Comment vas-tu ?', 'Je pars tout de suite.'],
            'Er übersetzt es gleich selbst. So antwortet man auf Wolof auf die Frage nach dem Befinden: Alles in Ordnung.',
          ),
          choose(
            'On tire la pirogue sur le sable, il nous faut des bras. Tu préfères pousser derrière avec nous ou donner le rythme en chantant ?',
            'Comment aides-tu ?',
            ['Pousser derrière avec eux.', 'Ho… hisse ! Encore ! Voilà, elle est au sec. Même ton chien a poussé avec la tête. Vous faites partie de l’équipe, maintenant.'],
            ['Donner le rythme en chantant.', 'Plus fort ! C’est quelle chanson, ça ? Une chanson suisse ? Peu importe, regarde, la pirogue avance ! Demain, tout le monde la chantera.'],
          ),
        ],
      ),
      stop(
        'ngor',
        'L’île de Ngor',
        'Cinq minutes de pirogue, des gilets orange et beaucoup d’éclaboussures. Cerise se tient debout à l’avant, comme un capitaine.',
        [
          [104, 114, 'La vague', 'Dans les années soixante, le film « The Endless Summer » a fait connaître cette vague aux surfeurs du monde entier.'],
          [236, 78, 'L’île', 'On en fait le tour à pied en moins d’une heure. Il n’y a pas de voitures, seulement des ruelles et du sable.'],
          [236, 170, 'La traversée', 'Les pirogues font l’aller-retour toute la journée entre le village de Ngor et l’île.'],
        ],
        ['La monitrice de surf', 'sportif', 'julie'],
        [
          ask(
            'Règle numéro un : ne tourne jamais le dos à l’océan. Règle numéro deux : si tu tombes, tombe à plat et protège ta tête.',
            'Que faut-il faire en tombant ?',
            ['Se protéger la tête.', 'Tourner le dos à la vague.', 'Plonger la tête la première.'],
            'Regel zwei: flach fallen und den Kopf schützen. Dem Meer den Rücken zuzukehren, verbietet Regel eins.',
          ),
          talk(
            'Euh… ton chien est debout sur ma planche ! Et il tient mieux que toi ! Tu lui as appris ça ? Raconte !',
            'Réagis avec humour et raconte ta propre tentative.',
            'Je te jure que c’est sa première fois ! Moi, j’ai tenu debout exactement deux secondes, et j’ai avalé la moitié de l’océan. Elle, elle monte sur la planche comme si elle prenait le bus. À partir d’aujourd’hui, c’est elle qui donne les cours, et moi, je porte les serviettes.',
            ['je te jure que…', 'comme si elle prenait…', 'à partir d’aujourd’hui…'],
          ),
        ],
        'gischt',
      ),
    ],
    souvenir: { name: 'La pirogue miniature', text: 'Peinte à la main. Sur le côté, le pêcheur a ajouté un nom : « Cerise ».' },
    words: words(['une planche', 'ein Brett'], ['avaler', 'schlucken'], ['un équipage', 'eine Mannschaft, Crew'], ['une éclaboussure', 'ein Spritzer'], ['un tronc', 'ein Baumstamm'], ['tourner le dos à', 'den Rücken zukehren']),
    end: '« Mangi fi rekk », je suis là, tout simplement. Avec du sel dans les cheveux et un chien qui surfe mieux que moi.',
  }),
  outing('m-10', 'allein', {
    title: 'La porte et le grand bol',
    intro: 'Cette journée a deux visages. Le matin, l’île de Gorée, où l’on se souvient. À midi, une famille t’attend autour d’un grand plat. Au Sénégal, l’un ne va pas sans l’autre.',
    stops: [
      stop(
        'goree',
        'L’île de Gorée',
        'La chaloupe met vingt minutes. Des maisons roses et ocre, des bougainvilliers, pas une seule voiture. Et pourtant, on baisse la voix.',
        [
          [56, 146, 'La Maison des Esclaves', 'Cette maison rappelle la traite des esclaves. Au fond du couloir, une porte s’ouvre directement sur la mer.'],
          [214, 90, 'Les bougainvilliers', 'L’île est belle, et c’est peut-être ce qui rend son histoire encore plus difficile à entendre.'],
          [162, 124, 'La mémoire', 'Depuis 1978, Gorée est inscrite au patrimoine mondial. On y vient de très loin pour se souvenir.'],
        ],
        ['Le conservateur', 'monsieur', 'paul'],
        [
          ask(
            'Les historiens ne sont pas tous d’accord sur le nombre de personnes parties d’ici. Mais ce lieu parle pour toutes celles et tous ceux dont on ne connaîtra jamais le nom.',
            'Sur quoi les historiens discutent-ils ?',
            ['Sur le nombre de personnes parties de l’île.', 'Sur l’existence de l’esclavage.', 'Sur le nom de l’île.'],
            'Unsicher ist nur, wie viele Menschen gerade von hier verschleppt wurden. Der Ort steht für alle Opfer.',
          ),
          talk(
            'Il y a un livre pour les visiteurs, près de la porte. Beaucoup de gens restent longtemps devant la page blanche. Qu’est-ce que vous aimeriez y écrire ?',
            'Dis en quelques phrases ce que ce lieu te fait penser.',
            'J’écrirais que je connaissais cette histoire par les livres, mais que je ne l’avais jamais ressentie de cette façon. Devant cette porte, on n’a plus envie de parler. Je crois qu’il faut continuer à raconter ce qui s’est passé, surtout à ceux qui préféreraient l’oublier.',
            ['je connaissais…, mais je ne l’avais jamais…', 'on n’a plus envie de…', 'il faut continuer à…'],
          ),
        ],
      ),
      stop(
        'ceebu',
        'Le déjeuner chez Awa',
        'On t’a dit : « Viens manger. » Tu pensais à une table et six assiettes. Il y a un seul plat, immense, et tout le monde se serre pour te faire une place.',
        [
          [192, 152, 'Le ceebu jën', 'Du riz, du poisson, des légumes : le plat national. Il est né chez les pêcheurs de Saint-Louis.'],
          [292, 134, 'L’ataya', 'Après le repas, on sert le thé en trois fois. Le premier est fort et amer, le dernier très doux.'],
          [92, 170, 'Le plat commun', 'Chacun mange devant soi. Depuis 2021, le ceebu jën figure au patrimoine culturel de l’UNESCO.'],
        ],
        ['Awa', 'dame', 'julie'],
        [
          choose(
            'Assieds-toi là, à côté de grand-mère. Tu préfères une cuillère, ou tu veux essayer avec la main droite, comme nous ?',
            'Comment manges-tu ?',
            ['Avec la main droite.', 'Tu presses le riz comme ça, en petite boule… Voilà ! Grand-mère dit que tu as de bonnes mains. Bon, il y a du riz jusqu’à la porte, mais ça viendra.'],
            ['Avec une cuillère.', 'Pas de problème, tonton en prend une aussi. L’important, c’est de manger ensemble. Et regarde, grand-mère pousse déjà le meilleur morceau vers toi.'],
          ),
          ask(
            'Pourquoi tu t’arrêtes ? Mange encore ! Si tu dis que tu n’as plus faim, grand-mère va croire que ce n’est pas bon.',
            'Que veut dire Awa ?',
            ['Il vaut mieux continuer un peu, par politesse.', 'Le plat n’est pas très bon.', 'Il faut laisser le reste à grand-mère.'],
            'Wer früh aufhört, könnte die Köchin kränken. Awa bittet dich also, noch etwas zu nehmen.',
          ),
          talk(
            'Le troisième thé, c’est le plus doux. C’est le moment où l’on se dit des choses gentilles. Grand-mère veut savoir ce que tu raconteras de nous chez toi.',
            'Remercie la famille et dis ce que tu raconteras.',
            'Je raconterai que j’avais à peine passé la porte qu’il y avait déjà une place pour moi. Chez nous, on demande d’abord si on dérange. Ici, on s’est serré, et c’est tout. Merci, grand-mère, pour le riz, pour le thé et pour le meilleur morceau. Je ne savais pas qu’on pouvait dire tant de choses avec un poisson.',
            ['je raconterai que…', 'à peine… que…', 'merci pour…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Le verre à thé', text: 'Le troisième, le plus doux. Il sent encore la menthe.' },
    words: words(['se souvenir de', 'sich erinnern an'], ['l’esclavage (m.)', 'die Sklaverei'], ['se serrer', 'zusammenrücken'], ['amer, amère', 'bitter'], ['la menthe', 'die Minze'], ['déranger', 'stören']),
    end: 'Ce matin, une porte m’a fait taire. À midi, un grand plat m’a rendu la parole. Je garderai les deux.',
  }),
  outing('m-11', 'hund', {
    title: 'Un nid de trois cents kilos',
    intro: 'Strasbourg a une flèche qui touche les nuages et des oiseaux qui habitent plus haut que tout le monde. Cerise aimerait beaucoup faire leur connaissance.',
    stops: [
      stop(
        'm-11',
        'Le parvis de la cathédrale',
        'Tu recules pour voir la cathédrale en entier. Encore un pas. Encore un. Te voilà dans la vitrine d’une pâtisserie.',
        [
          [184, 32, 'La flèche', 'Avec ses 142 mètres, la cathédrale a été le plus haut bâtiment du monde pendant plus de deux siècles.'],
          [220, 62, 'La tour absente', 'La deuxième tour n’a jamais été construite. Les Strasbourgeois ont décidé que c’était très bien comme ça.'],
          [199, 104, 'La pierre rose', 'Elle est bâtie en grès des Vosges. Selon la lumière, elle paraît rose, rouge ou presque brune.'],
        ],
        ['Une vendeuse de bretzels', 'dame', 'julie'],
        [
          ask(
            'Hopla ! C’est ce qu’on dit ici pour tout : bonjour, au revoir, attention… Et là, c’était pour « votre chien vient de manger mon bretzel ».',
            'Que vient-il de se passer ?',
            ['Cerise a mangé un bretzel.', 'Cerise est tombée.', 'Cerise a dit bonjour.'],
            '«Hopla» passt im Elsass zu fast allem. Entscheidend ist der Schluss: «vient de manger».',
          ),
          choose(
            'Je vous le pardonne si vous me rendez un service. Vous gardez mon stand deux minutes, ou bien vous criez « Bretzels chauds ! » avec moi ?',
            'Quel service rends-tu ?',
            ['Garder le stand.', 'Me revoilà ! Vous en avez vendu sept ? En deux minutes ? Ah, je comprends : c’est votre chien assis devant, avec ses grands yeux.'],
            ['Crier avec elle.', 'Plus fort, on doit vous entendre en haut de la flèche ! Voilà, il y a déjà la queue. Vous voulez un contrat ?'],
          ),
        ],
      ),
      stop(
        'orangerie',
        'Le parc de l’Orangerie',
        'Clac-clac-clac ! Un bruit de castagnettes tombe du ciel. Cerise lève la tête. Une cigogne la baisse.',
        [
          [54, 62, 'Le nid', 'Une cigogne agrandit son nid chaque année. Il peut finir par peser plusieurs centaines de kilos.'],
          [246, 138, 'La cigogne', 'Elle n’a presque pas de voix. Pour se faire entendre, elle claque du bec.'],
          [206, 104, 'Le parc', 'Dans les années soixante-dix, les cigognes avaient presque disparu d’Alsace. Aujourd’hui, des dizaines de couples nichent ici.'],
        ],
        ['L’ornithologue', 'medecin', 'julie'],
        [
          ask(
            'Chut ! Elle s’approche. Surtout, pas de geste brusque. Elle n’a pas peur des chiens, c’est plutôt l’inverse que je crains.',
            'Que craint l’ornithologue ?',
            ['Que Cerise ait peur de la cigogne.', 'Que la cigogne ait peur de Cerise.', 'Que la cigogne s’envole.'],
            '«L’inverse» heisst das Umgekehrte: Nicht der Storch fürchtet den Hund, sondern der Hund den Storch.',
          ),
          talk(
            'Incroyable ! Elle vient de poser une plume devant votre chien. À votre avis, qu’est-ce qu’elles se sont dit, toutes les deux ?',
            'Imagine le dialogue entre Cerise et la cigogne.',
            'Je pense que Cerise a demandé : « Comment fait-on pour habiter si haut ? » Et la cigogne a répondu : « Il faut de la patience et beaucoup de branches. » Alors Cerise lui a proposé son panier, au cas où il pleuvrait. La plume, c’était pour dire merci, mais non merci.',
            ['elle a demandé… / elle a répondu…', 'au cas où il pleuvrait', 'c’était pour dire…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'La plume de cigogne', text: 'Blanche et noire. Un cadeau personnel, Cerise y tient.' },
    words: words(['une cigogne', 'ein Storch'], ['un nid', 'ein Nest'], ['le bec', 'der Schnabel'], ['l’inverse (m.)', 'das Gegenteil, das Umgekehrte'], ['une branche', 'ein Ast'], ['rendre un service', 'einen Gefallen tun']),
    end: 'Depuis Strasbourg, Cerise dépose des branches sur le canapé. Elle construit quelque chose. Je n’ose pas demander quoi.',
  }),
  outing('m-11', 'allein', {
    title: 'L’heure des apôtres et l’odeur de cannelle',
    intro: 'C’est l’Avent à Strasbourg. À la cathédrale, une très vieille horloge fait son spectacle. Et sur les places, on ne vit plus que de biscuits.',
    stops: [
      stop(
        'horloge',
        'L’horloge astronomique',
        'Une centaine de personnes, toutes le nez en l’air, et plus un bruit. Puis quelque chose bouge, tout en haut.',
        [
          [160, 40, 'Les apôtres', 'Vers midi, les apôtres défilent l’un après l’autre devant le Christ.'],
          [90, 44, 'Le coq', 'Pendant le défilé, il bat des ailes et chante. Certains enfants sont venus rien que pour lui.'],
          [160, 80, 'Le mécanisme', 'L’horloge date de la Renaissance, son mécanisme actuel de 1842. Il indique même la position des planètes.'],
        ],
        ['L’horloger', 'homme', 'marc'],
        [
          ask(
            'Mon grand-père s’en occupait, puis mon père, et maintenant, c’est mon tour. Si elle s’arrête, toute la famille s’arrête de manger.',
            'Que raconte-t-il ?',
            ['L’entretien de l’horloge est une affaire de famille.', 'Sa famille vend des horloges.', 'Son père a construit l’horloge.'],
            '«S’occuper de» heisst sich kümmern um. Grossvater, Vater und Sohn haben die Uhr gewartet, nicht gebaut.',
          ),
          choose(
            'Venez, je vous montre quelque chose que les visiteurs ne voient jamais. L’intérieur du mécanisme, ou le coq de tout près ?',
            'Que veux-tu voir ?',
            ['L’intérieur du mécanisme.', 'Ne touchez à rien ! Écoutez plutôt : tic, tac… On dirait un cœur. Celui-là bat depuis bien avant nous.'],
            ['Le coq, de tout près.', 'Vu d’ici, il a l’air un peu fatigué, non ? Chanter tous les jours devant cent téléphones, ça use.'],
          ),
        ],
      ),
      stop(
        'noel',
        'Le Christkindelsmärik',
        'La neige commence à tomber, exactement au bon moment. Tu as déjà deux sachets de biscuits et tu en regardes un troisième.',
        [
          [124, 70, 'Le grand sapin', 'Chaque hiver, un immense sapin des Vosges s’élève sur la place Kléber.'],
          [240, 150, 'Les bredele', 'Ce sont de petits biscuits alsaciens. Chaque famille a sa recette, et chacune est la meilleure.'],
          [186, 40, 'Depuis 1570', 'Le marché de Noël de Strasbourg existe depuis 1570. Son nom alsacien signifie « marché de l’Enfant Jésus ».'],
        ],
        ['Une grand-mère alsacienne', 'chic', 'julie'],
        [
          ask(
            'Goûtez celui-ci, il est à l’anis. Celui à la cannelle, je vous le déconseille : c’est la recette de ma belle-sœur.',
            'Pourquoi te déconseille-t-elle le biscuit à la cannelle ?',
            ['Parce que ce n’est pas sa propre recette.', 'Parce qu’il est beaucoup plus cher que les autres.', 'Parce que tu es allergique.'],
            'Sie sagt es mit einem Augenzwinkern: Das Rezept stammt von der Schwägerin. «Déconseiller» heisst abraten.',
          ),
          talk(
            'Vous parlez presque comme nous, vous ! Dites-moi, chez vous, en Suisse, qu’est-ce qu’on prépare avant Noël ? Et ne me cachez rien, je prends note.',
            'Décris une spécialité ou une tradition de chez toi.',
            'Chez nous, on fait des étoiles à la cannelle et des Mailänderli, de petits biscuits au beurre et au citron. En général, toute la famille s’y met un dimanche après-midi. Les enfants découpent les formes et mangent la moitié de la pâte. Le plus important, c’est de cacher les boîtes, sinon il ne reste plus rien à Noël.',
            ['en général, toute la famille…', 'le plus important, c’est de…', 'sinon, il ne reste plus rien'],
          ),
        ],
        'schnee',
      ),
    ],
    souvenir: { name: 'Une étoile en pain d’épices', text: 'Trop belle pour être mangée. On verra jusqu’à quand.' },
    words: words(['une horloge', 'eine grosse Uhr'], ['défiler', 'vorbeiziehen'], ['déconseiller', 'abraten'], ['un sapin', 'eine Tanne'], ['le pain d’épices', 'der Lebkuchen'], ['découper', 'ausschneiden, ausstechen']),
    end: 'J’ai entendu battre le cœur d’une horloge et goûté les biscuits d’une belle-sœur. Ils étaient excellents. Je n’ai rien dit.',
  }),
  outing('m-12', 'hund', {
    title: 'Cerise lit entre les lignes',
    intro: 'Paris, enfin ! Vous dites bonjour à la grande dame de fer, puis vous longez la Seine jusqu’aux bouquinistes. Cerise a beaucoup de flair, surtout pour les livres.',
    stops: [
      stop(
        'm-12',
        'Au pied de la tour Eiffel',
        'Tu l’as vue mille fois en photo. Et pourtant, tu t’arrêtes au milieu du trottoir, la bouche ouverte. Cerise en profite pour finir ton croissant.',
        [
          [201, 24, 'Le sommet', 'La tour mesure 330 mètres. L’été, la chaleur dilate le métal et elle grandit de quelques centimètres.'],
          [200, 96, 'La structure', 'Elle a été construite pour l’Exposition de 1889 et devait disparaître après vingt ans.'],
          [232, 146, 'La peinture', 'On la repeint environ tous les sept ans, à la main, avec des pinceaux.'],
        ],
        ['Un touriste', 'monsieur', 'paul'],
        [
          ask(
            'Excusez-moi, vous pourriez nous prendre en photo ? Il faudrait qu’on voie la tour en entier, et ma femme aussi, si possible.',
            'Que souhaite-t-il ?',
            ['Une photo avec sa femme et toute la tour.', 'Une photo de toi avec ton chien.', 'Une photo de la tour, sans personne sur l’image.'],
            '«En entier» heisst ganz. Nach «il faudrait que» steht der subjonctif: «qu’on voie».',
          ),
          choose(
            'Attention, la tour va scintiller dans une minute ! Vous préférez regarder d’ici, ou depuis la pelouse, avec tout le monde ?',
            'Où regardes-tu ?',
            ['D’ici, au calme.', 'Trois, deux, un… oh ! Vingt mille lampes d’un coup. Ma femme pleure. Moi aussi, un peu, mais c’est à cause du vent.'],
            ['Depuis la pelouse, avec tout le monde.', 'Écoutez-les faire « oooh » dans toutes les langues ! Une petite fille partage sa couverture avec votre chien. Venez, il reste une place.'],
          ),
        ],
        'funken',
      ),
      stop(
        'bouquinistes',
        'Les bouquinistes',
        'De vieux livres, des affiches, des boîtes vertes ouvertes sur la Seine. Cerise passe les titres en revue, le nez collé aux couvertures.',
        [
          [174, 134, 'Les boîtes', 'Elles sont toutes du même vert foncé, c’est obligatoire. Au bord de la Seine, elles occupent environ trois kilomètres.'],
          [177, 72, 'Notre-Dame', 'Après l’incendie de 2019, la cathédrale a rouvert ses portes en décembre 2024.'],
          [108, 146, 'La Seine', 'On dit que la Seine est le seul fleuve du monde qui coule entre deux rangées de livres.'],
        ],
        ['Le bouquiniste', 'homme', 'marc'],
        [
          ask(
            'Celui-là ? Je vous le fais à cinq euros. Bon, il manque la dernière page, mais comme ça, vous pourrez inventer la fin.',
            'Quel est le défaut du livre ?',
            ['Il n’est pas complet.', 'Il est trop cher.', 'Il est écrit en latin.'],
            '«Il manque la dernière page»: Die letzte Seite fehlt. Er macht daraus gleich ein Verkaufsargument.',
          ),
          talk(
            'Votre chien ne lâche plus ce roman. Je vous l’offre, mais à une condition : inventez-moi la dernière page. Une histoire d’amour, avec un départ en train.',
            'Invente la fin du roman.',
            'Le train allait partir. Elle avait déjà fermé la fenêtre quand elle a entendu aboyer sur le quai. C’était son chien, et derrière lui courait celui qu’elle n’attendait plus. Il n’avait pas de bagages, seulement deux billets à la main. « Je n’ai jamais su dire au revoir », a-t-il dit. Alors elle a rouvert la porte.',
            ['elle avait déjà… quand…', 'derrière lui, …', 'alors, …'],
          ),
        ],
        'papier',
      ),
    ],
    souvenir: { name: 'Le roman sans fin', text: 'Il manque la dernière page. Tu l’as écrite toi-même, au crayon.' },
    words: words(['avoir du flair', 'eine gute Nase haben'], ['scintiller', 'glitzern, funkeln'], ['une couverture', 'ein Umschlag, eine Decke'], ['en entier', 'ganz, vollständig'], ['le trottoir', 'das Trottoir, der Gehsteig'], ['inventer', 'erfinden']),
    end: 'La tour a scintillé, Cerise a choisi un roman et j’en ai écrit la fin. Paris ne s’est pas étonné : il en a vu d’autres.',
  }),
  outing('m-12', 'allein', {
    title: 'Deux portraits, un sourire',
    intro: 'Tu as rendez-vous avec la femme la plus regardée du monde. Ensuite, sur la butte Montmartre, ce sera ton tour : quelqu’un va te regarder, toi, un crayon à la main.',
    stops: [
      stop(
        'louvre',
        'Le Louvre, devant la Joconde',
        'Elle est plus petite que tu ne le pensais. Deux cents téléphones se lèvent. Elle sourit comme si elle les comptait.',
        [
          [152, 66, 'La Joconde', 'Léonard de Vinci l’a peinte au début du seizième siècle. Le tableau ne mesure que 77 centimètres sur 53.'],
          [186, 100, 'Le vol', 'En 1911, un ouvrier italien l’a volée. Il l’a cachée plus de deux ans avant qu’on la retrouve à Florence.'],
          [282, 68, 'Les Noces de Cana', 'En face, il y a le plus grand tableau du musée. Presque tout le monde lui tourne le dos.'],
        ],
        ['La gardienne', 'avocate', 'julie'],
        [
          ask(
            'Ça fait douze ans que je travaille dans cette salle. Vous savez ce que les gens me demandent le plus souvent ? Pas « qui l’a peinte ? », non. « Où sont les toilettes ? »',
            'Qu’est-ce que les visiteurs veulent surtout savoir ?',
            ['Où sont les toilettes.', 'Qui a peint le tableau.', 'Depuis quand elle travaille ici.'],
            'Sie nennt zuerst die Frage, die man erwarten würde, und verneint sie: «Pas …, non.»',
          ),
          choose(
            'La salle ferme dans deux minutes, tout le monde sort. Restez, je vous fais un cadeau : une minute rien que pour vous devant elle, ou devant le grand tableau d’en face ?',
            'Devant quel tableau restes-tu ?',
            ['Devant la Joconde.', 'Alors, elle vous suit des yeux ? À moi aussi, elle fait ça. Certains soirs, je lui raconte ma journée. Elle sait garder un secret.'],
            ['Devant le grand tableau d’en face.', 'Enfin quelqu’un ! Il y a plus de cent personnes là-dedans, des musiciens, et même des chiens. Regardez bien, la fête n’est pas finie.'],
          ),
        ],
      ),
      stop(
        'montmartre',
        'La butte Montmartre',
        'Tu as compté les marches jusqu’à cent quatre-vingts, puis tu as perdu le compte et le souffle. En haut, Paris devient rose.',
        [
          [175, 40, 'Le Sacré-Cœur', 'La basilique blanche domine la ville. Sa pierre a une particularité : la pluie la nettoie.'],
          [77, 120, 'Le mur des Je t’aime', 'Sur 612 carreaux bleus, on peut lire « je t’aime » en 250 langues.'],
          [284, 136, 'La vigne', 'Oui, on fait du vin à Paris ! Chaque automne, Montmartre fête les vendanges.'],
        ],
        ['Le portraitiste', 'jeune', 'marc'],
        [
          ask(
            'Asseyez-vous, ne bougez plus. Je ne garantis pas la ressemblance, je garantis seulement la vérité. C’est parfois plus cher.',
            'Que promet le portraitiste ?',
            ['Un portrait sincère, mais pas forcément ressemblant.', 'Un portrait gratuit.', 'Un portrait exactement comme une photo.'],
            '«La ressemblance» ist die Ähnlichkeit, und gerade die garantiert er nicht.',
          ),
          talk(
            'J’ai presque fini. Il me manque une seule chose : ce voyage, qu’est-ce qu’il a changé chez vous ? Je voudrais le mettre dans les yeux.',
            'Dis ce que ce voyage en français t’a apporté.',
            'Au début, je préparais chaque phrase dans ma tête, et quand j’étais enfin au point, la conversation était déjà terminée. Maintenant, je me lance, même si je fais des fautes. Je me suis rendu compte que les gens n’attendent pas des phrases parfaites. Ils attendent une histoire. Et j’en ai beaucoup, à présent.',
            ['au début, je… / maintenant, je…', 'je me suis rendu compte que…', 'même si je fais des fautes'],
          ),
        ],
        'blueten',
      ),
    ],
    souvenir: { name: 'Ton portrait', text: 'Le nez est un peu long. Mais les yeux, ce sont vraiment les tiens.' },
    words: words(['la ressemblance', 'die Ähnlichkeit'], ['se rendre compte', 'merken, sich bewusst werden'], ['les vendanges (f.)', 'die Weinlese'], ['un carreau', 'eine Fliese'], ['perdre le souffle', 'ausser Atem kommen'], ['garder un secret', 'ein Geheimnis bewahren']),
    end: 'Deux portraits en une journée. Le premier vaut une fortune. Le second, je ne le vendrais pour rien au monde.',
  }),
]
