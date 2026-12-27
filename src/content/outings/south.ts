import { ask, choose, outing, stop, talk, words } from './build'
import type { Outing } from './types'

/** Neuchâtel bis Bordeaux. Orte und Zahlen sind nachgeschlagen, Personen und Begebenheiten erfunden. */
export const southern: Outing[] = [
  outing('m-1', 'hund', {
    title: 'Cerise prend de l’altitude',
    intro: 'Le ciel est dégagé sur Neuchâtel. Tu montes d’abord au château avec Cerise, puis vous prenez le funiculaire de Chaumont. Il paraît que, là-haut, on voit trois lacs à la fois.',
    stops: [
      stop(
        'm-1',
        'La colline du château',
        'Vous voilà dans la cour du château. Cerise a déjà trouvé un chat, qui fait semblant de ne pas la voir.',
        [
          [190, 88, 'Le château', 'Le château n’est pas un musée ordinaire : le gouvernement du canton y travaille encore aujourd’hui.'],
          [214, 152, 'La vieille ville', 'Les maisons sont construites en pierre jaune. On raconte qu’Alexandre Dumas trouvait la ville taillée dans du beurre.'],
          [290, 178, 'Le lac', 'Le lac de Neuchâtel est le plus grand lac situé entièrement en Suisse.'],
        ],
        ['Le gardien', 'monsieur', 'paul'],
        [
          ask(
            'Bonjour ! Votre chien peut entrer dans la cour, à condition de rester en laisse. Et ne le laissez pas courir après Napoléon, c’est notre chat.',
            'Que dois-tu faire ?',
            ['Garder Cerise en laisse.', 'Attendre dehors avec Cerise.', 'Laisser Cerise jouer avec le chat.'],
            '«À condition de» nennt die Bedingung: Cerise darf hinein, aber nur an der Leine.',
          ),
          choose(
            'Oh là là, Napoléon a sauté sur le mur, et votre chien tire comme un fou ! Qu’est-ce qu’on fait ?',
            'Comment calmes-tu Cerise ?',
            ['Tu sors un biscuit de ta poche.', 'Parfait, elle s’est assise tout de suite ! Et Napoléon aussi, d’ailleurs. Je crois qu’il attend sa part.'],
            ['Tu t’assieds par terre à côté d’elle.', 'C’est malin, elle se calme. Ah, regardez, Napoléon descend ! Il s’est couché entre vous deux, je n’ai jamais vu ça.'],
          ),
        ],
      ),
      stop(
        'chaumont',
        'La tour de Chaumont',
        'Le funiculaire grimpe à travers la forêt. En haut, une tour vous attend. Cerise compte les marches avec son nez.',
        [
          [232, 34, 'La tour', 'Depuis la plateforme, la vue porte loin : la ville, le Plateau suisse et toute la chaîne des Alpes.'],
          [104, 134, 'Les trois lacs', 'Voici les lacs de Neuchâtel, de Bienne et de Morat. La région s’appelle d’ailleurs le Pays des Trois-Lacs.'],
          [290, 148, 'Le funiculaire', 'Il part du quartier de La Coudre et monte à Chaumont en une dizaine de minutes.'],
        ],
        ['Une randonneuse', 'sportif', 'julie'],
        [
          ask(
            'Vous avez de la chance ! Hier, il y avait tellement de brouillard qu’on ne voyait même pas le bout de ses chaussures.',
            'Quel temps faisait-il hier ?',
            ['On ne voyait presque rien.', 'La vue était magnifique.', 'Il neigeait trop pour sortir.'],
            '«Tellement de brouillard que» leitet die Folge ein: Vor lauter Nebel sah man nichts.',
          ),
          talk(
            'Moi, je viens ici chaque semaine. Et vous, qu’est-ce que vous ressentez devant un paysage pareil ?',
            'Décris ce que tu vois et dis ce que ça te fait.',
            'C’est impressionnant ! Au premier plan, on voit la forêt, puis les lacs, et tout au fond les Alpes. D’ici, tous mes petits soucis me paraissent minuscules. Et je crois que Cerise ressent la même chose, elle ne bouge plus.',
            ['au premier plan / tout au fond', 'ça me donne envie de…', 'j’ai l’impression que…'],
          ),
        ],
        'blaetter',
      ),
    ],
    souvenir: { name: 'Le billet du funiculaire', text: 'Il y a une trace de patte dessus. Le contrôleur a dit que c’était valable.' },
    words: words(['grimper', 'klettern, steil hinauffahren'], ['le brouillard', 'der Nebel'], ['dégagé', 'klar, wolkenlos'], ['la chaîne des Alpes', 'die Alpenkette'], ['tenir en laisse', 'an der Leine führen']),
    end: 'Trois lacs, un chat nommé Napoléon et beaucoup de marches. Cerise a dormi pendant toute la descente, la tête sur mes genoux.',
  }),
  outing('m-1', 'allein', {
    title: 'Le petit garçon qui écrit depuis 1774',
    intro: 'Cerise fait la sieste chez une voisine. Tu pars sur les traces de personnages étonnants : des automates du dix-huitième siècle et des villageois qui vivaient au bord de l’eau.',
    stops: [
      stop(
        'automates',
        'Les automates Jaquet-Droz',
        'Au Musée d’art et d’histoire, la lumière baisse. Trois petits personnages te regardent. Tu as presque envie de leur dire bonjour.',
        [
          [70, 84, 'L’Écrivain', 'Il trempe sa plume d’oie dans l’encre et écrit un texte de quarante lettres au maximum. Ses yeux suivent les mots.'],
          [160, 84, 'Le Dessinateur', 'Il connaît quatre dessins, dont un chien. En dessous, il écrit : « Mon toutou ».'],
          [250, 84, 'La Musicienne', 'Elle joue vraiment de l’orgue avec ses doigts, et sa poitrine bouge comme si elle respirait.'],
        ],
        ['La démonstratrice', 'medecin', 'julie'],
        [
          ask(
            'Ces trois automates ont été construits entre 1768 et 1774 par Pierre Jaquet-Droz, son fils et Jean-Frédéric Leschot. Et ils fonctionnent toujours !',
            'Qu’est-ce qui est étonnant ?',
            ['Ils marchent encore.', 'Ils viennent d’être construits.', 'Un seul homme les a construits.'],
            '«Ils fonctionnent toujours» heisst hier: Sie laufen noch immer. Gebaut haben sie drei Männer.',
          ),
          choose(
            'Ce soir, l’Écrivain peut écrire un mot spécialement pour vous. Qu’est-ce que vous choisissez ?',
            'Que doit-il écrire ?',
            ['« Bonjour Cerise »', 'Excellent choix ! Regardez, il trempe sa plume, il secoue l’encre… et voilà. Votre Cerise va être célèbre.'],
            ['« Courage, tu parles déjà bien »', 'C’est joli, ça. Vous le mettrez au-dessus de votre bureau. Un petit garçon de deux cent cinquante ans croit en vous !'],
          ),
        ],
        'papier',
      ),
      stop(
        'latenium',
        'Le Laténium',
        'Aux portes de la ville, à Hauterive, un musée raconte la vie au bord du lac il y a des milliers d’années. Dehors, l’eau touche presque les maisons.',
        [
          [182, 78, 'Les maisons', 'Ces maisons reposent sur de longs piliers en bois. On en a retrouvé des traces sous l’eau du lac.'],
          [66, 162, 'La pirogue', 'Avec une pirogue comme celle-ci, on pêchait, on transportait du bois et on rendait visite aux voisins.'],
          [30, 178, 'Le musée', 'Le Laténium est le plus grand musée d’archéologie de Suisse. Son nom vient de La Tène, un site celte tout proche.'],
        ],
        ['L’archéologue', 'homme', 'marc'],
        [
          ask(
            'Vous savez ce qu’on trouve le plus souvent au fond du lac ? Pas de l’or, hélas. Des arêtes de poisson et de la vaisselle cassée.',
            'Que trouve-t-on surtout ?',
            ['Des restes de repas et des assiettes cassées.', 'Des bijoux en or.', 'Des bateaux entiers.'],
            '«Des arêtes» sind Fischgräten, «la vaisselle» ist das Geschirr. «Hélas» zeigt sein Bedauern: Gold ist es nicht.',
          ),
          talk(
            'Imaginez : dans trois mille ans, quelqu’un fouille votre cuisine. Quel objet va-t-il trouver, et qu’est-ce qu’il va en penser ?',
            'Choisis un objet et imagine ce qu’on croira.',
            'Il trouvera sûrement ma machine à café. Il pensera qu’il s’agit d’un objet religieux, parce que tout le monde se réunissait autour d’elle chaque matin en silence. Et au fond, il n’aura pas complètement tort.',
            ['il pensera qu’il s’agit de…', 'cela servait à…', 'il n’aura pas tout à fait tort'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'La plume d’oie', text: 'La même que celle de l’Écrivain. La tienne fait plus de taches.' },
    words: words(['l’encre (f.)', 'die Tinte'], ['tremper', 'eintauchen'], ['une arête', 'eine Fischgräte'], ['fouiller', 'graben, durchsuchen'], ['la vaisselle', 'das Geschirr'], ['un pilier', 'ein Pfeiler']),
    end: 'Un garçon mécanique a écrit rien que pour moi. En rentrant, j’ai regardé ma machine à café avec beaucoup plus de respect.',
  }),
  outing('m-2', 'hund', {
    title: 'Échec au chien',
    intro: 'Aujourd’hui, Genève vous appartient. D’abord le Jet d’eau, de très près, puis le parc des Bastions, où l’on joue aux échecs avec des pièces plus grandes que Cerise.',
    stops: [
      stop(
        'm-2',
        'Au pied du Jet d’eau',
        'Le vent tourne d’un coup. Tu fais trois pas en arrière. Cerise, elle, fait trois pas en avant.',
        [
          [226, 62, 'Le Jet d’eau', 'L’eau monte à environ 140 mètres et quitte la buse à 200 kilomètres à l’heure.'],
          [220, 160, 'Son origine', 'Au départ, ce n’était pas une attraction : le premier jet servait à évacuer la pression d’une usine, à la fin du dix-neuvième siècle.'],
          [92, 170, 'Le bateau', 'De vieux bateaux à vapeur traversent encore le lac Léman entre la Suisse et la France.'],
        ],
        ['Une photographe', 'chic', 'julie'],
        [
          ask(
            'Attention, reculez ! Si le vent continue à tourner, vous allez prendre une bonne douche, et votre chien aussi !',
            'De quoi t’avertit-elle ?',
            ['Le vent va pousser l’eau vers vous.', 'Vous allez glisser et tomber dans le lac.', 'Vous allez rater le bateau.'],
            '«Prendre une douche» ist hier wörtlich gemeint: Dreht der Wind, kommt die Fontäne auf euch herunter. «Reculer» heisst zurückgehen.',
          ),
          choose(
            'Trop tard ! Votre chien se secoue juste à côté de moi. Mais quelle lumière, il y a un arc-en-ciel derrière lui ! Je fais une photo ?',
            'Que réponds-tu ?',
            ['Oui, mais avec moi !', 'Serrez-vous un peu… Magnifique ! Vous avez les cheveux collés au visage et vous riez. C’est la meilleure photo de ma journée.'],
            ['Oui, mais seulement Cerise.', 'Une vraie star, elle tourne la tête du bon côté ! Avec l’arc-en-ciel, on dirait une carte postale. Je vous l’envoie ce soir.'],
          ),
        ],
        'gischt',
      ),
      stop(
        'bastions',
        'Le parc des Bastions',
        'Quatre géants de pierre regardent passer les promeneurs. Sur un grand damier, deux messieurs réfléchissent depuis vingt minutes.',
        [
          [171, 100, 'Le mur des Réformateurs', 'Calvin, Farel, Bèze et Knox mesurent cinq mètres chacun. Le mur, lui, fait cent mètres de long.'],
          [92, 78, 'La devise', 'On peut y lire la devise de Genève, « Post tenebras lux » : après les ténèbres, la lumière.'],
          [222, 172, 'Les échecs géants', 'Ici, on porte les pièces à deux mains. Tout le monde peut jouer, et tout le monde donne des conseils.'],
        ],
        ['Un joueur', 'monsieur', 'paul'],
        [
          ask(
            'Mademoiselle Cerise, rendez-moi mon cavalier ! Sans lui, je suis perdu en trois coups.',
            'Qu’est-ce que Cerise a pris ?',
            ['Une pièce du jeu.', 'Le chapeau du monsieur.', 'Une vraie selle de cheval.'],
            '«Le cavalier» ist beim Schach der Springer. «En trois coups» heisst in drei Zügen.',
          ),
          talk(
            'Puisque votre chien a choisi son camp, aidez-moi donc ! Faut-il attaquer tout de suite, ou bien attendre l’erreur de l’autre ? Et dans la vie, vous faites comment ?',
            'Donne ton conseil et parle de ta propre façon de faire.',
            'À votre place, j’attendrais encore un peu, car votre adversaire a l’air fatigué. Dans la vie, c’est pareil : je préfère observer avant de me lancer. Par contre, une fois que j’ai décidé, je ne reviens plus en arrière.',
            ['à votre place, je…', 'je préfère… plutôt que de…', 'une fois que j’ai décidé…'],
          ),
        ],
        'blaetter',
      ),
    ],
    souvenir: { name: 'Le pion noir', text: 'Le monsieur en avait un de trop. Il porte de petites marques de dents.' },
    words: words(['prendre une douche', 'duschen, nass werden'], ['reculer', 'zurückweichen'], ['un arc-en-ciel', 'ein Regenbogen'], ['les échecs (m.)', 'das Schach'], ['se lancer', 'sich hineinstürzen, loslegen'], ['un adversaire', 'ein Gegner']),
    end: 'Nous avons pris une douche au Jet d’eau et volé un cavalier sous les yeux de Calvin. Il n’a rien dit, mais je crois qu’il a souri.',
  }),
  outing('m-2', 'allein', {
    title: 'De la plus petite particule à la plus grosse marmite',
    intro: 'Le matin, tu descends dans les secrets de l’univers au CERN. Le soir, la vieille ville fête l’Escalade, et on y casse du chocolat au nom de la République.',
    stops: [
      stop(
        'cern',
        'Le Portail de la science',
        'À la frontière française, deux longs tubes semblent flotter au-dessus de la route. L’entrée est gratuite, les questions aussi.',
        [
          [244, 102, 'Les deux tubes', 'L’architecte Renzo Piano a dessiné ce bâtiment en pensant aux tunnels du CERN.'],
          [74, 112, 'Le Globe', 'Cette grande boule en bois est devenue l’un des symboles du laboratoire.'],
          [176, 184, 'Sous tes pieds', 'À cent mètres sous terre, un anneau de 27 kilomètres fait tourner des particules presque à la vitesse de la lumière.'],
        ],
        ['Une physicienne', 'avocate', 'julie'],
        [
          ask(
            'Vous savez que le Web est né ici ? Un collègue cherchait simplement un moyen pratique de partager des documents entre chercheurs.',
            'Pourquoi le Web a-t-il été inventé ?',
            ['Pour échanger des documents.', 'Pour vendre des produits.', 'Pour jouer entre collègues après le travail.'],
            '«Partager des documents entre chercheurs»: Es ging darum, dass Forschende Unterlagen austauschen konnten.',
          ),
          choose(
            'Il me reste une place pour l’expérience de tout à l’heure. Vous préférez observer des particules ou manipuler de l’azote liquide ?',
            'Quelle expérience choisis-tu ?',
            ['Observer des particules.', 'Regardez bien ces petites traces de brouillard : ce sont des particules qui traversent la salle, et vous aussi, en ce moment même !'],
            ['Manipuler de l’azote liquide.', 'Mettez ces gants. Il fait presque moins deux cents degrés là-dedans ! Regardez, la fleur casse comme du verre.'],
          ),
        ],
        'funken',
      ),
      stop(
        'escalade',
        'La fête de l’Escalade',
        'La nuit tombe sur la vieille ville. Ça sent la soupe et le vin chaud. Sur une table brille une énorme marmite en chocolat.',
        [
          [228, 142, 'La marmite', 'Elle est en chocolat et remplie de légumes en massepain. C’est la plus belle façon de manger des légumes.'],
          [58, 160, 'L’échelle', 'Dans la nuit du 11 au 12 décembre 1602, des soldats savoyards ont essayé d’escalader les murs de la ville.'],
          [166, 60, 'La légende', 'On raconte que la Mère Royaume leur a versé une marmite de soupe bouillante sur la tête.'],
        ],
        ['Un vieux Genevois', 'monsieur', 'paul'],
        [
          ask(
            'Chez nous, c’est toujours le plus jeune et le plus âgé qui cassent la marmite ensemble. Le plus âgé, ce soir, c’est moi. Il nous manque donc un volontaire de l’autre côté !',
            'Qui cherche-t-il encore ?',
            ['La personne la plus jeune.', 'La personne la plus âgée.', 'La personne qui a fait la marmite.'],
            'Den Ältesten gibt es schon: ihn. «De l’autre côté» meint also die jüngste Person.',
          ),
          talk(
            'Tout le monde est là ? Avant de frapper, racontez à ma petite-fille ce que nous fêtons ce soir. Elle a cinq ans, alors, avec des mots simples !',
            'Raconte l’histoire de l’Escalade avec tes mots.',
            'Il y a très longtemps, une nuit, des soldats ont voulu entrer dans la ville avec de grandes échelles. Mais une dame les a entendus. Elle a pris sa grosse marmite de soupe et elle la leur a versée sur la tête ! C’est pour ça que nous cassons une marmite aujourd’hui, mais en chocolat, c’est bien meilleur.',
            ['il y a très longtemps…', 'tout à coup…', 'c’est pour ça que…'],
          ),
        ],
        'funken',
      ),
    ],
    souvenir: { name: 'Une petite marmite en chocolat', text: 'Il manque déjà l’anse. Personne ne sait ce qui lui est arrivé.' },
    words: words(['une marmite', 'ein grosser Kochtopf'], ['une échelle', 'eine Leiter'], ['verser', 'giessen'], ['bouillant', 'kochend heiss'], ['le massepain', 'das Marzipan'], ['un chercheur, une chercheuse', 'ein Forscher, eine Forscherin']),
    end: '« Ainsi périrent les ennemis de la République ! » Après l’infiniment petit, un morceau de chocolat infiniment gros.',
  }),
  outing('m-3', 'hund', {
    title: 'Cerise et la tête en or',
    intro: 'Un trésor serait enterré à Lyon, et Cerise adore creuser. Vous prenez d’abord de la hauteur à Fourvière, puis vous menez l’enquête au parc de la Tête d’Or.',
    stops: [
      stop(
        'm-3',
        'La colline de Fourvière',
        'Le funiculaire vous dépose au sommet. Toute la ville s’étale à vos pieds, et Cerise aboie contre un pigeon qui a la même vue pour rien.',
        [
          [196, 52, 'La basilique', 'À cause de ses quatre tours, les Lyonnais l’appellent « l’éléphant renversé », les pattes en l’air.'],
          [262, 118, 'La colline', 'Fourvière est « la colline qui prie ». En face, la Croix-Rousse, quartier des tisseurs, est « la colline qui travaille ».'],
          [110, 182, 'La Saône', 'Deux cours d’eau se rencontrent à Lyon : la Saône, plutôt calme, et le Rhône, bien plus rapide.'],
        ],
        ['Une Lyonnaise', 'dame', 'julie'],
        [
          ask(
            'Pour redescendre, prenez la ficelle, c’est plus rapide. Ici, tout le monde appelle le funiculaire comme ça.',
            'Qu’est-ce que « la ficelle » à Lyon ?',
            ['Le funiculaire.', 'Une petite rue.', 'Une laisse pour chien.'],
            'Eigentlich heisst «la ficelle» Schnur. In Lyon ist damit die Standseilbahn gemeint, die an einem Seil hängt.',
          ),
          choose(
            'Alors, vous cherchez le trésor de la Tête d’Or ? Mon grand-père avait une théorie. Vous la voulez, ou vous préférez la légende officielle ?',
            'Que veux-tu entendre ?',
            ['La théorie du grand-père.', 'D’après lui, le trésor se trouve sous le plus vieux banc du parc. Il s’y asseyait tous les dimanches. Je crois surtout qu’il aimait ce banc.'],
            ['La légende officielle.', 'On dit qu’une tête du Christ en or a été enterrée là-bas. Personne ne l’a jamais retrouvée, mais le parc a gardé le nom.'],
          ),
        ],
      ),
      stop(
        'tetedor',
        'Le parc de la Tête d’Or',
        'À peine arrivée au bord du lac, Cerise s’arrête, renifle et se met à creuser comme si sa vie en dépendait.',
        [
          [246, 168, 'Le trou', 'Cerise a trouvé quelque chose qui brille ! Du calme… C’est peut-être un trésor, ou alors un papier de chocolat.'],
          [70, 80, 'La girafe', 'Le parc abrite un zoo. Depuis la promenade, on aperçoit parfois une girafe entre les arbres.'],
          [150, 150, 'Le lac', 'Avec plus de cent hectares, c’est l’un des plus grands parcs urbains de France. On y fait de la barque dès les beaux jours.'],
        ],
        ['Le jardinier', 'homme', 'marc'],
        [
          ask(
            'Dites donc, ce trou, c’est votre chien ? Je viens tout juste de planter des tulipes à cet endroit !',
            'Quelle réponse convient ?',
            ['Toutes mes excuses pour ce trou, je vais le reboucher.', '*Toutes mes excuses pour ce trou, je vais lui reboucher.', '*Toutes mes excuses pour ce trou, je vais le rebouche.'],
            '«Le trou» ist direktes Objekt, also «le». Nach «aller» steht der Infinitiv: «reboucher».',
          ),
          talk(
            'Bon, bon, ce n’est pas si grave. Mais qu’est-ce qu’elle cherchait, au juste ? Et qu’est-ce que vous feriez si vous trouviez vraiment cette tête en or ?',
            'Explique ce qui s’est passé et dis ce que tu ferais du trésor.',
            'On nous a raconté la légende ce matin, et je crois que Cerise l’a prise au sérieux. Si nous trouvions la tête en or, je la donnerais au musée, à condition qu’on écrive le nom de Cerise à côté. Et je vous offrirais mille tulipes !',
            ['elle a pris… au sérieux', 'si nous trouvions…, je donnerais…', 'à condition que…'],
          ),
        ],
        'blueten',
      ),
    ],
    souvenir: { name: 'L’os en or', text: 'Pas de tête en or, mais un os en plastique doré. Pour Cerise, c’est encore mieux.' },
    words: words(['creuser', 'graben'], ['renifler', 'schnüffeln'], ['un trésor', 'ein Schatz'], ['reboucher', 'wieder zuschütten'], ['enterrer', 'vergraben, beerdigen'], ['une ficelle', 'eine Schnur']),
    end: 'Le trésor de Lyon reste introuvable, mais les tulipes ont été sauvées. Cerise dort avec son os doré entre les pattes.',
  }),
  outing('m-3', 'allein', {
    title: 'Passages secrets et dix mille bougies',
    intro: 'Lyon garde ses plus belles surprises derrière des portes fermées. Tu passes par une traboule, puis tu attends la nuit du 8 décembre, quand toute la ville s’allume.',
    stops: [
      stop(
        'traboule',
        'Une traboule du Vieux-Lyon',
        'Tu pousses une lourde porte que rien ne signale. Derrière, un couloir sombre, puis soudain une cour, une tour rose et le silence.',
        [
          [48, 124, 'La porte', 'Une traboule traverse un ou plusieurs immeubles et relie deux rues. Le mot vient du latin « passer à travers ».'],
          [165, 78, 'La tour', 'Dans cette tour se cache un escalier en colimaçon qui dessert tous les étages.'],
          [270, 70, 'Les galeries', 'Lyon compte environ cinq cents traboules, mais on n’en visite qu’une cinquantaine.'],
        ],
        ['Une habitante', 'dame', 'julie'],
        [
          ask(
            'Bienvenue ! Vous pouvez regarder tant que vous voulez, mais parlez doucement, s’il vous plaît. Mon bébé vient enfin de s’endormir.',
            'Qu’est-ce qu’elle te demande ?',
            ['De ne pas faire de bruit.', 'De ne pas rester longtemps.', 'De ne pas monter à l’étage.'],
            '«Tant que vous voulez» heisst so lange du willst. Nur leise sollst du sein.',
          ),
          choose(
            'Ah, zut, la porte de la rue s’est refermée. Il y a deux sorties : à droite, par la cave, ou à gauche, par la cour des tisseurs.',
            'Par où passes-tu ?',
            ['À droite, par la cave.', 'Baissez la tête ! Les tisseurs passaient ici pour garder leur soie au sec. Et maintenant… surprise, vous êtes dans une boulangerie.'],
            ['À gauche, par la cour des tisseurs.', 'Écoutez : on croirait encore entendre les métiers à tisser. Poussez la grille, et vous voilà deux rues plus loin. Personne n’a rien remarqué.'],
          ),
        ],
      ),
      stop(
        'lumieres',
        'La fête des Lumières',
        'Des petites flammes sur chaque fenêtre, des couleurs sur chaque façade. Même les gens pressés marchent lentement ce soir.',
        [
          [90, 122, 'Les lumignons', 'Chaque 8 décembre, les Lyonnais posent des bougies dans de petits verres au bord de leurs fenêtres.'],
          [172, 40, 'Fourvière', 'En 1852, on inaugurait là-haut une statue de la Vierge. La pluie menaçait la fête, puis le ciel s’est éclairci.'],
          [240, 90, 'Les projections', 'De nos jours, des artistes du monde entier transforment les façades en écrans géants.'],
        ],
        ['Un étudiant', 'jeune', 'marc'],
        [
          ask(
            'Tu n’aurais pas du feu, par hasard ? Il me reste une bougie, et ma grand-mère tient absolument à ce que toutes les fenêtres soient allumées.',
            'Qu’est-ce qui est important pour la grand-mère ?',
            ['Qu’il y ait une bougie allumée à chaque fenêtre.', 'Que personne ne joue avec le feu.', 'Que son petit-fils rentre tôt.'],
            '«Tenir à ce que» heisst grossen Wert darauf legen und verlangt den subjonctif.',
          ),
          talk(
            'Merci ! Chez nous, on fait un vœu en allumant la dernière bougie. Tu veux bien l’allumer avec moi ? Et raconte : quelle fête te donne la même impression, chez toi ?',
            'Parle d’une fête que tu aimes et explique pourquoi.',
            'Avec plaisir ! Chez moi, c’est le premier dimanche de l’Avent qui me fait cet effet. On allume une seule bougie, on éteint toutes les lampes et on ne fait rien d’autre. Ce que j’aime, c’est que, pour une fois, personne ne regarde l’heure.',
            ['ça me rappelle…', 'ce que j’aime, c’est que…', 'pour une fois, …'],
          ),
        ],
        'funken',
      ),
    ],
    souvenir: { name: 'Un lumignon', text: 'Il sent encore la cire. Ton vœu, lui, reste secret.' },
    words: words(['une bougie', 'eine Kerze'], ['faire un vœu', 'sich etwas wünschen'], ['tenir à ce que', 'grossen Wert darauf legen, dass'], ['s’éclaircir', 'aufklaren, heller werden'], ['la soie', 'die Seide'], ['un escalier en colimaçon', 'eine Wendeltreppe']),
    end: 'J’ai traversé des immeubles sans sonner et allumé la dernière bougie d’une grand-mère inconnue. Ma ville préférée ? Ce soir, c’est Lyon.',
  }),
  outing('m-4', 'hund', {
    title: 'Bain forcé dans la calanque',
    intro: 'Marseille se mérite : ça monte, puis ça descend. Vous saluez d’abord la Bonne Mère, puis vous partez marcher vers une calanque, avec beaucoup d’eau et une laisse solide.',
    stops: [
      stop(
        'm-4',
        'Notre-Dame de la Garde',
        'Vous arrivez en haut, la langue pendante. Surtout Cerise. Mais surtout toi.',
        [
          [179, 24, 'La Bonne Mère', 'C’est ainsi que les Marseillais appellent la grande statue dorée. Elle veille sur les marins depuis le dix-neuvième siècle.'],
          [214, 96, 'La basilique', 'À l’intérieur, de petits bateaux sont suspendus au plafond : des familles de marins les ont offerts en remerciement.'],
          [272, 170, 'Le Vieux-Port', 'Les Grecs ont fondé la ville autour de ce port, il y a environ 2600 ans.'],
        ],
        ['Un retraité', 'monsieur', 'paul'],
        [
          ask(
            'Vous avez fait tout ça à pied ? Par cette chaleur ? Eh bé, vous n’êtes pas d’ici, vous ! Nous, on prend le bus.',
            'Pourquoi devine-t-il que tu n’es pas d’ici ?',
            ['Parce que tu as tout fait à pied, malgré la chaleur.', 'Parce que tu as un accent.', 'Parce que tu as un chien.'],
            'Er sagt es selbst: Bei dieser Hitze nehmen die Einheimischen den Bus.',
          ),
          choose(
            'Tenez, la petite a soif. J’ai de l’eau, ou alors, je connais une fontaine, juste derrière. Seulement, il faut la mériter : il y a encore des marches.',
            'Que choisis-tu ?',
            ['Son eau, tout de suite.', 'Voilà, dans ma casquette ! Ne faites pas cette tête, elle est propre… enfin, presque. Regardez comme elle boit !'],
            ['La fontaine, même avec des marches.', 'Alors là, bravo ! Vous avez vu cette vue ? Moi, c’est ici que j’ai demandé ma femme en mariage. Elle a dit : « D’accord, mais on redescend en bus. »'],
          ),
        ],
      ),
      stop(
        'calanque',
        'Au fond de la calanque',
        'Après une heure de cailloux et de pins, l’eau apparaît, si claire que le bateau a l’air de voler.',
        [
          [48, 74, 'Les falaises', 'Ces falaises blanches sont en calcaire. Elles s’étendent de Marseille à Cassis et plus loin encore.'],
          [250, 118, 'Le pin', 'Ici, un feu peut tout détruire. Fumer est donc interdit, et l’été, certains chemins ferment en cas de danger.'],
          [150, 160, 'L’eau', 'Elle est magnifique, et plus froide qu’on ne le croit. Dans le parc national, un chien reste toujours en laisse.'],
        ],
        ['Une garde du parc', 'sportif', 'julie'],
        [
          ask(
            'Bonjour ! Merci d’avoir gardé votre chien en laisse. Vous seriez surpris du nombre de gens qui font semblant de ne pas avoir vu le panneau.',
            'Que font beaucoup de gens ?',
            ['Ils ignorent le panneau exprès.', 'Ils ne trouvent pas le chemin.', 'Ils oublient de prendre de l’eau.'],
            '«Faire semblant de» heisst so tun, als ob. Sie haben das Schild also sehr wohl gesehen.',
          ),
          talk(
            'Euh… vous êtes au courant que vous avez les pieds dans l’eau, et le reste aussi ? Qu’est-ce qui vous est arrivé ?',
            'Raconte ta chute : Cerise, un poisson et la laisse.',
            'C’est la faute d’un poisson ! Je me reposais tranquillement au bord de l’eau quand Cerise l’a vu passer. Elle a sauté, la laisse s’est tendue et je n’ai pas eu le temps de la lâcher. Au moins, maintenant, je sais que l’eau est vraiment froide.',
            ['c’est la faute de…', 'je me reposais quand…', 'je n’ai pas eu le temps de…'],
          ),
        ],
        'gischt',
      ),
    ],
    souvenir: { name: 'Une cigale en céramique', text: 'Elle porte bonheur, paraît-il. Celle-ci chante quand on ouvre la porte, et Cerise lui répond.' },
    words: words(['une falaise', 'eine Klippe'], ['faire semblant de', 'so tun, als ob'], ['lâcher', 'loslassen'], ['veiller sur', 'wachen über'], ['la chaleur', 'die Hitze'], ['un caillou', 'ein Kieselstein']),
    end: 'Sur la photo, on voit une eau turquoise, un chien ravi et une paire de chaussures qui flotte. Ce sont les miennes.',
  }),
  outing('m-4', 'allein', {
    title: 'La prison, le rhinocéros et la sardine',
    intro: 'À Marseille, on aime les histoires un peu exagérées. Tu prends le bateau pour le château d’If, puis tu vérifies au marché aux poissons ce qu’il y a de vrai.',
    stops: [
      stop(
        'if',
        'Le château d’If',
        'La navette saute sur les vagues pendant vingt minutes. Puis l’île se dresse devant toi, avec ses murs clairs et ses mouettes moqueuses.',
        [
          [182, 66, 'Le château', 'Le roi François Premier l’a fait construire pour défendre la ville. Plus tard, c’est devenu une prison.'],
          [170, 114, 'Le cachot', 'Dans le roman d’Alexandre Dumas, Edmond Dantès s’échappe d’ici et devient le comte de Monte-Cristo.'],
          [258, 176, 'Le rhinocéros', 'En 1516, un vrai rhinocéros a fait escale sur l’île. Le roi du Portugal l’envoyait au pape en cadeau.'],
        ],
        ['Le guide', 'homme', 'marc'],
        [
          ask(
            'On me demande chaque jour où est la tombe de Monte-Cristo. Je n’ai pas le cœur de leur dire qu’il n’a jamais existé.',
            'Que pense le guide ?',
            ['Il n’ose pas décevoir les visiteurs.', 'Il ne connaît pas la réponse.', 'Il croit que Monte-Cristo a vraiment existé.'],
            '«Ne pas avoir le cœur de» heisst es nicht übers Herz bringen.',
          ),
          choose(
            'Dernière navette dans dix minutes ! Vous avez le temps de voir une seule chose : le cachot ou la vue depuis la tour ?',
            'Que visites-tu ?',
            ['Le cachot.', 'Touchez ce mur, il est glacé. Imaginez y passer quatorze ans, comme Dantès ! Bon, sortons vite, sinon nous y passerons la nuit.'],
            ['La vue depuis la tour.', 'Voilà toute la ville, tellement proche. Les prisonniers la voyaient, eux aussi. C’est peut-être ça, le plus dur.'],
          ),
        ],
      ),
      stop(
        'vieuxport',
        'Le marché aux poissons',
        'Sur le Vieux-Port, les poissons sont si frais que certains te regardent encore. Une vendeuse aussi, d’ailleurs.',
        [
          [250, 154, 'L’étal', 'Les pêcheurs vendent leur poisson le matin, directement sur le quai.'],
          [258, 64, 'L’ombrière', 'Sous ce grand toit en miroir, on voit tout le monde la tête en bas. L’architecte Norman Foster l’a dessiné.'],
          [84, 138, 'Le bateau', 'En 1780, un navire nommé « Sartine » a coulé à l’entrée du port. Avec le temps, le Sartine est devenu une sardine !'],
        ],
        ['La poissonnière', 'dame', 'julie'],
        [
          ask(
            'C’est la sardine qui a bouché le port de Marseille ! Quand quelqu’un exagère, chez nous, on lui sort cette phrase.',
            'Quand utilise-t-on cette phrase ?',
            ['Quand une histoire est exagérée.', 'Quand le poisson n’est pas frais.', 'Quand le port est fermé.'],
            'Sie erklärt es gleich danach: «quand quelqu’un exagère», also wenn jemand übertreibt.',
          ),
          talk(
            'À vous, maintenant ! Racontez-moi une histoire vraie, mais à la marseillaise. Je veux que ce soit énorme !',
            'Raconte ta journée en exagérant le plus possible.',
            'Ce matin, j’ai pris le bateau. Les vagues étaient plus hautes que la Bonne Mère, je vous le jure ! Le capitaine pleurait, les mouettes priaient, et moi, j’ai ramené tout le monde à la nage, avec mon sac entre les dents. D’ailleurs, j’ai tellement faim que je vous achète tout le marché.',
            ['je vous le jure !', 'tellement… que…', 'plus haut que…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'La boîte de sardines', text: 'Sur le couvercle, on lit : « Celle qui a bouché le port ». Elle fait douze centimètres.' },
    words: words(['une vague', 'eine Welle'], ['couler', 'sinken, untergehen'], ['un cachot', 'ein Kerker'], ['s’échapper', 'entkommen'], ['exagérer', 'übertreiben'], ['décevoir', 'enttäuschen']),
    end: 'Le comte n’a jamais existé, le rhinocéros si, et la sardine était un bateau. À Marseille, c’est la vérité qui exagère.',
  }),
  outing('m-5', 'hund', {
    title: 'La péniche qui sent la violette',
    intro: 'Dans la ville rose, Cerise a choisi le programme : de l’eau, encore de l’eau et une odeur mystérieuse. Vous traversez le Pont-Neuf, puis vous longez le canal du Midi.',
    stops: [
      stop(
        'm-5',
        'Le Pont-Neuf',
        'Le soleil du soir rend les briques encore plus roses. Cerise s’assied au milieu du pont, exactement là où tout le monde veut passer.',
        [
          [92, 144, 'Le pont', 'Malgré son nom, le Pont-Neuf est le plus vieux pont de la ville. On l’a terminé au dix-septième siècle.'],
          [150, 152, 'Les trous', 'Ces ouvertures laissent passer l’eau pendant les crues. C’est peut-être grâce à elles qu’il tient encore debout.'],
          [226, 66, 'Le dôme de la Grave', 'Avec son toit de cuivre vert, il est sur presque toutes les cartes postales de Toulouse.'],
        ],
        ['Un musicien', 'jeune', 'marc'],
        [
          ask(
            'Il est neuf, ce pont, tu parles ! Il a près de quatre cents ans. Tu sais, quand on l’a baptisé, il était vraiment neuf.',
            'Que veut-il dire ?',
            ['Le nom ne correspond plus à l’âge du pont.', 'Le pont vient d’être reconstruit.', 'Le pont va bientôt changer de nom.'],
            '«Tu parles !» ist hier ironisch: von wegen! Neu war die Brücke nur, als sie ihren Namen bekam.',
          ),
          choose(
            'Ton chien a l’air d’aimer la musique. Je lui joue quelque chose ? Une valse triste, ou un truc qui bouge ?',
            'Que doit-il jouer ?',
            ['Une valse triste.', 'Oh, écoute, elle chante avec moi ! Bon, elle chante faux, mais avec du cœur. Les gens s’arrêtent, on devrait monter un groupe.'],
            ['Un truc qui bouge.', 'Regarde-la tourner sur elle-même ! Et voilà que la dame au parapluie danse aussi. Tu vois, à Toulouse, il suffit de commencer.'],
          ),
        ],
      ),
      stop(
        'canal',
        'Le canal du Midi',
        'Une péniche mauve se balance sous les platanes. Cerise éternue trois fois : tout ici sent la violette.',
        [
          [160, 150, 'La péniche', 'Dans la Maison de la Violette, on goûte des bonbons, du sirop et même de la moutarde à la violette.'],
          [298, 146, 'L’écluse', 'Le canal relie Toulouse à la Méditerranée. Des dizaines d’écluses font monter et descendre les bateaux.'],
          [102, 58, 'Les platanes', 'Pierre-Paul Riquet a imaginé ce canal au dix-septième siècle. Il est mort peu avant l’ouverture.'],
        ],
        ['La batelière', 'cadre', 'julie'],
        [
          ask(
            'Montez, montez ! Attention à la marche, et tenez bien votre chien : la semaine dernière, un client est tombé à l’eau avec sa glace.',
            'Pourquoi faut-il faire attention ?',
            ['Parce que quelqu’un est déjà tombé dans le canal.', 'Parce que les glaces sont interdites à bord.', 'Parce que le bateau part tout de suite.'],
            '«Tomber à l’eau» heisst ins Wasser fallen. Das Eis fiel mit, verboten ist es nicht.',
          ),
          talk(
            'Goûtez ce bonbon, c’est notre spécialité. Alors ? Soyez honnête, les Toulousains, eux, disent toujours oui.',
            'Dis honnêtement ce que tu penses du goût, sans vexer la dame.',
            'C’est très surprenant ! Pour être honnête, au début, j’ai eu l’impression de manger du parfum. Mais après quelques secondes, ça devient doux et presque fruité. Je ne sais pas si j’en mangerais tous les jours, mais j’en prends volontiers une boîte pour ma sœur.',
            ['pour être honnête…', 'j’ai eu l’impression de…', 'je ne sais pas si…, mais…'],
          ),
        ],
        'blueten',
      ),
    ],
    souvenir: { name: 'Un bouquet de violettes', text: 'Il tient dans une tasse. Cerise éternue chaque fois qu’elle passe devant.' },
    words: words(['une péniche', 'ein Lastkahn, Hausboot'], ['une écluse', 'eine Schleuse'], ['éternuer', 'niesen'], ['une crue', 'ein Hochwasser'], ['longer', 'entlanggehen'], ['pour être honnête', 'ehrlich gesagt']),
    end: 'Cerise a chanté sur un pont et éternué sur une péniche. Mes poches sentent la violette, sans doute pour toujours.',
  }),
  outing('m-5', 'allein', {
    title: 'Un monstre, une fusée et toi',
    intro: 'Toulouse aime les très grandes machines. Le matin, un Minotaure de quatorze mètres t’attend. L’après-midi, tu te prépares au décollage.',
    stops: [
      stop(
        'minotaure',
        'Le Minotaure de la Halle de La Machine',
        'Le sol tremble un peu. Une tête énorme se tourne vers toi, cligne des yeux et souffle un nuage de vapeur.',
        [
          [132, 48, 'La tête', 'Il s’appelle Astérion. Il baisse la tête, regarde les gens et peut même avoir l’air de s’endormir.'],
          [224, 58, 'Le temple', 'Sur son dos, un petit temple accueille les passagers. On se promène à la hauteur d’un immeuble.'],
          [30, 126, 'La piste', 'Il marche sur l’ancienne piste d’où partaient autrefois les avions de l’Aéropostale.'],
        ],
        ['La machiniste', 'sportif', 'julie'],
        [
          ask(
            'On est plusieurs à le conduire. Si l’un de nous rate son geste, Astérion a l’air ivre. Il faut donc respirer tous ensemble.',
            'Qu’est-ce qui est essentiel pour conduire la machine ?',
            ['Se coordonner avec les autres.', 'Être très fort et ne jamais se fatiguer.', 'Conduire tout seul.'],
            '«Respirer tous ensemble» ist ein Bild: Alle müssen genau aufeinander abgestimmt sein.',
          ),
          choose(
            'Il nous manque quelqu’un aux commandes aujourd’hui. Tu préfères faire bouger les yeux ou envoyer la vapeur ?',
            'Quelle commande prends-tu ?',
            ['Les yeux.', 'Doucement… voilà, il regarde le petit garçon au ballon rouge. Le petit lui fait coucou. Réponds-lui avec un clin d’œil !'],
            ['La vapeur.', 'Un, deux, trois… pfff ! Tu as vu le monsieur au téléphone ? Il a sauté d’un mètre. Bon, on s’excuse, et on recommence.'],
          ),
        ],
      ),
      stop(
        'espace',
        'La Cité de l’espace',
        'Une fusée Ariane 5 se dresse au milieu des jardins, blanche et immense. Tu dois pencher la tête en arrière pour en voir le bout.',
        [
          [227, 60, 'Ariane 5', 'La vraie Ariane 5 a longtemps lancé des satellites depuis la Guyane. Celle-ci est une maquette grandeur nature.'],
          [292, 128, 'La station Mir', 'On entre à l’intérieur et on découvre comment des astronautes dormaient, mangeaient et travaillaient en orbite.'],
          [134, 142, 'Le module lunaire', 'C’est avec un engin de ce genre que des hommes se sont posés sur la Lune.'],
        ],
        ['L’instructeur', 'jeune', 'marc'],
        [
          ask(
            'Avant de monter dans le simulateur, videz vos poches et attachez vos cheveux. Ça va secouer. Si vous vous sentez mal, levez simplement la main.',
            'Que fais-tu si tu ne te sens pas bien ?',
            ['Tu lèves la main.', 'Tu vides tes poches.', 'Tu attaches tes cheveux.'],
            'Taschen leeren und Haare zusammenbinden kommt vorher. Die Hand hebst du nur, wenn dir schlecht wird.',
          ),
          talk(
            'Félicitations, vous avez survécu ! Dernière question de l’équipage : si on vous proposait une place pour la Lune demain matin, vous partiriez ?',
            'Donne ta réponse et deux raisons.',
            'C’est tentant, mais je refuserais, du moins pour l’instant. D’abord, je supporte mal les espaces fermés. Ensuite, qui s’occuperait de mon chien ? Par contre, si le voyage durait un seul après-midi, je serais dans la fusée avant vous.',
            ['c’est tentant, mais…', 'du moins pour l’instant', 'si le voyage durait…'],
          ),
        ],
        'funken',
      ),
    ],
    souvenir: { name: 'La mini-fusée', text: 'Avec un peu d’eau et de vinaigre, elle décolle. Le plafond de la cuisine en garde un souvenir.' },
    words: words(['une fusée', 'eine Rakete'], ['le décollage', 'der Start, das Abheben'], ['la vapeur', 'der Dampf'], ['cligner des yeux', 'blinzeln'], ['secouer', 'schütteln, rütteln'], ['tentant', 'verlockend']),
    end: 'J’ai fait un clin d’œil avec un œil plus grand que moi, puis j’ai refusé la Lune. Une journée normale à Toulouse.',
  }),
  outing('m-6', 'hund', {
    title: 'Deux centimètres d’eau et une montagne de sable',
    intro: 'Cerise adore les flaques. À Bordeaux, il y en a une immense, et elle est célèbre. Ensuite, vous filez vers l’océan, au sommet de la plus haute dune d’Europe.',
    stops: [
      stop(
        'm-6',
        'Le Miroir d’eau',
        'La place entière se reflète sur le sol. Pendant une seconde, tout est parfaitement immobile. Puis Cerise arrive.',
        [
          [200, 170, 'Le miroir', 'Il n’y a que deux centimètres d’eau sur une dalle de granit. De temps en temps, un nuage de brume sort du sol.'],
          [200, 106, 'La place de la Bourse', 'Cette place du dix-huitième siècle s’ouvre sur la Garonne, comme pour accueillir les bateaux.'],
          [292, 128, 'Les visages', 'Au-dessus des portes, des visages sculptés observent les passants. Aucun ne ressemble à son voisin.'],
        ],
        ['Une mariée', 'chic', 'julie'],
        [
          ask(
            'Mon photographe attendait depuis une heure que l’eau soit parfaitement lisse. Et là, votre chien est passé…',
            'Pourquoi le photographe attendait-il ?',
            ['Il voulait un reflet parfait.', 'Il voulait photographier le chien.', 'Il attendait la pluie.'],
            '«Lisse» heisst glatt. Nur bei glattem Wasser spiegelt sich der Platz.',
          ),
          choose(
            'Oh, mais regardez l’écran : on dirait que votre chien court dans le ciel ! Vous me permettez de garder cette photo ?',
            'Que réponds-tu ?',
            ['Bien sûr, avec plaisir !', 'Merci ! Ce sera la plus belle de l’album. Et tant pis pour le bas de ma robe, il séchera.'],
            ['Oui, mais avec tout le monde dans l’eau !', 'Quelle bonne idée ! Allez, chéri, enlève tes chaussures ! Même ma belle-mère arrive… Elle n’avait pas souri depuis ce matin.'],
          ),
        ],
        'gischt',
      ),
      stop(
        'dune',
        'La dune du Pilat',
        'Tu fais un pas en avant et tu glisses de deux pas en arrière. Cerise est déjà en haut et te regarde avec pitié.',
        [
          [212, 74, 'Le sommet', 'La dune mesure environ cent mètres de haut et presque trois kilomètres de long.'],
          [292, 142, 'La forêt', 'Poussée par le vent, la dune avance chaque année de quelques mètres et avale peu à peu les pins.'],
          [68, 122, 'L’océan', 'En face, on aperçoit un banc de sable, le banc d’Arguin. Il change de forme avec les marées.'],
        ],
        ['Un parapentiste', 'homme', 'marc'],
        [
          ask(
            'Ne montez pas tout droit, vous allez vous épuiser. Suivez plutôt la crête, le sable y est plus dur.',
            'Que te conseille-t-il ?',
            ['De passer par la crête.', 'De monter tout droit.', 'De redescendre avant la nuit.'],
            '«La crête» ist der Kamm der Düne. «Plutôt» leitet die bessere Möglichkeit ein.',
          ),
          talk(
            'Ça y est, vous y êtes ! Reprenez votre souffle. Dites-moi, est-ce que ça valait la peine ?',
            'Raconte la montée et dis si ça valait la peine.',
            'Franchement, à mi-chemin, j’ai voulu abandonner : j’avais du sable jusque dans les oreilles. Mais maintenant que je vois l’océan d’un côté et la forêt de l’autre, je ne regrette rien. Et puis Cerise se serait moquée de moi pendant des semaines.',
            ['à mi-chemin, j’ai voulu…', 'maintenant que…', 'ça valait la peine, parce que…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Une coquille d’huître', text: 'Celle du restaurant, au bord du bassin d’Arcachon. Cerise préférait le citron, à la surprise générale.' },
    words: words(['une flaque', 'eine Pfütze'], ['lisse', 'glatt'], ['un reflet', 'eine Spiegelung'], ['s’épuiser', 'sich verausgaben'], ['la marée', 'die Gezeiten'], ['ça vaut la peine', 'es lohnt sich']),
    end: 'Cerise figure désormais dans l’album de mariage d’inconnus. Et j’ai encore du sable dans des endroits que je ne nommerai pas.',
  }),
  outing('m-6', 'allein', {
    title: 'Le secret du cannelé',
    intro: 'À Bordeaux, on dit que tout se passe dans le verre. Toi, tu soupçonnes que tout se passe dans le four. Tu vas vérifier les deux.',
    stops: [
      stop(
        'citeduvin',
        'La Cité du Vin',
        'Au bord de la Garonne, un bâtiment doré tourne sur lui-même comme du vin dans un verre. Tu en fais le tour, tu ne trouves pas un seul angle.',
        [
          [206, 24, 'La forme', 'La tour monte à 55 mètres. Elle fait penser au vin qu’on fait tourner dans son verre et aux boucles de la Garonne.'],
          [188, 78, 'Le belvédère', 'Au huitième étage, on regarde la ville un verre à la main. Ceux qui ne boivent pas d’alcool reçoivent du jus de raisin.'],
          [120, 158, 'Les vignes', 'Autour de Bordeaux, la vigne est partout. Certains domaines portent des noms de châteaux sans en avoir vraiment un.'],
        ],
        ['Le sommelier', 'monsieur', 'paul'],
        [
          ask(
            'Fermez les yeux et sentez. Surtout, ne me dites pas « ça sent le vin ». Ça, je le savais déjà.',
            'Qu’attend-il de toi ?',
            ['Une description plus précise.', 'Le prix exact de cette bouteille.', 'Le silence complet.'],
            'Er scherzt: «Es riecht nach Wein» genügt ihm nicht. Er will wissen, wonach genau.',
          ),
          choose(
            'Avant de goûter, choisissez : un vieux vin rouge très sérieux ou un jus de raisin qui a beaucoup d’humour ?',
            'Que goûtes-tu ?',
            ['Le vin rouge très sérieux.', 'Une petite gorgée… Alors ? De la cerise, du cuir, un peu de forêt après la pluie. Non, il n’y a pas vraiment de cuir dedans, rassurez-vous.'],
            ['Le jus de raisin.', 'Bravo, c’est le choix des gens libres ! Même raisin, même soleil, et demain matin, vous n’aurez pas mal à la tête.'],
          ),
        ],
      ),
      stop(
        'cannele',
        'L’atelier de la pâtissière',
        'Des dizaines de petits moules en cuivre brillent au-dessus du comptoir. L’air sent le rhum, la vanille et le sucre brûlé.',
        [
          [218, 32, 'Les moules', 'Les vrais moules sont en cuivre et ont douze cannelures. C’est de là que vient le nom du gâteau.'],
          [74, 110, 'Le four', 'Il doit être brûlant : la croûte devient presque noire, mais le cœur reste tendre.'],
          [226, 122, 'Les cannelés', 'D’après la tradition, des religieuses de Bordeaux préparaient déjà un gâteau semblable au dix-huitième siècle.'],
        ],
        ['La pâtissière', 'dame', 'julie'],
        [
          ask(
            'La pâte doit reposer toute une nuit, sinon, c’est raté. Celle-ci, je l’ai préparée hier. Vous, vous allez préparer celle de demain.',
            'Pourquoi ne peux-tu pas cuire ta pâte aujourd’hui ?',
            ['Parce qu’elle doit d’abord reposer.', 'Parce que le four est cassé.', 'Parce qu’il n’y a plus de rhum.'],
            '«Reposer» heisst ruhen, und zwar eine ganze Nacht. «Sinon» nennt die Folge: Sonst misslingt er.',
          ),
          talk(
            'Goûtez, il est encore tiède. Maintenant, imaginez que vous le décrivez au téléphone à quelqu’un qui n’en a jamais mangé.',
            'Décris le cannelé : aspect, texture, goût.',
            'Alors, imagine un petit gâteau brun, haut comme un pouce, avec des rayures sur les côtés. Quand tu croques dedans, ça craque comme du caramel. Et tout de suite après, c’est mou, presque comme une crème, avec un goût de vanille et de rhum. J’en ai déjà mangé trois, juste pour bien te le décrire.',
            ['ça ressemble à…', 'à l’extérieur… / à l’intérieur…', 'ça a un goût de…'],
          ),
        ],
      ),
    ],
    souvenir: { name: 'Un cannelé pour la route', text: 'Il devait voyager jusqu’à la maison. Il a voyagé jusqu’au tram.' },
    words: words(['une gorgée', 'ein Schluck'], ['tiède', 'lauwarm'], ['croquer', 'hineinbeissen, knabbern'], ['reposer', 'ruhen'], ['la croûte', 'die Kruste'], ['soupçonner', 'vermuten, verdächtigen']),
    end: 'Conclusion de mon enquête : à Bordeaux, tout se passe dans le verre et dans le four. Il faudra revenir pour confirmer.',
  }),
]
