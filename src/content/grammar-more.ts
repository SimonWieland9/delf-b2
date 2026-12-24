import type { Source } from './grammar'

/** Themen der zweiten Stufe. Format wie in `grammar.ts`. Zeilen nur ändern oder anfügen, nie löschen oder umsortieren. */
export const moreGrammar: Source[] = [
  {
    id: 'constr',
    title: 'Verben, die anders gebaut sind als im Deutschen',
    rule: 'Manche Verben haben im Französischen ein direktes Objekt, wo im Deutschen eine Präposition oder der Dativ steht: aider quelqu’un, écouter la radio, chercher un appartement, remercier quelqu’un. Andere verlangen «à», wo du es nicht erwartest: demander à quelqu’un, téléphoner à quelqu’un, plaire à quelqu’un. Bei zwei Objekten steht die Person meistens mit «à»: dire quelque chose à quelqu’un.',
    examples: ['J’ai demandé à mon voisin de m’aider.', 'Elle cherche un appartement depuis mai.', 'Ce film a plu à tout le monde.'],
    lines: `
B1|J’ai demandé ___ ma collègue de m’expliquer le programme.|à|–;à;de;pour|«Demander à quelqu’un de faire quelque chose», anders als «jemanden bitten».
B1|Je voudrais ___ remercier pour votre aide, Madame.|vous|à vous;vous;vous à;de vous|«Remercier» hat ein direktes Objekt: remercier quelqu’un.
B1|Elle écoute ___ radio tous les matins.|la|à la;la;de la;sur la|«Écouter quelque chose»: ohne Präposition, anders als «zuhören».
B1|Nous cherchons ___ nouvel appartement.|un|pour un;après un;un;à un|«Chercher quelque chose»: ohne Präposition, anders als «suchen nach».
B1|Mes parents, je les ___ (aider, présent) souvent au jardin.|aide||«Aider quelqu’un» hat ein direktes Objekt, darum «les» und nicht «leur». Das Verb richtet sich nach «je».
B2|Ce spectacle a beaucoup plu ___ enfants.|aux|les;aux;des;pour les|«Plaire à quelqu’un»: à + les wird zu aux.
B2|Il ressemble de plus en plus ___ son grand-père.|à||«Ressembler à quelqu’un», anders als «jemandem gleichen».
B2|Le directeur a félicité les élèves ___ leur travail.|pour;de||«Féliciter quelqu’un pour (oder de) quelque chose», nicht «zu».
B2|Mon amie me manque. Autrement dit : je pense à elle et ___ me manque.|elle|elle;je;lui;la|Wer fehlt, ist Subjekt: Elle me manque heisst «ich vermisse sie».
B2|Tu me ___ (manquer, présent) ! (ich vermisse dich)|manques||Subjekt ist «tu», also die Endung -es: tu me manques.
B2|On peut se fier ___ cette source.|à||«Se fier à quelque chose»: sich verlassen auf.
B2|Elle s’occupe ___ ses petits-enfants le mercredi.|de||«S’occuper de quelqu’un»: sich kümmern um.
B2|Nous avons profité ___ beau temps pour marcher.|du|du;de;au;le|«Profiter de» + le wird zu du.
B2|Je me souviens bien ___ cette soirée.|de||«Se souvenir de», aber «se rappeler quelque chose» ohne Präposition.
B2|Tu te rappelles ___ nom de cette rue ?|le|du;le;au;de|«Se rappeler» hat ein direktes Objekt, «se souvenir» steht mit «de».
B2|L’entreprise manque ___ personnel qualifié.|de||«Manquer de» + Nomen ohne Artikel: zu wenig davon haben.
B2|Il a échoué ___ son examen de conduite.|à||«Échouer à un examen»: durch eine Prüfung fallen.
C1|Rien ne sert de nuire ___ ses concurrents.|à||«Nuire à quelqu’un»: jemandem schaden.
`,
  },
  {
    id: 'genre',
    title: 'Männlich oder weiblich? Das Geschlecht der Nomen',
    rule: 'Die Endung verrät oft das Geschlecht. Meist weiblich: -tion, -sion, -té, -ence, -ance, -ure, -ette, -ie. Meist männlich: -age, -ment, -isme, -eau, -ème, -phone. Merke dir die Ausnahmen: une image, une page, une plage, le silence, le musée, le lycée. Vorsicht bei Wörtern, die im Deutschen ein anderes Geschlecht haben: le chocolat, la planète, le groupe, le numéro, la radio, la fin.',
    examples: ['Le chômage est un problème grave.', 'Cette décision a des conséquences.', 'Le silence de la plage me plaît.'],
    lines: `
B1|Cette image et ___ paysage me rappellent mon enfance.|ce|ce;cette;cet;ces|-age ist meistens männlich: ce paysage. «Une image» ist eine Ausnahme.
B1|C’est ___ (un/une) bonne question.|une||-tion ist weiblich: une question.
B1|J’ai lu ___ (le/la) dernière page hier soir.|la||«Page» ist trotz -age weiblich, ebenso image, plage, cage.
B1|Vous avez ___ numéro de téléphone ?|un|un;une;du;de la|«Numéro» ist männlich, anders als «die Nummer».
B1|___ groupe d’amis est arrivé en retard.|un|une;un;des;cette|«Groupe» ist männlich, anders als «die Gruppe».
B2|C’est ___ système trop compliqué.|un|un;une;cette;de la|-ème ist meistens männlich: un système, un problème, un thème.
B2|Le tourisme ___ est en plein essor. (vert/verte)|vert||-isme ist immer männlich: le tourisme vert.
B2|Quelle est ___ différence entre ces deux offres ?|la|le;la;l’;un|-ence ist weiblich: la différence. Ausnahme: le silence.
B2|Un long ___ a suivi son discours.|silence|absence;silence;patience;tolérance|«Long» zeigt ein männliches Nomen an. «Silence» ist die Ausnahme unter den Wörtern auf -ence.
B2|La ville a pris une mesure ___ (important).|importante||-ure ist meistens weiblich: une mesure importante.
B2|Nous vivons sur ___ planète fragile.|une|une;un;du;ce|«Planète» ist weiblich, anders als «der Planet».
B2|___ de vie des gens a beaucoup changé.|le mode|la mode;le mode;une mode;la manière|«Le mode» heisst Art und Weise, «la mode» heisst Mode.
B2|Elle travaille dans ___ (un/une) musée d’art.|un||«Musée» und «lycée» sind männlich, obwohl sie auf -ée enden.
B2|La liberté ___ (individuel) est précieuse.|individuelle||-té ist weiblich: la liberté individuelle.
B2|C’est ___ (un/une) espèce de fleur très rare.|une||«Espèce» ist immer weiblich, auch vor einem männlichen Nomen.
B2|Le personnel est ___ (inquiet).|inquiet||«Le personnel» ist männlich und Einzahl.
B2|Les gens sont ___ (inquiet).|inquiets||«Les gens» steht in der Mehrzahl, das Adjektiv danach ist männlich.
C1|Ce manque de moyens est ___ (réel).|réel||«Le manque» ist männlich, auch wenn das Wort auf -que endet: ce manque réel.
`,
  },
  {
    id: 'mode',
    title: 'Subjonctif, Indikativ oder Infinitiv?',
    rule: 'Frag dich, was der Hauptsatz ausdrückt. Sicherheit oder Meinung (je pense que, il est clair que, il paraît que): Indikativ. Wille, Gefühl, Bewertung, Zweifel (je souhaite que, il est dommage que, il est possible que): Subjonctif. Gleiches Subjekt in beiden Teilen: Infinitiv (je souhaite partir). Ist die Handlung schon vorbei, nimmst du den subjonctif passé: je regrette qu’il soit parti. Vorsicht: «il est probable que» steht mit dem Indikativ, «il est possible que» mit dem Subjonctif.',
    examples: ['Il est possible qu’elle vienne.', 'Il est probable qu’elle viendra.', 'Je suis heureux de vous voir.'],
    lines: `
B1|Il est dommage que tu ne ___ (être) pas là ce soir.|sois||Bewertung + que: Subjonctif, que tu sois.
B1|Je suis sûr qu’elle ___ (avoir, présent) raison.|a||Sicherheit: Indikativ, elle a raison.
B1|Il vaut mieux que nous ___ maintenant.|partions|partons;partions;partirons;partir|«Il vaut mieux que» + Subjonctif: que nous partions.
B2|Il est possible qu’il ___ demain.|pleuve|pleut;pleuve;pleuvra;pleuvrait|«Il est possible que» verlangt den Subjonctif, «il est probable que» den Indikativ.
B2|Il est probable que le conseil ___ ce projet.|refusera|refuse de;refusera;refuser;refusant|«Il est probable que» steht mit dem Indikativ, hier Futur.
B2|Je doute que cette réforme ___ (pouvoir) réussir.|puisse||«Douter que» + Subjonctif: qu’elle puisse.
B2|Il paraît que le magasin ___ (fermer, futur) en juin.|fermera;va fermer||«Il paraît que» gibt eine Information weiter: Indikativ.
B2|Je suis triste qu’elle ___ (partir, hier) sans dire au revoir.|soit partie||Gefühl + que, und die Handlung ist vorbei: subjonctif passé, hier mit être.
B2|Elle est ravie ___ votre invitation.|d’avoir reçu|qu’elle ait reçu;d’avoir reçu;d’elle reçoit;avoir reçu|Gleiches Subjekt: de + Infinitiv, hier in der Vergangenheit: d’avoir reçu.
B2|C’est le meilleur conseil qu’on m’___ jamais donné.|ait|est;ait;soit;aie|Nach einem Superlativ steht meist der Subjonctif: qu’on m’ait donné.
B2|Trouvez-vous normal que les loyers ___ (être) si élevés ?|soient||«Trouver normal que» ist eine Bewertung: Subjonctif.
B2|Le fait est que personne n’___ (être, présent) au courant.|est||«Le fait est que» stellt eine Tatsache fest: Indikativ.
B2|Je cherche quelqu’un qui ___ garder mon chien en août.|puisse|puisse;pouvait;ait pu;pouvoir|Man weiss nicht, ob es so jemanden gibt: Subjonctif im Relativsatz.
B2|Attendez ici jusqu’à ce qu’on vous ___ (appeler).|appelle;ait appelé;ait appelés;ait appelée;ait appelées||«Jusqu’à ce que» + Subjonctif: qu’on vous appelle.
B2|À moins que vous ne ___ une meilleure idée, on garde ce plan.|ayez|avez;ayez;aurez;auriez|«À moins que» + Subjonctif. Das «ne» verneint nichts.
B2|Réfléchis bien avant ___ répondre.|de|que;de;à;pour|Gleiches Subjekt: avant de + Infinitiv, statt «avant que».
C1|Que cela vous ___ (plaire) ou non, il faut décider aujourd’hui.|plaise||«Que … ou non» + Subjonctif: que cela vous plaise.
C1|Non pas que je ___ (être) contre, mais le moment est mal choisi.|sois||«Non pas que» (nicht dass) + Subjonctif.
`,
  },
  {
    id: 'indef',
    title: 'Tout, chaque, certains, aucun',
    rule: '«Tout» gleicht sich an: tout le temps, toute la ville, tous les jours, toutes les idées. «Chaque» steht vor einem Nomen in der Einzahl, «chacun» steht allein. «Quelques» = einige, «plusieurs» = mehrere (immer gleich, ohne de), «certains» = gewisse. «D’autres» = andere, «les autres» = die anderen. Als Adverb heisst «tout» «ganz»: tout petit, tout entier, aber toute petite.',
    examples: ['Chacun a donné son avis.', 'Tous les élèves sont venus.', 'Certains sont pour, d’autres sont contre.'],
    lines: `
B1|___ les matins, je bois un thé.|tous|tout;tous;toutes;chaque|Männlich, Mehrzahl: tous les matins.
B1|Elle a travaillé toute ___ journée.|la||Tout + Artikel + Nomen: toute la journée.
B1|___ élève reçoit une tablette. (jeder, sechs Buchstaben)|chaque||«Chaque» + Nomen in der Einzahl.
B2|___ peut donner son avis. (jeder Einzelne, sechs Buchstaben)|chacun||«Chacun» steht allein, «chaque» braucht ein Nomen.
B2|J’ai lu ___ articles sur ce sujet.|plusieurs|plusieurs;plusieurs de;plusieurs des;chaque|«Plusieurs» steht direkt vor dem Nomen, ohne «de».
B2|Certains aiment la ville, ___ préfèrent la campagne. (andere)|d’autres||«Certains … d’autres …»: die einen …, andere …
B2|Il reste ___ places au premier rang. (einige, beginnt mit «q»)|quelques||Vor einem Nomen in der Mehrzahl: quelques mit s.
B2|___ d’entre nous n’était au courant. (keiner, beginnt mit «a»)|aucun;aucune||«Aucun de» als Subjekt steht mit «ne» und Einzahl.
B2|Les invités sont ___ partis avant minuit. (alle)|tous|tout;tous;toute;tout le monde|«Tous» nimmt «les invités» wieder auf. Man spricht hier das s.
B2|Tout le monde ___ (être, présent) d’accord.|est||«Tout le monde» ist Einzahl: tout le monde est.
B2|Elle était ___ contente de nous voir. (ganz)|toute|tout;toute;tous;toutes|«Tout» als Adverb wird vor einem weiblichen Adjektiv mit Konsonant angeglichen: toute contente.
B2|Je n’ai vu cela ___. (nirgends sonst)|nulle part ailleurs||«Nirgends sonst»: nulle part ailleurs.
B2|As-tu trouvé quelque chose ___ ?|d’intéressant|intéressant;d’intéressant;d’intéressante;de l’intéressant|Nach «quelque chose» und «rien» steht «de» + Adjektiv: quelque chose d’intéressant.
B2|___ a oublié son manteau dans la salle. (jemand)|quelqu’un||«Jemand»: quelqu’un.
B2|Ces deux solutions ont ___ des défauts.|toutes les deux|tous les deux;toutes les deux;toute les deux;les toutes deux|«Solutions» ist weiblich: toutes les deux, beide.
C1|N’importe ___ peut faire cette erreur. (irgendwer, jeder)|qui||«N’importe qui»: egal wer, jeder Beliebige.
`,
  },
  {
    id: 'demo',
    title: 'Celui, le mien, lequel: Wiederholungen vermeiden',
    rule: '«Celui, celle, ceux, celles» ersetzen ein Nomen und brauchen eine Ergänzung: celui-ci, celui de Paul, celui qui parle. «Le mien, la tienne, les nôtres» ersetzen Nomen mit Besitz. «Lequel, laquelle» fragen nach einer Auswahl. «Cela» oder «ça» nimmt eine ganze Idee wieder auf. Bei «ce» oder «il»: C’est + Nomen (c’est un bon film), il est + Adjektiv (il est intéressant).',
    examples: ['Ta voiture est plus rapide que la mienne.', 'Ceux qui le souhaitent peuvent rester.', 'Laquelle de ces deux robes préfères-tu ?'],
    lines: `
B1|Ce sac est à moi, ___ de Julie est rouge.|celui|ce;celui;celle;le|«Celui de» ersetzt «le sac de».
B1|___ un film magnifique !|c’est|il est;c’est;elle est;ce est|Vor einem Nomen mit Artikel steht «c’est», nicht «il est».
B2|Mes chaussures sont usées, mais ___ sont neuves. (deine)|les tiennes||Weiblich, Mehrzahl, «deine»: les tiennes.
B2|___ qui arrivent en retard restent debout. (diejenigen)|ceux;celles||«Ceux qui»: diejenigen, die. Weiblich: celles qui.
B2|De ces deux trains, ___ est le plus rapide ?|lequel|quel;lequel;laquelle;qui|Auswahl ohne Nomen danach: lequel. «Quel» braucht ein Nomen oder «être».
B2|Les problèmes de la ville ne sont pas ___ du village.|ceux|ceux;celui;celles;les|«Problèmes» ist männlich, Mehrzahl: ceux du village.
B2|Notre maison est petite ; ___ est immense. (eure)|la vôtre||«Die eure»: la vôtre, mit accent circonflexe. «Votre maison» hat keinen.
B2|Il veut démissionner, mais ___ ne m’étonne pas. (das)|cela;ça;ceci||«Cela» (geschrieben) oder «ça» (gesprochen) nimmt die ganze Aussage auf.
B2|Cette situation est différente de ___ que nous avons connue.|celle||«Situation» ist weiblich: celle que.
B2|Quelle photo préfères-tu ? ___-ci ou l’autre ?|celle|celui;cette;celle;ceux|«Photo» ist weiblich: celle-ci. Das Gegenstück heisst celle-là.
B2|Mon vélo est en panne. Tu me prêtes ___ ? (deins)|le tien||Männlich, Einzahl, «deins»: le tien.
B2|Leurs résultats sont meilleurs que ___. (unsere)|les nôtres||Mehrzahl, «unsere»: les nôtres.
B2|Marie et Léa sont venues ; ___ est restée jusqu’à minuit. (Léa, die Letztgenannte)|celle-ci;cette dernière||«Celle-ci» meint die zuletzt genannte Person.
B2|Vous connaissez Paul ? ___ un excellent cuisinier.|c’est|il est;c’est;lui est;celui est|Auch bei Personen: c’est + Artikel + Nomen.
B2|Il ne faut pas confondre les faits avec ___ que l’on en dit.|ce||«Ce que» ohne Nomen davor: das, was.
C1|Parmi ces propositions, il y en a deux ___ je tiens beaucoup.|auxquelles|que;auxquelles;dont;auxquels|«Tenir à», Bezug auf «propositions»: auxquelles.
`,
  },
  {
    id: 'adv',
    title: 'Adjektiv oder Adverb?',
    rule: 'Das Adjektiv gehört zum Nomen und gleicht sich an, das Adverb gehört zum Verb und bleibt gleich: une réponse rapide, elle répond rapidement. Bildung: weibliche Form + -ment (lente, lentement). Endet das Adjektiv auf einen Vokal: vrai, vraiment. Aus -ant wird -amment, aus -ent wird -emment (beides klingt wie «amment»): constamment, évidemment. Unregelmässig: bon und bien, mauvais und mal, meilleur und mieux, gentil und gentiment.',
    examples: ['Elle conduit prudemment.', 'C’est un conducteur prudent.', 'Il parle bien, mais sa sœur parle mieux.'],
    lines: `
B1|Parle plus ___ (lent), s’il te plaît.|lentement||Das Wort gehört zum Verb «parler»: Adverb, lente + -ment.
B1|C’était un ___ gâteau !|bon|bien;bon;mieux;bonnement|Zum Nomen «gâteau» gehört das Adjektiv: bon.
B1|Elle chante très ___.|bien|bon;bonne;bien;meilleur|Zum Verb gehört das Adverb: bien.
B1|J’ai ___ dormi cette nuit. (schlecht)|mal||Adverb zu «mauvais»: mal. Es steht zwischen Hilfsverb und Partizip.
B2|Il se plaint ___ (constant) du bruit.|constamment||-ant wird zu -amment: constamment.
B2|Il faut conduire ___ (prudent) sur la neige.|prudemment||-ent wird zu -emment, gesprochen wie «amment»: prudemment.
B2|___ (évident), tout le monde peut se tromper.|évidemment||-ent wird zu -emment: évidemment, mit zwei m.
B2|Les prix ont ___ augmenté. (énorme)|énormément||Unregelmässig mit é: énormément. Ebenso précisément und profondément.
B2|Il m’a ___ (gentil) ouvert la porte.|gentiment||Unregelmässig: gentil, gentiment.
B2|Je l’ai ___ (bref) rencontré l’an dernier.|brièvement||Unregelmässig: bref, brièvement.
B2|Nous cherchons encore une ___ solution.|meilleure|mieux;meilleure;meilleur;plus bonne|Zum Nomen «solution» gehört das Adjektiv, hier weiblich: meilleure.
B2|Depuis son opération, il va beaucoup ___.|mieux|meilleur;mieux;bien;mieux que|«Aller bien» wird gesteigert zu «aller mieux».
B2|Elle a une voix ___ (doux) et calme.|douce||Zum Nomen «voix» (weiblich) gehört das Adjektiv: douce.
B2|Ces tomates sentent ___.|bon|bon;bonnes;bien;bonnement|Feste Verbindung «sentir bon»: unverändert. Ebenso coûter cher, parler fort.
B2|Ces billets coûtent ___. (cher)|cher||In «coûter cher» ist «cher» ein Adverb und bleibt gleich.
B2|C’est ___ (absolu) nécessaire.|absolument||Endet das Adjektiv auf einen Vokal, hängst du -ment direkt an: absolument.
C1|Les loyers sont ___ (excessif) élevés dans cette région.|excessivement||Weibliche Form excessive + -ment, weil das Wort ein Adjektiv verstärkt.
`,
  },
  {
    id: 'nominal',
    title: 'Vom Verb zum Nomen: Sätze verdichten',
    rule: 'Zeitungen und gute Aufsätze machen aus Verben Nomen: Les prix augmentent wird zu l’augmentation des prix. Häufige Muster: -tion (réduire, la réduction), -ment (changer, le changement), -age (recycler, le recyclage), ohne Endung (refuser, le refus). Aus Adjektiven: -té (sûr, la sûreté; libre, la liberté), -esse (triste, la tristesse), -eur (lent, la lenteur). Das Objekt oder Subjekt folgt mit «de». So kannst du einen Gedanken im nächsten Satz wieder aufnehmen: Cette augmentation inquiète les ménages.',
    examples: ['La fermeture de l’usine a choqué la région.', 'Le remplacement des machines coûte cher.', 'Cette découverte a changé la médecine.'],
    lines: `
B1|Le magasin a ouvert lundi. L’___ (ouvrir) du magasin a attiré du monde.|ouverture||Ouvrir, l’ouverture (weiblich). Ebenso fermer, la fermeture.
B1|Il est arrivé tard. Son ___ (arriver) a surpris tout le monde.|arrivée||Arriver, l’arrivée. Vor Vokal steht «son», auch wenn das Nomen weiblich ist.
B1|Je pars demain. Mon ___ (partir) est prévu à six heures.|départ||Partir, le départ.
B2|La ville a réduit la vitesse. Cette ___ (réduire) de la vitesse est contestée.|réduction||Réduire, la réduction. Ebenso produire, la production.
B2|Le climat change. Ce ___ (changer) inquiète les agriculteurs.|changement||Changer, le changement: -ment ist männlich.
B2|On recycle le verre depuis longtemps. Le ___ (recycler) du verre est efficace.|recyclage||Recycler, le recyclage: -age ist männlich.
B2|Le maire a refusé. Son ___ (refuser) a déçu les habitants.|refus||Refuser, le refus: ohne Endung.
B2|Les ventes baissent. Cette ___ (baisser) dure depuis un an.|baisse||Baisser, la baisse. Das Gegenteil: la hausse.
B2|Il faut protéger les sols. La ___ (protéger) des sols est une priorité.|protection||Protéger, la protection.
B2|Les habitants participent peu. Leur faible ___ (participer) s’explique par l’horaire.|participation||Participer, la participation.
B2|On construit une école. La ___ (construire) durera deux ans.|construction||Construire, la construction.
B2|Les trains sont lents. Cette ___ (lent) agace les voyageurs.|lenteur||Adjektiv lent, Nomen la lenteur. Ebenso long, la longueur.
B2|Il est pauvre, et la ___ (pauvre) isole.|pauvreté||Adjektiv pauvre, Nomen la pauvreté: -té ist weiblich.
B2|Les élèves ont réussi. Leur ___ (réussir) nous réjouit.|réussite;succès||Réussir, la réussite. «Le succès» bedeutet dasselbe.
B2|Elle a choisi de rester. Ce ___ (choisir) m’a étonné.|choix||Choisir, le choix, in Einzahl und Mehrzahl mit x.
B2|Beaucoup de gens craignent de perdre leur emploi. La ___ (perdre) de leur emploi leur fait peur.|perte||Perdre, la perte.
C1|On a supprimé trois lignes de bus. Cette ___ (supprimer) pénalise les aînés.|suppression||Supprimer, la suppression, mit zwei p und zwei s.
C1|Le conseil a décidé d’élargir la route. L’___ (élargir) de la route commencera en avril.|élargissement||Élargir, l’élargissement. Ebenso vieillir, le vieillissement.
`,
  },
  {
    id: 'reform',
    title: 'Dasselbe anders sagen',
    rule: 'In der Prüfung zahlt sich aus, wer einen Gedanken auf mehrere Arten sagen kann. Tausche die Bauweise: bien que + Satz oder malgré + Nomen, parce que + Satz oder à cause de + Nomen, pour que oder pour, aktiv oder passiv, zwei Sätze oder ein Relativsatz. Lies den ersten Satz und ergänze den zweiten so, dass er dasselbe sagt.',
    examples: ['Bien qu’il pleuve, ils jouent. Malgré la pluie, ils jouent.', 'On a fermé la rue. La rue a été fermée.', 'Il est trop tard pour partir. Il est si tard qu’on ne peut plus partir.'],
    lines: `
B1|Il est malade, donc il ne vient pas. Il ne vient pas ___ est malade.|parce qu’il;car il;puisqu’il||Folge wird zu Grund: parce qu’il oder car il.
B1|Un mécanicien répare la voiture. La voiture est réparée ___ un mécanicien.|par||Aktiv wird passiv: être + Partizip + par.
B1|Ce livre est plus cher que l’autre. L’autre livre est ___ cher que celui-ci.|moins||Umgekehrter Vergleich: moins … que.
B2|Malgré sa fatigue, elle continue. Bien qu’elle ___ (être) fatiguée, elle continue.|soit||«Malgré» + Nomen wird zu «bien que» + Subjonctif.
B2|Bien qu’il fasse froid, il sort sans veste. ___ le froid, il sort sans veste.|malgré||«Bien que» + Satz wird zu «malgré» + Nomen.
B2|Le vol est annulé parce qu’il y a une grève. Le vol est annulé ___ d’une grève.|à cause;en raison;du fait;à la suite||«Parce que» + Satz wird zu «à cause de» oder «en raison de» + Nomen.
B2|Travaille, sinon tu échoueras. Si tu ne travailles pas, tu ___.|échoueras;vas échouer||«Sinon» wird zu einem «si»-Satz: si + présent, dann Futur.
B2|Je ne suis pas riche, donc je ne voyage pas. Si j’étais riche, je ___.|voyagerais||Unwirkliche Gegenwart: si + imparfait, dann conditionnel présent.
B2|Il a raté son train et il est arrivé en retard. S’il n’avait pas raté son train, il ne ___ pas arrivé en retard.|serait||Unwirkliche Vergangenheit: conditionnel passé, arriver mit être.
B2|Je t’ai parlé d’un film. Voici le film ___ je t’ai parlé.|dont||«Parler de»: dont verbindet die zwei Sätze.
B2|« Je viendrai demain », a-t-elle dit. Elle a dit qu’elle ___ le lendemain.|viendrait;allait venir||Futur wird in der indirekten Rede zum conditionnel.
B2|Seul Paul a répondu. Personne n’a répondu, ___ Paul.|sauf;excepté;hormis;à part||«Nur Paul» heisst «niemand ausser Paul»: sauf.
B2|On m’a volé mon vélo. Je me suis ___ (faire) voler mon vélo.|fait||«Se faire» + Infinitiv: Mir ist etwas passiert. «Fait» bleibt unverändert.
B2|Il parle si vite qu’on ne le comprend pas. Il parle ___ vite pour qu’on le comprenne.|trop||«Si … que» wird zu «trop … pour que» + Subjonctif.
B2|Elle a mangé, puis elle est sortie. Après ___ mangé, elle est sortie.|avoir||Gleiches Subjekt: après + infinitif passé, avoir mangé.
B2|Il faut que vous signiez ce document. Vous ___ (devoir, présent) signer ce document.|devez||«Il faut que» + Subjonctif wird zu «devoir» + Infinitiv.
B2|Plus personne n’habite ici. Cette maison n’est ___ habitée. (nicht mehr)|plus||«Plus personne» wird zu «ne … plus».
C1|Quand on supprime les cours de sport, on nuit à la santé. ___ les cours de sport nuit à la santé. (Infinitiv)|supprimer||Ein Infinitiv kann Subjekt sein: Supprimer … nuit à …
`,
  },
  {
    id: 'lieu',
    title: 'Präpositionen für Ort und Länder',
    rule: 'Länder: en vor weiblichen Namen und vor Vokal (en Suisse, en Iran), au vor männlichen (au Québec, au Japon), aux vor Mehrzahl (aux États-Unis). Woher: de Suisse, d’Italie, du Japon, des États-Unis. Städte: à Berne. Bei Personen: chez (chez le médecin, chez moi). «Dans la rue», aber «sur la place» und «sur Internet». «À la télé», «à la radio», «dans le journal».',
    examples: ['Elle vit au Portugal et travaille en Espagne.', 'J’ai rendez-vous chez le dentiste.', 'Ils reviennent des Pays-Bas.'],
    lines: `
B1|Il a étudié ___ Belgique.|en||«La Belgique» ist weiblich: en Belgique.
B1|Nous partons ___ Portugal en avril.|au||«Le Portugal» ist männlich: au Portugal.
B1|J’ai rendez-vous ___ le coiffeur à dix heures.|chez|à;chez;au;dans|Zu einer Person geht man mit «chez», nicht mit «à».
B1|Elle a grandi ___ Marseille.|à||Städte stehen mit «à».
B1|Les enfants jouent ___ la rue.|dans|sur;dans;à;en|«Auf der Strasse» heisst «dans la rue». Aber: sur la route, sur la place.
B2|Mon collègue revient ___ États-Unis.|des||Woher, Mehrzahl: de + les wird zu des.
B2|Ces oranges viennent ___ Maroc.|du||Woher, männlich: de + le wird zu du.
B2|J’ai trouvé cette recette ___ Internet.|sur|dans;à;en;sur|«Im Internet» heisst «sur Internet», ohne Artikel.
B2|On en a parlé ___ la télévision.|à||«Im Fernsehen, im Radio»: à la télévision, à la radio.
B2|J’ai lu cette histoire ___ le journal.|dans||«In der Zeitung»: dans le journal, nicht «sur».
B2|Il habite ___ troisième étage. (im)|au||«Im dritten Stock»: au troisième étage.
B2|Elle va au travail ___ vélo.|à|avec;par le;à;sur|«À vélo, à pied, à moto», aber «en train, en voiture, en bus».
B2|La pharmacie se trouve juste ___ de la poste. (gegenüber)|en face||«Gegenüber von»: en face de.
B2|Le chat dort ___ la table et le mur. (zwischen)|entre||Zwischen zwei Dingen: entre. Unter vielen: parmi.
B2|___ les candidats, trois parlent russe. (unter)|parmi||«Unter» im Sinn von «aus einer Gruppe»: parmi.
B2|Nous vivons ___ Suisse, mais mes parents sont restés au Brésil.|en||«La Suisse» ist weiblich: en Suisse.
C1|Le village est situé ___ bord du lac.|au||Feste Wendung: au bord de.
`,
  },
  {
    id: 'causatif',
    title: 'Faire, laisser, se faire: etwas machen lassen',
    rule: '«Faire» + Infinitiv: etwas veranlassen (je fais réparer ma voiture: ich lasse mein Auto reparieren). «Laisser» + Infinitiv: etwas zulassen (je laisse les enfants jouer). «Se faire» + Infinitiv: etwas an sich machen lassen oder etwas erleiden (il se fait couper les cheveux, elle s’est fait voler son sac). Das Pronomen steht vor «faire»: je la fais réparer. «Fait» bleibt vor dem Infinitiv unverändert. Nach «voir, entendre, regarder» folgt ebenfalls der Infinitiv: je l’entends chanter.',
    examples: ['Ce film m’a fait pleurer.', 'Laisse-moi t’expliquer.', 'Elle s’est fait opérer du genou.'],
    lines: `
B1|Ce film m’a ___ rire.|fait|mis;fait;faite;rendu|«Zum Lachen bringen»: faire rire.
B1|___-moi parler ! (lassen, Imperativ, tu)|laisse||Zulassen: laisser + Infinitiv.
B1|J’ai entendu quelqu’un ___ (crier) dans l’escalier.|crier||Nach «entendre quelqu’un» steht der Infinitiv.
B2|Mon ordinateur est cassé, je dois le faire ___.|réparer|réparé;réparer;réparant;répare|Nach «faire» steht der Infinitiv.
B2|Cette nouvelle m’a ___ triste.|rendu|fait;rendu;laissé fait;mis|Vor einem Adjektiv steht «rendre», nicht «faire».
B2|Je vais me ___ couper les cheveux samedi. (veranlassen, nicht zulassen)|faire||«Sich die Haare schneiden lassen»: se faire couper les cheveux.
B2|Elle s’est fait ___ (voler) son sac dans le tram.|voler||«Se faire voler»: Ihr ist die Tasche gestohlen worden.
B2|La veste ? Je ___ fait nettoyer.|l’ai|l’ai;ai la;lui ai;ai|Das Pronomen steht vor «faire», nicht vor dem Infinitiv.
B2|Les rideaux qu’elle a ___ raccourcir sont trop courts.|fait|faits;fait;faites;faire|Vor einem Infinitiv bleibt «fait» immer unverändert.
B2|Ne vous laissez pas ___ (influencer) par la publicité.|influencer||«Se laisser» + Infinitiv: sich beeinflussen lassen.
B2|Le professeur fait ___ (lire) les élèves à voix haute.|lire||Er lässt sie vorlesen: faire + Infinitiv.
B2|Il m’a fait ___ (attendre) une heure.|attendre||«Jemanden warten lassen»: faire attendre quelqu’un.
B2|Nous avons ___ construire une petite terrasse.|fait|fait;faite;laissé fait;été|Andere bauen für uns: faire construire. «Fait» bleibt unverändert.
B2|Je l’ai vue ___ (sortir) de la banque.|sortir||Nach «voir quelqu’un» steht der Infinitiv.
B2|Laisser les lampes allumées ___ monter la facture.|fait|rend;fait;laisse à;met|«Monter» ist ein Verb, also faire: Es bewirkt, dass die Rechnung steigt.
C1|Il s’est ___ remarquer par son humour.|fait||«Se faire remarquer»: auffallen. «Fait» bleibt unverändert.
`,
  },
  {
    id: 'registre',
    title: 'Gesprochen und geschrieben: das Register',
    rule: 'Im formellen Text und in der Debatte zählt das Register. Schreib «ne … pas» immer ganz, «cela» statt «ça», «nous» oder «on» einheitlich, «parce que» oder «car», «très» statt «hyper». Fragen stellst du mit Inversion oder «est-ce que»: Pourriez-vous m’indiquer … ? Bitten werden mit dem conditionnel höflich: je voudrais, il faudrait. Umgangssprache wie «bosser», «un truc», «du coup», «un boulot» gehört nicht in den Brief.',
    examples: ['Familier : C’est quoi, ton boulot ?', 'Courant : Quel est ton travail ?', 'Formel : Quelle est votre profession ?'],
    lines: `
B1|Au téléphone, poliment : Je ___ (vouloir, conditionnel) parler à Mme Morel, s’il vous plaît.|voudrais||Höfliche Bitte: conditionnel, je voudrais.
B1|Familier : « J’en sais rien. » Soigné : « Je n’en sais ___. »|rien||In gepflegter Sprache steht «ne» immer: je n’en sais rien.
B1|Familier : « un bouquin ». Courant : « un ___ ». (Buch)|livre||«Un bouquin» ist umgangssprachlich für «un livre».
B2|Dans une lettre, « ça me dérange » devient « ___ me dérange ».|cela||In der Schriftsprache steht «cela» statt «ça».
B2|Quel mot convient dans une lettre au maire ? Nous cherchons ___ adapté.|un emploi|un boulot;un emploi;un job;un taf|«Boulot», «job» und «taf» sind umgangssprachlich.
B2|Quelle question est la plus polie ? « ___ m’indiquer la gare ? »|pourriez-vous|tu peux;vous pouvez;pourriez-vous;peux-tu|Conditionnel und Inversion: die höflichste Form.
B2|Familier : « Il bosse trop. » Courant : « Il ___ trop. »|travaille||«Bosser» ist umgangssprachlich für «travailler».
B2|Pour conclure une lettre formelle : « Veuillez ___, Madame, mes salutations distinguées. »|agréer|accepter bien;agréer;prendre;recevez|Feste Formel: Veuillez agréer.
B2|___, je vous écris au sujet de votre annonce. (an eine unbekannte Person)|Madame, Monsieur|salut;coucou;Madame, Monsieur;chers amis|«Salut» und «coucou» passen nur unter Bekannten.
B2|Familier : « Y a trop de bruit. » Soigné : « ___ trop de bruit. »|il y a||In geschriebener Sprache fällt «il» nicht weg: il y a.
B2|Dans un article, « plein de gens » devient « ___ personnes ».|de nombreuses|pas mal de;de nombreuses;un tas de;plein|«De nombreuses personnes» passt in jeden formellen Text.
B2|Familier : « C’est vachement utile. » Courant : « C’est ___ utile. »|très;vraiment;extrêmement||«Vachement» ist umgangssprachlich für «très».
B2|En débat : « Je ne suis pas tout à ___ d’accord avec vous. »|fait||«Je ne suis pas tout à fait d’accord»: höflicher Widerspruch.
B2|Le magasin a fermé ; par ___, nous achetons ailleurs. (statt «du coup»)|conséquent||«Du coup» ist gesprochene Sprache, «par conséquent» passt überall.
B2|Familier : « T’es sûr ? » Soigné : « ___-tu sûr ? »|es||Nur gesprochen wird «tu» vor Vokal zu «t’».
C1|Au lieu de « il faut que vous répondiez », on écrit poliment : « Je vous ___ gré de bien vouloir me répondre. » (savoir, conditionnel)|saurais||«Savoir gré à quelqu’un»: dankbar sein. Es heisst je vous saurais gré, nicht «serais».
`,
  },
  {
    id: 'pluriel',
    title: 'Mehrzahl und weibliche Formen',
    group: 'spelling',
    rule: 'Mehrzahl: -s, aber -al wird -aux (journal, journaux; Ausnahmen: festivals, carnavals, bals), -eau und -eu bekommen x (bureaux, lieux, aber pneus, bleus). Sieben Nomen auf -ail haben -aux: travaux, vitraux. Weiblich: -if wird -ive (actif, active), -eux wird -euse, -er wird -ère, -el wird -elle, -en wird -enne, -teur wird meist -trice (acteur, actrice). Eigene Formen: public, publique; grec, grecque; long, longue; doux, douce; nouveau, nouvelle, vor Vokal nouvel.',
    examples: ['Les journaux parlent des travaux.', 'Une politique ambitieuse et créative.', 'Un nouvel ami, une nouvelle amie.'],
    lines: `
B1|Les ___ (journal) en parlent beaucoup.|journaux||-al wird zu -aux: journaux.
B1|Une ville très ___ (actif).|active||-if wird zu -ive: active.
B1|Ce sont mes ___ (nouveau) voisins.|nouveaux||-eau bekommt in der Mehrzahl ein x: nouveaux.
B1|Elle est ___ (sérieux) et ponctuelle.|sérieuse||-eux wird zu -euse: sérieuse.
B1|C’est ma ___ (premier) lettre en français.|première||-er wird zu -ère, mit accent grave: première.
B2|Les ___ (travail) dureront tout l’été.|travaux||Le travail, les travaux.
B2|Deux ___ (festival) ont lieu en août.|festivals||Ausnahme: festivals, nicht «-aux».
B2|L’école ___ (public) est gratuite.|publique||Public, publique: c wird zu qu, damit der Laut bleibt.
B2|J’ai rencontré un ___ (nouveau) élève.|nouvel||Vor Vokal: un nouvel élève. Ebenso un bel arbre, un vieil homme.
B2|La ___ (directeur) nous a reçus.|directrice||-teur wird meistens zu -trice: directrice.
B2|Les problèmes ___ (social) s’aggravent.|sociaux||-al wird zu -aux: sociaux. Weiblich bleibt es sociales.
B2|Il faut une solution ___ (européen).|européenne||-en wird zu -enne: européenne.
B2|C’est une ___ (long) histoire.|longue||Long, longue: Das u hält das g hart.
B2|Les ___ (feu) sont passés au rouge.|feux||-eu bekommt ein x: feux. Ausnahmen: pneus, bleus.
B2|La cuisine ___ (grec) est légère.|grecque||Grec, grecque: mit c und qu.
B2|Ils ont acheté des vêtements ___.|bon marché|bons marchés;bon marché;bonne marchée;bons marché|«Bon marché» ist unveränderlich.
B2|Une idée ___ (créatif) peut tout changer.|créative||-if wird zu -ive: créative.
C1|Les ___ (grand-mère) sont souvent très actives.|grands-mères;grand-mères||Heute meist grands-mères, auch grand-mères ist erlaubt.
C1|Voici deux ___ (hors-d’œuvre) végétariens.|hors-d’œuvre||Unveränderlich, weil «hors» eine Präposition ist.
`,
  },
]
