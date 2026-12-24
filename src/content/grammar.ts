import type { GrammarItem, GrammarTopic, Level } from '../lib/types'

/**
 * Eigene Übungen, keine offiziellen Prüfungsaufgaben.
 * Zeilenformat: Niveau | Satz mit ___ | richtige Antworten (;) | Auswahl (;), leer = tippen | Erklärung
 * Ein * vor dem Niveau markiert Aufgaben, die nur im Einstufungstest vorkommen.
 */
interface Source extends Omit<GrammarTopic, 'items'> {
  lines: string
}

const sources: Source[] = [
  {
    id: 'subj',
    title: 'Subjonctif',
    rule: 'Der Subjonctif steht nach Wille, Gefühl, Zweifel, Notwendigkeit und nach Konjunktionen wie «bien que», «pour que», «avant que», «à condition que». Nach «après que», «penser que» (bejaht) und «espérer que» steht der Indikativ. Haben beide Satzteile dasselbe Subjekt, nimmt man den Infinitiv.',
    examples: ['Il faut que tu fasses un choix.', 'Bien qu’il soit tard, nous continuons.', 'Je pense qu’elle a raison.'],
    lines: `
*A2|Il faut que tu ___ (faire) tes devoirs.|fasses|fais;fasses;feras;faire|Nach «il faut que» steht der Subjonctif: que tu fasses.
*B1|Je suis content que vous ___ venir demain.|puissiez|pouvez;puissiez;pourrez;pouviez|Gefühl + que verlangt den Subjonctif: que vous puissiez.
*B2|Bien qu’elle ___ (avoir) peu d’expérience, on l’a engagée.|ait||Nach «bien que» steht immer der Subjonctif: qu’elle ait.
*C1|C’est le seul employé qui ___ réellement parler japonais.|sache|sait;sache;saurait;savait|Nach «le seul … qui» steht bei einer Wertung meist der Subjonctif: qui sache.
B1|Je voudrais que tu ___ (venir) avec moi.|viennes||Wunsch + que: que tu viennes.
B1|Il est important que nous ___ (être) à l’heure.|soyons||«Il est important que» drückt Notwendigkeit aus: que nous soyons.
B2|Elle a tout préparé pour que la réunion se ___ bien.|passe|passe;passera;passait;passerait|«Pour que» verlangt den Subjonctif: que la réunion se passe.
B2|J’espère que vous ___ réussir votre examen.|allez|alliez;allez;ayez;aillez|«Espérer que» steht mit dem Indikativ: vous allez réussir.
B2|Je ne crois pas que cette mesure ___ (être) efficace.|soit||Verneintes «croire» drückt Zweifel aus: qu’elle soit.
B2|Partons avant qu’il ne ___ (faire) nuit.|fasse||«Avant que» + Subjonctif. Das «ne» ist hier keine Verneinung.
B2|Nous acceptons, à condition que les délais ___ respectés.|soient|sont;soient;seront;seraient|«À condition que» verlangt den Subjonctif: qu’ils soient.
B2|Après qu’il ___, tout le monde s’est remis à parler.|est parti|soit parti;est parti;parte;partait|Nach «après que» steht der Indikativ, weil die Handlung schon geschehen ist.
`,
  },
  {
    id: 'cond',
    title: 'Bedingungssätze und Conditionnel',
    rule: 'Reale Bedingung: si + présent, Hauptsatz im présent oder futur. Irreale Gegenwart: si + imparfait, Hauptsatz im conditionnel présent. Irreale Vergangenheit: si + plus-que-parfait, Hauptsatz im conditionnel passé. Nach «si» (wenn) steht nie futur oder conditionnel.',
    examples: ['Si j’ai le temps, je viendrai.', 'Si j’avais le temps, je viendrais.', 'Si j’avais eu le temps, je serais venu.'],
    lines: `
*A2|S’il fait beau demain, nous ___ à la plage.|irons|irons;irions;allions;aller|Reale Bedingung: si + présent, dann futur: nous irons.
*B1|Si j’étais riche, je ___ (voyager) toute l’année.|voyagerais||Irreale Gegenwart: si + imparfait, dann conditionnel présent.
*B2|Si tu m’avais prévenu, je ___ plus tôt.|serais venu|viendrais;serais venu;étais venu;serai venu|Irreale Vergangenheit: conditionnel passé, bei «venir» mit être.
*C1|Au cas où vous ___ un problème, appelez ce numéro.|auriez|avez;auriez;aurez;ayez|«Au cas où» steht mit dem conditionnel: vous auriez.
B1|Si vous ___ (vouloir), nous pouvons commencer maintenant.|voulez||Reale Bedingung: si + présent.
B1|Si les transports étaient gratuits, plus de gens les ___ (utiliser).|utiliseraient||Si + imparfait, dann conditionnel présent.
B2|Si la mairie ___ les habitants, le projet aurait été mieux accepté.|avait consulté|consultait;avait consulté;aurait consulté;a consulté|Hauptsatz im conditionnel passé, also si + plus-que-parfait.
B2|Je ___ (devoir) partir plus tôt hier, j’ai raté le train.|aurais dû||«Ich hätte … sollen»: conditionnel passé von devoir.
B2|À ta place, j’___ (accepter) cette offre sans hésiter.|accepterais||«À ta place» ersetzt einen si-Satz: conditionnel présent.
B2|Selon la presse, le ministre ___ démissionner prochainement.|pourrait|pourrait;puisse;pouvait;ait pu|Ungesicherte Information: conditionnel présent.
B2|Si nous n’agissons pas, la situation ___ (s’aggraver).|s’aggravera;va s’aggraver||Reale Bedingung mit Folge in der Zukunft: futur.
B2|Même si c’___ difficile, il faudrait essayer.|était|était;serait;soit;sera|«Même si» folgt denselben Regeln wie «si»: nie conditionnel.
`,
  },
  {
    id: 'pron',
    title: 'Pronomen: le, lui, y, en',
    rule: '«Le, la, les» ersetzen ein direktes Objekt, «lui, leur» eine Person nach «à». «Y» ersetzt «à + Sache» oder einen Ort, «en» ersetzt «de + Sache» oder eine Menge. Reihenfolge vor dem Verb: me/te/se/nous/vous, dann le/la/les, dann lui/leur, dann y, dann en.',
    examples: ['Tu penses à ton avenir ? – Oui, j’y pense.', 'Je le lui ai donné.', 'Il y en a trois.'],
    lines: `
*A2|Tu connais Paul ? – Oui, je ___ connais bien.|le|le;lui;y;en|«Connaître quelqu’un»: direktes Objekt, also le.
*B1|Tu as parlé à tes parents ? – Oui, je ___ ai parlé hier.|leur|les;leur;y;en|«Parler à quelqu’un», Mehrzahl: leur.
*B2|Ce projet, je m’___ intéresse depuis longtemps.|y|en;y;le;lui|«S’intéresser à quelque chose» wird zu «s’y intéresser».
*C1|Des preuves ? Il ne m’___ a fourni aucune.|en|en;y;les;leur|«Aucune (preuve)»: Menge, also en: il ne m’en a fourni aucune.
B1|Tu veux du café ? – Non merci, j’___ ai déjà bu.|en||«Du café» ist eine Teilmenge: en.
B1|Vous êtes allés en Bretagne ? – Oui, nous ___ sommes allés en mai.|y||Ort: y.
B2|Elle a besoin de ces documents ? – Oui, elle ___ a besoin ce soir.|en|les;en;y;leur|«Avoir besoin de»: en.
B2|Ces photos, je ___ ai déjà montrées. (à ma sœur; zwei Pronomen)|les lui||Direktes Objekt vor indirektem: je les lui ai montrées.
B2|Tu tiens à cette idée ? – Oui, j’___ tiens beaucoup.|y||«Tenir à quelque chose»: y.
B2|Il faut réfléchir aux conséquences. Il faut ___ réfléchir.|y|en;les;y;leur|«Réfléchir à quelque chose»: y, direkt vor dem Infinitiv.
B2|Le directeur ? Je ne me souviens pas de ___.|lui|le;lui;en;y|Bei Personen nach «de» steht das betonte Pronomen: de lui.
B2|Donne-___ deux ! (à moi, des pommes)|m’en|moi-en;m’en;me les;en moi|Imperativ: moi + en wird zu m’en.
`,
  },
  {
    id: 'rel',
    title: 'Relativpronomen',
    rule: '«Qui» ist Subjekt, «que» direktes Objekt, «dont» steht für «de + …», «où» für Ort und Zeit. Nach Präpositionen steht «lequel, laquelle, lesquels, lesquelles», bei Personen auch «qui». «À» und «de» verschmelzen: auquel, duquel. Bezieht sich der Satz auf eine ganze Aussage: ce qui, ce que, ce dont.',
    examples: ['Le livre dont je parle est épuisé.', 'La raison pour laquelle il part est simple.', 'Ce qui m’étonne, c’est son calme.'],
    lines: `
*A2|C’est un ami ___ habite à Lyon.|qui|qui;que;dont;où|Subjekt des Nebensatzes: qui.
*B1|Voilà le film ___ tout le monde parle.|dont|que;dont;qui;où|«Parler de»: dont.
*B2|La raison pour ___ il a démissionné reste inconnue.|laquelle|laquelle;que;quoi;dont|Präposition + weibliche Sache: pour laquelle.
*C1|Les principes au nom ___ elle se bat sont clairs.|desquels|desquels;dont;lesquels;auxquels|«Au nom de» + lesquels wird zu «au nom desquels». «Dont» steht nicht nach Präpositionalgruppen.
B1|Le quartier ___ j’habite est très calme.|où||Ort: où.
B1|Les articles ___ j’ai lus étaient intéressants.|que||Direktes Objekt: que.
B2|C’est un problème ___ il faut réfléchir.|auquel|auquel;dont;que;lequel|«Réfléchir à» + lequel wird zu auquel.
B2|___ m’inquiète, c’est le manque de moyens.|ce qui||Subjekt ohne Bezugswort: ce qui.
B2|Dis-moi ___ tu as besoin.|ce dont|ce que;ce dont;dont;ce qui|«Avoir besoin de» ohne Bezugswort: ce dont.
B2|L’entreprise pour ___ je travaille recrute.|laquelle||Präposition + weibliche Sache: laquelle.
B2|Les collègues avec ___ je travaille sont sympathiques.|qui;lesquels||Bei Personen nach Präposition: qui (oder lesquels).
B2|C’est une décision ___ les conséquences seront lourdes.|dont|dont;que;laquelle;où|«Les conséquences de la décision»: dont.
`,
  },
  {
    id: 'passe',
    title: 'Vergangenheitszeiten',
    rule: 'Das passé composé erzählt abgeschlossene Ereignisse, das imparfait beschreibt Zustände, Gewohnheiten und Hintergründe. Das plus-que-parfait steht für das, was davor geschah. Bei «depuis» mit andauernder Handlung steht im Französischen das Präsens oder das imparfait.',
    examples: ['Il pleuvait quand je suis sorti.', 'Elle avait déjà mangé quand il est arrivé.', 'J’habite ici depuis dix ans.'],
    lines: `
*A2|Hier, nous ___ au cinéma.|sommes allés|allions;sommes allés;avons allé;allons|Abgeschlossenes Ereignis, «aller» mit être: nous sommes allés.
*B1|Quand j’étais petit, je ___ (jouer) souvent dehors.|jouais||Gewohnheit in der Vergangenheit: imparfait.
*B2|Quand elle est arrivée, le train ___ (partir, déjà).|était déjà parti||Vorzeitigkeit: plus-que-parfait: était déjà parti.
*C1|Cela faisait deux heures qu’il ___ quand le téléphone a sonné.|attendait|attendait;a attendu;avait attendu;attend|Andauernde Handlung vor einem Zeitpunkt der Vergangenheit: imparfait.
B1|Je ___ (dormir) quand tu as appelé.|dormais||Hintergrundhandlung: imparfait.
B1|Soudain, la lumière ___ (s’éteindre).|s’est éteinte||Plötzliches Ereignis: passé composé, angeglichen an «la lumière».
B2|Il travaille ici ___ 2019.|depuis|depuis;pendant;il y a;dès que|Die Handlung dauert an: depuis.
B2|Nous avons vécu à Rome ___ trois ans, puis nous sommes rentrés.|pendant|depuis;pendant;il y a;en|Abgeschlossene Dauer: pendant.
B2|J’ai retrouvé les clés que j’___ (perdre) la veille.|avais perdues||Vorzeitigkeit, angeglichen an «les clés»: avais perdues.
B2|À l’époque, on ne ___ pas encore d’Internet.|parlait|parlait;a parlé;avait parlé;parlerait|Zustand in der Vergangenheit: imparfait.
B2|Elle a commencé ses études ___ deux ans.|il y a|depuis;il y a;pendant;dans|Zeitpunkt vor heute: il y a.
B2|Il m’a dit qu’il ___ (finir) son rapport la semaine précédente.|avait fini||Vorzeitigkeit in der indirekten Rede: plus-que-parfait.
`,
  },
  {
    id: 'disc',
    title: 'Indirekte Rede und Zeitenfolge',
    rule: 'Steht das einleitende Verb in der Vergangenheit, verschiebt sich die Zeit: présent wird imparfait, passé composé wird plus-que-parfait, futur wird conditionnel. Ja-Nein-Fragen beginnen mit «si», «qu’est-ce que» wird «ce que». «Demain» wird «le lendemain», «hier» wird «la veille».',
    examples: ['Il a dit qu’il viendrait.', 'Elle a demandé si j’étais prêt.', 'Je lui ai demandé ce qu’il voulait.'],
    lines: `
*A2|Il dit ___ il est fatigué.|qu’|qu’;si;ce que;de|Aussagesatz: que.
*B1|Elle me demande ___ je viens ce soir.|si|que;si;ce que;est-ce que|Ja-Nein-Frage: si.
*B2|Il a promis qu’il ___ (revenir) bientôt.|reviendrait||Zukunft aus Sicht der Vergangenheit: conditionnel présent.
*C1|Elle m’a demandé ce que je ___ si j’avais été à sa place.|aurais fait|ferais;aurais fait;avais fait;ferai|Irreal in der Vergangenheit: conditionnel passé.
B1|Le médecin lui a conseillé ___ se reposer.|de||Aufforderung in der indirekten Rede: de + Infinitiv.
B1|Je ne sais pas ___ il veut.|ce qu’|qu’est-ce qu’;ce qu’;qu’;quoi|«Qu’est-ce que» wird zu «ce que».
B2|Elle a dit qu’elle ___ malade la semaine d’avant.|avait été|a été;avait été;serait;soit|Vorzeitigkeit: plus-que-parfait.
B2|Il a annoncé qu’il partirait ___. («demain»)|le lendemain||Aus «demain» wird «le lendemain».
B2|Le journaliste a demandé au maire ___ il comptait faire.|ce qu’||«Qu’est-ce que vous comptez faire ?» wird zu «ce qu’il comptait faire».
B2|Elle a répondu qu’elle ne ___ (savoir) pas encore.|savait||Présent wird in der Vergangenheit zum imparfait.
B2|On m’a demandé si j’___ déjà travaillé à l’étranger.|avais|ai;avais;aurais;aie|Passé composé wird zum plus-que-parfait.
B2|Ils nous ont dit de ne pas ___ (s’inquiéter).|nous inquiéter||Infinitiv mit angepasstem Reflexivpronomen: nous inquiéter.
`,
  },
  {
    id: 'accord',
    title: 'Angleichung des Partizips',
    rule: 'Mit «être» richtet sich das Partizip nach dem Subjekt. Mit «avoir» nur nach dem direkten Objekt, wenn es davor steht. Nach «en» bleibt es unverändert. Bei reflexiven Verben wird nicht angeglichen, wenn «se» indirektes Objekt ist: elles se sont parlé.',
    examples: ['Elles sont parties.', 'Les lettres que j’ai écrites.', 'Elle s’est lavé les mains.'],
    lines: `
*A2|Marie est ___ à huit heures.|arrivée|arrivé;arrivée;arrivés;arriver|Mit être: Angleichung an «Marie».
*B1|Elles se sont ___ tôt ce matin.|levées|levé;levés;levées;lever|Reflexives Verb, «se» ist direktes Objekt: levées.
*B2|Les décisions qu’ils ont ___ (prendre) sont contestées.|prises||Direktes Objekt «les décisions» steht davor: prises.
*C1|Elles se sont ___ plusieurs fois au téléphone.|parlé|parlé;parlées;parlés;parler|«Parler à»: «se» ist indirekt, also keine Angleichung.
B1|Nous sommes ___ (rentrer) tard. (Paul et moi)|rentrés||Mit être, Mehrzahl mit mindestens einem Mann: rentrés.
B1|J’ai ___ (acheter) des fleurs.|acheté||Mit avoir, Objekt steht dahinter: keine Angleichung.
B2|Tes clés ? Je les ai ___ (mettre) sur la table.|mises||«Les» steht davor und meint «les clés»: mises.
B2|Des pommes ? J’en ai ___ trois.|mangé|mangé;mangées;mangés;manger|Nach «en» keine Angleichung.
B2|Elle s’est ___ les dents.|brossé|brossé;brossée;brossées;brosser|Direktes Objekt «les dents» steht dahinter: brossé.
B2|Quelle solution avez-vous ___ (choisir) ?|choisie||«Quelle solution» steht davor: choisie.
B2|La lettre a été ___ (envoyer) hier.|envoyée||Passiv mit être: Angleichung an «la lettre».
B2|Les efforts que j’ai ___ (faire) ont payé.|faits||«Les efforts» steht davor, männliche Mehrzahl: faits.
`,
  },
  {
    id: 'conn',
    title: 'Konnektoren',
    rule: 'Konnektoren zeigen den Gedankengang. Grund: car, puisque, en raison de, grâce à (positiv), à cause de (negativ). Folge: donc, c’est pourquoi, par conséquent. Gegensatz: cependant, en revanche, alors que. Einräumung: bien que + Subjonctif, malgré + Nomen, pourtant. Ziel: afin de + Infinitiv.',
    examples: ['Malgré la pluie, ils sont sortis.', 'Il est tard, c’est pourquoi je rentre.', 'Grâce à toi, j’ai réussi.'],
    lines: `
*A2|Je reste à la maison ___ je suis malade.|parce que|parce que;donc;mais;pour|Grund: parce que.
*B1|Il pleuvait, ___ nous sommes sortis.|pourtant|donc;pourtant;car;parce que|Gegen die Erwartung: pourtant.
*B2|___ les critiques, le projet a été adopté.|malgré|bien que;malgré;pourtant;alors que|Vor einem Nomen: malgré.
*C1|Le projet est coûteux ; il n’en est pas ___ utile.|moins|plus;moins;pourtant;autant|«Il n’en est pas moins …» heisst «ist dennoch …».
B1|___ ton aide, j’ai terminé à temps.|grâce à|à cause de;grâce à;malgré;afin de|Positiver Grund: grâce à.
B1|Le vol a été annulé ___ du brouillard.|à cause|grâce;à cause;malgré;en vue|Negativer Grund: à cause de.
B2|Elle travaille beaucoup ___ de payer ses études.|afin|afin;malgré;faute;à cause|Ziel mit Infinitiv: afin de.
B2|Les loyers augmentent. ___, beaucoup de familles quittent la ville.|par conséquent|en revanche;par conséquent;pourtant;or|Folge: par conséquent.
B2|Mon frère adore la ville, ___ moi, je préfère la campagne.|alors que;tandis que|puisque;alors que;afin que;de sorte que|Gegenüberstellung: alors que.
B2|___ vous êtes tous là, commençons.|puisque|bien que;puisque;malgré;quoique|Bekannter Grund: puisque.
B2|___ de moyens, l’association a dû fermer.|faute|faute;grâce;afin;au lieu|«Mangels»: faute de.
B2|Non seulement c’est cher, ___ c’est inefficace.|mais en plus;mais en outre|mais en plus;donc;or;ou bien|«Nicht nur …, sondern auch»: non seulement … mais en plus.
`,
  },
  {
    id: 'prep',
    title: 'Verben mit Präpositionen',
    rule: 'Viele Verben verlangen eine feste Präposition vor dem Infinitiv. Mit «à»: réussir à, hésiter à, s’habituer à, parvenir à. Mit «de»: essayer de, refuser de, éviter de, permettre de. Ohne Präposition: vouloir, pouvoir, devoir, espérer, préférer. Am besten lernt man das Verb gleich mit der Präposition.',
    examples: ['Il a réussi à la convaincre.', 'Nous avons décidé de partir.', 'J’espère te revoir.'],
    lines: `
*A2|J’ai commencé ___ apprendre le français.|à|à;de;pour;en|Commencer à + Infinitiv.
*B1|Elle a décidé ___ changer de travail.|de|à;de;pour;–|Décider de + Infinitiv.
*B2|Nous sommes parvenus ___ trouver un accord.|à|à;de;en;pour|Parvenir à + Infinitiv.
*C1|Cette mesure vise ___ réduire les inégalités.|à|à;de;pour;en|Viser à + Infinitiv.
B1|N’oublie pas ___ fermer la porte.|de||Oublier de + Infinitiv.
B1|Il m’a aidé ___ porter les cartons.|à||Aider quelqu’un à + Infinitiv.
B2|Je me suis habitué ___ travailler tôt.|à||S’habituer à + Infinitiv.
B2|Le règlement interdit ___ fumer ici.|de||Interdire de + Infinitiv.
B2|N’hésitez pas ___ me contacter.|à||Hésiter à + Infinitiv.
B2|Tout dépend ___ votre décision.|de||Dépendre de + Nomen.
B2|Elle s’est plainte ___ bruit.|du|au;du;de;le|Se plaindre de + le wird zu du.
B2|Il faut renoncer ___ ce projet.|à|à;de;–;sur|Renoncer à + Nomen.
`,
  },
  {
    id: 'part',
    title: 'Passiv, Gérondif und Partizip',
    rule: 'Passiv: être in der passenden Zeit + Partizip, der Handelnde folgt mit «par». Der gérondif (en + -ant) zeigt Gleichzeitigkeit, Mittel oder Bedingung und bezieht sich auf das Subjekt. Das participe présent ohne «en» drückt oft einen Grund aus und wirkt formell.',
    examples: ['La loi a été votée par le Parlement.', 'On apprend en faisant des erreurs.', 'Étant malade, il est resté chez lui.'],
    lines: `
*A2|Ce gâteau est fait ___ ma grand-mère.|par|par;de;pour;avec|Handelnde Person im Passiv: par.
*B1|Il écoute de la musique en ___ (travailler).|travaillant||Gérondif: en travaillant.
*B2|La nouvelle loi ___ votée hier soir.|a été|est;a été;était;a|Passiv im passé composé: a été votée.
*C1|Une fois les travaux ___, la rue rouvrira.|terminés|terminant;terminés;terminer;en terminant|Partizipialsatz: angeglichen an «les travaux».
B1|Elle s’est blessée en ___ (faire) du ski.|faisant||Gérondif von faire: en faisant.
B1|Les billets ___ (vendre, présent, passif) en ligne.|sont vendus||Passiv im Präsens: sont vendus.
B2|Le pont ___ construit l’année prochaine.|sera|sera;serait;est;a été|Passiv im Futur: sera construit.
B2|Ne ___ (connaître) personne, il se sentait seul.|connaissant||Participe présent mit Grund: ne connaissant personne.
B2|C’est en ___ (lire) beaucoup qu’on enrichit son vocabulaire.|lisant||Gérondif als Mittel: en lisant.
B2|Il faudrait que les règles ___ respectées par tous.|soient|sont;soient;seront;étaient|Passiv im Subjonctif: soient respectées.
B2|Les candidats ___ (avoir) réussi l’écrit passent l’oral.|ayant||Statt «qui ont réussi»: ayant réussi.
B2|Tout en ___ (savoir) la vérité, il n’a rien dit.|sachant||«Tout en» + gérondif drückt einen Gegensatz aus: tout en sachant.
`,
  },
  {
    id: 'neg',
    title: 'Verneinung und Einschränkung',
    rule: 'Neben «ne … pas» gibt es ne … plus (nicht mehr), ne … jamais (nie), ne … rien, ne … personne, ne … aucun(e) und ne … ni … ni. «Ne … que» heisst «nur». Beim Infinitiv stehen beide Teile davor: ne pas fumer. «Personne» und «rien» können auch Subjekt sein.',
    examples: ['Je n’ai vu personne.', 'Il ne reste que deux places.', 'Personne n’est venu.'],
    lines: `
*A2|Je ne fume ___ depuis dix ans : j’ai arrêté.|plus|plus;jamais;pas encore;rien|«Nicht mehr»: ne … plus.
*B1|Il ___ reste que deux places.|ne|ne;n’;en;pas|«Nur»: ne … que.
*B2|Je n’ai reçu ___ réponse à ma lettre.|aucune|aucune;aucun;personne;rien|«Keine einzige», weiblich: aucune.
*C1|Nul ___ censé ignorer la loi.|n’est|n’est;est;ne soit;n’ait|«Nul» als Subjekt steht immer mit «ne»: nul n’est censé.
B1|Il n’y a ___ dans la rue, elle est déserte.|personne||«Niemand»: ne … personne.
B1|___ ne m’a prévenu.|personne||«Personne» als Subjekt: Personne ne m’a prévenu.
B2|Elle n’aime ___ le thé ni le café.|ni|ni;pas;et;ou|«Weder … noch»: ne … ni … ni.
B2|Merci de ___ stationner devant la porte.|ne pas||Beim Infinitiv stehen beide Teile davor.
B2|Nous n’avons ___ (nur) dix minutes.|que||«Nur»: ne … que.
B2|Je n’ai ___ compris à son explication.|rien|rien;personne;aucun;pas rien|«Nichts», steht zwischen Hilfsverb und Partizip.
B2|Ce n’est pas ___ cher, mais c’est inutile.|seulement|que;seulement;seul;plus|«Nicht nur»: pas seulement.
B2|Il n’a pas ___ fini, il lui faut une heure.|encore||«Noch nicht»: ne … pas encore.
`,
  },
  {
    id: 'nom',
    title: 'Artikel, Mengen und Vergleiche',
    rule: 'Nach Mengenangaben und nach der Verneinung steht «de» ohne Artikel: beaucoup de temps, pas de temps. Ausnahmen: la plupart des, bien des. Bei «être» bleibt der Artikel: ce n’est pas un problème. Vergleich: plus/moins/aussi + Adjektiv, plus de/autant de + Nomen, mieux für «besser» als Adverb, meilleur als Adjektiv.',
    examples: ['La plupart des gens sont d’accord.', 'Elle travaille mieux que moi.', 'Il y a autant de risques que d’avantages.'],
    lines: `
*A2|Je voudrais un peu ___ sucre.|de|de;du;des;le|Nach Mengenangaben: de.
*B1|Son deuxième livre est ___ que le premier.|meilleur|mieux;meilleur;plus bon;bien|Adjektiv: meilleur.
*B2|La plupart ___ étudiants travaillent à côté.|des|de;des;les;d’|Ausnahme: la plupart des + Mehrzahl.
*C1|Plus on lit, ___ on fait de fautes.|moins|le moins;moins;de moins;au moins|«Je mehr …, desto weniger»: plus …, moins … (ohne Artikel).
B1|Nous n’avons pas ___ voiture.|de||Nach der Verneinung: de.
B1|Elle parle français ___ que moi : elle a vécu à Paris.|mieux|meilleur;mieux;plus bien;bon|Adverb beim Verb: mieux.
B2|Il y a ___ de voitures qu’avant : la rue est plus calme.|moins|moins;aussi;mieux;plus|Weniger + Nomen: moins de.
B2|Ce quartier est ___ cher que le centre : les loyers sont identiques.|aussi|aussi;autant;tant;si|Gleichheit beim Adjektiv: aussi … que.
B2|Il gagne ___ que sa collègue, exactement le même salaire.|autant|aussi;autant;tant;même|Gleichheit beim Verb: autant que.
B2|Ce ne sont pas ___ touristes, ce sont des étudiants.|des|de;des;les;aux|Bei «être» bleibt der Artikel erhalten.
B2|Elle a ___ patience, elle ne s’énerve jamais.|beaucoup de|beaucoup de;beaucoup de la;très;bien de|Menge ohne Artikel: beaucoup de patience.
B2|La situation est de ___ en plus difficile.|plus||«Immer schwieriger»: de plus en plus difficile.
`,
  },
]

function parse(topicId: string, lines: string): GrammarItem[] {
  return lines
    .trim()
    .split('\n')
    .map((line, index) => {
      const [level, prompt, answers, options, explanation] = line.split('|')
      const placement = level.startsWith('*')
      return {
        id: `${topicId}-${index}`,
        topic: topicId,
        level: level.replace('*', '') as Level,
        placement,
        prompt,
        answers: answers.split(';'),
        options: options ? options.split(';') : undefined,
        explanation,
      }
    })
}

export const grammarTopics: GrammarTopic[] = sources.map(({ lines, ...topic }) => ({
  ...topic,
  items: parse(topic.id, lines),
}))

export const allGrammarItems = grammarTopics.flatMap((topic) => topic.items)
