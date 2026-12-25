import type { GrammarItem, GrammarTopic, Level } from '../lib/types'
import { examGrammar } from './grammar-exam'
import { moreGrammar } from './grammar-more'

/**
 * Eigene Übungen, keine offiziellen Prüfungsaufgaben.
 * Zeilenformat: Niveau | Satz mit ___ | richtige Antworten (;) | Auswahl (;), leer = tippen | Erklärung
 * Ein * vor dem Niveau markiert Aufgaben, die nur im Einstufungstest vorkommen.
 */
export interface Source extends Omit<GrammarTopic, 'items' | 'extra'> {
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
*C1|Je ne connais aucun employé qui ___ réellement parler japonais.|sache|sait;sache;saura;savait|Nach einem verneinten Bezugswort («aucun … qui») steht der Subjonctif: qui sache.
B1|Je voudrais que tu ___ (venir) avec moi.|viennes||Wunsch + que: que tu viennes.
B1|Il est important que nous ___ (être) à l’heure.|soyons||«Il est important que» drückt Notwendigkeit aus: que nous soyons.
B2|Elle a tout préparé pour que la réunion se ___ bien.|passe|passe;passera;passait;passerait|«Pour que» verlangt den Subjonctif: que la réunion se passe.
B2|J’espère que vous ___ réussir votre examen.|allez|alliez;allez;ayez;aillez|«Espérer que» steht mit dem Indikativ: vous allez réussir.
B2|Je doute que cette mesure ___ (être) efficace.|soit||«Douter que» drückt Zweifel aus: qu’elle soit.
B2|Partons avant qu’il ne ___ (faire) nuit.|fasse||«Avant que» + Subjonctif. Das «ne» ist hier keine Verneinung.
B2|Nous acceptons, à condition que les délais ___ respectés.|soient|sont;soient;seront;seraient|«À condition que» verlangt den Subjonctif: qu’ils soient.
B2|Après qu’il ___, tout le monde s’est remis à parler.|est parti|soit parti;est parti;parte;partait|Nach «après que» steht der Indikativ, weil die Handlung schon geschehen ist.
B1|Il faut que j’___ (aller) chez le dentiste cette semaine.|aille||«Il faut que» verlangt den Subjonctif. «Aller» ist unregelmässig: que j’aille.
B1|Elle veut que nous ___ (prendre) le train plutôt que la voiture.|prenions||«Vouloir que» + Subjonctif. Bei «nous» gleicht die Form dem imparfait: que nous prenions.
B2|Je regrette que tu ne ___ (pouvoir) pas rester dîner.|puisses||Gefühl + que: que tu puisses.
B2|Quoi qu’il ___, gardez votre calme.|arrive|arrivera;arrive;arriverait;est arrivé|«Quoi que» (was auch immer) steht mit dem Subjonctif: quoi qu’il arrive.
B2|Il est certain que la séance ___ en retard.|finira|finisse;finir;ait fini;finira|«Il est certain que» steht mit dem Indikativ. Bei «il est possible que» wäre es der Subjonctif.
B2|Je suis désolée que vous ___ (devoir, hier) attendre si longtemps.|ayez dû||Gefühl + que, und die Handlung ist vorbei: subjonctif passé, que vous ayez dû.
B2|Ferme les fenêtres, de peur qu’il ne ___ (pleuvoir) pendant la nuit.|pleuve||«De peur que» + Subjonctif: qu’il ne pleuve. Das «ne» ist keine Verneinung.
B2|J’ai peur ___ mon train.|de rater|de rater;que je rate;que je raterai;à rater|Beide Satzteile haben dasselbe Subjekt: de + Infinitiv statt «que».
C1|Qu’il le ___ (vouloir) ou non, il devra présenter ses excuses.|veuille||«Que … ou non» (ob … oder nicht) steht mit dem Subjonctif: qu’il le veuille.
C1|Il n’y a personne ici qui ___ (comprendre) mes blagues.|comprenne||Nach einem verneinten Bezugswort («personne qui») steht der Subjonctif: qui comprenne.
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
B2|Si la mairie ___ les habitants l’an dernier, le projet aurait été mieux accepté.|avait consulté|consultait;avait consulté;aurait consulté;a consulté|Hauptsatz im conditionnel passé, also si + plus-que-parfait.
B2|J’___ (devoir, «hätte … sollen») partir plus tôt hier, j’ai raté le train.|aurais dû||«Ich hätte … sollen»: conditionnel passé von devoir.
B2|À ta place, j’___ (accepter) cette offre sans hésiter.|accepterais;aurais accepté||«À ta place» ersetzt einen si-Satz: conditionnel présent. Ist das Angebot schon vorbei: j’aurais accepté.
B2|Selon la presse, le ministre ___ démissionner prochainement.|pourrait|pourrait;puisse;pouvoir;ait pu|Ungesicherte Information: conditionnel présent.
B2|Si nous n’agissons pas, la situation ___ (s’aggraver, futur).|s’aggravera;va s’aggraver||Reale Bedingung mit Folge in der Zukunft: futur.
B2|Même si c’___ difficile, il faudrait essayer.|était|était;serait;soit;sera|«Même si» folgt denselben Regeln wie «si»: nie conditionnel.
B1|Si tu ___ (avoir) froid, prends mon pull.|as||Reale Bedingung: si + présent, der Hauptsatz kann im Imperativ stehen.
B1|Si j’avais un jardin, je ___ (planter) des framboisiers.|planterais||Si + imparfait, dann conditionnel présent: je planterais, mit s.
B1|On se ___ plus souvent si tu habitais plus près.|verrait|verra;voyait;verrait;voie|Irreale Gegenwart: conditionnel présent. Der «si»-Satz kann auch hinten stehen.
B1|___-vous baisser un peu la musique ? (pouvoir, höflicher als «pouvez»)|pourriez||Höfliche Bitte: conditionnel présent, pourriez-vous.
B2|Si vous ___ (arriver) cinq minutes plus tôt, vous auriez croisé la directrice.|étiez arrivé;étiez arrivés;étiez arrivée;étiez arrivées||Hauptsatz im conditionnel passé, also si + plus-que-parfait. «Arriver» steht mit être.
B2|Si elle avait bien lu le contrat, elle ne l’___ (avoir) jamais signé.|aurait||Irreale Vergangenheit: conditionnel passé, elle ne l’aurait jamais signé.
B2|Si j’avais accepté ce poste à l’époque, je ___ aujourd’hui à Dakar.|vivrais|aurais vécu;vivrais;vivais;vivrai|Bedingung in der Vergangenheit, Folge heute: conditionnel présent.
B2|Je passerai vers huit heures, ___ tu es déjà couchée.|sauf si|à moins que;pourvu que;au cas où;sauf si|«Sauf si» steht mit dem Indikativ. «À moins que» und «pourvu que» verlangen den Subjonctif, «au cas où» das conditionnel.
B2|Il me parle comme si j’___ (être) encore un enfant.|étais||«Comme si» + imparfait, auch wenn das erste Verb im Präsens steht.
C1|Tu m’aurais téléphoné, je ___ (venir) tout de suite.|serais venu;serais venue||Gesprochen kann «si» wegfallen: Dann stehen beide Teile im conditionnel passé.
`,
  },
  {
    id: 'pron',
    title: 'Pronomen: le, lui, y, en',
    rule: '«Le, la, les» ersetzen ein direktes Objekt, «lui, leur» eine Person nach «à». «Y» ersetzt «à + Sache» oder einen Ort, «en» ersetzt «de + Sache» oder eine Menge. Reihenfolge vor dem Verb: me/te/se/nous/vous, dann le/la/les, dann lui/leur, dann y, dann en.',
    examples: ['Tu penses à ton avenir ? – Oui, j’y pense.', 'Je le lui ai donné.', 'Il y en a trois.'],
    lines: `
*A2|Tu connais Paul ? – Oui, je ___ connais bien.|le|le;lui;y;en|«Connaître quelqu’un»: direktes Objekt, also le.
*B1|Tu as parlé à tes parents ? – Oui, je ___ ai parlé hier.|leur|les;leur;y;en|«Parler à quelqu’un», Mehrzahl: leur.
*B2|Ce projet, je m’___ intéresse depuis longtemps.|y|en;y;le;lui|«S’intéresser à quelque chose» wird zu «s’y intéresser».
*C1|Des preuves ? Il ne m’___ a fourni aucune.|en|en;y;les;leur|«Aucune (preuve)»: Menge, also en: il ne m’en a fourni aucune.
B1|Tu veux du café ? – Non merci, j’___ ai déjà bu.|en||«Du café» ist eine Teilmenge: en.
B1|Vous êtes allés en Bretagne ? – Oui, nous ___ sommes allés en mai.|y||Ort: y.
B2|Elle a besoin de ces documents ? – Oui, elle ___ a besoin ce soir.|en|les;en;y;leur|«Avoir besoin de»: en.
B2|Ces photos, je ___ ai déjà montrées. (à ma sœur; zwei Pronomen)|les lui||Direktes Objekt vor indirektem: je les lui ai montrées.
B2|Tu tiens à cette idée ? – Oui, j’___ tiens beaucoup.|y||«Tenir à quelque chose»: y.
B2|Il faut réfléchir aux conséquences. Il faut ___ réfléchir.|y|en;les;y;leur|«Réfléchir à quelque chose»: y, direkt vor dem Infinitiv.
B2|Le directeur ? Je ne me souviens pas de ___.|lui|le;lui;en;y|Bei Personen nach «de» steht das betonte Pronomen: de lui.
B2|Donne-___ deux ! (à moi, des pommes)|m’en|moi-en;m’en;me les;en moi|Imperativ: moi + en wird zu m’en.
B1|J’ai invité mes voisins, mais je ne ___ connais pas encore très bien.|les|les;leur;eux;en|«Connaître quelqu’un»: direktes Objekt, Mehrzahl: les.
B1|Ma grand-mère est malade : je vais ___ téléphoner ce soir.|lui||Man sagt «téléphoner à quelqu’un», anders als «jemanden anrufen»: also lui.
B2|Tes clés sont sur la table : n’oublie pas de ___ prendre.|les||«Prendre quelque chose»: direktes Objekt, also les, direkt vor dem Infinitiv.
B2|Il a deux frères et moi, j’___ ai trois.|en||Steht am Ende nur eine Zahl, braucht es «en»: j’en ai trois.
B2|Mon chef m’a fait une remarque, mais je n’___ ai pas fait attention.|y||«Faire attention à quelque chose»: y.
B2|Nos voisins voulaient notre échelle. Nous ___ avons prêtée. (l’échelle, aux voisins)|la leur||Direktes vor indirektem Objekt in der dritten Person: nous la leur avons prêtée.
B2|Le livre est à Nadia. Rends-___ demain !|le-lui|lui-le;la-lui;le-lui;lui-en|Beim bejahten Imperativ stehen die Pronomen hinter dem Verb, direktes zuerst: rends-le-lui.
B2|Les examens ? Ne m’___ parle pas !|en|y;en;les;leur|«Parler de quelque chose»: en. Beim verneinten Imperativ steht das Pronomen vor dem Verb.
B2|Mes amis du Québec me manquent : je pense souvent à ___.|eux||«Penser à» + Person: betontes Pronomen, à eux. Nicht «je leur pense».
C1|Il ___ veut encore à son ancien chef de l’avoir licencié.|en|y;lui;le;en|«En vouloir à quelqu’un» heisst «jemandem böse sein». Das «en» gehört fest dazu.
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
B1|Le quartier ___ j’ai grandi est très calme.|où;dans lequel||Ort: où.
B1|Les articles ___ j’ai lus étaient intéressants.|que||Direktes Objekt: que.
B2|C’est un problème ___ il faut réfléchir.|auquel|auquel;dont;que;lequel|«Réfléchir à» + lequel wird zu auquel.
B2|___ m’inquiète, c’est le manque de moyens.|ce qui||Subjekt ohne Bezugswort: ce qui.
B2|Dis-moi ___ tu as besoin.|ce dont|ce que;ce dont;dont;ce qui|«Avoir besoin de» ohne Bezugswort: ce dont.
B2|La cause pour ___ je m’engage me tient à cœur.|laquelle||Präposition + weibliche Sache: laquelle.
B2|Les collègues avec ___ je travaille sont sympathiques.|qui;lesquels;lesquelles||Bei Personen nach Präposition: qui (oder lesquels, lesquelles).
B2|C’est une décision ___ les conséquences seront lourdes.|dont|dont;que;laquelle;où|«Les conséquences de la décision»: dont.
B1|Le train ___ part à 7 h 12 est toujours bondé.|qui||Subjekt des Nebensatzes: qui.
B1|Je me souviens du jour ___ nous nous sommes rencontrés.|où|où;quand;que;dont|Nach einer Zeitangabe wie «le jour» steht «où», nicht «quand».
B2|C’est exactement ___ je voulais dire.|ce que||Direktes Objekt ohne Bezugswort: ce que.
B2|Les outils avec ___ il travaille appartiennent à son père.|lesquels||Präposition + männliche Sache in der Mehrzahl: lesquels.
B2|La passion à ___ elle consacre ses week-ends lui coûte cher.|laquelle||«Consacrer du temps à»: à + weibliche Sache, also à laquelle.
B2|Voici les critères ___ nous tenons le plus. (tenir à)|auxquels||À + lesquels verschmilzt zu auxquels.
B2|Il a neigé toute la nuit, ___ a ravi les enfants.|ce qui|ce que;qui;ce qui;lequel|Bezug auf die ganze Aussage und Subjekt: ce qui.
B2|Le voisin ___ le chien aboie sans cesse a reçu une lettre.|dont|qui;dont;que;auquel|«Le chien du voisin»: dont. Es entspricht hier «dessen», aber der Artikel bleibt: dont le chien.
C1|Le parc au milieu ___ se trouve l’étang ferme à la tombée de la nuit.|duquel||Nach «au milieu de» steht nicht «dont», sondern de + lequel: duquel.
C1|Il n’a pas répondu, ce ___ je m’attendais d’ailleurs.|à quoi|que;dont;qui;à quoi|«S’attendre à», Bezug auf die ganze Aussage: ce à quoi.
`,
  },
  {
    id: 'passe',
    title: 'Vergangenheitszeiten',
    rule: 'Das passé composé erzählt abgeschlossene Ereignisse, das imparfait beschreibt Zustände, Gewohnheiten und Hintergründe. Das plus-que-parfait steht für das, was davor geschah. Bei «depuis» mit andauernder Handlung steht im Französischen das Präsens oder das imparfait.',
    examples: ['Il pleuvait quand je suis sorti.', 'Elle avait déjà mangé quand il est arrivé.', 'J’habite ici depuis dix ans.'],
    lines: `
*A2|Hier, nous ___ au cinéma.|sommes allés|irons;sommes allés;avons allé;allons|Abgeschlossenes Ereignis, «aller» mit être: nous sommes allés.
*B1|Quand j’étais petit, je ___ (jouer) souvent dehors.|jouais||Gewohnheit in der Vergangenheit: imparfait.
*B2|Quand elle est arrivée, le train ___ (partir, déjà) depuis dix minutes.|était déjà parti||Vorzeitigkeit: plus-que-parfait: était déjà parti.
*C1|Cela faisait deux heures qu’il ___ quand le téléphone a sonné.|attendait|attendait;a attendu;avait attendu;attend|Andauernde Handlung vor einem Zeitpunkt der Vergangenheit: imparfait.
B1|Je ___ (dormir) quand tu as appelé.|dormais||Hintergrundhandlung: imparfait.
B1|Soudain, la lumière ___ (s’éteindre).|s’est éteinte;s’éteignit||Plötzliches Ereignis: passé composé, angeglichen an «la lumière».
B2|Il travaille ici ___ 2019.|depuis|depuis;pendant;il y a;dès que|Die Handlung dauert an: depuis.
B2|Nous avons vécu à Rome ___ trois ans, puis nous sommes rentrés.|pendant|depuis;pendant;dès;en|Abgeschlossene Dauer: pendant.
B2|J’ai retrouvé les clés que j’___ (perdre) la veille.|avais perdues||Vorzeitigkeit, angeglichen an «les clés»: avais perdues.
B2|À l’époque, on ne ___ pas encore d’Internet.|parlait|parlait;a parlé;avait parlé;parlerait|Zustand in der Vergangenheit: imparfait.
B2|Elle a commencé ses études ___ deux ans.|il y a|depuis;il y a;pendant;dans|Zeitpunkt vor heute: il y a.
B2|Il m’a dit qu’il ___ (finir) son rapport la semaine précédente.|avait fini||Vorzeitigkeit in der indirekten Rede: plus-que-parfait.
B1|Nous ___ (manger) tranquillement quand quelqu’un a frappé à la porte.|mangions||Hintergrundhandlung: imparfait. Vor «i» braucht es kein zusätzliches e: mangions.
B1|Samedi dernier, elle ___ (prendre) le premier train pour Genève, puis elle a visité un musée.|a pris||Einmaliges, abgeschlossenes Ereignis: passé composé.
B1|Avant, il y ___ (avoir) une boulangerie au coin de la rue.|avait||Zustand in der Vergangenheit: imparfait, il y avait.
B2|En rentrant du travail, j’ai compris qu’on ___ (fouiller) mes affaires pendant mon absence.|avait fouillé||Das Durchsuchen geschah vorher: plus-que-parfait.
B2|Nous ___ ici depuis trois ans et nous nous y plaisons beaucoup.|habitons|habitons;avons habité;habitions;avions habité|«Depuis» und die Situation dauert heute noch an: présent.
B2|Ce matin, elle ___ (descendre) les poubelles avant de partir.|a descendu||Mit direktem Objekt steht «descendre» mit avoir: elle a descendu les poubelles.
B2|Nous ___ sortir quand le téléphone a sonné.|allions|sommes allés;étions allés;allions;irions|«Wir wollten gerade …»: futur proche in der Vergangenheit, aller im imparfait + Infinitiv.
B2|Il ___ à Lausanne pendant dix ans avant de rentrer au Québec.|a vécu|vivait;a vécu;vit;vive|Abgeschlossene Dauer mit «pendant»: passé composé, nicht imparfait.
B2|Quand les pompiers sont arrivés, il n’y avait plus de flammes : les voisins ___ (éteindre, déjà) le feu.|avaient déjà éteint||Vorzeitigkeit: plus-que-parfait. «Déjà» steht zwischen Hilfsverb und Partizip.
C1|Le vieil homme se leva, ___ son chapeau et sortit sans un mot.|prit|prenait;a pris;prenne;prit|Literarische Erzählung: Kette von Ereignissen im passé simple, il prit.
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
*B2|Il avait promis qu’il ___ (revenir) bientôt.|reviendrait;allait revenir||Zukunft aus Sicht der Vergangenheit: conditionnel présent.
*C1|Elle m’a demandé ce que je ___ si j’avais été à sa place.|aurais fait|ferais;aurais fait;avais fait;ferai|Irreal in der Vergangenheit: conditionnel passé.
B1|Le médecin lui a conseillé ___ se reposer.|de||Aufforderung in der indirekten Rede: de + Infinitiv.
B1|Je ne sais pas ___ il veut.|ce qu’|qu’est-ce qu’;ce qu’;qu’;quoi|«Qu’est-ce que» wird zu «ce que».
B2|Elle a dit qu’elle ___ malade la semaine d’avant.|avait été|a été;avait été;serait;soit|Vorzeitigkeit: plus-que-parfait.
B2|Il a annoncé qu’il partirait ___. («demain»)|le lendemain;le jour suivant;le jour d’après||Aus «demain» wird «le lendemain».
B2|Le journaliste a demandé au maire ___ il comptait faire. (« Qu’est-ce que vous comptez faire ? »)|ce qu’||«Qu’est-ce que vous comptez faire ?» wird zu «ce qu’il comptait faire».
B2|Hier, elle a répondu qu’elle ne ___ (savoir) pas encore.|savait||Présent wird in der Vergangenheit zum imparfait.
B2|Avant de m’engager, en 2015, on m’a demandé si j’___ déjà travaillé à l’étranger.|avais|ai;avais;aurais;aie|Passé composé wird zum plus-que-parfait.
B2|Ils nous ont dit de ne pas ___ (s’inquiéter).|nous inquiéter||Infinitiv mit angepasstem Reflexivpronomen: nous inquiéter.
B1|Le jour de notre rencontre, il m’a demandé où j’___ (habiter).|habitais||Aus dem Präsens der direkten Frage wird nach «il a demandé» das imparfait.
B1|Je me demande ___ il arrivera : ce soir ou demain ? (wann)|quand||Indirekte Frage: Fragewort + normale Wortstellung, ohne «est-ce que».
B2|Elle m’a promis qu’elle ___ (envoyer) le dossier dès le lendemain.|enverrait;allait envoyer||Zukunft aus Sicht der Vergangenheit: conditionnel présent. Der Stamm ist enverr-.
B2|Le témoin a affirmé qu’il n’___ (voir) personne ce soir-là.|avait vu||Vorzeitigkeit nach «il a affirmé»: plus-que-parfait.
B2|« Qu’est-ce qui s’est passé ? » Il veut savoir ___ s’est passé.|ce qui|ce qui;qu’est-ce qui;ce que;quoi|«Qu’est-ce qui» (Subjekt) wird in der indirekten Frage zu «ce qui».
B2|« Taisez-vous ! » Elle leur a ordonné ___.|de se taire|à se taire;de vous taire;de se taire;se taire|Befehl in der indirekten Rede: de + Infinitiv, das Reflexivpronomen passt sich an: se.
B2|Il m’a dit qu’il était arrivé ___. (« hier »)|la veille;le jour d’avant;le jour précédent||Aus «hier» wird in der indirekten Rede «la veille».
B2|En 2019, il a dit qu’il partirait ___. (« la semaine prochaine »)|la semaine suivante|la semaine prochaine;la semaine suivante;la prochaine semaine;la semaine passée|«Prochain» gilt nur von heute aus. Von damals aus heisst es «la semaine suivante».
B2|L’employé nous a expliqué que le musée ___ (fermer) à 18 heures tous les jours.|fermait;ferme||Présent wird nach einem Verb in der Vergangenheit zum imparfait. Gilt die Aussage heute noch, ist auch das présent möglich.
C1|Il a prétendu qu’il ___ (finir) avant midi si on l’avait aidé.|aurait fini||Irreale Vergangenheit bleibt in der indirekten Rede unverändert: conditionnel passé.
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
B2|Tes clés ? Je les ai ___ (mettre) sur la table.|mises||«Les» steht davor und meint «les clés»: mises.
B2|Des pommes ? J’en ai ___ trois.|mangé|mangé;mangées;mangés;manger|Nach «en» keine Angleichung.
B2|Elle s’est ___ les dents.|brossé|brossé;brossée;brossées;brosser|Direktes Objekt «les dents» steht dahinter: brossé.
B2|Quelle solution avez-vous ___ (choisir) ?|choisie||«Quelle solution» steht davor: choisie.
B2|La lettre a été ___ (envoyer) hier.|envoyée||Passiv mit être: Angleichung an «la lettre».
B2|Les efforts que j’ai ___ (faire) ont payé.|faits||«Les efforts» steht davor, männliche Mehrzahl: faits.
B1|Mes parents sont ___ (partir) en Valais pour le week-end.|partis||Mit être: Angleichung an «mes parents», männliche Mehrzahl.
B1|Elle a ___ trois heures au téléphone.|passé|passée;passées;passer;passé|Mit avoir gleicht man nie dem Subjekt an, und «trois heures» steht dahinter: passé.
B2|La tarte que tu as ___ (faire) était délicieuse.|faite||«Que» steht für «la tarte» und davor: faite. Man hört das t.
B2|Ces chansons, je les ai ___ (apprendre) à l’école.|apprises||«Les» steht davor und meint «ces chansons»: apprises.
B2|Combien de photos as-tu ___ (prendre) ?|prises||Das direkte Objekt «combien de photos» steht vor dem Verb: prises.
B2|Pendant des années, elles se sont ___ (écrire) chaque semaine.|écrit||«Écrire à quelqu’un»: «se» ist indirekt, also keine Angleichung.
B2|Les vacances se sont bien ___.|passées|passées;passé;passés;passer|«Se passer» richtet sich nach dem Subjekt «les vacances», weibliche Mehrzahl.
B2|Voilà la lettre qu’elle m’a ___ (remettre) avant son départ.|remise||Direktes Objekt «la lettre» steht davor: remise.
C1|Les chaussures qu’elle s’est ___ lui font mal aux pieds.|achetées|acheté;achetée;achetées;acheter|«Que» (les chaussures) ist direktes Objekt und steht davor: achetées. «Se» ist indirekt.
C1|Elle s’est ___ couper les cheveux.|fait|faite;fait;faits;faire|«Fait» bleibt vor einem Infinitiv immer unverändert.
`,
  },
  {
    id: 'conn',
    title: 'Konnektoren',
    rule: 'Konnektoren zeigen den Gedankengang. Grund: car, puisque, en raison de, grâce à (positiv), à cause de (negativ). Folge: donc, c’est pourquoi, par conséquent. Gegensatz: cependant, en revanche, alors que. Einräumung: bien que + Subjonctif, malgré + Nomen, pourtant. Ziel: afin de + Infinitiv.',
    examples: ['Malgré la pluie, ils sont sortis.', 'Il est tard, c’est pourquoi je rentre.', 'Grâce à toi, j’ai réussi.'],
    lines: `
*A2|Je reste à la maison ___ je suis malade.|parce que|parce que;donc;malgré;pour|Grund: parce que.
*B1|Il pleuvait très fort, ___ nous avons mangé dehors.|pourtant|donc;pourtant;car;parce que|Gegen die Erwartung: pourtant.
*B2|___ les critiques, le projet a été adopté.|malgré|bien que;malgré;pourtant;alors que|Vor einem Nomen: malgré.
*C1|Ce projet a des défauts ; il n’en est pas ___ utile, et nous le soutiendrons.|moins|plus;moins;pourtant;autant|«Il n’en est pas moins …» heisst «ist dennoch …».
B1|___ ton aide, j’ai terminé à temps.|grâce à|à cause de;grâce à;faute de;afin de|Positiver Grund: grâce à.
B1|Le vol a été annulé ___ du brouillard.|à cause|grâce;à cause;malgré;en vue|Negativer Grund: à cause de.
B2|Elle travaille beaucoup ___ de payer ses études.|afin|afin;malgré;faute;à cause|Ziel mit Infinitiv: afin de.
B2|Les loyers augmentent. ___, beaucoup de familles quittent la ville.|par conséquent|en revanche;par conséquent;pourtant;sinon|Folge: par conséquent.
B2|Mon frère adore la ville, ___ moi, je préfère la campagne.|alors que;tandis que|puisque;alors que;afin que;de sorte que|Gegenüberstellung: alors que.
B2|___ vous êtes tous là, commençons.|puisque|bien que;puisque;malgré;quoique|Bekannter Grund: puisque.
B2|___ de moyens, l’association a dû fermer.|faute|faute;grâce;afin;au lieu|«Mangels»: faute de.
B2|Non seulement c’est cher, ___ c’est inefficace.|mais en plus;mais en outre|mais en plus;donc;or;ou bien|«Nicht nur …, sondern auch»: non seulement … mais en plus.
B1|___ il pleuvait, nous avons joué aux cartes. (da, fünf Buchstaben)|comme||Steht der Grund am Satzanfang, nimmt man «comme», nicht «parce que».
B1|D’abord, on épluche les pommes ; ___, on les coupe en morceaux.|ensuite|pourtant;car;sinon;ensuite|Reihenfolge: d’abord, ensuite, enfin.
B1|Dépêche-toi, ___ tu vas rater ton train. (sonst)|sinon;autrement;sans quoi||«Sonst»: sinon.
B2|Le restaurant est minuscule ; ___, on y mange très bien. (jedoch, ein Wort, beginnt mit «c»)|cependant||Gegensatz, etwas formeller als «mais»: cependant.
B2|___ de prendre l’avion, ils ont traversé l’Europe en train. (statt)|au lieu;plutôt que||«Statt zu»: au lieu de + Infinitiv.
B2|Tu peux emprunter ma voiture, ___ tu fasses le plein.|pourvu que|pourvu que;puisque;tandis que;parce que|«Pourvu que» (vorausgesetzt, dass) + Subjonctif. «Fasses» verrät es.
B2|L’hôtel est bien situé. ___, le petit déjeuner est compris.|de plus|en revanche;pourtant;de plus;sinon|Ein zweites Argument in dieselbe Richtung: de plus.
B2|Le budget est épuisé ; ___ dit, le projet s’arrête ici. (anders gesagt)|autrement||«Anders gesagt»: autrement dit.
C1|Pour voter, il faut être inscrit ; ___ Karim ne l’est pas, il ne pourra donc pas voter.|or|car;or;sinon;ainsi|«Or» (nun aber) führt die entscheidende Tatsache ein, aus der man etwas folgert.
C1|Il n’a pas répondu, ___ par oubli, soit par prudence.|soit||«Entweder … oder»: soit … soit.
`,
  },
  {
    id: 'prep',
    title: 'Verben mit Präpositionen',
    rule: 'Viele Verben verlangen eine feste Präposition vor dem Infinitiv. Mit «à»: réussir à, hésiter à, s’habituer à, parvenir à. Mit «de»: essayer de, refuser de, éviter de, permettre de. Ohne Präposition: vouloir, pouvoir, devoir, espérer, préférer. Am besten lernt man das Verb gleich mit der Präposition.',
    examples: ['Il a réussi à la convaincre.', 'Nous avons décidé de partir.', 'J’espère te revoir.'],
    lines: `
*A2|J’ai commencé ___ apprendre le français.|à|à;sur;pour;en|Commencer à + Infinitiv.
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
B1|Elle apprend ___ conduire depuis trois mois.|à||Apprendre à + Infinitiv.
B1|J’ai envie ___ manger une fondue ce soir.|de||Avoir envie de + Infinitiv.
B1|Il a essayé ___ m’expliquer la règle.|de|à;pour;–;de|Essayer de + Infinitiv.
B2|Je cherche ___ joindre le service après-vente depuis ce matin.|à||«Chercher à» + Infinitiv heisst «versuchen zu».
B2|Je tiens ___ vous remercier pour votre accueil.|à||«Tenir à» + Infinitiv: Wert darauf legen. Nützlich im formellen Brief.
B2|Après des heures de discussion, nous avons fini ___ nous mettre d’accord.|par|par;de;à;pour|«Finir par» heisst «schliesslich etwas tun». «Finir de» heisst «etwas beenden».
B2|Il faut permettre aux élèves ___ s’exprimer librement.|de||Permettre à quelqu’un de + Infinitiv.
B2|Elle rêve ___ ouvrir sa propre librairie.|d’||Rêver de + Infinitiv, vor Vokal d’.
B2|J’ai attendu ___ bus pendant une heure.|le|au;du;le;sur le|«Attendre» hat ein direktes Objekt, anders als «warten auf».
C1|Nous nous attendons ___ ce que la situation s’améliore.|à||S’attendre à ce que + Subjonctif.
`,
  },
  {
    id: 'part',
    title: 'Passiv, Gérondif und Partizip',
    rule: 'Passiv: être in der passenden Zeit + Partizip, der Handelnde folgt mit «par». Der gérondif (en + -ant) zeigt Gleichzeitigkeit, Mittel oder Bedingung und bezieht sich auf das Subjekt. Das participe présent ohne «en» drückt oft einen Grund aus und wirkt formell.',
    examples: ['La loi a été votée par le Parlement.', 'On apprend en faisant des erreurs.', 'Étant malade, il est resté chez lui.'],
    lines: `
*A2|Ce gâteau est fait ___ ma grand-mère.|par|par;de;sur;en|Handelnde Person im Passiv: par.
*B1|Il écoute de la musique en ___ (travailler).|travaillant||Gérondif: en travaillant.
*B2|La nouvelle loi ___ votée hier soir.|a été|est;a été;sera;a|Passiv im passé composé: a été votée.
*C1|Une fois les travaux ___, la rue rouvrira.|terminés|terminant;terminés;terminer;en terminant|Partizipialsatz: angeglichen an «les travaux».
B1|Elle s’est blessée en ___ (faire) du ski.|faisant||Gérondif von faire: en faisant.
B1|Les billets ___ (vendre, présent, passif) en ligne.|sont vendus||Passiv im Präsens: sont vendus.
B2|Le pont ___ construit l’année prochaine.|sera|sera;soit;était;a été|Passiv im Futur: sera construit.
B2|Ne ___ (connaître) personne, il se sentait seul.|connaissant||Participe présent mit Grund: ne connaissant personne.
B2|C’est en ___ (lire) beaucoup qu’on enrichit son vocabulaire.|lisant||Gérondif als Mittel: en lisant.
B2|Il faudrait que les règles ___ respectées par tous.|soient|sont;soient;seront;étaient|Passiv im Subjonctif: soient respectées.
B2|Les candidats ___ (avoir) réussi l’écrit passent l’oral.|ayant||Statt «qui ont réussi»: ayant réussi.
B2|Tout en ___ (savoir) la vérité, il n’a rien dit.|sachant||«Tout en» + gérondif drückt einen Gegensatz aus: tout en sachant.
B1|Elle s’est endormie en ___ (regarder) un film.|regardant||Gleichzeitigkeit: gérondif, en regardant.
B1|En ___ trop vite, il s’est étouffé.|mangeant|mangent;mangeant;manger;mangé|Gérondif: Stamm von «nous mangeons» + -ant, also mangeant.
B1|Cette chanson ___ (écrire, passé composé, passif) en 1968.|a été écrite||Passiv im passé composé: a été + Partizip, angeglichen an «cette chanson».
B2|Les résultats ___ (publier, futur, passif) la semaine prochaine.|seront publiés||Passiv im Futur: seront + Partizip, männliche Mehrzahl.
B2|N’___ (avoir) pas de voiture, nous faisons tout à vélo.|ayant||Participe présent mit Grund: n’ayant pas de voiture.
B2|En ___ (prendre) le tram, tu gagnerais vingt minutes.|prenant||Gérondif als Bedingung: en prenant heisst «wenn du nimmst».
B2|Au réveil, la place était couverte ___ neige.|de|par;à;en;de|Bei einem Zustand steht oft «de» statt «par»: couvert de neige.
B2|Ce plat ___ froid, avec un filet de citron.|se mange|se mange;mange;est mangeant;a mangé|Statt eines Passivs mit «man»: reflexives Verb, ce plat se mange froid.
B2|La réunion ___ (terminer), chacun est rentré chez soi.|terminée;étant terminée;s’étant terminée||Partizipialsatz mit eigenem Subjekt: angeglichen an «la réunion».
C1|Les personnes ___ en retard devront attendre l’entracte.|arrivant|en arrivant;arrivants;arrivant;arriver|Participe présent statt «qui arrivent». Es bleibt unverändert.
`,
  },
  {
    id: 'neg',
    title: 'Verneinung und Einschränkung',
    rule: 'Neben «ne … pas» gibt es ne … plus (nicht mehr), ne … jamais (nie), ne … rien, ne … personne, ne … aucun(e) und ne … ni … ni. «Ne … que» heisst «nur». Beim Infinitiv stehen beide Teile davor: ne pas fumer. «Personne» und «rien» können auch Subjekt sein.',
    examples: ['Je n’ai vu personne.', 'Il ne reste que deux places.', 'Personne n’est venu.'],
    lines: `
*A2|Je ne fume ___ depuis dix ans : j’ai arrêté.|plus|plus;personne;pas encore;rien|«Nicht mehr»: ne … plus.
*B1|Il ___ reste que deux places.|ne|ne;n’;en;pas|«Nur»: ne … que.
*B2|Je n’ai reçu ___ réponse à ma lettre.|aucune|aucune;aucun;personne;rien|«Keine einzige», weiblich: aucune.
*C1|Nul ___ censé ignorer la loi.|n’est|n’est;est;ne soit;n’ait|«Nul» als Subjekt steht immer mit «ne»: nul n’est censé.
B1|Il n’y a ___ dans la rue, elle est déserte. (niemand)|personne||«Niemand»: ne … personne.
B1|___ ne m’a prévenu. (niemand)|personne;nul||«Personne» als Subjekt: Personne ne m’a prévenu.
B2|Elle n’aime ___ le thé ni le café.|ni|ni;aucun;et;ou|«Weder … noch»: ne … ni … ni.
B2|Merci de ___ stationner devant la porte. (nicht)|ne pas||Beim Infinitiv stehen beide Teile davor.
B2|Nous n’avons ___ (nur) dix minutes.|que||«Nur»: ne … que.
B2|Je n’ai ___ compris à son explication.|rien|rien;personne;aucun;pas rien|«Nichts», steht zwischen Hilfsverb und Partizip.
B2|Ce n’est pas ___ cher, c’est aussi inutile.|seulement|rien;seulement;seul;aucun|«Nicht nur»: pas seulement.
B2|Il n’a pas ___ fini, il lui faut une heure. (noch)|encore||«Noch nicht»: ne … pas encore.
B1|Je n’ai ___ mangé une aussi bonne fondue. (nie)|jamais||«Nie»: ne … jamais. «Jamais» steht zwischen Hilfsverb und Partizip.
B1|Elle n’habite ___ ici, elle a déménagé en mai.|plus|pas encore;plus;jamais;que|«Nicht mehr»: ne … plus.
B1|___ n’est parfait dans ce monde. (nichts)|rien||«Rien» als Subjekt: Rien n’est parfait, ohne «pas».
B2|Elle a promis de ___ mentir. (nie mehr)|ne plus jamais;ne jamais plus||Beim Infinitiv stehen alle Teile der Verneinung davor: ne plus jamais mentir.
B2|Je n’ai vu ___ de mes collègues à la fête. (keinen einzigen)|aucun;aucune||«Kein einziger von»: aucun de.
B2|Ni lui ni sa sœur ___ viendront demain.|ne||Auch bei «ni … ni» am Satzanfang braucht das Verb ein «ne», aber kein «pas».
B2|Je n’ai trouvé mes lunettes ___.|nulle part|quelque part;partout;pas;nulle part|«Nirgends»: ne … nulle part.
B2|Il est parti sans ___ dire à personne. (nichts)|rien||Nach «sans» stehen «rien» und «personne» ohne «ne».
B2|Tu n’aimes pas les huîtres ? Moi ___. (ich auch nicht)|non plus|non plus;aussi;pas;aussi non|«Ich auch nicht»: moi non plus.
C1|Je crains qu’elle ___ soit déjà partie. (ich fürchte, dass sie schon weg ist; gehobener Stil)|ne||«Ne explétif» nach «craindre que»: Es verneint nichts.
`,
  },
  {
    id: 'nom',
    title: 'Artikel, Mengen und Vergleiche',
    rule: 'Nach Mengenangaben und nach der Verneinung steht «de» ohne Artikel: beaucoup de temps, pas de temps. Ausnahmen: la plupart des, bien des. Bei «être» bleibt der Artikel: ce n’est pas un problème. Vergleich: plus/moins/aussi + Adjektiv, plus de/autant de + Nomen, mieux für «besser» als Adverb, meilleur als Adjektiv.',
    examples: ['La plupart des gens sont d’accord.', 'Elle travaille mieux que moi.', 'Il y a autant de risques que d’avantages.'],
    lines: `
*A2|Je voudrais un peu ___ sucre.|de|de;du;des;le|Nach Mengenangaben: de.
*B1|Son deuxième roman est un ___ livre que le premier.|meilleur|mieux;meilleur;plus bon;bien|Adjektiv: meilleur.
*B2|La plupart ___ étudiants travaillent à côté.|des|de;des;les;d’|Ausnahme: la plupart des + Mehrzahl.
*C1|Plus on lit, ___ on fait de fautes.|moins|le moins;moins;de moins;au moins|«Je mehr …, desto weniger»: plus …, moins … (ohne Artikel).
B1|Nous n’avons pas ___ voiture. (kein Auto)|de||Nach der Verneinung: de.
B1|Elle parle français ___ que moi : elle a vécu à Paris.|mieux|meilleur;mieux;plus bien;bon|Adverb beim Verb: mieux.
B2|Il y a ___ de voitures qu’avant : la rue est plus calme.|moins|moins;aussi;mieux;plus|Weniger + Nomen: moins de.
B2|Ce quartier est ___ cher que le centre : les loyers sont identiques.|aussi|aussi;autant;tant;si|Gleichheit beim Adjektiv: aussi … que.
B2|Il gagne ___ que sa collègue, exactement le même salaire.|autant|aussi;autant;tant;même|Gleichheit beim Verb: autant que.
B2|Ce ne sont pas ___ touristes, ce sont des étudiants.|des|de;des;du;aux|Bei «être» bleibt der Artikel erhalten.
B2|Elle a ___ patience, elle ne s’énerve jamais.|beaucoup de|beaucoup de;beaucoup de la;très;bien de|Menge ohne Artikel: beaucoup de patience.
B2|La situation est de ___ en plus difficile.|plus||«Immer schwieriger»: de plus en plus difficile.
B1|Je ne bois jamais ___ café le soir.|de|du;des;de;au|Nach jeder Verneinung wird «du» zu «de», auch nach «jamais».
B1|Cette boulangerie est la ___ (bon, Superlativ) du quartier.|meilleure||«Bon» wird zu «meilleur», angeglichen an «la boulangerie»: la meilleure.
B1|Elle nage bien, mais sa sœur nage encore ___. (Steigerung)|mieux||«Bien» wird zu «mieux», nicht zu «plus bien».
B2|Il mange ___ viande que moi. (ebenso viel)|autant de||Gleichheit beim Nomen: autant de … que.
B2|Bien ___ gens ignorent cette règle.|des|de;des;les;d’|«Bien des» (sehr viele) behält den Artikel, anders als «beaucoup de».
B2|C’est le film le ___ intéressant de l’année : je me suis endormi. (am wenigsten)|moins||Superlativ nach unten: le moins intéressant.
B2|J’ai besoin ___ argent pour payer la caution. (ich brauche Geld)|d’|de l’;de;l’;d’|«Avoir besoin de» + Teilungsartikel: Es bleibt nur «de», vor Vokal d’.
B2|Il y a de moins en moins ___ abeilles dans nos jardins.|d’||Mengenangabe + de, vor Vokal d’.
B2|Le bruit est encore ___ que l’an dernier. (schlimmer, vier Buchstaben)|pire||«Schlimmer»: pire. «Plus pire» gibt es nicht.
C1|Plus il vieillit, ___ il devient drôle.|plus|plus;de plus;le plus;davantage|«Je …, desto …»: plus …, plus …, ohne Artikel.
`,
  },
  {
    id: 'temps',
    title: 'Futur und Zeitangaben',
    rule: 'Nach «quand», «dès que», «aussitôt que» und «tant que» steht bei Zukünftigem das Futur, nicht das Präsens wie im Deutschen. Das futur antérieur (aurai/serai + Partizip) zeigt, was vorher abgeschlossen sein wird. «Dans» = in (ab jetzt), «en» = innerhalb von (benötigte Zeit), «d’ici» = bis spätestens. «Il y a» = vor, «depuis» = seit, «pendant» = während.',
    examples: ['Dès que j’aurai fini, je t’appellerai.', 'Le bus part dans cinq minutes.', 'Elle a lu ce roman en deux jours.'],
    lines: `
B1|Ce soir, quand tu ___ (être) à la gare, envoie-moi un message.|seras||Das Ereignis liegt in der Zukunft: Nach «quand» steht das Futur, quand tu seras.
B1|Le train part ___ dix minutes : dépêche-toi !|dans|en;il y a;dans;pendant|Zeitpunkt in der Zukunft, ab jetzt gerechnet: dans.
B1|Elle a couru ses dix kilomètres ___ cinquante minutes.|en|dans;en;depuis;dès|Benötigte Zeit: en. «Dans» hiesse «in fünfzig Minuten, von jetzt an».
B1|Nous nous sommes mariés ___ douze ans. (vor)|il y a;voilà;voici||Zeitpunkt vor heute: il y a.
B2|Dès que j’___ (recevoir) votre réponse, je réserverai les billets.|aurai reçu||Zuerst die Antwort, dann das Buchen: futur antérieur für das, was vorher abgeschlossen ist.
B2|Dans un mois, nous ___ (terminer, bereits abgeschlossen) les travaux.|aurons terminé||Abgeschlossen zu einem Zeitpunkt in der Zukunft: futur antérieur.
B2|___ la fin de l’année, il aura remboursé toutes ses dettes.|d’ici|depuis;en;il y a;d’ici|«Bis spätestens»: d’ici, oft mit dem futur antérieur.
B2|Aussitôt qu’elle ___ (rentrer), nous passerons à table.|sera rentrée;rentrera||«Aussitôt que» + Futur. Das futur antérieur betont die Reihenfolge: sera rentrée.
B2|Tant qu’il ___, nous resterons à l’intérieur.|pleuvra|pleuvra;pleuve;aura plu;pleuvait|«Tant que» (solange) steht bei Zukünftigem mit dem Futur, nicht mit dem Subjonctif.
B2|J’apprends le français ___ trois ans et je continue avec plaisir. (seit)|depuis||Die Handlung dauert an: depuis + présent.
B2|Il a plu ___ toute la durée du festival. (während)|pendant;durant||Abgeschlossene Dauer: pendant.
B2|Quand vous ___ (lire) ce message, je serai déjà loin.|lirez;aurez lu||Beide Teile liegen in der Zukunft: quand vous lirez (oder aurez lu, «gelesen habt»).
C1|Le train est arrivé il y a une heure, mais sans Julie. Elle ___ sa correspondance, sans doute.|aura raté|ratera;raterait;aura raté;ratait|Vermutung über etwas Vergangenes: Das futur antérieur heisst hier «sie wird wohl verpasst haben».
C1|D’ici à ce que tu ___ (être) prêt, le film sera fini.|sois||«D’ici à ce que» verlangt den Subjonctif: que tu sois.
`,
  },
  {
    id: 'logique',
    title: 'Ursache, Folge, Ziel, Einräumung',
    rule: 'Folge: «si bien que» und «si/tellement … que» + Indikativ. Ursache: «à force de» + Infinitiv (durch ständiges …), «étant donné que» + Indikativ. Ziel: bei gleichem Subjekt «afin de» + Infinitiv, sonst «afin que» oder «pour que» + Subjonctif. Einräumung: «quoique» + Subjonctif, «en dépit de» + Nomen, «avoir beau» + Infinitiv (noch so sehr), «quitte à» + Infinitiv (selbst wenn man dafür …).',
    examples: ['Il a beau crier, personne ne l’entend.', 'Il y avait du brouillard, si bien que l’avion n’a pas décollé.', 'Je partirai tôt, quitte à attendre à la gare.'],
    lines: `
B1|Il fait ___ froid que le lac a gelé. (so)|si;tellement||Folge nach einem Adjektiv: si (oder tellement) … que + Indikativ.
B1|Elle parle lentement pour que tout le monde la ___ (comprendre).|comprenne||Zwei verschiedene Subjekte: pour que + Subjonctif.
B2|Il a neigé toute la nuit, ___ les écoles sont fermées.|si bien que|pour que;si bien que;bien que;à moins que|«So dass» (tatsächliche Folge): si bien que + Indikativ. Die anderen verlangen den Subjonctif.
B2|___ répéter la même phrase, il a fini par la retenir.|à force de|afin de;faute de;quitte à;à force de|«Durch ständiges Wiederholen»: à force de + Infinitiv.
B2|J’ai ___ chercher partout, je ne trouve pas mes clés. (so sehr ich auch suche)|beau||«Avoir beau» + Infinitiv: Man tut etwas vergeblich. «Beau» bleibt unverändert.
B2|Je vous envoie un plan afin que vous ___ (pouvoir) nous trouver facilement.|puissiez||«Afin que» + Subjonctif, weil die Subjekte verschieden sind: que vous puissiez.
B2|Quoiqu’il ___ (faire) froid, ils se baignent dans l’Aar.|fasse||«Quoique» heisst «obwohl» und steht wie «bien que» mit dem Subjonctif.
B2|Elle dira la vérité, ___ perdre son poste.|quitte à|quitte à;afin de;à force de;faute de|«Selbst wenn sie dafür …»: quitte à + Infinitiv. Sie nimmt das Risiko in Kauf.
B2|___ votre patience, nous avons trouvé une solution.|grâce à|à cause de;faute de;grâce à;en dépit de|Die Ursache ist positiv: grâce à.
B2|Le toit fuyait depuis des mois, d’___ ces taches au plafond. (daher)|où||«D’où» + Nomen nennt kurz die Folge, ganz ohne Verb.
B2|Étant ___ que la salle est trop petite, le concert aura lieu dehors. (da)|donné||«Étant donné que» + Indikativ: ein Grund, den alle kennen.
C1|En ___ du mauvais temps, le marché a eu lieu. (trotz)|dépit||«En dépit de» bedeutet dasselbe wie «malgré», ist aber formeller.
C1|Elle s’est placée de façon ___ voir toute la scène.|à|de;à;que;pour|«So, dass sie sehen konnte»: de façon à + Infinitiv.
C1|___ intelligent qu’il soit, il ne peut pas tout savoir.|si|très;tant;autant;si|«So klug er auch ist»: si + Adjektiv + que + Subjonctif.
`,
  },
  {
    id: 'relief',
    title: 'Hervorhebung und Satzbau',
    rule: '«C’est … qui» hebt das Subjekt hervor, «c’est … que» alles andere. Das Verb richtet sich nach der Person: c’est moi qui suis. Auch möglich: ce qui …, c’est … Kurze Adverbien stehen zwischen Hilfsverb und Partizip. Formelle Fragen haben Inversion: Le musée ferme-t-il ? Manche Adjektive ändern je nach Stellung den Sinn: un ancien hôtel (ehemalig), un hôtel ancien (alt).',
    examples: ['C’est à Bruxelles que je l’ai connue.', 'Ce qui compte, c’est l’envie d’apprendre.', 'Il a vite compris.'],
    lines: `
B1|C’est mon frère ___ a réparé le vélo.|qui||Das Subjekt wird hervorgehoben: c’est … qui.
B1|J’ai ___ cette nuit.|très bien dormi|très bien dormi;très dormi bien;bien très dormi;dormi bien très|Kurze Adverbien stehen zwischen Hilfsverb und Partizip: j’ai très bien dormi.
B2|C’est à Genève ___ ils se sont rencontrés.|qu’|où;qui;qu’;dont|Hervorhebung eines Ortes: c’est à Genève que. «Où» ist hier die typische Falle.
B2|C’est moi qui ___ (être) responsable de ce projet.|suis||Das Verb richtet sich nach «moi», also erste Person: c’est moi qui suis.
B2|Pour une fois, c’est vous qui ___ (avoir) raison.|avez||Das Verb richtet sich nach «vous»: c’est vous qui avez.
B2|___ me plaît dans ce métier, c’est le contact avec les gens.|ce qui||Hervorhebung des Subjekts: ce qui …, c’est …
B2|Ce ___ je rêve, c’est d’une semaine sans téléphone.|dont||«Rêver de»: ce dont je rêve, c’est de …
B2|Où ___ acheter des billets ? (formelle Frage)|peut-on|on peut;peut-on;peut on;peuvent-on|Formelle Frage: Inversion mit Bindestrich, peut-on.
B2|À quelle heure le musée ferme-t-___ ?|il||Das Nomen bleibt vorne, das Pronomen nimmt es nach dem Verb wieder auf: ferme-t-il.
B2|C’est mon ___ : j’ai rendu les clés en juin.|ancien appartement|appartement ancien;appartement vieux;nouvel appartement;ancien appartement|Vor dem Nomen heisst «ancien» «ehemalig», dahinter «alt, antik».
B2|Elle a construit cette cabane de ses ___ mains. (eigenen)|propres||Vor dem Nomen heisst «propre» «eigen», dahinter «sauber»: les mains propres.
B2|Il a marqué l’histoire de la médecine : c’était un ___.|grand homme|grand homme;homme grand;homme haut;haut homme|«Un grand homme» ist bedeutend, «un homme grand» ist gross gewachsen.
C1|Peut-être ___ raison : vérifions. (gehobener Stil)|a-t-elle|elle a;a elle;a-t-elle;est-elle|Nach «peut-être» am Satzanfang steht geschrieben die Inversion. Gesprochen: peut-être qu’elle a raison.
C1|À peine étions-___ sortis que l’orage a éclaté.|nous||Nach «à peine» am Satzanfang steht die Inversion: à peine étions-nous sortis que …
`,
  },
  {
    id: 'verbes',
    title: 'Unregelmässige Verben',
    rule: 'Lerne die Stämme in Gruppen. Présent: Oft weicht «nous» ab (nous buvons, ils boivent). Futur: être ser-, avoir aur-, aller ir-, faire fer-, voir verr-, envoyer enverr-, venir viendr-, pouvoir pourr-, falloir faudr-. Subjonctif: Stamm der «ils»-Form (ils boivent, que je boive), aber «nous» und «vous» wie im imparfait (que nous buvions). Eigene Formen: sois, aie, aille, fasse, puisse, sache, veuille, vaille.',
    examples: ['Ils doivent partir.', 'Je t’enverrai une photo.', 'Il faut que tu saches nager.'],
    lines: `
B1|Ils ___ (boire, présent) trop de café.|boivent||Boire: nous buvons, vous buvez, ils boivent.
B1|Vous ___ (dire, présent) toujours la même chose.|dites||Dire: vous dites. Ebenso unregelmässig: vous faites, vous êtes.
B1|Demain, il ___ (falloir, futur) se lever tôt.|faudra||Falloir im Futur: il faudra.
B1|Elle a ___ un message de l’école.|reçu|reçue;reçu;recevu;reçoit|Recevoir: reçu. Mit avoir und nachgestelltem Objekt gibt es keine Angleichung.
B2|Les enfants ___ (craindre, présent) l’orage.|craignent||Craindre: je crains, nous craignons, ils craignent. Ebenso peindre und éteindre.
B2|J’___ (envoyer, futur) les invitations dimanche.|enverrai||Envoyer hat im Futur den Stamm enverr-: j’enverrai.
B2|Ne t’inquiète pas, je te ___ (tenir, futur) au courant.|tiendrai||Tenir geht wie venir: je tiendrai.
B2|Il est temps que tu ___ (savoir, subjonctif) la vérité.|saches||Savoir hat einen eigenen Stamm im Subjonctif: que tu saches.
B2|Elle ___ (vivre, passé composé) dix ans au Sénégal.|a vécu||Vivre: Partizip vécu.
B2|Il faudrait que nous ___ (boire, subjonctif) davantage d’eau.|buvions||Bei «nous» gleicht der Subjonctif dem imparfait: que nous buvions, nicht «boivions».
B2|Il ___ (s’asseoir, passé composé) au premier rang.|s’est assis||S’asseoir: Partizip assis, mit être.
B2|Ces familles ___ des étudiants étrangers.|accueillent|accueillissent;accueuillent;accueillaisent;accueillent|Accueillir geht im Präsens wie ein Verb auf -er: j’accueille, ils accueillent.
C1|Les deux voisins ont enfin ___ leur conflit.|résolu|résolu;résous;résolvu;résoudu|Résoudre: Partizip résolu.
C1|Je doute que ce vieux vélo ___ (valoir, subjonctif) cent francs.|vaille||Valoir im Subjonctif: qu’il vaille.
`,
  },
  {
    id: 'homo',
    title: 'Gleich klingende Wörter',
    group: 'spelling',
    rule: 'Mach die Ersatzprobe. «A» lässt sich durch «avait» ersetzen, «à» nicht. «Ou» heisst «oder» (ou bien), «où» fragt nach Ort oder Zeit. «Se» und «s’» gehören zu einem reflexiven Verb, «ce» und «c’» heissen «das». «Ses» = seine, «ces» = diese. «Leur» vor dem Verb heisst «ihnen» und bekommt nie ein s. «Quant à» = was … betrifft, «quand» = wann, wenn. «Sans» = ohne, «s’en» = se + en.',
    examples: ['Elle a mal à la tête.', 'Ces enfants cherchent leurs chaussures.', 'Quant à moi, je m’en vais.'],
    lines: `
A2|Elle ___ oublié son parapluie dans le tram.|a|à;as;a;ah|Ersatzprobe: «elle avait oublié» geht, also a ohne Akzent.
B1|Il reste du gâteau ___ partager.|à|a;à;as;ah|«Avait» passt hier nicht, also à mit Akzent.
B1|Je ne sais plus ___ j’ai garé la voiture.|où|ou;houx;août;où|Ort: où mit Akzent. «Ou» heisst «oder».
B1|Elles ___ demandent si le train est déjà parti.|se|se;ce;ceux;ça|«Se demander» ist reflexiv: se.
B1|Elle ___ rester si elle veut.|peut|peux;peu;peut;peuvent|«Il/elle peut» mit t, «je/tu peux» mit x, «peu» heisst «wenig».
B2|Paul a encore perdu ___ gants. (seine)|ses|ces;ses;c’est;s’est|Besitz: ses. «Ces gants» hiesse «diese Handschuhe».
B2|Regarde ___ nuages là-bas : l’orage arrive.|ces|ses;c’est;s’est;ces|Man zeigt auf etwas: ces, diese.
B2|Le public ___ levé pour applaudir. (hat sich)|s’est||«Se lever» im passé composé: s’est levé. Probe: je me suis levé.
B2|Les voisins ont vendu ___ deux voitures. (ihre)|leurs||Vor einem Nomen in der Mehrzahl: leurs mit s.
B2|Je ___ ai déjà répondu deux fois. (ihnen)|leur||Vor dem Verb ist «leur» ein Pronomen und bekommt nie ein s.
B2|Je crois ___ a changé d’avis. (dass sie)|qu’elle||Que + elle: qu’elle. Probe: «qu’il» geht auch.
B2|___ belle surprise ! (was für eine)|quelle||«Quel» gleicht sich dem Nomen an: quelle surprise.
B2|Marie viendra. ___ à son mari, il reste à la maison.|quant|quant;quand;qu’en;camp|«Was … betrifft»: quant à, mit t.
B2|J’ai adoré ce film. Et toi, ___ penses-tu ?|qu’en|quand;quant;qu’en;qu’on|«Penser quelque chose de»: que + en wird zu qu’en.
B2|Il faudrait dormir ___ et travailler moins.|davantage|d’avantage;davantage;d’avantages;davantages|«Mehr»: davantage, ein Wort ohne Apostroph. «Un avantage» ist ein Vorteil.
B2|Il est parti ___ dire au revoir.|sans|s’en;cent;sent;sans|«Ohne»: sans.
B2|Ce voyage ? Elle ne ___ souvient plus. (se + en)|s’en||«Se souvenir de quelque chose»: elle ne s’en souvient plus.
C1|___ tu dises, je te soutiendrai.|quoi que|quoi que;quoique;quoi;quel que|«Was auch immer»: quoi que, zwei Wörter. «Quoique» heisst «obwohl».
`,
  },
  {
    id: 'fin',
    title: 'Verbendungen, die gleich klingen',
    group: 'spelling',
    rule: '-er, -é, -ez klingen gleich, -ais, -ait, -aient ebenso. Setze zur Probe «vendre» ein. Passt «vendre», schreibst du -er (nach einer Präposition oder als zweites Verb). Passt «vendu», schreibst du -é und gleichst wenn nötig an. Bei «vous» steht -ez, im imparfait -ais, -ait, -aient. Verben auf -er enden im Präsens auf -e, -es, -e, die meisten anderen auf -s, -s, -t.',
    examples: ['Je vais vous aider.', 'Vous avez oublié de signer.', 'Ils travaillaient tard.'],
    lines: `
A2|Nous allons ___ (visiter) un château ce week-end.|visiter||Zweites Verb nach «aller»: Infinitiv. Probe: nous allons vendre.
B1|Il a encore ___ (oublier) son code.|oublié||Nach «avoir» steht das Partizip. Probe: il a vendu.
B1|Vous ___ (chanter, présent) très bien.|chantez||Subjekt «vous»: -ez.
B1|Elle est sortie sans ___ (fermer) la porte.|fermer||Nach einer Präposition steht der Infinitiv: sans fermer.
B1|Tu ___ (parler, présent) trop vite pour moi.|parles||Bei «tu» endet das Verb auf -s: tu parles.
B1|Autrefois, les paysans se ___ à cinq heures.|levaient|levait;levés;levaient;lever|Mehrzahl im imparfait: -aient. Man hört keinen Unterschied zu -ait.
B1|N’___ (oublier, Imperativ, vous) pas vos affaires dans le train.|oubliez||Imperativ mit «vous»: -ez.
B2|Je voudrais vous ___ une question.|poser|posez;poser;posé;posais|«Vous» ist hier Objekt, nicht Subjekt. Nach «je voudrais» steht der Infinitiv.
B2|Une fois le repas ___ (terminer), on débarrasse la table.|terminé||Partizip nach «une fois». Probe: une fois la maison vendue.
B2|Je te ___ (promettre, présent) de revenir.|promets||Verben auf -re wie mettre: je promets mit s, il promet ohne s.
B2|Quand j’étais étudiant, je ___ (travailler) dans un café.|travaillais||Gewohnheit: imparfait, bei «je» -ais.
B2|On ne ___ (voir, présent) rien d’ici.|voit||«On» verhält sich wie «il»: on voit mit t.
B2|Cela ne ___ à rien de crier.|sert|sers;serre;serres;sert|«Servir» bei «cela»: sert mit t. «Serre» kommt von «serrer».
B2|J’ai failli ___ (tomber) dans l’escalier.|tomber||Nach «faillir» (beinahe) steht der Infinitiv. Probe: j’ai failli vendre.
B2|Les documents ___ se trouvent en pièce jointe.|demandés|demandés;demander;demandez;demandaient|Partizip als Adjektiv, angeglichen an «les documents». Das Verb des Satzes ist «se trouvent».
B2|Demain, je t’___ dès mon arrivée.|appellerai|appellerais;appellerez;appellerai;appelé|Futur bei «je»: -ai ohne s. Mit s wäre es das conditionnel.
B2|Il nous a regardés ___ (passer) sans dire un mot.|passer||Nach «regarder quelqu’un» steht der Infinitiv: Er sah uns vorbeigehen.
C1|___ (intéresser) par votre annonce, je me permets de vous écrire. (Eine Frau schreibt.)|intéressée||Partizip, angeglichen an die Schreiberin: intéressée. Ein guter Briefanfang.
`,
  },
  {
    id: 'acc',
    title: 'Akzente und Doppelkonsonanten',
    group: 'spelling',
    rule: 'Viele Wörter sehen fast aus wie im Deutschen oder Englischen und schreiben sich doch anders: une adresse (ein d), un exemple (mit e), le langage (ohne u), agressif (ein g). É klingt geschlossen, è offen und steht oft vor einer Silbe mit stummem e: acheter, j’achète. Einige Verben verdoppeln dort den Konsonanten: nous appelons, tu appelles. Der Zirkumflex ersetzt oft ein altes s: hôpital, forêt.',
    examples: ['Voici ma nouvelle adresse.', 'Il s’appelle Noé et nous l’appelons souvent.', 'C’est un événement professionnel.'],
    lines: `
B1|Donnez-moi votre ___, je vous enverrai une carte. (Adresse)|adresse||Nur ein d, anders als im Englischen, und am Schluss ein e.
B1|Prenons un ___ concret. (Beispiel)|exemple||In der Mitte steht e, nicht a: exemple.
B1|Ils cherchent un ___ de trois pièces. (Wohnung, beginnt mit «a»)|appartement||Zwei p und ein e in der Mitte: appartement.
B1|Elle a passé trois jours à l’___. (Spital)|hôpital||Zirkumflex auf dem o. Er steht für das alte s in «hospital».
B1|Comment t’___-tu ? (heissen)|appelles||Vor stummem e wird das l verdoppelt: tu t’appelles.
B1|Elle ___ (acheter, présent) ses légumes au marché.|achète||Vor stummem e bekommt «acheter» einen accent grave: elle achète.
B2|Nous vous ___ dès que possible.|rappelons|rappellons;rappelons;rapelons;rappèlons|Bei «nous» hört man die Endung, also nur ein l: rappelons, aber il rappelle.
B2|L’entreprise veut ___ de nouveaux produits. (entwickeln, beginnt mit «d»)|développer||Ein l und zwei p: développer.
B2|Elle a quinze ans d’expérience ___. (beruflich)|professionnelle||Ein f, zwei s, zwei n, und weiblich mit -lle: professionnelle.
B2|Ce fauteuil est très ___. (bequem)|confortable||Mit n, nicht mit m wie in «komfortabel»: confortable.
B2|La ___ internet est mauvaise, je ne t’entends plus. (Verbindung)|connexion||Zwei n und ein x, anders als im Englischen: connexion.
B2|C’est dans ton ___ de dire la vérité. (Interesse)|intérêt||Zwei verschiedene Akzente: é und ê. Ein einziges r.
B2|La fête du village est un grand ___. (Ereignis)|événement;évènement||Beide Schreibweisen gelten: événement und évènement.
B2|Il a un ___ difficile, mais un grand cœur. (Charakter)|caractère||Mit c und einem accent grave vor dem stummen e am Schluss: caractère.
B2|Le ___ de cette chanson donne envie de danser. (Rhythmus)|rythme||Nur ein h, nach dem t: rythme.
B2|Les informaticiens ont leur propre ___.|langage|language;langague;languages;langage|Ohne u, anders als im Englischen: le langage. Aber: la langue.
B2|Son ton était si ___ que j’ai raccroché. (aggressiv)|agressif||Ein g und zwei s, anders als im Deutschen: agressif.
C1|Nous vous remercions de votre ___ chaleureux. (Empfang)|accueil||Nach c steht «ue», damit das c hart bleibt: accueil.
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

/** Reihenfolge beim Lernen, Wichtiges zuerst. Die Karten hängen an der Kennung des Themas, nicht an dieser Liste. */
const order =
  'subj cond pron rel passe disc accord conn prep part neg nom constr genre mode temps logique reform nominal infpasse imperson ponct relief registre indef demo adv verbes lieu causatif question periph simult article adjplace accverbe concess nuance reprise adjverb derivation psimple homo fin acc pluriel majus'.split(' ')

/** Wer nur wenig Zeit hat, kommt ohne diese Themen aus. */
const extras =
  'relief registre indef demo adv verbes lieu causatif question periph simult article adjplace accverbe concess nuance reprise adjverb derivation psimple pluriel majus'.split(' ')

const position = (id: string) => order.indexOf(id) + 1 || order.length + 1

export const grammarTopics: GrammarTopic[] = [...sources, ...moreGrammar, ...examGrammar].sort((a, b) => position(a.id) - position(b.id)).map(({ lines, ...topic }) => ({
  ...topic,
  extra: extras.includes(topic.id),
  items: parse(topic.id, lines),
}))

export const allGrammarItems = grammarTopics.flatMap((topic) => topic.items)
