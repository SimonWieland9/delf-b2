import type { Source } from './grammar'

/** Themen, die beim Abgleich mit den Anforderungen der Prüfung dazugekommen sind. Format wie in `grammar.ts`. Zeilen nur ändern oder anfügen, nie löschen oder umsortieren. */
export const examGrammar: Source[] = [
  {
    id: 'article',
    title: 'Artikel: le, un, du oder gar keiner?',
    rule: 'Der bestimmte Artikel steht auch, wenn etwas allgemein gemeint ist: La patience est rare. Darum heisst es j’aime le café, je déteste le bruit. Für eine unbestimmte Menge steht der Teilungsartikel: du, de la, de l’, des. Nach Verneinung, nach Mengenwörtern und nach Ausdrücken mit «de» bleibt nur «de»: pas de pain, un kilo de pommes, plein de charme. Berufe nach «être» stehen ohne Artikel: elle est médecin.',
    examples: ['J’aime le café, mais je bois du thé.', 'Il n’y a plus de pain.', 'Elle est architecte.'],
    lines: `
B1|J’adore ___ café, mais seulement le matin.|le|le;du;un;de|Nach aimer, adorer, détester und préférer steht der bestimmte Artikel, weil die Sache allgemein gemeint ist.
B1|Il reste ___ café dans la thermos.|du|du;le;de;des|Eine unbestimmte Menge: Teilungsartikel, du café.
B1|Elle a acheté ___ tomates et un melon au marché.|des|des;de;du;la|Mehrere, ohne genaue Zahl: des. Im Deutschen steht hier kein Artikel.
B1|Nous n’avons plus ___ pain, peux-tu en acheter ?|de|de;du;le;des|Nach der Verneinung wird «du» zu «de»: plus de pain.
B2|___ patience est une qualité rare.|la|la;de la;une;de|Eine allgemeine Aussage über die Sache selbst: bestimmter Artikel.
B2|Il faut ___ courage pour parler devant cent personnes.|du|du;le;de;des|Auch Abstraktes hat den Teilungsartikel, wenn man eine gewisse Menge davon meint: du courage.
B2|Elle se lave ___ mains avant de manger.|les|les;ses;des;de|Bei Körperteilen steht der Artikel, wenn schon «se» zeigt, um wen es geht.
B2|On a trouvé ___ bonnes solutions. (gehobener Stil)|de|des;de;du;un|Vor einem Adjektiv in der Mehrzahl wird «des» im gepflegten Stil zu «de».
B2|Mon frère est ___.|médecin|un médecin;médecin;du médecin;en médecin|Berufe stehen nach «être» ohne Artikel. Mit «c’est» braucht es ihn: c’est un médecin.
B2|Nous manquons ___ temps pour tout visiter.|de|de;du;le;des|«Manquer de» steht ohne Artikel, ebenso avoir besoin de und se passer de bei unbestimmter Menge.
B2|Ce quartier est plein ___ charme.|de|de;du;des;le|Nach «plein de» steht kein Artikel.
B2|Je me souviens ___ vacances de mon enfance.|des|des;de;les;aux|Hier sind bestimmte Ferien gemeint: de + les wird zu des.
B2|Le prix ___ essence a encore augmenté.|de l’|de l’;de;d’;du|Das Benzin allgemein: de + l’essence.
B2|Un kilo ___ pommes suffit pour la tarte.|de|de;des;du;les|Nach einer Mengenangabe steht nur «de».
B2|Ce n’est pas ___ argent qui manque, c’est le temps.|l’|l’;d’;de l’;un|Der zweite Teil zeigt es: le temps, also auch l’argent.
B2|Il a répondu avec ___ grande franchise.|une|une;la;de;du|«Avec franchise» steht ohne Artikel. Kommt ein Adjektiv dazu, braucht es «une».
B2|Elle a agi ___ : personne ne l’avait obligée.|par conviction|par conviction;par une conviction;par la conviction;de conviction|Beweggründe mit «par» stehen ohne Artikel: par conviction, par hasard, par peur.
C1|Il a accepté sans ___ hésitation.|la moindre|la moindre;une moindre;de moindre;moindre|«Sans hésitation» heisst «ohne Zögern», «sans la moindre hésitation» verstärkt: ohne das geringste Zögern.
`,
  },
  {
    id: 'adjplace',
    title: 'Adjektive: Stellung und Angleichung',
    rule: 'Die meisten Adjektive stehen nach dem Nomen, immer bei Farbe, Form, Herkunft: une robe rouge, une table ronde, un film suisse. Davor stehen kurze, häufige: beau, bon, grand, gros, jeune, joli, mauvais, nouveau, petit, vieux. Einige ändern je nach Stellung den Sinn: mon ancienne école (ehemalig), une maison ancienne (alt); un pauvre homme (bedauernswert), un homme pauvre (arm). Unveränderlich sind Farben, die von einem Ding kommen (des yeux marron), und zusammengesetzte Farben (une robe bleu clair).',
    examples: ['Une jolie maison blanche.', 'Mon ancien collègue habite un quartier ancien.', 'Des yeux marron, des chemises bleu clair.'],
    lines: `
B1|Elle porte ___.|une veste noire|une noire veste;une veste noire;une veste noir;un veste noire|Farben stehen nach dem Nomen und gleichen sich an.
B1|C’est ___.|un petit village|un petit village;un petite village;une petite village;un petits village|«Petit» steht vor dem Nomen.
B1|Mes grands-parents habitent une ___ ferme. (alt, beginnt mit «v»)|vieille||Weibliche Form von vieux: vieille. Es steht vor dem Nomen.
B1|Ils ont ouvert un restaurant ___. (japanisch)|japonais||Herkunft steht nach dem Nomen und wird als Adjektiv kleingeschrieben.
B2|Il a rendu visite à son ___ professeur : il n’enseigne plus depuis dix ans. (ehemalig)|ancien||Vor dem Nomen heisst «ancien» ehemalig.
B2|Le ___ ! Il a perdu son chien.|pauvre homme|pauvre homme;homme pauvre;homme pauvres;pauvres homme|Vor dem Nomen heisst «pauvre» bedauernswert, danach arm.
B2|Elle a encore les ___ : il faut attendre pour ranger la vaisselle.|mains mouillées|mains mouillées;mouillées mains;mains mouillés;mains mouillée|Partizipien als Adjektive stehen nach dem Nomen: les mains mouillées, weiblich Mehrzahl.
B2|Il a les yeux ___. (braun, beginnt mit «m»)|marron||«Marron» kommt von der Kastanie und bleibt gleich, ebenso orange.
B2|Elle a choisi des rideaux ___. (hellblau)|bleu clair||Zusammengesetzte Farben bleiben unverändert: bleu clair.
B2|Une ___ et une rue animée séparent les deux immeubles.|petite cour|petite cour;cour petite;petit cour;cour petit|«Petite» steht vor dem Nomen, und «cour» ist weiblich.
B2|La directrice et le comptable sont très ___. (occupé)|occupés||Männlich und weiblich zusammen: männliche Mehrzahl.
B2|Nous avons parlé pendant une heure et ___. (halb)|demie||Nach dem Nomen gleicht sich «demi» im Geschlecht an: une heure et demie. Davor nicht: une demi-heure.
B2|Il reste une ___-heure avant le départ. (halb)|demi||Vor dem Nomen bleibt «demi» unverändert und hat einen Bindestrich.
B2|C’est une histoire ___ à croire : personne ne la prend au sérieux.|difficile|difficile;difficilement;difficiles;difficille|«Difficile à + Infinitiv» gehört zum Nomen: Adjektiv in der Einzahl.
B2|Voilà quelqu’un de ___ : on peut compter sur elle.|sérieux|sérieux;sérieuse;sérieusement;sérieuses|Nach quelqu’un de, quelque chose de und rien de steht immer die männliche Einzahl.
C1|Elle est arrivée la semaine ___. (letzte, vor dieser, beginnt mit «d»)|dernière||«La semaine dernière» ist die vergangene Woche, «la dernière semaine» die letzte einer Reihe.
`,
  },
  {
    id: 'accverbe',
    title: 'Subjekt und Verb: Einzahl oder Mehrzahl?',
    rule: 'Das Verb richtet sich nach dem Subjekt, auch wenn dieses weit weg oder hinter dem Verb steht. Einzahl: tout le monde, chacun, personne, on, le monde, la foule. Mehrzahl: la plupart des gens, beaucoup de gens, les gens, plusieurs. Bei «une majorité de», «un groupe de» ist beides möglich. Verschiedene Personen: toi et moi, nous … ; Paul et toi, vous … Nach «qui» gilt die Person davor: moi qui suis, vous qui avez.',
    examples: ['Tout le monde est prêt.', 'La plupart des habitants sont d’accord.', 'Toi et moi avons raison.'],
    lines: `
B1|Les gens ___ (être, présent) pressés le matin.|sont||«Les gens» ist Mehrzahl.
B1|Chacun ___ (avoir, présent) ses habitudes.|a||«Chacun» ist Einzahl.
B1|Ma sœur et moi ___ (partir, présent) demain.|partons||Jemand + ich = wir: nous-Form.
B1|Beaucoup de touristes ___ (visiter, présent) ce château.|visitent||Nach «beaucoup de» entscheidet das Nomen: touristes, Mehrzahl.
B2|La plupart des clients ___ (payer, présent) par carte.|paient;payent||«La plupart des» + Mehrzahl: Verb in der Mehrzahl.
B2|Le prix des billets ___ (augmenter, présent) chaque année.|augmente||Subjekt ist «le prix», nicht «billets».
B2|Les décisions que prend le directeur ___ (être, présent) souvent critiquées.|sont||Subjekt ist «les décisions». «Que prend le directeur» ist nur eingeschoben.
B2|Dans cette rue ___ (vivre, présent) trois familles portugaises.|vivent||Das Subjekt steht hinter dem Verb: trois familles.
B2|Ni l’un ni l’autre de ces arguments ne me ___. (überzeugen, présent, Einzahl oder Mehrzahl)|convainc;convainquent||Nach «ni l’un ni l’autre» sind Einzahl und Mehrzahl richtig.
B2|C’est toi qui ___ (devoir, présent) décider.|dois||«Qui» steht für «toi», also die Form mit tu: dois.
B2|Paul et toi ___ (pouvoir, présent) commencer.|pouvez||Jemand + du = ihr: vous-Form.
B2|Personne ne ___ (savoir, présent) la réponse.|sait||«Personne» ist Einzahl.
B2|Plus d’un habitant ___ (se plaindre, présent) du bruit.|se plaint||«Plus d’un» steht trotz seiner Bedeutung mit der Einzahl.
B2|Trois heures ___ (suffire, présent) pour visiter le musée.|suffisent||Eine Zahlenangabe in der Mehrzahl hat das Verb in der Mehrzahl.
B2|Il ___ (manquer, présent) deux chaises.|manque||Bei unpersönlichem «il» bleibt das Verb in der Einzahl, egal was folgt.
C1|Moins de deux mois nous ___ (séparer, présent) de l’examen.|séparent||«Moins de deux» steht mit der Mehrzahl.
`,
  },
  {
    id: 'adjverb',
    title: 'Fatigant oder fatiguant? Adjektiv und Partizip auf -ant',
    rule: 'Das participe présent ist ein Verb: Es hat eine Ergänzung und bleibt unverändert (une histoire passionnant les enfants). Das Adjektiv auf -ant beschreibt das Nomen und gleicht sich an (des histoires passionnantes). Manchmal schreibt man die beiden verschieden: fatiguant und fatigant, provoquant und provocant, convainquant und convaincant, communiquant und communicant, négligeant und négligent, différant und différent, précédant und précédent, excellant und excellent.',
    examples: ['Un travail fatigant.', 'Le bruit fatiguant tout le monde, on a fermé la fenêtre.', 'Des arguments convaincants.'],
    lines: `
B2|C’est un voyage long et ___.|fatigant|fatigant;fatiguant;fatigants;fatiguer|Es beschreibt das Nomen: Adjektiv, ohne u.
B2|Le bruit ___ les voisins, la fête s’est arrêtée tôt.|fatiguant|fatigant;fatiguant;fatigué;fatigante|Hier folgt ein Objekt (les voisins): Verbform mit u.
B2|Elle a présenté des arguments très ___.|convaincants|convaincants;convainquant;convainquants;convaincant|Adjektiv mit c, männlich Mehrzahl.
B2|Ses arguments ___ peu à peu le jury, elle a pris de l’assurance.|convainquant|convaincants;convainquant;convaincant;convaincus|Mit Objekt (le jury): Verbform, unveränderlich, mit qu.
B2|Nous avons des opinions ___ sur ce sujet.|différentes|différentes;différant;différents;différente|Adjektiv mit -ent, weiblich Mehrzahl.
B2|Leurs avis ___ sur ce point, ils ont voté.|différant|différents;différant;différentes;différent|Verb «différer», Grund: Weil ihre Ansichten auseinandergingen.
B2|Le mois ___, les ventes avaient baissé. (vorhergehend)|précédent||Als Adjektiv mit e: le mois précédent.
B2|La semaine ___ l’examen, elle a surtout dormi.|précédant|précédente;précédent;précédant;précédentes|Mit Objekt (l’examen): Verbform auf -ant, unveränderlich.
B2|On cherche une personne ___ bien l’italien.|parlant|parlante;parlant;parlée;parler|Mit Ergänzung: participe présent, unveränderlich. Es ersetzt «qui parle».
B2|Ce sont des plantes ___ dans des régions sèches.|vivant|vivantes;vivant;vivants;vécues|Es ersetzt «qui vivent» und hat eine Ortsangabe: unveränderlich.
B2|Je préfère les langues ___ au latin. (lebend)|vivantes||Adjektiv: Es gleicht sich an «langues» an.
B2|C’est une nouvelle très ___. (überraschend, von «surprendre»)|surprenante||Adjektiv, weiblich Einzahl: surprenante.
B2|Son ton ___ a choqué toute la salle.|provocant|provocant;provoquant;provoqué;provocante|Adjektiv mit c: provocant. Die Verbform hat qu.
B2|Un incendie ___ la fermeture du tunnel, il faut faire un détour.|provoquant|provocant;provoquant;provoqué;provoquante|Mit Objekt (la fermeture): Verbform mit qu.
C1|___ ses devoirs depuis des mois, il a raté son année.|négligeant|négligent;négligeant;négligé;négligente|Verb «négliger» mit Objekt: négligeant, mit ge. Das Adjektiv heisst négligent.
C1|Les personnes ___ dans la salle sont priées de baisser la voix.|se trouvant|se trouvant;se trouvantes;trouvantes;se trouvants|Das participe présent bleibt immer unverändert.
`,
  },
  {
    id: 'infpasse',
    title: 'Infinitiv und Infinitif passé',
    rule: 'Der Infinitiv steht nach Präpositionen (sans attendre, pour réussir, avant de partir) und als Subjekt (voyager coûte cher). Liegt die Handlung vor der anderen, nimmst du den infinitif passé: avoir oder être + Partizip. Nach «après» steht er immer: après avoir mangé, après être rentrée. Ebenso nach merci de, regretter de, s’excuser de, wenn es schon geschehen ist: merci d’être venus. Das Partizip richtet sich nach den bekannten Regeln. Verneinung davor: ne pas avoir répondu.',
    examples: ['Après avoir lu l’article, elle a changé d’avis.', 'Je regrette de ne pas être venue.', 'Protéger la nature est l’affaire de tous.'],
    lines: `
B1|Il est sorti sans ___ (fermer) la fenêtre.|fermer;avoir fermé||Nach «sans» steht der Infinitiv.
B1|Lis bien la question avant de ___ (répondre).|répondre||«Avant de» + Infinitiv, weil das Subjekt gleich ist.
B1|___ (faire) du sport régulièrement réduit le stress.|faire||Der Infinitiv kann Subjekt sein. Das Verb danach steht in der Einzahl.
B2|Après ___ (lire) l’article, elle a écrit à la rédaction.|avoir lu||Nach «après» steht der infinitif passé: avoir lu.
B2|Après ___ (rentrer), Paul a préparé le repas.|être rentré||«Rentrer» steht mit être: après être rentré.
B2|Après s’être ___ (reposer), elles ont repris la route.|reposées||Bei reflexiven Verben: après s’être reposées, angeglichen an «elles».
B2|Merci de m’___ hier, j’étais perdue sans toi.|avoir aidée|aider;avoir aidée;être aidée;aidé|Die Hilfe ist vorbei: infinitif passé. «M’» (weiblich) steht als direktes Objekt davor: aidée.
B2|Je suis désolé de ne pas ___ plus tôt : j’étais malade.|avoir répondu|répondre;avoir répondu;être répondu;répondu|Schon geschehen (oder eben nicht): de ne pas avoir répondu.
B2|Il s’excuse ___ en retard hier.|d’être arrivé|d’arriver;d’être arrivé;d’avoir arrivé;qu’il arrive|Das Zuspätkommen liegt vor der Entschuldigung: d’être arrivé.
B2|Elle est partie sans ___ au revoir.|dire|dire;disant;dit;de dire|«Sans» + Infinitiv, anders als «en» + Partizip auf -ant.
B2|Il a commencé par ___ (remercier) les bénévoles.|remercier||Auch nach «commencer par» und «finir par» steht der Infinitiv.
B2|___ autant travaillé pour rien, c’est rageant !|avoir|avoir;être;ayant;eu|Infinitif passé als Subjekt: avoir travaillé.
B2|Prière de ne pas ___ (toucher) les œuvres.|toucher||Auf Schildern: prière de + Infinitiv. «Ne pas» steht davor.
B2|Que ___ (faire) dans une telle situation ? (ohne Subjekt)|faire||Fragen ohne Subjekt stehen im Infinitiv: Que faire ? Comment réagir ?
C1|Il a été condamné pour ___ de fausses informations.|avoir diffusé|diffuser;avoir diffusé;être diffusé;diffusant|«Pour» + infinitif passé nennt den Grund einer Strafe oder eines Lobs.
C1|Elle affirme ne jamais ___ (rencontrer) cet homme.|avoir rencontré||Nach affirmer, croire, penser mit gleichem Subjekt: Infinitiv, hier in der Vergangenheit.
`,
  },
  {
    id: 'imperson',
    title: 'Unpersönliche Ausdrücke: il faut, il s’agit, il suffit',
    rule: '«Il» steht hier für niemanden. Mit «de» + Infinitiv bleibt die Aussage allgemein: il est important de dormir. Mit «que» nennst du die Person, bei Wertung und Notwendigkeit im Subjonctif: il est important que tu dormes. Feste Ausdrücke: il s’agit de (es geht um), il suffit de (es genügt), il vaut mieux (besser), il reste, il manque, il existe, il se peut que + Subjonctif, il est question de. Das Verb steht immer in der Einzahl.',
    examples: ['Il s’agit d’un problème récent.', 'Il suffit de demander.', 'Il se peut qu’il pleuve.'],
    lines: `
B1|Il est important ___ bien dormir.|de|de;que;à;pour|Unpersönlich + Adjektiv + de + Infinitiv.
B1|Il ___ (exister, présent) plusieurs solutions.|existe||Mit unpersönlichem «il» bleibt das Verb in der Einzahl.
B2|Dans ce texte, il ___ d’un village sans voitures. (es geht um)|s’agit||«Il s’agit de» hat immer «il» als Subjekt, nie «le texte s’agit».
B2|Il ___ de regarder autour de soi pour s’en rendre compte. (es genügt)|suffit||«Il suffit de» + Infinitiv: man braucht nur zu …
B2|Il est essentiel que chacun ___ (avoir) accès aux soins.|ait||Wertung + que: Subjonctif, qu’il ait.
B2|Il se peut que le train ___ (être) en retard.|soit||«Il se peut que» (es kann sein) steht mit dem Subjonctif.
B2|Il ___ mieux prévenir que guérir. (besser sein, présent)|vaut||Fester Ausdruck: il vaut mieux + Infinitiv ohne «de».
B2|Il est inutile ___ : tout est déjà décidé.|d’insister|insister;d’insister;à insister;qu’insister|Il est + Adjektiv + de + Infinitiv.
B2|Il ___ encore trois places dans le bus de midi. (übrig sein, présent)|reste||«Il reste» steht in der Einzahl, auch vor einer Mehrzahl.
B2|Il est question ___ la piscine. (im Gespräch sein)|de fermer|fermer;de fermer;à fermer;que fermer|«Il est question de» + Infinitiv: Man redet davon, es zu tun.
B2|Il est rare qu’elle ___ (se plaindre).|se plaigne||«Il est rare que» wertet: Subjonctif.
B2|Il est évident que la situation ___ (devenir, présent) grave.|devient||«Il est évident que» drückt Sicherheit aus: Indikativ.
B2|Il ___ impossible de tout prévoir. (sein, présent)|est||«Il est impossible de» + Infinitiv.
B2|Il me ___ que vous exagérez. (scheinen, présent)|semble||«Il me semble que» ist eine höfliche Meinung und steht mit dem Indikativ.
B2|Il suffirait que le conseil ___ (prendre) une décision.|prenne||«Il suffit que» + Subjonctif: qu’il prenne.
B2|Il ___ de soi que nous participerons aux frais. (selbstverständlich sein, présent)|va||«Il va de soi que» + Indikativ: Es versteht sich von selbst.
C1|Il ___ à l’État de financer cette réforme. (Aufgabe sein von, présent, beginnt mit «a»)|appartient||«Il appartient à … de …» heisst: Es ist seine Aufgabe. Gehobener Stil.
C1|Encore faut-il que les moyens ___ (suivre).|suivent||«Encore faut-il que» (nur müsste auch …) + Subjonctif. Zeigt in Texten oft einen Vorbehalt.
`,
  },
  {
    id: 'simult',
    title: 'Vorher, gleichzeitig, nachher',
    rule: 'Vorher: avant de + Infinitiv, avant que + Subjonctif, en attendant que + Subjonctif, jusqu’à ce que + Subjonctif. Gleichzeitig: pendant que, tandis que, alors que, au moment où, tant que, à mesure que, chaque fois que + Indikativ. Nachher: après + infinitif passé, après que, une fois que, dès que, depuis que + Indikativ. Merkhilfe: Was noch nicht geschehen ist, steht im Subjonctif.',
    examples: ['Pendant qu’elle travaille, il cuisine.', 'Restez jusqu’à ce qu’il revienne.', 'Une fois qu’il aura fini, nous sortirons.'],
    lines: `
B1|___ je dormais, quelqu’un a sonné. (während, zwei Wörter)|pendant que||«Pendant que» + Satz, «pendant» + Nomen.
B1|___ le film, il a mangé tout le pop-corn. (während, beginnt mit «p»)|pendant||Vor einem Nomen: pendant, ohne «que».
B1|Au moment ___ je partais, il s’est mis à pleuvoir.|où|où;que;quand;dont|«Au moment où», ebenso le jour où. Nicht «quand».
B2|En attendant que le bus ___ (venir), elle lit.|vienne||«En attendant que» blickt voraus: Subjonctif.
B2|Reste ici jusqu’à ce que je ___ (revenir).|revienne||«Jusqu’à ce que» + Subjonctif: que je revienne.
B2|___ elle habite à la montagne, elle dort mieux. (seit, zwei Wörter)|depuis que||«Depuis que» + Satz im Indikativ.
B2|Chaque fois ___ il vient, il apporte des fleurs.|qu’|qu’;où;quand;dont|«Chaque fois que», vor Vokal qu’.
B2|___ que tu mets la table, je prépare la salade. (während, beginnt mit «t»)|tandis||«Tandis que» zeigt Gleichzeitigkeit, manchmal auch einen Gegensatz. «Tant que» heisst «solange».
B2|Une fois qu’il ___ son travail, il nous rejoindra.|aura fini|finisse;aura fini;ait fini;finissait|Abgeschlossen in der Zukunft: futur antérieur.
B2|Au fur et à mesure que la nuit ___ (tomber, imparfait), le froid devenait plus vif.|tombait||«Au fur et à mesure que» steht mit dem Indikativ: Beides entwickelt sich parallel.
B2|Finissons avant ___ parte.|qu’il ne|de;qu’il ne;que ne;qu’on|Zwei verschiedene Subjekte: avant que + Subjonctif, oft mit einem «ne» ohne Verneinung.
B2|Elle a téléphoné ___ de prendre sa décision.|avant|avant;avant que;après;pendant|Gleiches Subjekt: avant de + Infinitiv.
B2|À ___ arrivé, il a ouvert son ordinateur. (kaum)|peine||«À peine + Partizip»: kaum war er da.
B2|Elle écoute la radio ___ conduisant.|en|en;pendant;tout;à|Gleiches Subjekt, gleichzeitig: Gérondif, en conduisant.
B2|Il a vécu à Lyon ___ sa retraite, puis il est parti à la mer. (bis zu)|jusqu’à||«Jusqu’à» + Nomen, «jusqu’à ce que» + Satz.
C1|À partir du moment où l’on ___ (connaître, présent) les risques, il faut agir.|connaît||«À partir du moment où» heisst «sobald» oder «wenn schon»: Indikativ.
`,
  },
  {
    id: 'periph',
    title: 'Gerade, gleich, beinahe: Verbgruppen für den Moment',
    rule: 'Venir de + Infinitiv: gerade eben getan. Être en train de: gerade dabei. Aller, être sur le point de: gleich. Faillir: beinahe. In der Vergangenheit stehen venir, aller, être im imparfait: il venait de partir, elle allait sortir. Weitere: se mettre à (anfangen), cesser de (aufhören), finir par (schliesslich doch), continuer à. Sieht man von damals aus in die Zukunft, steht das conditionnel: il savait qu’elle viendrait.',
    examples: ['Je viens de manger.', 'Elle était sur le point de partir.', 'Il a failli tomber.'],
    lines: `
B1|Je ne veux pas de café, je ___ d’en boire un. (gerade eben, présent)|viens||Venir de + Infinitiv: gerade getan.
B1|Chut ! Elle est en ___ de téléphoner.|train||«Être en train de»: gerade dabei sein.
B1|Regarde ces nuages : il ___ pleuvoir. (gleich, présent)|va||Aller + Infinitiv: nahe Zukunft mit sichtbaren Anzeichen.
B2|Quand je suis arrivée, il ___ de partir : je l’ai manqué d’une minute. (gerade eben)|venait||In der Vergangenheit steht «venir de» im imparfait.
B2|Elle ___ sortir quand le téléphone a sonné. (wollte gerade)|allait|allait;est allée;irait;ira|Absicht im Moment von damals: imparfait von aller.
B2|Nous étions sur le ___ de signer quand il a changé d’avis.|point||«Être sur le point de»: unmittelbar davor.
B2|J’ai ___ rater mon train : il partait déjà ! (beinahe)|failli||«Faillir» + Infinitiv: beinahe, aber doch nicht.
B2|En voyant la photo, il s’est mis ___ rire.|à|à;de;pour;en|«Se mettre à» + Infinitiv: plötzlich anfangen.
B2|Le bébé a enfin cessé ___ pleurer.|de|de;à;par;pour|«Cesser de» + Infinitiv: aufhören.
B2|Après trois refus, elle a fini ___ obtenir une réponse.|par|par;de;à;pour|«Finir par»: am Ende doch. «Finir de»: fertig machen.
B2|En 2010, personne ne pensait que la ville ___ autant dix ans plus tard.|changerait|changera;changerait;change;aura changé|Zukunft aus Sicht der Vergangenheit: conditionnel présent.
B2|Malgré la pluie, ils ont continué ___ marcher. (beide Präpositionen sind möglich)|à;de||«Continuer à» und «continuer de» sind beide richtig.
B2|La situation est en ___ d’amélioration. (im Begriff, vier Buchstaben)|voie||«En voie de» + Nomen: Es ist auf dem Weg dazu.
B2|Tu ne m’as pas dérangée, je ne faisais ___ lire.|que|que;pas;rien;plus|«Ne faire que» + Infinitiv: nur, nichts anderes als.
C1|Il ne cesse ___ répéter la même chose.|de|de;à;pas;que|«Ne cesser de»: ständig tun. Nach «cesser» darf «pas» fehlen.
C1|Elle est loin ___ imaginer ce qui l’attend.|d’||«Être loin de» + Infinitiv: überhaupt nicht.
`,
  },
  {
    id: 'psimple',
    title: 'Passé simple: beim Lesen erkennen',
    rule: 'Das passé simple steht in Romanen, Porträts und manchen Zeitungsartikeln. Du musst es erkennen, nicht selbst verwenden. Es bedeutet dasselbe wie das passé composé. Fast immer triffst du die dritte Person: -a, -èrent bei Verben auf -er (elle parla, ils parlèrent), -it, -irent (il finit, ils prirent) und -ut, -urent (il voulut, ils eurent). Besonders häufig: il fut (être), il eut (avoir), il fit (faire), il vint (venir), il vit (voir), il dit (dire), il mit (mettre), il naquit (naître), il mourut (mourir).',
    examples: ['Elle naquit à Dakar en 1920.', 'Ils prirent la route à l’aube.', 'Il fut le premier à protester.'],
    lines: `
B2|« Elle entra sans frapper. » Au passé composé : elle ___ sans frapper.|est entrée||«Entra» ist passé simple von entrer, im Gesprochenen: elle est entrée.
B2|« Il fut très surpris. » Au passé composé : il ___ très surpris.|a été||«Fut» gehört zu être.
B2|« Ils eurent trois enfants. » Au passé composé : ils ___ trois enfants.|ont eu||«Eurent» gehört zu avoir.
B2|« Elle fit un signe. » L’infinitif de « fit » est ___.|faire|finir;faire;fuir;falloir|«Fit» gehört zu faire, nicht zu finir (il finit).
B2|« Il vint seul. » L’infinitif de « vint » est ___.|venir|voir;vivre;venir;vaincre|«Vint» gehört zu venir. Von voir heisst es «vit».
B2|« Elle vit une lumière au loin et s’arrêta. » Ici, « vit » vient du verbe ___.|voir|vivre;voir;venir;vider|Neben «s’arrêta» ist «vit» passé simple von voir. Im Präsens gehört «vit» zu vivre.
B2|« Ils prirent la fuite. » Au passé composé : ils ___ la fuite.|ont pris||«Prirent» gehört zu prendre.
B2|« Le poète mourut en exil. » Au passé composé : le poète ___ en exil.|est mort||«Mourut» gehört zu mourir, das mit être steht.
B2|« Elle naquit au Maroc. » Elle est ___ au Maroc.|née||«Naquit» gehört zu naître: elle est née.
B2|« Il sut aussitôt la vérité. » L’infinitif de « sut » est ___.|savoir|suivre;savoir;suer;être|«Sut» gehört zu savoir, hier: Er erfuhr sie.
B2|« Ils durent partir. » Autrement dit, ils ont ___ partir.|dû||«Durent» gehört zu devoir. Das Partizip hat einen Zirkumflex: dû.
B2|« Personne ne répondit. » Au passé composé : personne n’___.|a répondu||«Répondit» gehört zu répondre.
B2|« Elles se turent. » L’infinitif est se ___.|taire|tuer;taire;tenir;tourner|«Se turent» gehört zu se taire (schweigen), nicht zu tuer.
B2|« Il but son café et sortit. » L’infinitif de « but » est ___.|boire|buter;boire;battre;bouger|«But» gehört zu boire.
B2|« Elle ___ la porte, sortit et disparut. » (Une seule forme va dans ce récit.)|ouvrit|ouvrit;ouvre;ouvrait;ouvrira|Eine Kette von Handlungen im selben Stil: Alle stehen im passé simple.
C1|« Lorsqu’il eut terminé, il se leva. » Autrement dit : quand il ___ terminé, il s’est levé.|a eu|a eu;avait;aurait;est|Passé antérieur: eut + Partizip. Im Alltag sagt man «après avoir terminé».
`,
  },
  {
    id: 'question',
    title: 'Fragen stellen, direkt und indirekt',
    rule: 'Drei Arten: Stimme heben (Tu viens ?), est-ce que (Est-ce que tu viens ?), Inversion (Viens-tu ?) für Brief und Debatte. Steht ein Nomen als Subjekt, wiederholt man es mit einem Pronomen: Les élèves sont-ils d’accord ? Zwischen zwei Vokalen kommt ein t: A-t-il raison ? «Qui est-ce qui» fragt nach dem Subjekt, «qui est-ce que» nach dem Objekt. In der indirekten Frage gibt es weder Inversion noch «est-ce que»: Je me demande s’il vient, ce qu’il fait, où il habite.',
    examples: ['Faut-il interdire les voitures ?', 'Cette mesure est-elle efficace ?', 'Je me demande si cette mesure est efficace.'],
    lines: `
B1|___ est-ce que tu habites ? – À Fribourg.|où|où;quand;qui;comment|Nach einem Ort fragt «où», mit Akzent.
B1|___ temps fait-il chez vous ?|quel||«Quel» vor männlichem Nomen in der Einzahl.
B1|___ langues parlez-vous ?|quelles||«Langues» ist weiblich Mehrzahl: quelles.
B1|___-vous un moment ? (avoir, présent)|avez||Inversion: avez-vous, mit Bindestrich.
B2|Pourquoi le maire a-___-il refusé ?|t||Zwischen zwei Vokalen steht ein t: a-t-il.
B2|Ces règles sont-___ vraiment nécessaires ?|elles||Das Nomen wird mit einem Pronomen wiederholt: règles, elles.
B2|Qu’est-ce ___ vous dérange dans ce projet ?|qui|qui;que;dont;quoi|Frage nach dem Subjekt, einer Sache: qu’est-ce qui.
B2|Qu’est-ce ___ vous proposez ?|que|qui;que;dont;quoi|Frage nach dem Objekt: qu’est-ce que. «Vous» ist schon das Subjekt.
B2|De ___ parlez-vous ? – De la nouvelle loi.|quoi|quoi;que;qui;dont|Nach einer Präposition steht bei Sachen «quoi».
B2|Je me demande ___ cette solution est réaliste.|si|si;que;est-ce que;quand même|Indirekte Ja-Nein-Frage: si.
B2|Dites-moi ___ vous pensez de cette idée. (was)|ce que||«Qu’est-ce que» wird in der indirekten Frage zu «ce que».
B2|Pourriez-vous m’expliquer ___ ?|comment cela fonctionne|comment cela fonctionne;comment fonctionne-t-il cela;comment est-ce que cela fonctionne;comment ça fonctionne-t-il|In der indirekten Frage gibt es keine Inversion und kein «est-ce que».
B2|Voici deux projets. ___ préférez-vous ?|lequel||Auswahl aus zwei männlichen Dingen: lequel.
B2|La ville ne devrait-elle ___ écouter les habitants ?|pas|pas;point que;que;rien|Eine verneinte Frage lädt zur Zustimmung ein. «Pas» steht nach dem Pronomen.
B2|Depuis ___ vivez-vous ici ? – Depuis trois ans.|combien de temps|combien de temps;quand est-ce;quel temps;longtemps|Nach der Dauer fragt «depuis combien de temps», nach dem Zeitpunkt «depuis quand».
C1|À quoi ___ d’interdire ce que l’on ne peut pas contrôler ? (nützen, présent, beginnt mit «s»)|sert-il;sert||«À quoi sert-il de» + Infinitiv: rhetorische Frage, stark in Artikel und Debatte.
`,
  },
  {
    id: 'concess',
    title: 'Bedingung und Einräumung für Fortgeschrittene',
    rule: 'Bedingung: à condition que, pourvu que, à moins que + Subjonctif; à condition de, à moins de + Infinitiv; en cas de, sans, avec + Nomen; au cas où + conditionnel; sinon, faute de quoi. Einräumung: même si + Indikativ, bien que und quoique + Subjonctif, malgré + Nomen, tout en + -ant, avoir beau + Infinitiv, quel que soit + Nomen, où que, qui que + Subjonctif. «Quoique» heisst «obwohl», «quoi que» «was auch immer».',
    examples: ['Quel que soit le prix, je le prends.', 'En cas de pluie, le concert aura lieu à l’intérieur.', 'À moins d’un miracle, ils perdront.'],
    lines: `
B2|En ___ de pluie, la fête aura lieu dans la salle.|cas||«En cas de» + Nomen: im Fall von.
B2|Quel que ___ (être) ton choix, je le respecterai.|soit||«Quel que» + Subjonctif von être: wie auch immer.
B2|___ que soient les difficultés, nous continuerons.|quelles|quelles;quelque;quels;quoi|«Quel» gleicht sich an: les difficultés, weiblich Mehrzahl.
B2|Tout en ___ (reconnaître) son erreur, il refuse de s’excuser.|reconnaissant||«Tout en» + -ant kann einen Gegensatz zeigen: Er gibt es zwar zu, aber …
B2|Tu peux sortir à condition ___ avant minuit.|de rentrer|de rentrer;que rentrer;à rentrer;rentrer|Gleiches Subjekt: à condition de + Infinitiv. Auch möglich ist «à condition que tu rentres».
B2|___ votre aide, nous aurions échoué. (ohne)|sans||«Sans» + Nomen ersetzt einen si-Satz: si vous ne nous aviez pas aidés.
B2|Payez avant vendredi, ___ de quoi votre réservation sera annulée. (sonst)|faute||«Faute de quoi»: andernfalls. Gut für Briefe.
B2|Au cas où tu ___ (perdre) la clé, il y en a une chez la voisine.|perdrais||«Au cas où» steht mit dem conditionnel.
B2|Même si elle ___ (être, présent) fatiguée, elle sourit.|est||«Même si» steht mit dem Indikativ, anders als «bien que».
B2|Il a ___ expliquer dix fois, personne ne l’écoute. (noch so oft)|beau||«Avoir beau» + Infinitiv: vergeblich, so sehr man auch will.
B2|Où que tu ___ (aller), écris-moi.|ailles||«Où que» (wohin auch immer) + Subjonctif.
B2|Nous partirons demain, à ___ que tu ne sois malade. (es sei denn)|moins||«À moins que» + Subjonctif, oft mit einem «ne» ohne Verneinung.
B2|Pourvu qu’il ___ (faire) beau samedi ! (hoffentlich)|fasse||Am Satzanfang drückt «pourvu que» einen Wunsch aus: hoffentlich.
B2|Le film est long, mais il ne m’a ___ pas ennuyée. (trotzdem, zwei Wörter, beginnt mit «q»)|quand même||«Quand même» räumt ein. Im Aufsatz eher «pourtant» oder «néanmoins».
C1|___ réticent qu’il soit, il devra accepter. (so … auch, beginnt mit «a»)|aussi||«Aussi + Adjektiv + que» + Subjonctif: so abgeneigt er auch ist.
C1|Qui que vous ___ (être), vous devez respecter la loi.|soyez||«Qui que» (wer auch immer) + Subjonctif.
C1|Il est resté calme, encore ___ la question l’ait blessé. (obwohl)|que||«Encore que» + Subjonctif räumt nachträglich etwas ein.
`,
  },
  {
    id: 'nuance',
    title: 'Vergleichen und dosieren',
    rule: 'Vergleich: plus, moins, aussi + Adjektiv oder Adverb + que; plus de, autant de + Nomen; Verb + plus, autant que. Superlativ: le plus, la moins … de. Verstärken: bien plus, beaucoup plus, encore plus. Entwicklung: de plus en plus. Verhältnis: plus …, plus … . Begründen: d’autant plus … que (umso mehr, als). Dosieren: plutôt, assez, relativement, à peu près, presque, un tant soit peu. Nach einem Superlativ steht oft der Subjonctif: le meilleur film que j’aie vu.',
    examples: ['C’est d’autant plus grave que personne ne réagit.', 'Il lit autant que sa sœur.', 'C’est le plus beau village de la région.'],
    lines: `
B1|Mon frère est plus grand ___ moi.|que|que;comme;de;à|Vergleich mit «que», nie mit «comme».
B1|C’est la rue la plus calme ___ quartier.|du|du;dans le;que le;au|Nach dem Superlativ steht «de», nicht «dans».
B1|Elle travaille ___ que son mari : tous les deux font quarante heures. (ebenso viel)|autant||Bei Verben: autant que.
B2|Il y avait ___ de monde que l’an dernier : la salle était de nouveau à moitié vide. (ebenso wenig)|aussi peu||«Aussi peu de … que»: gleich wenig.
B2|Ce modèle est ___ plus solide que l’ancien. (viel, vier Buchstaben)|bien||«Bien plus» verstärkt den Vergleich, ebenso «beaucoup plus». «Très plus» gibt es nicht.
B2|C’est d’___ plus injuste qu’il n’a rien fait.|autant||«D’autant plus … que»: umso …, als. Der zweite Teil nennt den Grund.
B2|C’est le livre le plus drôle que j’___ (avoir, subjonctif) lu cette année.|aie||Nach einem Superlativ steht oft der Subjonctif: que j’aie lu.
B2|Plus on attend, ___ la réparation coûtera cher.|plus|plus;le plus;de plus;d’autant|«Plus …, plus …» ohne «que» und ohne Artikel.
B2|Il préfère marcher ___ prendre le bus.|plutôt que de|plutôt que de;que;au lieu;mieux que|«Préférer … plutôt que de» + Infinitiv.
B2|Ses résultats sont ___ meilleurs qu’avant. (noch)|encore||«Encore meilleurs»: Sie waren schon gut und sind es noch mehr.
B2|Les deux appartements sont identiques : l’un est ___ grand que l’autre.|aussi|aussi;autant;si;tant|Vor Adjektiven steht «aussi», bei Verben und Nomen «autant».
B2|Il fait plus froid qu’on ne le ___ (penser, imparfait).|pensait||Nach «plus … que» steht in gehobenem Stil ein «ne» ohne Verneinung.
B2|Le trajet dure ___ près deux heures. (ungefähr)|à peu||«À peu près»: ungefähr.
B2|Cette idée n’est pas mauvaise, elle est même ___ bonne. (ziemlich, beginnt mit «p»)|plutôt||«Plutôt» vor einem Adjektiv dosiert: eher, ziemlich.
B2|Ils ont dépensé deux ___ plus que prévu. (-mal)|fois||«Deux fois plus»: doppelt so viel.
C1|Il est intelligent, mais son frère l’est tout ___. (ebenso sehr)|autant||«Tout autant»: genauso.
C1|Cette loi est moins une solution ___ pansement.|qu’un|que;qu’un;comme un;d’un|«Moins … que»: eher ein Pflaster als eine Lösung. Beliebt in Kommentaren.
`,
  },
  {
    id: 'reprise',
    title: 'Bezüge im Text: aufnehmen, ohne zu wiederholen',
    rule: 'Ein guter Text nennt eine Sache nicht dreimal mit demselben Wort. Möglichkeiten: Pronomen (il, celui-ci, ce dernier), Synonym (la voiture, le véhicule), Oberbegriff (le vélo, ce moyen de transport), Nomen zum ganzen Gedanken (cette hausse, une telle décision, ce phénomène, cette situation), «cela» oder «ce qui» für einen ganzen Satz. Beim Lesen hilft die Frage: Worauf bezieht sich dieses Wort?',
    examples: ['Les loyers montent. Cette hausse inquiète.', 'Il a refusé, ce qui m’a surprise.', 'Le maire et sa fille sont venus ; cette dernière a pris la parole.'],
    lines: `
B2|Les loyers ont augmenté de dix pour cent. Cette ___ inquiète les locataires.|hausse|hausse;baisse;augmenter;loyer|«Hausse» fasst den ersten Satz zusammen. Der Artikel «cette» stellt den Bezug her.
B2|Il a quitté son poste sans prévenir, ___ a surpris tout le monde.|ce qui|qui;ce qui;ce que;lequel|Der Bezug ist der ganze Satz, darum «ce qui».
B2|Elle a tout refusé, ___ je trouve dommage.|ce que|que;ce qui;ce que;dont|Bezug auf den ganzen Satz, als Objekt: ce que.
B2|Paul a parlé à Marc, mais ___ dernier ne l’a pas écouté.|ce||«Ce dernier» meint die zuletzt genannte Person.
B2|La ville veut interdire les voitures. Une ___ décision ne se prend pas en un jour. (solche)|telle||«Une telle décision» nimmt den Gedanken auf. «Tel» gleicht sich an.
B2|Le vélo est bon pour la santé. De plus, ce ___ de transport ne pollue pas.|moyen;mode||Oberbegriff statt Wiederholung: ce moyen de transport.
B2|Le chien s’est échappé. ___ a été retrouvé dans un parc.|l’animal|l’animal;une bête;son chien;le même|Der bestimmte Artikel zeigt: Es ist der schon genannte Hund.
B2|Beaucoup de jeunes quittent la région. Ce ___ touche surtout les villages.|phénomène|phénomène;phénomènes;région;quitter|«Ce phénomène» fasst eine Entwicklung zusammen.
B2|On m’a proposé un poste à Lyon. J’ai refusé cette ___. (Angebot)|offre;proposition||Nomen zum Verb «proposer»: proposition oder offre.
B2|Les parents et les enseignants sont opposés : les ___ veulent des devoirs, les seconds n’en veulent plus. (erstere)|premiers||«Les premiers …, les seconds …»: erstere und letztere.
B2|Il pleut depuis un mois. ___ explique le prix des légumes. (das, geschriebener Stil)|cela;ceci||«Cela» nimmt den ganzen Satz auf, «ça» gehört ins Gespräch.
B2|Certains élèves réussissent, d’___ abandonnent.|autres||«Certains …, d’autres …» ohne Artikel «des».
B2|Je connais cette autrice : j’ai lu tous ___ romans.|ses|ses;leurs;ces;des|Eine Autorin, mehrere Romane: ses.
B2|La mairie a promis des arbres. Cette ___ n’a pas été tenue.|promesse||Nomen zum Verb «promettre»: la promesse. Fester Ausdruck: tenir une promesse.
C1|Le projet est coûteux ; ___, il est inutile. (und ausserdem, drei Wörter, beginnt mit «q»)|qui plus est||«Qui plus est»: und obendrein. Gehobener Stil.
`,
  },
  {
    id: 'derivation',
    title: 'Wortbildung: unbekannte Wörter knacken',
    rule: 'Viele Wörter kannst du zerlegen. Vorsilben: in-, im-, il-, ir- (nicht), dé-, dés- (weg, rückgängig), re-, ré- (wieder), sur- (zu viel), sous- (zu wenig), pré- (vorher), mal- (schlecht), anti- (gegen), co- (zusammen). Nachsilben: -able, -ible (machbar), -eur, -euse (Person oder Gerät), -iste (Person), -ment, -tion, -age (Handlung), -té, -esse (Eigenschaft), -ette (klein), -âtre (wie eine Farbe, unschön).',
    examples: ['in + contourn + able : que l’on ne peut pas éviter', 'sur + consommation : trop de consommation', 'dés + accord : le contraire de l’accord'],
    lines: `
B1|Le contraire de « possible » est « ___ ».|impossible||Vor p, b und m wird in- zu im-.
B2|Le contraire de « légal » est « ___ ».|illégal||Vor l wird in- zu il-.
B2|Le contraire de « responsable » est « ___ ».|irresponsable||Vor r wird in- zu ir-.
B2|Une encre que l’on peut effacer est une encre ___.|effaçable||-able heisst machbar. Die Cedille hält das c weich.
B2|Une situation que l’on ne peut pas supporter est ___.|insupportable||in- + support + -able.
B2|Consommer trop, c’est de la ___consommation. (Vorsilbe)|sur||«Sur-» heisst hier «zu viel»: surconsommation.
B2|Estimer quelque chose en dessous de sa valeur, c’est le ___-estimer. (Vorsilbe)|sous||«Sous-» heisst «zu wenig»: sous-estimer.
B2|Une personne qui collectionne des objets est un ___ ou une collectionneuse.|collectionneur||-eur bezeichnet die Person, die etwas tut.
B2|Enlever le sel, c’est ___saler. (Vorsilbe)|des||«Dés-» macht etwas rückgängig. Vor s schreibt man «des-» ohne Akzent: dessaler.
B2|Une petite maison est une ___.|maisonnette||-ette macht klein, das n wird verdoppelt.
B2|Rendre plus simple, c’est ___.|simplifier||-ifier heisst «machen zu»: simplifier, clarifier.
B2|Rendre moderne, c’est ___.|moderniser||-iser heisst «machen zu»: moderniser, numériser.
B2|La qualité d’une personne honnête est l’___.|honnêteté||-té macht aus dem Adjektiv ein weibliches Nomen.
B2|Une bouteille ___ peut servir plusieurs fois. (von «utiliser»)|réutilisable||ré- (wieder) + utilis + -able.
C1|Un ciel presque gris, d’un gris peu agréable, est ___.|grisâtre||-âtre heisst «ungefähr so, aber unschön».
`,
  },
  {
    id: 'ponct',
    title: 'Zeichensetzung',
    group: 'spelling',
    rule: 'Französisch setzt Kommas anders als Deutsch. Kein Komma steht vor que, vor si, vor parce que in der Satzmitte, vor dem Infinitiv und vor qui oder que, wenn der Relativsatz das Nomen genauer bestimmt. Ein Komma steht nach einem vorangestellten Teil (Le matin, je cours) und vor mais, car, donc. In Frankreich steht vor : ; ? ! und innerhalb von « » ein Leerzeichen, in der Schweiz oft ein schmales oder gar keines. Wichtig ist, dass du es überall gleich machst. Der Doppelpunkt kündigt eine Erklärung oder Aufzählung an.',
    examples: ['Je pense que tu as raison.', 'Hier soir, il a plu.', 'Une chose est sûre : rien ne changera.'],
    lines: `
B1|Une seule phrase est correcte : ___|Je sais que tu viens.|Je sais, que tu viens.;Je sais que tu viens.;Je sais que, tu viens.;Je, sais que tu viens.|Vor «que» steht im Französischen kein Komma.
B1|Ici, la virgule est bien placée : ___|Il fait froid, mais sec.|Il fait froid mais, sec.;Il fait froid, mais sec.;Il fait, froid mais sec.;Il, fait froid mais sec.|Vor «mais» steht ein Komma.
B1|Avec un complément en tête : ___|Le matin, je bois un thé.|Le matin je, bois un thé.;Le, matin je bois un thé.;Le matin, je bois un thé.;Le matin je bois, un thé.|Nach einer Angabe am Satzanfang steht ein Komma.
B1|La bonne énumération : ___|du pain, du lait et du miel|du pain, du lait et du miel;du pain, du lait, et, du miel;du pain du lait et du miel;du pain, du lait et, du miel|Kommas zwischen den Gliedern, keines vor dem letzten «et».
B1|Pour demander si quelqu’un est là : ___|Est-elle là ?|Est-elle là.;Est-elle là ?;Est-elle là !;Est-elle, là ?|Eine direkte Frage endet mit einem Fragezeichen.
B2|La bonne question indirecte : ___|Je me demande s’il viendra.|Je me demande s’il viendra ?;Je me demande, s’il viendra.;Je me demande s’il viendra.;Je me demande : s’il viendra ?|Die indirekte Frage hat kein Komma und endet mit einem Punkt.
B2|Un seul homme porte un chapeau. Je le désigne : ___|L’homme qui porte un chapeau est mon oncle.|L’homme, qui porte un chapeau est mon oncle.;L’homme qui porte un chapeau, est mon oncle.;L’homme qui porte un chapeau est mon oncle.;L’homme qui, porte un chapeau est mon oncle.|Der Relativsatz sagt, welcher Mann gemeint ist: kein Komma, anders als im Deutschen.
B2|J’ajoute une simple information sur ma mère : ___|Ma mère, qui a soixante ans, court le marathon.|Ma mère qui a soixante ans, court le marathon.;Ma mère, qui a soixante ans, court le marathon.;Ma mère, qui a soixante ans court le marathon.;Ma mère qui, a soixante ans court le marathon.|Eine blosse Zusatzinformation steht zwischen zwei Kommas.
B2|La bonne ponctuation avec un infinitif : ___|Elle a décidé de partir plus tôt.|Elle a décidé, de partir plus tôt.;Elle a décidé de partir plus tôt.;Elle a décidé de, partir plus tôt.;Elle, a décidé de partir plus tôt.|Vor dem Infinitiv steht kein Komma.
B2|La phrase avec « si » en tête : ___|Si tu veux, on y va.|Si tu veux on, y va.;Si, tu veux on y va.;Si tu veux, on y va.;Si tu veux on y va,|Steht der Teil mit «si» vorne, trennt ihn ein Komma.
B2|La phrase avec « parce que » : ___|Je reste parce qu’il pleut.|Je reste parce, qu’il pleut.;Je reste, parce, qu’il pleut.;Je reste parce que, il pleut.;Je reste parce qu’il pleut.|«Parce que» wird nie getrennt und braucht in der Satzmitte normalerweise kein Komma.
B2|J’annonce une liste : ___|Il faut trois choses : du temps, de l’argent et du courage.|Il faut trois choses, du temps : de l’argent et du courage.;Il faut : trois choses, du temps, de l’argent et du courage.;Il faut trois choses : du temps, de l’argent et du courage.;Il faut trois choses ! Du temps, de l’argent et du courage.|Der Doppelpunkt steht vor der Aufzählung, nach einem vollständigen Satzteil.
B2|Pour rapporter ses mots exacts : ___|Elle a répondu : « Je reste. »|Elle a répondu « : Je reste. »;Elle a répondu, « Je reste. »;Elle a répondu : « Je reste. »;Elle a répondu : que « Je reste. »|Vor der direkten Rede steht ein Doppelpunkt, dann folgen die Guillemets.
B2|La bonne phrase avec « cependant » : ___|Le prix est élevé. Cependant, la qualité est bonne.|Le prix est élevé cependant, la qualité est bonne.;Le prix est élevé. Cependant, la qualité est bonne.;Le prix est, élevé cependant la qualité est bonne.;Le prix est élevé. Cependant la, qualité est bonne.|«Cependant» beginnt einen neuen Satz und wird mit einem Komma abgetrennt.
B2|La formule d’appel d’une lettre se termine par ___.|une virgule|une virgule;un point;un point d’interrogation;des guillemets|«Madame, Monsieur,»: Danach folgt eine neue Zeile, die gross beginnt.
B2|Dans une lettre, la formule finale est correcte ainsi : ___|Je vous prie d’agréer, Madame, mes salutations distinguées.|Je vous prie d’agréer Madame, mes salutations distinguées.;Je vous prie d’agréer, Madame mes salutations distinguées.;Je vous prie d’agréer, Madame, mes salutations distinguées.;Je vous prie, d’agréer Madame mes salutations distinguées.|Die Anrede steht in der Schlussformel zwischen zwei Kommas.
B2|Le signe « ; » s’appelle le ___.|point-virgule|point-virgule;deux-points;virgule-point;tiret|Das point-virgule trennt zwei vollständige Sätze, die eng zusammengehören. Danach geht es klein weiter.
B2|Le signe « : » s’appelle les ___.|deux-points|points doubles;deux-points;points de suspension;guillemets|Im Französischen ist der Name in der Mehrzahl: les deux-points.
B2|Pour séparer sujet et verbe, on met ___.|aucune virgule|une virgule;aucune virgule;deux virgules;un point-virgule|Zwischen Subjekt und Verb steht nie ein einzelnes Komma, auch nicht nach einem langen Subjekt.
C1|Pour isoler une remarque avec des tirets : ___|Ce projet – très coûteux – divise la ville.|Ce projet – très coûteux – divise la ville.;Ce projet – très coûteux divise – la ville.;Ce – projet très coûteux – divise la ville.;Ce projet très – coûteux – divise la ville.|Zwei Gedankenstriche umschliessen genau den Einschub. Ohne ihn muss der Satz noch stimmen.
`,
  },
  {
    id: 'majus',
    title: 'Grossschreibung, Bindestrich, Zahlen',
    group: 'spelling',
    rule: 'Gross: Satzanfang, Eigennamen, Länder, Bewohner als Nomen (un Suisse, une Française). Klein: Adjektive und Sprachen (la cuisine française, parler français), Wochentage, Monate, gewöhnliche Nomen. In der Anrede stehen Madame und der Titel gross: Madame la Directrice. Bindestrich: Inversion (viens-tu), Imperativ + Pronomen (dis-moi), -ci und -là (celui-ci), Zahlen unter hundert (vingt-deux); seit 1990 auch bei allen zusammengesetzten Zahlen. Zahlen: vingt und cent bekommen ein s, wenn sie vervielfacht am Ende stehen (quatre-vingts, deux cents, aber deux cent dix), mille nie.',
    examples: ['Une Suissesse qui parle français.', 'Donnez-moi celui-ci.', 'Trois cents personnes, trois cent vingt places.'],
    lines: `
B1|Elle parle très bien ___.|français|Français;français;le Français;Française|Sprachen schreibt man klein.
B1|Mon voisin est un ___ de Porto.|Portugais|portugais;Portugais;portugaise;Portugaise|Bewohner als Nomen: gross.
B1|J’aime beaucoup la cuisine ___.|italienne|italienne;Italienne;italien;Italien|Herkunft als Adjektiv: klein.
B1|Le cours a lieu chaque ___.|mardi soir|Mardi soir;mardi soir;mardis soir;mardi Soir|Wochentage schreibt man klein.
B1|Son anniversaire est le 3 ___.|août|Août;août;aôut;aoùt|Monate schreibt man klein, mit Zirkumflex; die Schreibung «aout» ohne Akzent ist seit 1990 auch erlaubt.
B2|Dans une lettre : « Madame la ___, »|Directrice|Directrice;directrice;Direction;directeur|In der Anrede steht der Titel gross.
B2|Asseyez-___, je vous en prie.|vous||Imperativ und Pronomen verbindet ein Bindestrich: asseyez-vous.
B2|La forme correcte est : ___|Vas-y !|Va-y !;Vas-y !;Vas y !;Va y !|Vor «y» und «en» bekommt der Imperativ ein s, damit man binden kann: vas-y, penses-y.
B2|Il reste vingt-___ places. (22)|deux||Zahlen unter hundert haben Bindestriche: vingt-deux.
B2|Sa grand-mère a ___ ans. (80)|quatre-vingts||«Vingt» bekommt hier ein s, weil danach keine Zahl mehr folgt.
B2|Son grand-père a ___ ans. (83)|quatre-vingt-trois||Folgt noch eine Zahl, fällt das s weg: quatre-vingt-trois.
B2|La salle peut accueillir trois ___ personnes. (300)|cents||«Cent» ist vervielfacht und steht am Ende: cents.
B2|Le trajet fait deux ___ cinquante kilomètres. (250)|cent||Danach folgt noch eine Zahl: cent ohne s.
B2|Le village compte cinq ___ habitants. (5000)|mille||«Mille» bekommt nie ein s.
B2|La ville compte deux ___ d’habitants. (2 000 000)|millions||«Million» ist ein Nomen: Es bekommt ein s und steht mit «de».
B2|Ce livre-___ est plus récent que l’autre. (dieses hier)|ci||«-ci» hängt mit Bindestrich am Nomen: ce livre-ci.
B2|C’est la ___ fois que je viens. (1.)|première||Ordnungszahl, weiblich: première, abgekürzt 1re.
B2|Nous habitons au ___ étage. (9.)|neuvième||Aus f wird v: neuf, neuvième.
B2|Le mot correct est « ___ ».|week-end|week-ende;week-end;wikend;wek-end|Mit Bindestrich und klein. Auch «weekend» ist seit 1990 erlaubt.
C1|Un ___ des habitants a voté, soit 25 %. (Bruchzahl)|quart||Brüche: un quart, un tiers, la moitié, trois quarts.
`,
  },
]
