import { atelierContent } from './fr-atelier'
import { exams } from './fr-exams'
import { more } from './fr-more'
import { grammarContent } from './fr-grammar'
import { examContent } from './fr-grammar-exam'
import { learnContent } from './fr-learn'
import { lifeContent } from './fr-life'
import { outingContent } from './fr-outings'
import { programmeContent } from './fr-programme'

/** Französische Fassung der deutschen Texte in `src/content`. Ein Test prüft, dass keine fehlt. */
export const content: Record<string, string> = {
  ...atelierContent,
  ...grammarContent,
  ...examContent,
  ...programmeContent,
  ...learnContent,
  ...lifeContent,
  ...outingContent,
  Subjonctif: 'Subjonctif',
  'Der Subjonctif steht nach Wille, Gefühl, Zweifel, Notwendigkeit und nach Konjunktionen wie «bien que», «pour que», «avant que», «à condition que». Nach «après que», «penser que» (bejaht) und «espérer que» steht der Indikativ. Haben beide Satzteile dasselbe Subjekt, nimmt man den Infinitiv.':
    'Le subjonctif s’emploie après la volonté, le sentiment, le doute, la nécessité et après des conjonctions comme « bien que », « pour que », « avant que », « à condition que ». Après « après que », « penser que » (à la forme affirmative) et « espérer que », on met l’indicatif. Si les deux parties de la phrase ont le même sujet, on utilise l’infinitif.',
  'Bedingungssätze und Conditionnel': 'Phrases conditionnelles et conditionnel',
  'Reale Bedingung: si + présent, Hauptsatz im présent oder futur. Irreale Gegenwart: si + imparfait, Hauptsatz im conditionnel présent. Irreale Vergangenheit: si + plus-que-parfait, Hauptsatz im conditionnel passé. Nach «si» (wenn) steht nie futur oder conditionnel.':
    'Condition réelle : si + présent, proposition principale au présent ou au futur. Hypothèse irréelle dans le présent : si + imparfait, proposition principale au conditionnel présent. Hypothèse irréelle dans le passé : si + plus-que-parfait, proposition principale au conditionnel passé. Après « si » (condition), on ne met jamais le futur ni le conditionnel.',
  'Pronomen: le, lui, y, en': 'Les pronoms : le, lui, y, en',
  '«Le, la, les» ersetzen ein direktes Objekt, «lui, leur» eine Person nach «à». «Y» ersetzt «à + Sache» oder einen Ort, «en» ersetzt «de + Sache» oder eine Menge. Reihenfolge vor dem Verb: me/te/se/nous/vous, dann le/la/les, dann lui/leur, dann y, dann en.':
    '« Le, la, les » remplacent un COD, « lui, leur » une personne après « à ». « Y » remplace « à + chose » ou un lieu, « en » remplace « de + chose » ou une quantité. Ordre devant le verbe : me/te/se/nous/vous, puis le/la/les, puis lui/leur, puis y, puis en.',
  Relativpronomen: 'Les pronoms relatifs',
  '«Qui» ist Subjekt, «que» direktes Objekt, «dont» steht für «de + …», «où» für Ort und Zeit. Nach Präpositionen steht «lequel, laquelle, lesquels, lesquelles», bei Personen auch «qui». «À» und «de» verschmelzen: auquel, duquel. Bezieht sich der Satz auf eine ganze Aussage: ce qui, ce que, ce dont.':
    '« Qui » est sujet, « que » est COD, « dont » remplace « de + … », « où » s’emploie pour le lieu et le temps. Après une préposition, on met « lequel, laquelle, lesquels, lesquelles », et pour les personnes aussi « qui ». « À » et « de » se contractent : auquel, duquel. Si le pronom reprend toute une idée : ce qui, ce que, ce dont.',
  Vergangenheitszeiten: 'Les temps du passé',
  'Das passé composé erzählt abgeschlossene Ereignisse, das imparfait beschreibt Zustände, Gewohnheiten und Hintergründe. Das plus-que-parfait steht für das, was davor geschah. Bei «depuis» mit andauernder Handlung steht im Französischen das Präsens oder das imparfait.':
    'Le passé composé raconte des événements terminés, l’imparfait décrit des états, des habitudes et le décor. Le plus-que-parfait exprime ce qui s’est passé avant. Avec « depuis » et une action qui dure, on met en français le présent ou l’imparfait.',
  'Indirekte Rede und Zeitenfolge': 'Discours indirect et concordance des temps',
  'Steht das einleitende Verb in der Vergangenheit, verschiebt sich die Zeit: présent wird imparfait, passé composé wird plus-que-parfait, futur wird conditionnel. Ja-Nein-Fragen beginnen mit «si», «qu’est-ce que» wird «ce que». «Demain» wird «le lendemain», «hier» wird «la veille».':
    'Si le verbe introducteur est au passé, le temps change : le présent devient imparfait, le passé composé devient plus-que-parfait, le futur devient conditionnel. Les questions à réponse oui ou non commencent par « si », « qu’est-ce que » devient « ce que ». « Demain » devient « le lendemain », « hier » devient « la veille ».',
  'Angleichung des Partizips': 'L’accord du participe passé',
  'Mit «être» richtet sich das Partizip nach dem Subjekt. Mit «avoir» nur nach dem direkten Objekt, wenn es davor steht. Nach «en» bleibt es unverändert. Bei reflexiven Verben wird nicht angeglichen, wenn «se» indirektes Objekt ist: elles se sont parlé.':
    'Avec « être », le participe passé s’accorde avec le sujet. Avec « avoir », il s’accorde seulement avec le COD, si celui-ci est placé avant. Après « en », il reste invariable. Avec les verbes pronominaux, on ne fait pas l’accord si « se » est COI : elles se sont parlé.',
  Konnektoren: 'Les connecteurs',
  'Konnektoren zeigen den Gedankengang. Grund: car, puisque, en raison de, grâce à (positiv), à cause de (negativ). Folge: donc, c’est pourquoi, par conséquent. Gegensatz: cependant, en revanche, alors que. Einräumung: bien que + Subjonctif, malgré + Nomen, pourtant. Ziel: afin de + Infinitiv.':
    'Les connecteurs montrent le fil de la pensée. Cause : car, puisque, en raison de, grâce à (positif), à cause de (négatif). Conséquence : donc, c’est pourquoi, par conséquent. Opposition : cependant, en revanche, alors que. Concession : bien que + subjonctif, malgré + nom, pourtant. But : afin de + infinitif.',
  'Verben mit Präpositionen': 'Les verbes avec préposition',
  'Viele Verben verlangen eine feste Präposition vor dem Infinitiv. Mit «à»: réussir à, hésiter à, s’habituer à, parvenir à. Mit «de»: essayer de, refuser de, éviter de, permettre de. Ohne Präposition: vouloir, pouvoir, devoir, espérer, préférer. Am besten lernt man das Verb gleich mit der Präposition.':
    'Beaucoup de verbes demandent une préposition précise devant l’infinitif. Avec « à » : réussir à, hésiter à, s’habituer à, parvenir à. Avec « de » : essayer de, refuser de, éviter de, permettre de. Sans préposition : vouloir, pouvoir, devoir, espérer, préférer. Le mieux est d’apprendre le verbe directement avec sa préposition.',
  'Passiv, Gérondif und Partizip': 'Passif, gérondif et participe',
  'Passiv: être in der passenden Zeit + Partizip, der Handelnde folgt mit «par». Der gérondif (en + -ant) zeigt Gleichzeitigkeit, Mittel oder Bedingung und bezieht sich auf das Subjekt. Das participe présent ohne «en» drückt oft einen Grund aus und wirkt formell.':
    'Passif : être au temps voulu + participe passé, l’auteur de l’action est introduit par « par ». Le gérondif (en + -ant) exprime la simultanéité, le moyen ou la condition et se rapporte au sujet. Le participe présent sans « en » exprime souvent une cause et appartient au style formel.',
  'Verneinung und Einschränkung': 'La négation et la restriction',
  'Neben «ne … pas» gibt es ne … plus (nicht mehr), ne … jamais (nie), ne … rien, ne … personne, ne … aucun(e) und ne … ni … ni. «Ne … que» heisst «nur». Beim Infinitiv stehen beide Teile davor: ne pas fumer. «Personne» und «rien» können auch Subjekt sein.':
    'À côté de « ne … pas », il y a ne … plus (c’est fini), ne … jamais (à aucun moment), ne … rien, ne … personne, ne … aucun(e) et ne … ni … ni. « Ne … que » veut dire « seulement ». Avec l’infinitif, les deux éléments se placent devant : ne pas fumer. « Personne » et « rien » peuvent aussi être sujets.',
  'Artikel, Mengen und Vergleiche': 'Articles, quantités et comparaisons',
  'Nach Mengenangaben und nach der Verneinung steht «de» ohne Artikel: beaucoup de temps, pas de temps. Ausnahmen: la plupart des, bien des. Bei «être» bleibt der Artikel: ce n’est pas un problème. Vergleich: plus/moins/aussi + Adjektiv, plus de/autant de + Nomen, mieux für «besser» als Adverb, meilleur als Adjektiv.':
    'Après une expression de quantité et après la négation, on met « de » sans article : beaucoup de temps, pas de temps. Exceptions : la plupart des, bien des. Avec « être », l’article reste : ce n’est pas un problème. Comparaison : plus/moins/aussi + adjectif, plus de/autant de + nom, « mieux » comme adverbe, « meilleur » comme adjectif.',
  'Futur und Zeitangaben': 'Le futur et les indications de temps',
  'Nach «quand», «dès que», «aussitôt que» und «tant que» steht bei Zukünftigem das Futur, nicht das Präsens wie im Deutschen. Das futur antérieur (aurai/serai + Partizip) zeigt, was vorher abgeschlossen sein wird. «Dans» = in (ab jetzt), «en» = innerhalb von (benötigte Zeit), «d’ici» = bis spätestens. «Il y a» = vor, «depuis» = seit, «pendant» = während.':
    'Après « quand », « dès que », « aussitôt que » et « tant que », on met le futur pour une action à venir, et non le présent comme en allemand. Le futur antérieur (aurai/serai + participe passé) montre ce qui sera terminé avant. « Dans » = à partir de maintenant, « en » = en l’espace de (le temps nécessaire), « d’ici » = au plus tard. « Il y a » indique un moment passé, « depuis » le début d’une situation qui dure, « pendant » une durée.',
  'Ursache, Folge, Ziel, Einräumung': 'Cause, conséquence, but, concession',
  'Folge: «si bien que» und «si/tellement … que» + Indikativ. Ursache: «à force de» + Infinitiv (durch ständiges …), «étant donné que» + Indikativ. Ziel: bei gleichem Subjekt «afin de» + Infinitiv, sonst «afin que» oder «pour que» + Subjonctif. Einräumung: «quoique» + Subjonctif, «en dépit de» + Nomen, «avoir beau» + Infinitiv (noch so sehr), «quitte à» + Infinitiv (selbst wenn man dafür …).':
    'Conséquence : « si bien que » et « si/tellement … que » + indicatif. Cause : « à force de » + infinitif (en faisant sans cesse …), « étant donné que » + indicatif. But : avec le même sujet, « afin de » + infinitif, sinon « afin que » ou « pour que » + subjonctif. Concession : « quoique » + subjonctif, « en dépit de » + nom, « avoir beau » + infinitif (même en faisant beaucoup d’efforts), « quitte à » + infinitif (même au risque de …).',
  'Hervorhebung und Satzbau': 'La mise en relief et la construction de la phrase',
  '«C’est … qui» hebt das Subjekt hervor, «c’est … que» alles andere. Das Verb richtet sich nach der Person: c’est moi qui suis. Auch möglich: ce qui …, c’est … Kurze Adverbien stehen zwischen Hilfsverb und Partizip. Formelle Fragen haben Inversion: Le musée ferme-t-il ? Manche Adjektive ändern je nach Stellung den Sinn: un ancien hôtel (ehemalig), un hôtel ancien (alt).':
    '« C’est … qui » met le sujet en relief, « c’est … que » tout le reste. Le verbe s’accorde avec la personne : c’est moi qui suis. Autre possibilité : ce qui …, c’est … Les adverbes courts se placent entre l’auxiliaire et le participe passé. Les questions formelles ont une inversion : Le musée ferme-t-il ? Certains adjectifs changent de sens selon leur place : un ancien hôtel (ce n’est plus un hôtel), un hôtel ancien (vieux).',
  'Unregelmässige Verben': 'Les verbes irréguliers',
  'Lerne die Stämme in Gruppen. Présent: Oft weicht «nous» ab (nous buvons, ils boivent). Futur: être ser-, avoir aur-, aller ir-, faire fer-, voir verr-, envoyer enverr-, venir viendr-, pouvoir pourr-, falloir faudr-. Subjonctif: Stamm der «ils»-Form (ils boivent, que je boive), aber «nous» und «vous» wie im imparfait (que nous buvions). Eigene Formen: sois, aie, aille, fasse, puisse, sache, veuille, vaille.':
    'Apprends les radicaux par groupes. Présent : souvent, « nous » est différent (nous buvons, ils boivent). Futur : être ser-, avoir aur-, aller ir-, faire fer-, voir verr-, envoyer enverr-, venir viendr-, pouvoir pourr-, falloir faudr-. Subjonctif : radical de la forme avec « ils » (ils boivent, que je boive), mais « nous » et « vous » comme à l’imparfait (que nous buvions). Formes particulières : sois, aie, aille, fasse, puisse, sache, veuille, vaille.',
  'Gleich klingende Wörter': 'Les mots qui se prononcent pareil',
  'Mach die Ersatzprobe. «A» lässt sich durch «avait» ersetzen, «à» nicht. «Ou» heisst «oder» (ou bien), «où» fragt nach Ort oder Zeit. «Se» und «s’» gehören zu einem reflexiven Verb, «ce» und «c’» heissen «das». «Ses» = seine, «ces» = diese. «Leur» vor dem Verb heisst «ihnen» und bekommt nie ein s. «Quant à» = was … betrifft, «quand» = wann, wenn. «Sans» = ohne, «s’en» = se + en.':
    'Fais le test du remplacement. On peut remplacer « a » par « avait », mais pas « à ». « Ou » sans accent exprime un choix (ou bien), « où » interroge sur le lieu ou le temps. « Se » et « s’ » vont avec un verbe pronominal, « ce » et « c’ » veulent dire « cela ». « Ses » indique la possession (les siens), « ces » sert à montrer. « Leur » devant le verbe veut dire « à eux, à elles » et ne prend jamais de s. « Quant à » = en ce qui concerne, « quand » = à quel moment, lorsque. « Sans » indique l’absence, « s’en » = se + en.',
  'Verbendungen, die gleich klingen': 'Les terminaisons qui se prononcent pareil',
  '-er, -é, -ez klingen gleich, -ais, -ait, -aient ebenso. Setze zur Probe «vendre» ein. Passt «vendre», schreibst du -er (nach einer Präposition oder als zweites Verb). Passt «vendu», schreibst du -é und gleichst wenn nötig an. Bei «vous» steht -ez, im imparfait -ais, -ait, -aient. Verben auf -er enden im Präsens auf -e, -es, -e, die meisten anderen auf -s, -s, -t.':
    '-er, -é, -ez se prononcent pareil, -ais, -ait, -aient aussi. Pour vérifier, remplace par « vendre ». Si « vendre » convient, tu écris -er (après une préposition ou comme deuxième verbe). Si « vendu » convient, tu écris -é et tu fais l’accord si nécessaire. Avec « vous », on met -ez, à l’imparfait -ais, -ait, -aient. Au présent, les verbes en -er se terminent par -e, -es, -e, la plupart des autres par -s, -s, -t.',
  'Akzente und Doppelkonsonanten': 'Les accents et les consonnes doubles',
  'Viele Wörter sehen fast aus wie im Deutschen oder Englischen und schreiben sich doch anders: une adresse (ein d), un exemple (mit e), le langage (ohne u), agressif (ein g). É klingt geschlossen, è offen und steht oft vor einer Silbe mit stummem e: acheter, j’achète. Einige Verben verdoppeln dort den Konsonanten: nous appelons, tu appelles. Der Zirkumflex ersetzt oft ein altes s: hôpital, forêt.':
    'Beaucoup de mots ressemblent à des mots allemands ou anglais, mais s’écrivent autrement : une adresse (un seul d), un exemple (avec e), le langage (sans u), agressif (un seul g). É se prononce fermé, è ouvert et se trouve souvent devant une syllabe avec un e muet : acheter, j’achète. Certains verbes doublent la consonne à cet endroit : nous appelons, tu appelles. L’accent circonflexe remplace souvent un ancien s : hôpital, forêt.',
  'Nach «il faut que» steht der Subjonctif: que tu fasses.': 'Après « il faut que », on met le subjonctif : que tu fasses.',
  'Gefühl + que verlangt den Subjonctif: que vous puissiez.': 'Sentiment + que demande le subjonctif : que vous puissiez.',
  'Nach «bien que» steht immer der Subjonctif: qu’elle ait.': 'Après « bien que », on met toujours le subjonctif : qu’elle ait.',
  'Nach einem verneinten Bezugswort («aucun … qui») steht der Subjonctif: qui sache.': 'Après un antécédent nié (« aucun … qui »), on met le subjonctif : qui sache.',
  'Wunsch + que: que tu viennes.': 'Souhait + que : que tu viennes.',
  '«Il est important que» drückt Notwendigkeit aus: que nous soyons.': '« Il est important que » exprime la nécessité : que nous soyons.',
  '«Pour que» verlangt den Subjonctif: que la réunion se passe.': '« Pour que » demande le subjonctif : que la réunion se passe.',
  '«Espérer que» steht mit dem Indikativ: vous allez réussir.': '« Espérer que » est suivi de l’indicatif : vous allez réussir.',
  '«Douter que» drückt Zweifel aus: qu’elle soit.': '« Douter que » exprime le doute : qu’elle soit.',
  '«Avant que» + Subjonctif. Das «ne» ist hier keine Verneinung.': '« Avant que » + subjonctif. Ici, le « ne » n’est pas une négation.',
  '«À condition que» verlangt den Subjonctif: qu’ils soient.': '« À condition que » demande le subjonctif : qu’ils soient.',
  'Nach «après que» steht der Indikativ, weil die Handlung schon geschehen ist.': 'Après « après que », on met l’indicatif, parce que l’action a déjà eu lieu.',
  '«Il faut que» verlangt den Subjonctif. «Aller» ist unregelmässig: que j’aille.': '« Il faut que » demande le subjonctif. « Aller » est irrégulier : que j’aille.',
  '«Vouloir que» + Subjonctif. Bei «nous» gleicht die Form dem imparfait: que nous prenions.':
    '« Vouloir que » + subjonctif. Avec « nous », la forme est la même qu’à l’imparfait : que nous prenions.',
  'Gefühl + que: que tu puisses.': 'Sentiment + que : que tu puisses.',
  '«Quoi que» (was auch immer) steht mit dem Subjonctif: quoi qu’il arrive.': '« Quoi que » (peu importe ce que) est suivi du subjonctif : quoi qu’il arrive.',
  '«Il est certain que» steht mit dem Indikativ. Bei «il est possible que» wäre es der Subjonctif.':
    '« Il est certain que » est suivi de l’indicatif. Avec « il est possible que », ce serait le subjonctif.',
  'Gefühl + que, und die Handlung ist vorbei: subjonctif passé, que vous ayez dû.': 'Sentiment + que, et l’action est terminée : subjonctif passé, que vous ayez dû.',
  '«De peur que» + Subjonctif: qu’il ne pleuve. Das «ne» ist keine Verneinung.': '« De peur que » + subjonctif : qu’il ne pleuve. Le « ne » n’est pas une négation.',
  'Beide Satzteile haben dasselbe Subjekt: de + Infinitiv statt «que».': 'Les deux parties de la phrase ont le même sujet : de + infinitif au lieu de « que ».',
  '«Que … ou non» (ob … oder nicht) steht mit dem Subjonctif: qu’il le veuille.': '« Que … ou non » est suivi du subjonctif : qu’il le veuille.',
  'Nach einem verneinten Bezugswort («personne qui») steht der Subjonctif: qui comprenne.':
    'Après un antécédent nié (« personne qui »), on met le subjonctif : qui comprenne.',
  'Reale Bedingung: si + présent, dann futur: nous irons.': 'Condition réelle : si + présent, puis futur : nous irons.',
  'Irreale Gegenwart: si + imparfait, dann conditionnel présent.': 'Hypothèse irréelle dans le présent : si + imparfait, puis conditionnel présent.',
  'Irreale Vergangenheit: conditionnel passé, bei «venir» mit être.': 'Hypothèse irréelle dans le passé : conditionnel passé, avec être pour « venir ».',
  '«Au cas où» steht mit dem conditionnel: vous auriez.': '« Au cas où » est suivi du conditionnel : vous auriez.',
  'Reale Bedingung: si + présent.': 'Condition réelle : si + présent.',
  'Si + imparfait, dann conditionnel présent.': 'Si + imparfait, puis conditionnel présent.',
  'Hauptsatz im conditionnel passé, also si + plus-que-parfait.': 'Proposition principale au conditionnel passé, donc si + plus-que-parfait.',
  '«Ich hätte … sollen»: conditionnel passé von devoir.': 'L’allemand « Ich hätte … sollen » correspond au conditionnel passé de devoir.',
  '«À ta place» ersetzt einen si-Satz: conditionnel présent. Ist das Angebot schon vorbei: j’aurais accepté.':
    '« À ta place » remplace une phrase avec si : conditionnel présent. Si l’offre est déjà passée : j’aurais accepté.',
  'Ungesicherte Information: conditionnel présent.': 'Information non confirmée : conditionnel présent.',
  'Reale Bedingung mit Folge in der Zukunft: futur.': 'Condition réelle avec une conséquence dans l’avenir : futur.',
  '«Même si» folgt denselben Regeln wie «si»: nie conditionnel.': '« Même si » suit les mêmes règles que « si » : jamais de conditionnel.',
  'Reale Bedingung: si + présent, der Hauptsatz kann im Imperativ stehen.': 'Condition réelle : si + présent, la proposition principale peut être à l’impératif.',
  'Si + imparfait, dann conditionnel présent: je planterais, mit s.': 'Si + imparfait, puis conditionnel présent : je planterais, avec un s.',
  'Irreale Gegenwart: conditionnel présent. Der «si»-Satz kann auch hinten stehen.':
    'Hypothèse irréelle dans le présent : conditionnel présent. La proposition avec « si » peut aussi être placée après.',
  'Höfliche Bitte: conditionnel présent, pourriez-vous.': 'Demande polie : conditionnel présent, pourriez-vous.',
  'Hauptsatz im conditionnel passé, also si + plus-que-parfait. «Arriver» steht mit être.':
    'Proposition principale au conditionnel passé, donc si + plus-que-parfait. « Arriver » se conjugue avec être.',
  'Irreale Vergangenheit: conditionnel passé, elle ne l’aurait jamais signé.': 'Hypothèse irréelle dans le passé : conditionnel passé, elle ne l’aurait jamais signé.',
  'Bedingung in der Vergangenheit, Folge heute: conditionnel présent.': 'Condition dans le passé, conséquence aujourd’hui : conditionnel présent.',
  '«Sauf si» steht mit dem Indikativ. «À moins que» und «pourvu que» verlangen den Subjonctif, «au cas où» das conditionnel.':
    '« Sauf si » est suivi de l’indicatif. « À moins que » et « pourvu que » demandent le subjonctif, « au cas où » le conditionnel.',
  '«Comme si» + imparfait, auch wenn das erste Verb im Präsens steht.': '« Comme si » + imparfait, même si le premier verbe est au présent.',
  'Gesprochen kann «si» wegfallen: Dann stehen beide Teile im conditionnel passé.':
    'À l’oral, « si » peut disparaître : les deux parties sont alors au conditionnel passé.',
  '«Connaître quelqu’un»: direktes Objekt, also le.': '« Connaître quelqu’un » : COD, donc le.',
  '«Parler à quelqu’un», Mehrzahl: leur.': '« Parler à quelqu’un », au pluriel : leur.',
  '«S’intéresser à quelque chose» wird zu «s’y intéresser».': '« S’intéresser à quelque chose » devient « s’y intéresser ».',
  '«Aucune (preuve)»: Menge, also en: il ne m’en a fourni aucune.': '« Aucune (preuve) » : quantité, donc en : il ne m’en a fourni aucune.',
  '«Du café» ist eine Teilmenge: en.': '« Du café » désigne une partie d’une quantité : en.',
  'Ort: y.': 'Lieu : y.',
  '«Avoir besoin de»: en.': '« Avoir besoin de » : en.',
  'Direktes Objekt vor indirektem: je les lui ai montrées.': 'Le COD avant le COI : je les lui ai montrées.',
  '«Tenir à quelque chose»: y.': '« Tenir à quelque chose » : y.',
  '«Réfléchir à quelque chose»: y, direkt vor dem Infinitiv.': '« Réfléchir à quelque chose » : y, juste devant l’infinitif.',
  'Bei Personen nach «de» steht das betonte Pronomen: de lui.': 'Pour les personnes, après « de », on met le pronom tonique : de lui.',
  'Imperativ: moi + en wird zu m’en.': 'Impératif : moi + en devient m’en.',
  '«Connaître quelqu’un»: direktes Objekt, Mehrzahl: les.': '« Connaître quelqu’un » : COD, au pluriel : les.',
  'Man sagt «téléphoner à quelqu’un», anders als «jemanden anrufen»: also lui.':
    'On dit « téléphoner à quelqu’un », à la différence de l’allemand « jemanden anrufen » : donc lui.',
  '«Prendre quelque chose»: direktes Objekt, also les, direkt vor dem Infinitiv.': '« Prendre quelque chose » : COD, donc les, juste devant l’infinitif.',
  'Steht am Ende nur eine Zahl, braucht es «en»: j’en ai trois.': 'S’il ne reste qu’un nombre à la fin, il faut « en » : j’en ai trois.',
  '«Faire attention à quelque chose»: y.': '« Faire attention à quelque chose » : y.',
  'Direktes vor indirektem Objekt in der dritten Person: nous la leur avons prêtée.': 'COD avant COI à la troisième personne : nous la leur avons prêtée.',
  'Beim bejahten Imperativ stehen die Pronomen hinter dem Verb, direktes zuerst: rends-le-lui.':
    'À l’impératif affirmatif, les pronoms se placent après le verbe, le COD d’abord : rends-le-lui.',
  '«Parler de quelque chose»: en. Beim verneinten Imperativ steht das Pronomen vor dem Verb.':
    '« Parler de quelque chose » : en. À l’impératif négatif, le pronom se place devant le verbe.',
  '«Penser à» + Person: betontes Pronomen, à eux. Nicht «je leur pense».': '« Penser à » + personne : pronom tonique, à eux. On ne dit pas « je leur pense ».',
  '«En vouloir à quelqu’un» heisst «jemandem böse sein». Das «en» gehört fest dazu.':
    '« En vouloir à quelqu’un » veut dire « être fâché contre quelqu’un ». Le « en » fait toujours partie de l’expression.',
  'Subjekt des Nebensatzes: qui.': 'Sujet de la proposition subordonnée : qui.',
  '«Parler de»: dont.': '« Parler de » : dont.',
  'Präposition + weibliche Sache: pour laquelle.': 'Préposition + chose au féminin : pour laquelle.',
  '«Au nom de» + lesquels wird zu «au nom desquels». «Dont» steht nicht nach Präpositionalgruppen.':
    '« Au nom de » + lesquels devient « au nom desquels ». On n’emploie pas « dont » après une locution prépositive.',
  'Ort: où.': 'Lieu : où.',
  'Direktes Objekt: que.': 'COD : que.',
  '«Réfléchir à» + lequel wird zu auquel.': '« Réfléchir à » + lequel devient auquel.',
  'Subjekt ohne Bezugswort: ce qui.': 'Sujet sans antécédent : ce qui.',
  '«Avoir besoin de» ohne Bezugswort: ce dont.': '« Avoir besoin de » sans antécédent : ce dont.',
  'Präposition + weibliche Sache: laquelle.': 'Préposition + chose au féminin : laquelle.',
  'Bei Personen nach Präposition: qui (oder lesquels, lesquelles).': 'Pour les personnes, après une préposition : qui (ou lesquels, lesquelles).',
  '«Les conséquences de la décision»: dont.': '« Les conséquences de la décision » : dont.',
  'Nach einer Zeitangabe wie «le jour» steht «où», nicht «quand».': 'Après une indication de temps comme « le jour », on met « où », et non « quand ».',
  'Direktes Objekt ohne Bezugswort: ce que.': 'COD sans antécédent : ce que.',
  'Präposition + männliche Sache in der Mehrzahl: lesquels.': 'Préposition + chose au masculin pluriel : lesquels.',
  '«Consacrer du temps à»: à + weibliche Sache, also à laquelle.': '« Consacrer du temps à » : à + chose au féminin, donc à laquelle.',
  'À + lesquels verschmilzt zu auxquels.': 'À + lesquels se contracte en auxquels.',
  'Bezug auf die ganze Aussage und Subjekt: ce qui.': 'Le pronom reprend toute l’idée et il est sujet : ce qui.',
  '«Le chien du voisin»: dont. Es entspricht hier «dessen», aber der Artikel bleibt: dont le chien.':
    '« Le chien du voisin » : dont. Il correspond ici à l’allemand « dessen », mais l’article reste : dont le chien.',
  'Nach «au milieu de» steht nicht «dont», sondern de + lequel: duquel.': 'Après « au milieu de », on ne met pas « dont », mais de + lequel : duquel.',
  '«S’attendre à», Bezug auf die ganze Aussage: ce à quoi.': '« S’attendre à », en reprenant toute l’idée : ce à quoi.',
  'Abgeschlossenes Ereignis, «aller» mit être: nous sommes allés.': 'Événement terminé, « aller » avec être : nous sommes allés.',
  'Gewohnheit in der Vergangenheit: imparfait.': 'Habitude dans le passé : imparfait.',
  'Vorzeitigkeit: plus-que-parfait: était déjà parti.': 'Antériorité : plus-que-parfait : était déjà parti.',
  'Andauernde Handlung vor einem Zeitpunkt der Vergangenheit: imparfait.': 'Action qui dure avant un moment du passé : imparfait.',
  'Hintergrundhandlung: imparfait.': 'Action à l’arrière-plan : imparfait.',
  'Plötzliches Ereignis: passé composé, angeglichen an «la lumière».': 'Événement soudain : passé composé, accordé avec « la lumière ».',
  'Die Handlung dauert an: depuis.': 'L’action continue : depuis.',
  'Abgeschlossene Dauer: pendant.': 'Durée terminée : pendant.',
  'Vorzeitigkeit, angeglichen an «les clés»: avais perdues.': 'Antériorité, avec accord avec « les clés » : avais perdues.',
  'Zustand in der Vergangenheit: imparfait.': 'État dans le passé : imparfait.',
  'Zeitpunkt vor heute: il y a.': 'Moment avant aujourd’hui : il y a.',
  'Vorzeitigkeit in der indirekten Rede: plus-que-parfait.': 'Antériorité dans le discours indirect : plus-que-parfait.',
  'Hintergrundhandlung: imparfait. Vor «i» braucht es kein zusätzliches e: mangions.':
    'Action à l’arrière-plan : imparfait. Devant le « i », il ne faut pas de e en plus : mangions.',
  'Einmaliges, abgeschlossenes Ereignis: passé composé.': 'Événement unique et terminé : passé composé.',
  'Zustand in der Vergangenheit: imparfait, il y avait.': 'État dans le passé : imparfait, il y avait.',
  'Das Durchsuchen geschah vorher: plus-que-parfait.': 'La fouille a eu lieu avant : plus-que-parfait.',
  '«Depuis» und die Situation dauert heute noch an: présent.': '« Depuis », et la situation dure encore aujourd’hui : présent.',
  'Mit direktem Objekt steht «descendre» mit avoir: elle a descendu les poubelles.': 'Avec un COD, « descendre » se conjugue avec avoir : elle a descendu les poubelles.',
  '«Wir wollten gerade …»: futur proche in der Vergangenheit, aller im imparfait + Infinitiv.':
    'Pour dire qu’on était sur le point de faire quelque chose : futur proche dans le passé, aller à l’imparfait + infinitif.',
  'Abgeschlossene Dauer mit «pendant»: passé composé, nicht imparfait.': 'Durée terminée avec « pendant » : passé composé, et non imparfait.',
  'Vorzeitigkeit: plus-que-parfait. «Déjà» steht zwischen Hilfsverb und Partizip.':
    'Antériorité : plus-que-parfait. « Déjà » se place entre l’auxiliaire et le participe passé.',
  'Literarische Erzählung: Kette von Ereignissen im passé simple, il prit.': 'Récit littéraire : suite d’événements au passé simple, il prit.',
  'Aussagesatz: que.': 'Phrase déclarative : que.',
  'Ja-Nein-Frage: si.': 'Question à réponse oui ou non : si.',
  'Zukunft aus Sicht der Vergangenheit: conditionnel présent.': 'Futur vu depuis le passé : conditionnel présent.',
  'Irreal in der Vergangenheit: conditionnel passé.': 'Hypothèse irréelle dans le passé : conditionnel passé.',
  'Aufforderung in der indirekten Rede: de + Infinitiv.': 'Ordre ou demande au discours indirect : de + infinitif.',
  '«Qu’est-ce que» wird zu «ce que».': '« Qu’est-ce que » devient « ce que ».',
  'Vorzeitigkeit: plus-que-parfait.': 'Antériorité : plus-que-parfait.',
  'Aus «demain» wird «le lendemain».': '« Demain » devient « le lendemain ».',
  '«Qu’est-ce que vous comptez faire ?» wird zu «ce qu’il comptait faire».': '« Qu’est-ce que vous comptez faire ? » devient « ce qu’il comptait faire ».',
  'Présent wird in der Vergangenheit zum imparfait.': 'Au passé, le présent devient imparfait.',
  'Passé composé wird zum plus-que-parfait.': 'Le passé composé devient plus-que-parfait.',
  'Infinitiv mit angepasstem Reflexivpronomen: nous inquiéter.': 'Infinitif avec le pronom réfléchi adapté : nous inquiéter.',
  'Aus dem Präsens der direkten Frage wird nach «il a demandé» das imparfait.': 'Après « il a demandé », le présent de la question directe devient imparfait.',
  'Indirekte Frage: Fragewort + normale Wortstellung, ohne «est-ce que».': 'Question indirecte : mot interrogatif + ordre normal des mots, sans « est-ce que ».',
  'Zukunft aus Sicht der Vergangenheit: conditionnel présent. Der Stamm ist enverr-.': 'Futur vu depuis le passé : conditionnel présent. Le radical est enverr-.',
  'Vorzeitigkeit nach «il a affirmé»: plus-que-parfait.': 'Antériorité après « il a affirmé » : plus-que-parfait.',
  '«Qu’est-ce qui» (Subjekt) wird in der indirekten Frage zu «ce qui».': 'Dans la question indirecte, « qu’est-ce qui » (sujet) devient « ce qui ».',
  'Befehl in der indirekten Rede: de + Infinitiv, das Reflexivpronomen passt sich an: se.':
    'Ordre au discours indirect : de + infinitif, le pronom réfléchi s’adapte : se.',
  'Aus «hier» wird in der indirekten Rede «la veille».': 'Au discours indirect, « hier » devient « la veille ».',
  '«Prochain» gilt nur von heute aus. Von damals aus heisst es «la semaine suivante».':
    '« Prochain » ne vaut que par rapport à aujourd’hui. Par rapport à un moment du passé, on dit « la semaine suivante ».',
  'Présent wird nach einem Verb in der Vergangenheit zum imparfait. Gilt die Aussage heute noch, ist auch das présent möglich.':
    'Après un verbe au passé, le présent devient imparfait. Si l’information est encore vraie aujourd’hui, le présent est aussi possible.',
  'Irreale Vergangenheit bleibt in der indirekten Rede unverändert: conditionnel passé.':
    'L’hypothèse irréelle dans le passé ne change pas au discours indirect : conditionnel passé.',
  'Mit être: Angleichung an «Marie».': 'Avec être : accord avec « Marie ».',
  'Reflexives Verb, «se» ist direktes Objekt: levées.': 'Verbe pronominal, « se » est COD : levées.',
  'Direktes Objekt «les décisions» steht davor: prises.': 'Le COD « les décisions » est placé avant : prises.',
  '«Parler à»: «se» ist indirekt, also keine Angleichung.': '« Parler à » : « se » est COI, donc pas d’accord.',
  'Mit être, Mehrzahl mit mindestens einem Mann: rentrés.': 'Avec être, au pluriel avec au moins un homme : rentrés.',
  'Mit avoir, Objekt steht dahinter: keine Angleichung.': 'Avec avoir, le COD est placé après : pas d’accord.',
  '«Les» steht davor und meint «les clés»: mises.': '« Les » est placé avant et remplace « les clés » : mises.',
  'Nach «en» keine Angleichung.': 'Après « en », pas d’accord.',
  'Direktes Objekt «les dents» steht dahinter: brossé.': 'Le COD « les dents » est placé après : brossé.',
  '«Quelle solution» steht davor: choisie.': '« Quelle solution » est placé avant : choisie.',
  'Passiv mit être: Angleichung an «la lettre».': 'Passif avec être : accord avec « la lettre ».',
  '«Les efforts» steht davor, männliche Mehrzahl: faits.': '« Les efforts » est placé avant, masculin pluriel : faits.',
  'Mit être: Angleichung an «mes parents», männliche Mehrzahl.': 'Avec être : accord avec « mes parents », masculin pluriel.',
  'Mit avoir gleicht man nie dem Subjekt an, und «trois heures» steht dahinter: passé.':
    'Avec avoir, on n’accorde jamais avec le sujet, et « trois heures » est placé après : passé.',
  '«Que» steht für «la tarte» und davor: faite. Man hört das t.': '« Que » remplace « la tarte » et il est placé avant : faite. On entend le t.',
  '«Les» steht davor und meint «ces chansons»: apprises.': '« Les » est placé avant et remplace « ces chansons » : apprises.',
  'Das direkte Objekt «combien de photos» steht vor dem Verb: prises.': 'Le COD « combien de photos » est placé avant le verbe : prises.',
  '«Écrire à quelqu’un»: «se» ist indirekt, also keine Angleichung.': '« Écrire à quelqu’un » : « se » est COI, donc pas d’accord.',
  '«Se passer» richtet sich nach dem Subjekt «les vacances», weibliche Mehrzahl.': '« Se passer » s’accorde avec le sujet « les vacances », féminin pluriel.',
  'Direktes Objekt «la lettre» steht davor: remise.': 'Le COD « la lettre » est placé avant : remise.',
  '«Que» (les chaussures) ist direktes Objekt und steht davor: achetées. «Se» ist indirekt.':
    '« Que » (les chaussures) est COD et placé avant : achetées. « Se » est COI.',
  '«Fait» bleibt vor einem Infinitiv immer unverändert.': 'Devant un infinitif, « fait » reste toujours invariable.',
  'Grund: parce que.': 'Cause : parce que.',
  'Gegen die Erwartung: pourtant.': 'Contraire à ce qu’on attend : pourtant.',
  'Vor einem Nomen: malgré.': 'Devant un nom : malgré.',
  '«Il n’en est pas moins …» heisst «ist dennoch …».': '« Il n’en est pas moins … » veut dire « il est quand même … ».',
  'Positiver Grund: grâce à.': 'Cause positive : grâce à.',
  'Negativer Grund: à cause de.': 'Cause négative : à cause de.',
  'Ziel mit Infinitiv: afin de.': 'But avec un infinitif : afin de.',
  'Folge: par conséquent.': 'Conséquence : par conséquent.',
  'Gegenüberstellung: alors que.': 'Opposition : alors que.',
  'Bekannter Grund: puisque.': 'Cause déjà connue : puisque.',
  '«Mangels»: faute de.': 'Pour dire « par manque de » : faute de.',
  '«Nicht nur …, sondern auch»: non seulement … mais en plus.': 'Pour ajouter un élément encore plus fort : non seulement … mais en plus.',
  'Steht der Grund am Satzanfang, nimmt man «comme», nicht «parce que».': 'Quand la cause est au début de la phrase, on emploie « comme », et non « parce que ».',
  'Reihenfolge: d’abord, ensuite, enfin.': 'Ordre : d’abord, ensuite, enfin.',
  '«Sonst»: sinon.': 'Pour dire « dans le cas contraire » : sinon.',
  'Gegensatz, etwas formeller als «mais»: cependant.': 'Opposition, un peu plus formelle que « mais » : cependant.',
  '«Statt zu»: au lieu de + Infinitiv.': 'Pour dire qu’une action en remplace une autre : au lieu de + infinitif.',
  '«Pourvu que» (vorausgesetzt, dass) + Subjonctif. «Fasses» verrät es.': '« Pourvu que » (à condition que) + subjonctif. La forme « fasses » le montre.',
  'Ein zweites Argument in dieselbe Richtung: de plus.': 'Un deuxième argument qui va dans le même sens : de plus.',
  '«Anders gesagt»: autrement dit.': 'Pour reformuler une idée : autrement dit.',
  '«Or» (nun aber) führt die entscheidende Tatsache ein, aus der man etwas folgert.': '« Or » introduit le fait décisif, dont on tire une conclusion.',
  '«Entweder … oder»: soit … soit.': 'Pour présenter deux possibilités : soit … soit.',
  'Commencer à + Infinitiv.': 'Commencer à + infinitif.',
  'Décider de + Infinitiv.': 'Décider de + infinitif.',
  'Parvenir à + Infinitiv.': 'Parvenir à + infinitif.',
  'Viser à + Infinitiv.': 'Viser à + infinitif.',
  'Oublier de + Infinitiv.': 'Oublier de + infinitif.',
  'Aider quelqu’un à + Infinitiv.': 'Aider quelqu’un à + infinitif.',
  'S’habituer à + Infinitiv.': 'S’habituer à + infinitif.',
  'Interdire de + Infinitiv.': 'Interdire de + infinitif.',
  'Hésiter à + Infinitiv.': 'Hésiter à + infinitif.',
  'Dépendre de + Nomen.': 'Dépendre de + nom.',
  'Se plaindre de + le wird zu du.': 'Se plaindre de + le devient du.',
  'Renoncer à + Nomen.': 'Renoncer à + nom.',
  'Apprendre à + Infinitiv.': 'Apprendre à + infinitif.',
  'Avoir envie de + Infinitiv.': 'Avoir envie de + infinitif.',
  'Essayer de + Infinitiv.': 'Essayer de + infinitif.',
  '«Chercher à» + Infinitiv heisst «versuchen zu».': '« Chercher à » + infinitif veut dire « essayer de ».',
  '«Tenir à» + Infinitiv: Wert darauf legen. Nützlich im formellen Brief.':
    '« Tenir à » + infinitif : trouver très important de faire quelque chose. Utile dans une lettre formelle.',
  '«Finir par» heisst «schliesslich etwas tun». «Finir de» heisst «etwas beenden».':
    '« Finir par » veut dire « faire enfin quelque chose ». « Finir de » veut dire « terminer une action ».',
  'Permettre à quelqu’un de + Infinitiv.': 'Permettre à quelqu’un de + infinitif.',
  'Rêver de + Infinitiv, vor Vokal d’.': 'Rêver de + infinitif, d’ devant une voyelle.',
  '«Attendre» hat ein direktes Objekt, anders als «warten auf».': '« Attendre » a un COD, à la différence de l’allemand « warten auf ».',
  'S’attendre à ce que + Subjonctif.': 'S’attendre à ce que + subjonctif.',
  'Handelnde Person im Passiv: par.': 'Au passif, la personne qui agit est introduite par : par.',
  'Gérondif: en travaillant.': 'Gérondif : en travaillant.',
  'Passiv im passé composé: a été votée.': 'Passif au passé composé : a été votée.',
  'Partizipialsatz: angeglichen an «les travaux».': 'Proposition participiale : accord avec « les travaux ».',
  'Gérondif von faire: en faisant.': 'Gérondif de faire : en faisant.',
  'Passiv im Präsens: sont vendus.': 'Passif au présent : sont vendus.',
  'Passiv im Futur: sera construit.': 'Passif au futur : sera construit.',
  'Participe présent mit Grund: ne connaissant personne.': 'Participe présent qui exprime la cause : ne connaissant personne.',
  'Gérondif als Mittel: en lisant.': 'Gérondif qui exprime le moyen : en lisant.',
  'Passiv im Subjonctif: soient respectées.': 'Passif au subjonctif : soient respectées.',
  'Statt «qui ont réussi»: ayant réussi.': 'À la place de « qui ont réussi » : ayant réussi.',
  '«Tout en» + gérondif drückt einen Gegensatz aus: tout en sachant.': '« Tout en » + gérondif exprime une opposition : tout en sachant.',
  'Gleichzeitigkeit: gérondif, en regardant.': 'Simultanéité : gérondif, en regardant.',
  'Gérondif: Stamm von «nous mangeons» + -ant, also mangeant.': 'Gérondif : radical de « nous mangeons » + -ant, donc mangeant.',
  'Passiv im passé composé: a été + Partizip, angeglichen an «cette chanson».': 'Passif au passé composé : a été + participe, accordé avec « cette chanson ».',
  'Passiv im Futur: seront + Partizip, männliche Mehrzahl.': 'Passif au futur : seront + participe, au masculin pluriel.',
  'Participe présent mit Grund: n’ayant pas de voiture.': 'Participe présent qui exprime la cause : n’ayant pas de voiture.',
  'Gérondif als Bedingung: en prenant heisst «wenn du nimmst».': 'Gérondif qui exprime la condition : en prenant veut dire « si tu prends ».',
  'Bei einem Zustand steht oft «de» statt «par»: couvert de neige.': 'Pour un état, on utilise souvent « de » au lieu de « par » : couvert de neige.',
  'Statt eines Passivs mit «man»: reflexives Verb, ce plat se mange froid.': 'À la place d’un passif ou de « on » : un verbe pronominal, ce plat se mange froid.',
  'Partizipialsatz mit eigenem Subjekt: angeglichen an «la réunion».': 'Proposition participiale avec son propre sujet : accord avec « la réunion ».',
  'Participe présent statt «qui arrivent». Es bleibt unverändert.': 'Participe présent à la place de « qui arrivent ». Il reste invariable.',
  '«Nicht mehr»: ne … plus.': 'Pour dire qu’une chose a cessé : ne … plus.',
  '«Nur»: ne … que.': 'Pour exprimer une limite : ne … que.',
  '«Keine einzige», weiblich: aucune.': 'Pas une seule, au féminin : aucune.',
  '«Nul» als Subjekt steht immer mit «ne»: nul n’est censé.': 'Quand « nul » est sujet, il s’emploie toujours avec « ne » : nul n’est censé.',
  '«Niemand»: ne … personne.': 'Pas une seule personne : ne … personne.',
  '«Personne» als Subjekt: Personne ne m’a prévenu.': '« Personne » comme sujet : Personne ne m’a prévenu.',
  '«Weder … noch»: ne … ni … ni.': 'Pour nier deux choses : ne … ni … ni.',
  'Beim Infinitiv stehen beide Teile davor.': 'Avec l’infinitif, les deux parties de la négation se placent devant.',
  '«Nichts», steht zwischen Hilfsverb und Partizip.': '« Rien » se place entre l’auxiliaire et le participe.',
  '«Nicht nur»: pas seulement.': 'Pour ajouter une autre idée : pas seulement.',
  '«Noch nicht»: ne … pas encore.': 'Pour une chose qui n’est pas arrivée jusqu’ici : ne … pas encore.',
  '«Nie»: ne … jamais. «Jamais» steht zwischen Hilfsverb und Partizip.': 'À aucun moment : ne … jamais. « Jamais » se place entre l’auxiliaire et le participe.',
  '«Rien» als Subjekt: Rien n’est parfait, ohne «pas».': '« Rien » comme sujet : Rien n’est parfait, sans « pas ».',
  'Beim Infinitiv stehen alle Teile der Verneinung davor: ne plus jamais mentir.':
    'Avec l’infinitif, toutes les parties de la négation se placent devant : ne plus jamais mentir.',
  '«Kein einziger von»: aucun de.': 'Pas un seul dans un groupe : aucun de.',
  'Auch bei «ni … ni» am Satzanfang braucht das Verb ein «ne», aber kein «pas».':
    'Avec « ni … ni » en début de phrase aussi, le verbe a besoin de « ne », mais pas de « pas ».',
  '«Nirgends»: ne … nulle part.': 'En aucun lieu : ne … nulle part.',
  'Nach «sans» stehen «rien» und «personne» ohne «ne».': 'Après « sans », « rien » et « personne » s’emploient sans « ne ».',
  '«Ich auch nicht»: moi non plus.': 'Pour être d’accord avec une phrase négative : moi non plus.',
  '«Ne explétif» nach «craindre que»: Es verneint nichts.': '« Ne explétif » après « craindre que » : il n’a pas de sens négatif.',
  'Nach Mengenangaben: de.': 'Après les expressions de quantité : de.',
  'Adjektiv: meilleur.': 'Adjectif : meilleur.',
  'Ausnahme: la plupart des + Mehrzahl.': 'Exception : la plupart des + pluriel.',
  '«Je mehr …, desto weniger»: plus …, moins … (ohne Artikel).': 'Une quantité monte, l’autre baisse : plus …, moins … (sans article).',
  'Nach der Verneinung: de.': 'Après la négation : de.',
  'Adverb beim Verb: mieux.': 'Adverbe avec un verbe : mieux.',
  'Weniger + Nomen: moins de.': 'Moins + nom : moins de.',
  'Gleichheit beim Adjektiv: aussi … que.': 'Égalité avec un adjectif : aussi … que.',
  'Gleichheit beim Verb: autant que.': 'Égalité avec un verbe : autant que.',
  'Bei «être» bleibt der Artikel erhalten.': 'Avec « être », l’article reste.',
  'Menge ohne Artikel: beaucoup de patience.': 'Quantité sans article : beaucoup de patience.',
  '«Immer schwieriger»: de plus en plus difficile.': 'Une difficulté qui augmente sans cesse : de plus en plus difficile.',
  'Nach jeder Verneinung wird «du» zu «de», auch nach «jamais».': 'Après toute négation, « du » devient « de », aussi après « jamais ».',
  '«Bon» wird zu «meilleur», angeglichen an «la boulangerie»: la meilleure.': '« Bon » devient « meilleur », accordé avec « la boulangerie » : la meilleure.',
  '«Bien» wird zu «mieux», nicht zu «plus bien».': '« Bien » devient « mieux », et non « plus bien ».',
  'Gleichheit beim Nomen: autant de … que.': 'Égalité avec un nom : autant de … que.',
  '«Bien des» (sehr viele) behält den Artikel, anders als «beaucoup de».': '« Bien des » (un grand nombre de) garde l’article, contrairement à « beaucoup de ».',
  'Superlativ nach unten: le moins intéressant.': 'Superlatif d’infériorité : le moins intéressant.',
  '«Avoir besoin de» + Teilungsartikel: Es bleibt nur «de», vor Vokal d’.': '« Avoir besoin de » + article partitif : il ne reste que « de », d’ devant une voyelle.',
  'Mengenangabe + de, vor Vokal d’.': 'Expression de quantité + de, d’ devant une voyelle.',
  '«Schlimmer»: pire. «Plus pire» gibt es nicht.': 'Le comparatif de « mauvais » est « pire ». « Plus pire » n’existe pas.',
  '«Je …, desto …»: plus …, plus …, ohne Artikel.': 'Deux choses qui augmentent ensemble : plus …, plus …, sans article.',
  'Das Ereignis liegt in der Zukunft: Nach «quand» steht das Futur, quand tu seras.': 'L’événement est dans le futur : après « quand », on met le futur, quand tu seras.',
  'Zeitpunkt in der Zukunft, ab jetzt gerechnet: dans.': 'Moment dans le futur, compté à partir de maintenant : dans.',
  'Benötigte Zeit: en. «Dans» hiesse «in fünfzig Minuten, von jetzt an».':
    'Temps nécessaire : en. « Dans » voudrait dire « dans cinquante minutes, à partir de maintenant ».',
  'Zuerst die Antwort, dann das Buchen: futur antérieur für das, was vorher abgeschlossen ist.':
    'D’abord la réponse, puis la réservation : futur antérieur pour l’action terminée avant l’autre.',
  'Abgeschlossen zu einem Zeitpunkt in der Zukunft: futur antérieur.': 'Action terminée à un moment du futur : futur antérieur.',
  '«Bis spätestens»: d’ici, oft mit dem futur antérieur.': 'Une limite dans le temps (au plus tard) : d’ici, souvent avec le futur antérieur.',
  '«Aussitôt que» + Futur. Das futur antérieur betont die Reihenfolge: sera rentrée.':
    '« Aussitôt que » + futur. Le futur antérieur souligne l’ordre des actions : sera rentrée.',
  '«Tant que» (solange) steht bei Zukünftigem mit dem Futur, nicht mit dem Subjonctif.':
    'Pour une action future, « tant que » (aussi longtemps que) est suivi du futur, et non du subjonctif.',
  'Die Handlung dauert an: depuis + présent.': 'L’action dure encore : depuis + présent.',
  'Beide Teile liegen in der Zukunft: quand vous lirez (oder aurez lu, «gelesen habt»).':
    'Les deux parties sont dans le futur : quand vous lirez (ou aurez lu, si la lecture est alors terminée).',
  'Vermutung über etwas Vergangenes: Das futur antérieur heisst hier «sie wird wohl verpasst haben».':
    'Supposition sur le passé : ici, le futur antérieur veut dire « elle a sans doute raté ».',
  '«D’ici à ce que» verlangt den Subjonctif: que tu sois.': '« D’ici à ce que » demande le subjonctif : que tu sois.',
  'Folge nach einem Adjektiv: si (oder tellement) … que + Indikativ.': 'Conséquence après un adjectif : si (ou tellement) … que + indicatif.',
  'Zwei verschiedene Subjekte: pour que + Subjonctif.': 'Deux sujets différents : pour que + subjonctif.',
  '«So dass» (tatsächliche Folge): si bien que + Indikativ. Die anderen verlangen den Subjonctif.':
    'Conséquence réelle : si bien que + indicatif. Les autres demandent le subjonctif.',
  '«Durch ständiges Wiederholen»: à force de + Infinitiv.': 'En répétant sans cesse : à force de + infinitif.',
  '«Avoir beau» + Infinitiv: Man tut etwas vergeblich. «Beau» bleibt unverändert.':
    '« Avoir beau » + infinitif : on fait quelque chose en vain. « Beau » reste invariable.',
  '«Afin que» + Subjonctif, weil die Subjekte verschieden sind: que vous puissiez.':
    '« Afin que » + subjonctif, parce que les sujets sont différents : que vous puissiez.',
  '«Quoique» heisst «obwohl» und steht wie «bien que» mit dem Subjonctif.': '« Quoique » a le sens de « bien que » et se construit comme lui avec le subjonctif.',
  '«Selbst wenn sie dafür …»: quitte à + Infinitiv. Sie nimmt das Risiko in Kauf.': '« Même au prix de cela » : quitte à + infinitif. Elle accepte le risque.',
  'Die Ursache ist positiv: grâce à.': 'La cause est positive : grâce à.',
  '«D’où» + Nomen nennt kurz die Folge, ganz ohne Verb.': '« D’où » + nom indique brièvement la conséquence, sans aucun verbe.',
  '«Étant donné que» + Indikativ: ein Grund, den alle kennen.': '« Étant donné que » + indicatif : une raison que tout le monde connaît.',
  '«En dépit de» bedeutet dasselbe wie «malgré», ist aber formeller.': '« En dépit de » a le même sens que « malgré », mais il est plus formel.',
  '«So, dass sie sehen konnte»: de façon à + Infinitiv.': 'Pour le but recherché (qu’elle puisse voir) : de façon à + infinitif.',
  '«So klug er auch ist»: si + Adjektiv + que + Subjonctif.': 'Même avec une grande qualité (il a beau être très intelligent) : si + adjectif + que + subjonctif.',
  'Das Subjekt wird hervorgehoben: c’est … qui.': 'Pour mettre le sujet en relief : c’est … qui.',
  'Kurze Adverbien stehen zwischen Hilfsverb und Partizip: j’ai très bien dormi.':
    'Les adverbes courts se placent entre l’auxiliaire et le participe : j’ai très bien dormi.',
  'Hervorhebung eines Ortes: c’est à Genève que. «Où» ist hier die typische Falle.': 'Mise en relief d’un lieu : c’est à Genève que. Ici, « où » est le piège typique.',
  'Das Verb richtet sich nach «moi», also erste Person: c’est moi qui suis.': 'Le verbe s’accorde avec « moi », donc à la première personne : c’est moi qui suis.',
  'Das Verb richtet sich nach «vous»: c’est vous qui avez.': 'Le verbe s’accorde avec « vous » : c’est vous qui avez.',
  'Hervorhebung des Subjekts: ce qui …, c’est …': 'Mise en relief du sujet : ce qui …, c’est …',
  '«Rêver de»: ce dont je rêve, c’est de …': '« Rêver de » : ce dont je rêve, c’est de …',
  'Formelle Frage: Inversion mit Bindestrich, peut-on.': 'Question formelle : inversion avec un trait d’union, peut-on.',
  'Das Nomen bleibt vorne, das Pronomen nimmt es nach dem Verb wieder auf: ferme-t-il.': 'Le nom reste devant, le pronom le reprend après le verbe : ferme-t-il.',
  'Vor dem Nomen heisst «ancien» «ehemalig», dahinter «alt, antik».': 'Devant le nom, « ancien » désigne ce qui n’est plus ; après le nom, ce qui est très vieux.',
  'Vor dem Nomen heisst «propre» «eigen», dahinter «sauber»: les mains propres.':
    'Devant le nom, « propre » indique que la chose est à soi ; après le nom, il veut dire « pas sale » : les mains propres.',
  '«Un grand homme» ist bedeutend, «un homme grand» ist gross gewachsen.': '« Un grand homme » est un homme important, « un homme grand » est de haute taille.',
  'Nach «peut-être» am Satzanfang steht geschrieben die Inversion. Gesprochen: peut-être qu’elle a raison.':
    'Après « peut-être » en début de phrase, on fait l’inversion à l’écrit. À l’oral : peut-être qu’elle a raison.',
  'Nach «à peine» am Satzanfang steht die Inversion: à peine étions-nous sortis que …':
    'Après « à peine » en début de phrase, on fait l’inversion : à peine étions-nous sortis que …',
  'Boire: nous buvons, vous buvez, ils boivent.': 'Boire : nous buvons, vous buvez, ils boivent.',
  'Dire: vous dites. Ebenso unregelmässig: vous faites, vous êtes.': 'Dire : vous dites. Sont aussi irréguliers : vous faites, vous êtes.',
  'Falloir im Futur: il faudra.': 'Falloir au futur : il faudra.',
  'Recevoir: reçu. Mit avoir und nachgestelltem Objekt gibt es keine Angleichung.': 'Recevoir : reçu. Avec avoir et un objet placé après, il n’y a pas d’accord.',
  'Craindre: je crains, nous craignons, ils craignent. Ebenso peindre und éteindre.':
    'Craindre : je crains, nous craignons, ils craignent. De même pour peindre et éteindre.',
  'Envoyer hat im Futur den Stamm enverr-: j’enverrai.': 'Au futur, envoyer a le radical enverr- : j’enverrai.',
  'Tenir geht wie venir: je tiendrai.': 'Tenir se conjugue comme venir : je tiendrai.',
  'Savoir hat einen eigenen Stamm im Subjonctif: que tu saches.': 'Savoir a un radical particulier au subjonctif : que tu saches.',
  'Vivre: Partizip vécu.': 'Vivre : participe passé vécu.',
  'Bei «nous» gleicht der Subjonctif dem imparfait: que nous buvions, nicht «boivions».':
    'Avec « nous », le subjonctif est comme l’imparfait : que nous buvions, et non « boivions ».',
  'S’asseoir: Partizip assis, mit être.': 'S’asseoir : participe passé assis, avec être.',
  'Accueillir geht im Präsens wie ein Verb auf -er: j’accueille, ils accueillent.':
    'Au présent, accueillir se conjugue comme un verbe en -er : j’accueille, ils accueillent.',
  'Résoudre: Partizip résolu.': 'Résoudre : participe passé résolu.',
  'Valoir im Subjonctif: qu’il vaille.': 'Valoir au subjonctif : qu’il vaille.',
  'Ersatzprobe: «elle avait oublié» geht, also a ohne Akzent.': 'Test de remplacement : « elle avait oublié » est possible, donc a sans accent.',
  '«Avait» passt hier nicht, also à mit Akzent.': 'Ici, « avait » ne va pas, donc à avec accent.',
  'Ort: où mit Akzent. «Ou» heisst «oder».': 'Lieu : où avec accent. « Ou » sans accent exprime un choix.',
  '«Se demander» ist reflexiv: se.': '« Se demander » est un verbe pronominal : se.',
  '«Il/elle peut» mit t, «je/tu peux» mit x, «peu» heisst «wenig».': '« Il/elle peut » avec un t, « je/tu peux » avec un x, « peu » veut dire « pas beaucoup ».',
  'Besitz: ses. «Ces gants» hiesse «diese Handschuhe».': 'Possession : ses. Avec « ces gants », on montrerait des gants.',
  'Man zeigt auf etwas: ces, diese.': 'On montre quelque chose : ces.',
  '«Se lever» im passé composé: s’est levé. Probe: je me suis levé.': '« Se lever » au passé composé : s’est levé. Test : je me suis levé.',
  'Vor einem Nomen in der Mehrzahl: leurs mit s.': 'Devant un nom au pluriel : leurs avec un s.',
  'Vor dem Verb ist «leur» ein Pronomen und bekommt nie ein s.': 'Devant un verbe, « leur » est un pronom et ne prend jamais de s.',
  'Que + elle: qu’elle. Probe: «qu’il» geht auch.': 'Que + elle : qu’elle. Test : « qu’il » est aussi possible.',
  '«Quel» gleicht sich dem Nomen an: quelle surprise.': '« Quel » s’accorde avec le nom : quelle surprise.',
  '«Was … betrifft»: quant à, mit t.': '« Quant à » (en ce qui concerne) s’écrit avec un t.',
  '«Penser quelque chose de»: que + en wird zu qu’en.': '« Penser quelque chose de » : que + en devient qu’en.',
  '«Mehr»: davantage, ein Wort ohne Apostroph. «Un avantage» ist ein Vorteil.':
    '« Davantage » (plus) s’écrit en un seul mot, sans apostrophe. « Un avantage » est un atout.',
  '«Ohne»: sans.': 'Pour exprimer l’absence : sans.',
  '«Se souvenir de quelque chose»: elle ne s’en souvient plus.': '« Se souvenir de quelque chose » : elle ne s’en souvient plus.',
  '«Was auch immer»: quoi que, zwei Wörter. «Quoique» heisst «obwohl».': 'Pour dire « peu importe ce que » : quoi que, en deux mots. « Quoique » veut dire « bien que ».',
  'Zweites Verb nach «aller»: Infinitiv. Probe: nous allons vendre.': 'Deuxième verbe après « aller » : infinitif. Test : nous allons vendre.',
  'Nach «avoir» steht das Partizip. Probe: il a vendu.': 'Après « avoir », on met le participe passé. Test : il a vendu.',
  'Subjekt «vous»: -ez.': 'Sujet « vous » : -ez.',
  'Nach einer Präposition steht der Infinitiv: sans fermer.': 'Après une préposition, on met l’infinitif : sans fermer.',
  'Bei «tu» endet das Verb auf -s: tu parles.': 'Avec « tu », le verbe se termine par -s : tu parles.',
  'Mehrzahl im imparfait: -aient. Man hört keinen Unterschied zu -ait.': 'Pluriel à l’imparfait : -aient. On n’entend aucune différence avec -ait.',
  'Imperativ mit «vous»: -ez.': 'Impératif avec « vous » : -ez.',
  '«Vous» ist hier Objekt, nicht Subjekt. Nach «je voudrais» steht der Infinitiv.': 'Ici, « vous » est objet et non sujet. Après « je voudrais », on met l’infinitif.',
  'Partizip nach «une fois». Probe: une fois la maison vendue.': 'Participe passé après « une fois ». Test : une fois la maison vendue.',
  'Verben auf -re wie mettre: je promets mit s, il promet ohne s.': 'Verbes en -re comme mettre : je promets avec un s, il promet sans s.',
  'Gewohnheit: imparfait, bei «je» -ais.': 'Habitude : imparfait, avec « je » -ais.',
  '«On» verhält sich wie «il»: on voit mit t.': '« On » se comporte comme « il » : on voit avec un t.',
  '«Servir» bei «cela»: sert mit t. «Serre» kommt von «serrer».': '« Servir » avec « cela » : sert avec un t. « Serre » vient de « serrer ».',
  'Nach «faillir» (beinahe) steht der Infinitiv. Probe: j’ai failli vendre.': 'Après « faillir » (être près de faire), on met l’infinitif. Test : j’ai failli vendre.',
  'Partizip als Adjektiv, angeglichen an «les documents». Das Verb des Satzes ist «se trouvent».':
    'Participe employé comme adjectif, accordé avec « les documents ». Le verbe de la phrase est « se trouvent ».',
  'Futur bei «je»: -ai ohne s. Mit s wäre es das conditionnel.': 'Futur avec « je » : -ai sans s. Avec un s, ce serait le conditionnel.',
  'Nach «regarder quelqu’un» steht der Infinitiv: Er sah uns vorbeigehen.': 'Après « regarder quelqu’un », on met l’infinitif : il nous a regardés passer.',
  'Partizip, angeglichen an die Schreiberin: intéressée. Ein guter Briefanfang.': 'Participe passé accordé avec la femme qui écrit : intéressée. Un bon début de lettre.',
  'Nur ein d, anders als im Englischen, und am Schluss ein e.': 'Un seul d, contrairement à l’anglais, et un e à la fin.',
  'In der Mitte steht e, nicht a: exemple.': 'Au milieu, il y a un e et non un a : exemple.',
  'Zwei p und ein e in der Mitte: appartement.': 'Deux p et un e au milieu : appartement.',
  'Zirkumflex auf dem o. Er steht für das alte s in «hospital».': 'Accent circonflexe sur le o. Il remplace l’ancien s de « hospital ».',
  'Vor stummem e wird das l verdoppelt: tu t’appelles.': 'Devant un e muet, on double le l : tu t’appelles.',
  'Vor stummem e bekommt «acheter» einen accent grave: elle achète.': 'Devant un e muet, « acheter » prend un accent grave : elle achète.',
  'Bei «nous» hört man die Endung, also nur ein l: rappelons, aber il rappelle.':
    'Avec « nous », on entend la terminaison, donc un seul l : rappelons, mais il rappelle.',
  'Ein l und zwei p: développer.': 'Un l et deux p : développer.',
  'Ein f, zwei s, zwei n, und weiblich mit -lle: professionnelle.': 'Un f, deux s, deux n, et -lle au féminin : professionnelle.',
  'Mit n, nicht mit m wie in «komfortabel»: confortable.': 'Avec un n, et non un m comme dans « komfortabel » : confortable.',
  'Zwei n und ein x, anders als im Englischen: connexion.': 'Deux n et un x, contrairement à l’anglais : connexion.',
  'Zwei verschiedene Akzente: é und ê. Ein einziges r.': 'Deux accents différents : é et ê. Un seul r.',
  'Beide Schreibweisen gelten: événement und évènement.': 'Les deux orthographes sont correctes : événement et évènement.',
  'Mit c und einem accent grave vor dem stummen e am Schluss: caractère.': 'Avec un c et un accent grave devant le e muet final : caractère.',
  'Nur ein h, nach dem t: rythme.': 'Un seul h, après le t : rythme.',
  'Ohne u, anders als im Englischen: le langage. Aber: la langue.': 'Sans u, contrairement à l’anglais : le langage. Mais : la langue.',
  'Ein g und zwei s, anders als im Deutschen: agressif.': 'Un g et deux s, contrairement à l’allemand : agressif.',
  'Nach c steht «ue», damit das c hart bleibt: accueil.': 'Après le c, on écrit « ue » pour que le c reste dur : accueil.',
  'Steht das direkte Objekt vor «avoir», richtet sich das Partizip danach: les mesures que … a prises.':
    'Quand le complément d’objet direct est placé avant « avoir », le participe s’accorde avec lui : les mesures que … a prises.',
  'Nach «bien que» steht immer der Subjonctif.': 'Après « bien que », on met toujours le subjonctif.',
  'Es heisst «s’intéresser à quelque chose», nicht wie im Deutschen «für».': 'On dit « s’intéresser à quelque chose », et non « für » comme en allemand.',
  '«Où» mit Akzent fragt nach dem Ort, «ou» ohne Akzent heisst «oder».': '« Où » avec accent interroge sur le lieu, « ou » sans accent exprime un choix.',
  'Falscher Freund: Eine Demo heisst «manifestation», «démonstration» ist eine Vorführung oder ein Beweis.':
    'Faux ami : quand des gens défilent dans la rue pour protester, c’est une « manifestation » ; une « démonstration » montre comment marche quelque chose ou prouve une idée.',
  'Nach «si» (wenn) steht nie das Conditionnel: si + Imparfait, dann Conditionnel im Hauptsatz.':
    'Après un « si » de condition, on ne met jamais le conditionnel : si + imparfait, puis conditionnel dans la proposition principale.',
  'Man sagt «parler de quelque chose», darum braucht es das Relativpronomen «dont».': 'On dit « parler de quelque chose », il faut donc le pronom relatif « dont ».',
  '«Chômage» ist männlich, wie die meisten Nomen auf «-age».': '« Chômage » est masculin, comme la plupart des noms en « -age ».',
  '«Environnement» schreibt man mit «nn» vor «-ement», wie im Verb «environner».':
    '« Environnement » s’écrit avec « nn » devant « -ement », comme dans le verbe « environner ».',
  'Was vor einer anderen vergangenen Handlung geschah, steht im Plus-que-parfait.': 'Une action passée qui a eu lieu avant une autre se met au plus-que-parfait.',
  'Nach Mengenwörtern wie «beaucoup» steht nur «de», ohne Artikel.': 'Après les mots de quantité comme « beaucoup », on met seulement « de », sans article.',
  '«Mieux» gehört zum Verb, «meilleur» zum Nomen.': '« Mieux » accompagne le verbe, « meilleur » accompagne le nom.',
  'Nach «il faut que» steht der Subjonctif: que nous prenions.': 'Après « il faut que », on met le subjonctif : que nous prenions.',
  '«Quant à» (was … betrifft) schreibt man mit t, «quand» heisst «wann» oder «als».': '« Quant à » (en ce qui concerne) s’écrit avec un t ; « quand » exprime le temps.',
  '«Aider» hat ein direktes Objekt: aider quelqu’un à faire quelque chose.': '« Aider » a un complément d’objet direct : aider quelqu’un à faire quelque chose.',
  'Mit «être» richtet sich das Partizip nach dem Subjekt, hier männlich Plural.': 'Avec « être », le participe s’accorde avec le sujet, ici au masculin pluriel.',
  '«Weder … noch» heisst «ni … ni»: ni bus ni métro.': 'Pour nier deux choses, on emploie « ni … ni » : ni bus ni métro.',
  'Man sagt «expliquer quelque chose à quelqu’un», also steht das indirekte Pronomen «leur».':
    'On dit « expliquer quelque chose à quelqu’un », il faut donc le pronom indirect « leur ».',
  '«Déjà» hat zwei Akzente: é am Anfang und à am Schluss.': '« Déjà » a deux accents : é au début et à à la fin.',
  'Das Verb heisst «s’améliorer», darum steht das Reflexivpronomen: elle s’est améliorée.':
    'Le verbe est « s’améliorer », il faut donc le pronom réfléchi : elle s’est améliorée.',
  'Vor «si», «que» oder einem Fragewort steht «savoir», «connaître» braucht ein Nomen.':
    'Devant « si », « que » ou un mot interrogatif, on met « savoir » ; « connaître » demande un nom.',
  'Das Subjekt ist «le nombre», also steht das Verb im Singular.': 'Le sujet est « le nombre », le verbe est donc au singulier.',
  'Nach «si» (wenn) steht nie das Futur: si + Présent, dann Futur im Hauptsatz.':
    'Après un « si » de condition, on ne met jamais le futur : si + présent, puis futur dans la proposition principale.',
  'Vor männlichen Ländernamen, die mit einem Konsonanten beginnen, steht «au»: au Canada.':
    'Devant les noms de pays masculins qui commencent par une consonne, on met « au » : au Canada.',
  '«Ce qui» fasst den ganzen Satz davor zusammen, «se» gehört zu einem reflexiven Verb.':
    '« Ce qui » reprend toute la phrase précédente ; « se » accompagne un verbe pronominal.',
  'Falscher Freund: Konkurs gehen heisst «faire faillite», ein «concours» ist ein Wettbewerb.':
    'Faux ami : une entreprise qui ne peut plus payer peut « faire faillite » ; un « concours » est une compétition.',
  'Man sagt «douter de quelque chose», und «de» plus Sache wird zu «en».': 'On dit « douter de quelque chose », et « de » + chose devient « en ».',
  '«Problème» ist männlich, wie viele Nomen auf «-ème»: ce problème.': '« Problème » est masculin, comme beaucoup de noms en « -ème » : ce problème.',
  'Nach einer Präposition wie «de» steht der Infinitiv auf «-er», auch wenn man keinen Unterschied hört.':
    'Après une préposition comme « de », on met l’infinitif en « -er », même si on n’entend pas de différence.',
  'Es heisst «dépendre de quelque chose».': 'On dit « dépendre de quelque chose ».',
  'Nach «la plupart des» steht das Verb im Plural.': 'Après « la plupart des », le verbe est au pluriel.',
  'Nach «pour que» steht der Subjonctif: que chacun puisse.': 'Après « pour que », on met le subjonctif : que chacun puisse.',
  '«Trotzdem» heisst «quand même», «comme même» gibt es nicht.': 'Pour dire « malgré tout », on écrit « quand même » ; « comme même » n’existe pas.',
  'Das Relativpronomen ist hier Subjekt von «semble», also «qui».': 'Ici, le pronom relatif est le sujet de « semble », donc « qui ».',
  '«Planète» ist weiblich, anders als «der Planet» im Deutschen.': '« Planète » est féminin, contrairement à « der Planet » en allemand.',
  'Nach «si» + Plus-que-parfait steht im Hauptsatz das Conditionnel passé: nous aurions évité.':
    'Après « si » + plus-que-parfait, on met le conditionnel passé dans la proposition principale : nous aurions évité.',
  'Der Vergleich mit «plus» oder «moins» wird mit «que» gebildet, nicht mit «comme».':
    'La comparaison avec « plus » ou « moins » se construit avec « que », et non avec « comme ».',
  'In «se rendre compte» bleibt das Partizip unverändert, weil «compte» das direkte Objekt ist.':
    'Dans « se rendre compte », le participe reste invariable, parce que « compte » est le complément d’objet direct.',
  'Die Präposition «à» trägt einen Akzent, «a» ohne Akzent kommt von «avoir».': 'La préposition « à » porte un accent ; « a » sans accent vient de « avoir ».',
  'Man sagt «participer à quelque chose», und «à» plus Sache wird zu «y».': 'On dit « participer à quelque chose », et « à » + chose devient « y ».',
  '«Tout» richtet sich nach dem Nomen: männlich Plural heisst «tous les».': '« Tout » s’accorde avec le nom : au masculin pluriel, on écrit « tous les ».',
  'Es heisst «répondre à», und «à + les» wird zu «aux».': 'On dit « répondre à », et « à + les » devient « aux ».',
  'Falscher Freund: Die Infusion im Spital heisst «perfusion», eine «infusion» ist ein Kräutertee.':
    'Faux ami : à l’hôpital, le liquide qui coule dans une veine est une « perfusion » ; une « infusion » est une tisane.',
  'Nach «quand» mit Blick auf die Zukunft steht das Futur: je serai, ohne s.': 'Après « quand » qui renvoie au futur, on met le futur : je serai, sans s.',
  'Vor einem Nomen im Plural schreibt man «leurs» mit s.': 'Devant un nom au pluriel, on écrit « leurs » avec un s.',
  'Es heisst «permettre à quelqu’un de faire quelque chose», also «aux familles».': 'On dit « permettre à quelqu’un de faire quelque chose », donc « aux familles ».',
  'Nach «avant que» steht der Subjonctif.': 'Après « avant que », on met le subjonctif.',
  '«Davantage» (mehr) ist ein einziges Wort, «avantage» heisst «Vorteil».': '« Davantage » (plus) s’écrit en un seul mot ; « avantage » veut dire « atout ».',
  '«Lequel» richtet sich nach seinem Bezugswort: le quartier dans lequel.': '« Lequel » s’accorde avec son antécédent : le quartier dans lequel.',
  '«Nicht nur …, sondern auch» heisst «non seulement … mais aussi»; «donc» würde eine Folge ankündigen.':
    'Pour ajouter une idée plus forte, on dit « non seulement … mais aussi » ; « donc » annoncerait une conséquence.',
  'Was früher begann und noch andauert, steht mit «depuis» und dem Présent.':
    'Une action qui a commencé avant et qui dure encore se construit avec « depuis » et le présent.',
  'Nach «qui» richtet sich das Verb nach dem Bezugswort: c’est moi qui ai.': 'Après « qui », le verbe s’accorde avec l’antécédent : c’est moi qui ai.',
  '«Intéressant» hat einen Accent aigu auf dem ersten e.': '« Intéressant » a un accent aigu sur le premier e.',
  '«Trouver» hat ein direktes Objekt, darum steht «que» und nicht «dont».': '« Trouver » a un complément d’objet direct, on met donc « que » et non « dont ».',
  '«Être censé faire» heisst «sollen», «sensé» heisst «vernünftig».': '« Être censé faire » veut dire qu’on devrait le faire ; « sensé » veut dire « raisonnable ».',
  'Mit einer Person ist man «d’accord avec».': 'Avec une personne, on est « d’accord avec ».',
  'Mit «avoir» richtet sich das Partizip nicht nach dem Subjekt.': 'Avec « avoir », le participe ne s’accorde pas avec le sujet.',
  'Falscher Freund: Sich blamieren heisst «se ridiculiser», «blâmer» heisst «tadeln».':
    'Faux ami : quand on se couvre de honte, on dit « se ridiculiser » ; « blâmer » veut dire « critiquer sévèrement ».',
  'Ein Verb wird durch ein Adverb bestimmt, nicht durch ein Adjektiv.': 'Un verbe est précisé par un adverbe, et non par un adjectif.',
  'Vor einem Nomen im Plural schreibt man «quelques» mit s.': 'Devant un nom au pluriel, on écrit « quelques » avec un s.',
  Arbeit: 'Travail',
  'Ihr fehlte der Sinn und der Kontakt zu den Menschen. Erschöpfung und Entlassung nennt sie nur als das, was andere erwarten.':
    'Il lui manquait le sens et le contact avec les gens. L’épuisement et le licenciement, elle les cite seulement comme ce que les autres imaginent.',
  'Sie hat zwei Wochen in einer Klasse verbracht und gemerkt, dass ihr die Geduld fehlt. Bezahlt war die Ausbildung zur Busfahrerin, das ist die Falle.':
    'Elle a passé deux semaines dans une classe et a compris qu’elle n’avait pas la patience. La formation de conductrice de bus était payée, voilà le piège.',
  'Zuerst verschweigt die Mutter den neuen Beruf, dann erzählt sie ihn stolz dem ganzen Bus. Von Misstrauen oder Rückkehr ist keine Rede.':
    'Au début, la mère cache le nouveau métier, puis elle le raconte fièrement à tout le bus. Il n’est question ni de méfiance ni de retour en arrière.',
  'Sie sagt offen, dass sich nicht alle so einen Schritt leisten können. Die Kinder erwähnt sie nur, um ihre eigene günstige Lage zu erklären.':
    'Elle dit franchement que tout le monde ne peut pas se permettre un tel pas. Elle mentionne les enfants seulement pour expliquer sa propre situation favorable.',
  'Stau und Regen kann sie nicht beeinflussen, trotzdem gibt man ihr die Schuld. Ans frühe Aufstehen hat sie sich gewöhnt, das vermutet nur der Moderator.':
    'Elle ne peut rien contre les bouchons et la pluie, pourtant on l’en rend responsable. Elle s’est habituée à se lever tôt, seul le présentateur imagine le contraire.',
  'Sie rät zum Ausprobieren vor der Kündigung. Auf völlige Sicherheit soll man gerade nicht warten, und ein fertig geplantes Leben machte ihr Angst.':
    'Elle conseille d’essayer avant de démissionner. Pour elle, au contraire, il ne faut pas attendre d’être totalement sûr, et une vie planifiée jusqu’au bout lui faisait peur.',
  Umwelt: 'Environnement',
  'Der Anfang war rein finanziell. Die Ökologie kam laut der Bürgermeisterin erst danach, und die Sterngucker hat niemand vorausgesehen.':
    'Au départ, la raison était purement financière. Selon la bourgmestre, l’écologie n’est venue qu’ensuite, et personne n’avait prévu les amateurs d’étoiles.',
  'Er hat den Widerstand aufgegeben, sagt aber selbst, er sei kein Anhänger geworden. Unterschriften hat er nur am Anfang gesammelt.':
    'Il a arrêté de s’opposer, mais il dit lui-même qu’il n’est pas devenu un partisan. Il n’a récolté des signatures qu’au début.',
  'Es gab nicht mehr Diebstähle, aber auch nicht weniger. Die Polizei findet achtzehn Monate zu kurz für ein Urteil.':
    'Il n’y a pas eu plus de vols, mais pas moins non plus. La police trouve que dix-huit mois, c’est trop court pour juger.',
  'Sie zählt mehr Arten, nennt das Dorf aber einen Tropfen auf den heissen Stein. Messbar ist der Effekt also, überwältigend nicht.':
    'Elle compte plus d’espèces, mais dit que le village n’est qu’une goutte d’eau dans la mer. L’effet est donc mesurable, mais pas impressionnant.',
  'Die Unterkunft ist voll, doch die nächtlichen Autos stören einen Teil des Dorfes. Die Läden wurden nur angeschrieben, geschlossen hat keiner.':
    'Le gîte est complet, mais les voitures de nuit dérangent une partie du village. Les magasins ont seulement reçu un courrier, aucun n’a fermé.',
  'Die Sterne waren immer da, nur unsichtbar. Das Kind glaubt, sie seien neu. Angst oder ein Berufswunsch kommen nicht vor.':
    'Les étoiles ont toujours été là, on ne les voyait simplement pas. L’enfant croit qu’elles sont nouvelles. Il n’est question ni de peur ni d’un métier rêvé.',
  Medien: 'Médias',
  'Er konnte nicht sagen, wie es den Leuten danach ging, weil niemand mehr hinging. Die Tochter interessiert sich ja gerade, und von Angst spricht sie nicht.':
    'Il n’a pas pu dire ce que les gens étaient devenus, parce que personne n’y était retourné. Sa fille, elle, s’intéresse au contraire à la question, et elle ne parle pas de peur.',
  'Entscheidend ist, was am Freitag noch zählt. Die Zahl zehn kommt vor, meint aber, was übrig bleibt, nicht die meistgelesenen Artikel.':
    'L’essentiel, c’est ce qui compte encore le vendredi. Le chiffre dix apparaît, mais il désigne ce qui reste, pas les articles les plus lus.',
  'Bei einem Sturm will auch er sofort gewarnt werden. Ihn stört, dass alles gleich dringend daherkommt.':
    'En cas de tempête, lui aussi veut être averti tout de suite. Ce qui le dérange, c’est que tout soit présenté comme aussi urgent.',
  'Gleichgültigkeit ist der Vorwurf der anderen, dem er widerspricht. Leichte Geschichten wie das gerettete Kätzchen lehnt er ab.':
    'L’indifférence est le reproche des autres, et il le rejette. Il refuse les histoires légères comme celle du chaton sauvé.',
  'Das Angebot war sehr grosszügig, verlangte aber eine tägliche Ausgabe. Werbung erwähnt er in einem anderen Zusammenhang.':
    'L’offre était très généreuse, mais elle exigeait une édition quotidienne. Il parle de la publicité dans un autre contexte.',
  'Er gibt mit Humor zu, dass er selbst noch rückfällig wird. Das Meditieren am Fluss ist nur ein Scherz.':
    'Il reconnaît avec humour qu’il lui arrive encore de rechuter. La méditation au bord du fleuve n’est qu’une plaisanterie.',
  Gesundheit: 'Santé',
  'Er weiss erst nach dem Blick auf die Uhr, ob er müde ist. Mit Vergesslichkeit hat das nichts zu tun, und beleidigt ist er erst ganz am Ende.':
    'Il ne sait s’il est fatigué qu’après avoir regardé sa montre. Cela n’a rien à voir avec des oublis, et il ne se vexe qu’à la toute fin.',
  'Wer den Schlaf erzwingen will, vertreibt ihn. Alter und leichter Schlaf wären mögliche Katzenbilder, kommen aber nicht vor.':
    'Vouloir forcer le sommeil le fait fuir. L’âge et le sommeil léger auraient pu aller avec l’image du chat, mais il n’en est pas question.',
  'Die Dauer schätzen die Uhren recht gut, die Schlafphasen erraten sie nur. Das Labor misst die Hirnaktivität und ist genauer.':
    'Les montres estiment assez bien la durée, mais elles ne font que deviner les phases du sommeil. Le laboratoire mesure l’activité du cerveau et il est plus précis.',
  'Entscheidend ist, wie es dir am Tag geht. Kurzes Aufwachen und sieben Stunden Schlaf nennt sie ausdrücklich normal.':
    'L’essentiel, c’est comment tu te sens pendant la journée. Elle dit clairement que de courts réveils et sept heures de sommeil, c’est normal.',
  'Aufstehen, etwas Langweiliges lesen, erst müde zurück ins Bett. Ausschlafen ist die Falle, denn die Aufstehzeit soll gleich bleiben.':
    'Se lever, lire quelque chose d’ennuyeux et ne retourner au lit que fatigué. La grasse matinée est le piège, car l’heure du lever doit rester la même.',
  'Thomas schläft besser, seit er sich nicht mehr überwacht. Medikamente werden nur kurz erwähnt, und die acht Stunden erklärt sie gerade nicht zur Pflicht.':
    'Thomas dort mieux depuis qu’il ne se surveille plus. Les médicaments sont mentionnés brièvement, et les huit heures, elle refuse d’en faire une obligation.',
  Bildung: 'Éducation',
  'Die einen hatten Eltern, die alles machten, die anderen niemanden. Vom Korrigieren oder von verweigernden Kindern ist nicht die Rede.':
    'Les uns avaient des parents qui faisaient tout, les autres n’avaient personne. Il n’est question ni de corrections ni d’enfants qui refusent.',
  'Ohne Heft sah sie nicht mehr in den Unterricht hinein. Ihre Arbeitszeiten machten vorher die Hausaufgaben schwierig, nicht deren Abschaffung.':
    'Sans le cahier, elle ne voyait plus ce qui se passait en classe. Ce sont ses horaires de travail qui rendaient les devoirs difficiles avant, pas leur suppression.',
  'Lehrpersonen und Kinder waren vorbereitet, die Eltern nicht. Die zwei anderen Gruppen nennt er gerade als gut vorbereitet.':
    'Le corps enseignant et les enfants étaient préparés, les parents non. Il précise que les deux autres groupes, eux, étaient bien préparés.',
  'Das Niveau blieb in beiden Fächern gleich, also weder besser noch schlechter. Nur der Abstand zwischen den Kindern wurde kleiner.':
    'Le niveau est resté le même dans les deux matières, donc ni meilleur ni moins bon. Seul l’écart entre les enfants s’est réduit.',
  'Es ist die Antwort auf die Sorge, ob sich die Kinder in der Sekundarschule organisieren können. Prüfungen werden nicht erwähnt.':
    'C’est la réponse à l’inquiétude de savoir si les enfants sauront s’organiser à l’école secondaire. Les examens ne sont pas mentionnés.',
  'Er ist gegen eine Vorschrift von oben, weil es bei ihm nur dank dem Willen des Teams klappte. Die Grösse der Schule spielt im Gespräch keine Rolle.':
    'Il est contre une règle imposée d’en haut, parce que chez lui, cela n’a marché que grâce à la volonté de l’équipe. La taille de l’école ne joue aucun rôle dans l’entretien.',
  Stadt: 'Ville',
  'Gestoppt wird der Fussweg bis zum nächsten Gratissitzplatz. Die Stühle der Cafés zählen gerade nicht, weil man dort konsumieren muss.':
    'On chronomètre le chemin à pied jusqu’à la prochaine place assise gratuite. Les chaises des cafés, elles, ne comptent pas, parce qu’il faut y consommer.',
  'Ohne Pausenplatz verliert er seine Selbständigkeit. Es geht nicht um Sturheit und nicht um die Lage der Läden.':
    'Sans endroit pour se reposer, il perd son autonomie. Il ne s’agit ni d’entêtement ni de l’emplacement des magasins.',
  'Die Kosten sind nur die offizielle Begründung, die sie mit dem Blumenkreisel widerlegt. Den wahren Grund nennt sie Angst.':
    'Les coûts ne sont que la raison officielle, qu’elle réfute avec l’exemple du rond-point fleuri. Pour elle, la vraie raison, c’est la peur.',
  'Die Bänke blieben, nur an einem ruhigeren Ort und nach einer Befragung. Unbequeme Sitze sind ein Beispiel aus anderen Städten.':
    'Les bancs sont restés, mais à un endroit plus calme et après une consultation. Les sièges inconfortables sont un exemple tiré d’autres villes.',
  'Der Platz blieb leer, weil es keinen Schatten gab. Die Zeitschrift hat ihn fotografiert, das war ein Lob, keine Kritik.':
    'La place est restée vide parce qu’il n’y avait pas d’ombre. La revue l’a photographiée : c’était un éloge, pas une critique.',
  'Ein konkreter Plan wird diskutiert, eine Beschwerde landet in der Ablage. Die ältere Person hilft nur beim Test im Quartier.':
    'Un plan concret, on en discute ; une plainte, on la classe. La personne âgée aide seulement à faire le test dans le quartier.',
  Wissenschaft: 'Science',
  'Vier Forschende allein würden ein Jahrhundert brauchen. Aufklärung oder Zutritt zu Gärten nennt der Biologe nicht als Grund.':
    'À eux seuls, quatre scientifiques auraient besoin d’un siècle. Le biologiste ne cite comme raison ni l’information du public ni l’accès aux jardins.',
  'Die Laien schneiden fast gleich gut ab, manchmal sogar besser. Tempo und verwechselte Farben kommen nicht zur Sprache.':
    'Les amateurs réussissent presque aussi bien, parfois même mieux. Il n’est question ni de rapidité ni de couleurs confondues.',
  'Auch «nichts gefunden» wäre für die Forschung wertvoll. Das Zurücksetzen der Tiere ist eine Regel, kein beschriebenes Problem.':
    'Même un « rien trouvé » serait précieux pour la recherche. Remettre les animaux à leur place est une règle, pas un problème décrit.',
  'Früher kannte er nur die Türen, jetzt das Leben am Boden. Die Enkelin hat ihn zwar angemeldet, aber selbst nach drei Wochen aufgehört.':
    'Avant, il ne connaissait que les portes, maintenant il connaît la vie au ras du sol. Sa petite-fille l’a bien inscrit, mais elle a elle-même arrêté après trois semaines.',
  'Er findet sie ermutigend, sieht aber auch die Vögel als mögliche Ursache. Abgeschlossen ist die Sache für ihn erst in einigen Jahren.':
    'Il les trouve encourageants, mais voit aussi les oiseaux comme une cause possible. Pour lui, la question ne sera réglée que dans quelques années.',
  'Er spricht von den Schnecken wie von Bekannten und nimmt Pilze an ihrer Stelle. Butter und Knoblauch braucht er weiterhin.':
    'Il parle des escargots comme de connaissances et mange des champignons à leur place. Il utilise toujours du beurre et de l’ail.',
  Konsum: 'Consommation',
  'Von zehn Mänteln taugen nur noch zwei zum Verkauf. Kundschaft hat er mehr als je, vor allem junge Leute.':
    'Sur dix manteaux, seuls deux sont encore bons à vendre. Il a plus de clients que jamais, surtout des jeunes.',
  'Nur in vier von zehn Fällen ersetzt das gebrauchte Stück ein neues. Die dritte Antwort dreht dieses Verhältnis um.':
    'L’article d’occasion ne remplace un article neuf que dans quatre cas sur dix. La troisième réponse inverse ce rapport.',
  'Die Aussicht auf den Wiederverkauf macht den Kauf scheinbar gratis. Sie findet das lustig, aber beunruhigend, also kein Lob.':
    'La perspective de revendre rend l’achat apparemment gratuit. Elle trouve cela drôle, mais inquiétant : ce n’est donc pas un éloge.',
  'Er denkt an Familien, die auf günstige Kleider angewiesen sind. Die Turnschuhe dienen nur als Preisvergleich.':
    'Il pense aux familles qui ont besoin de vêtements bon marché. Les baskets servent seulement à comparer les prix.',
  'Sie will bei den Marken ansetzen, nicht beim Gewissen der Kundschaft. Die Steuer ist eine Idee des Moderators.':
    'Elle veut agir sur les marques, pas sur la conscience de la clientèle. La taxe est une idée du présentateur.',
  'Wer eine Nacht darüber schläft, kauft bewusst und bleibt treu. Zurückgebracht werden gerade die spontan gekauften Stücke, das will er vermeiden.':
    'Quand on attend une nuit avant d’acheter, on achète en connaissance de cause et on reste fidèle. Ce sont justement les achats spontanés qu’on rapporte, et c’est ce qu’il veut éviter.',
  Kultur: 'Culture',
  'Er putzte ihn jahrelang, ohne zu wissen wozu. Ein Plan zum Verkauf oder zur Wiedereröffnung bestand damals nicht.':
    'Il l’a nettoyé pendant des années sans savoir pourquoi. À l’époque, il n’y avait aucun projet de vente ou de réouverture.',
  'Aus einer Arbeit über alte Kinos wurde ein neues Kino. Dass sie das Studium abbricht, sagt niemand.':
    'Un travail sur les anciens cinémas est devenu un nouveau cinéma. Personne ne dit qu’elle abandonne ses études.',
  'Der alte Projektor läuft nur zu Beginn, danach übernimmt der Computer. Die zwei anderen Aufgaben kommen im Bericht nicht vor.':
    'L’ancien projecteur ne tourne qu’au début, ensuite l’ordinateur prend le relais. Les deux autres tâches n’apparaissent pas dans le reportage.',
  'Das Mitreden liebt sie, traurig macht sie nur, dass bei langsamen Filmen die Hälfte geht. Über den Lärm klagte ein Tourist, nicht sie.':
    'Elle adore que les gens donnent leur avis, elle regrette seulement que la moitié parte pendant les films lents. C’est un touriste qui s’est plaint du bruit, pas elle.',
  'Der Publikumsfilm zieht die Leute an, davon profitieren junge Filmschaffende. Um Kosten oder um Erziehung zu langsamen Filmen geht es nicht.':
    'Le film grand public attire les gens, et les jeunes cinéastes en profitent. Il ne s’agit ni de coûts ni d’habituer le public aux films lents.',
  'Werbung ist erlaubt, aber nicht mitten im Film. Gratis ist der Eintritt ohnehin, das war kein Thema der Verhandlung.':
    'La publicité est autorisée, mais pas au milieu du film. L’entrée est de toute façon gratuite, ce n’était pas un sujet de négociation.',
  Reisen: 'Voyages',
  'Mit dem Helm sind die Bergsteiger gemeint, die kein Vorrecht haben. Ihr ist das neue Publikum recht, einen Vorwurf macht sie ihm nicht.':
    'Le casque désigne les alpinistes, qui n’ont aucun privilège. Le nouveau public lui convient, elle ne lui fait aucun reproche.',
  'Schuld ist die Darstellung auf den Buchungsseiten. Dass die Leute anspruchsvoll seien, verneint sie ausdrücklich.':
    'La cause, c’est la présentation sur les sites de réservation. Elle dit clairement que les clients ne sont pas exigeants.',
  'Man verstärkt das Problem, um seine Folgen zu lindern. Um Rettung oder Preise geht es in dieser Szene nicht.':
    'On aggrave le problème pour en soulager les conséquences. Dans cette scène, il ne s’agit ni de sauvetage ni de prix.',
  'Viele Gäste bleiben jetzt eine Nacht länger, das gleicht einen Teil aus. Der Club war nur nicht begeistert, von einer Miete hörst du nichts.':
    'Beaucoup de clients restent maintenant une nuit de plus, ce qui compense en partie. Le club n’était simplement pas enthousiaste, et il n’est question d’aucun loyer.',
  'Das Bild zeigt den See, aber nicht den Aufstieg und das Gewitter. Dass Fotos Massen anziehen, ist der übliche Vorwurf, den sie zu einfach findet.':
    'La photo montre le lac, mais pas la montée ni l’orage. Dire que les photos attirent les foules est le reproche habituel, qu’elle trouve trop simple.',
  'Erst geniesst sie die Stille, dann deckt sie unbewusst für Gäste. Dass sie jemanden anstellen will, sagt sie nirgends.':
    'D’abord, elle savoure le silence, puis, sans y penser, elle met la table pour des clients. Elle ne dit nulle part qu’elle veut engager quelqu’un.',
  Gesellschaft: 'Société',
  'Man weiss, wann jemand heimkommt, kennt aber den Namen nicht. Es geht nicht ums Vergessen, man hat ihn nie erfahren.':
    'On sait quand quelqu’un rentre chez soi, mais on ne connaît pas son nom. Il ne s’agit pas d’un oubli : on ne l’a jamais su.',
  'Er deutet die Zurückhaltung als Höflichkeit. Den Egoismus der Stadt nennt er eine verlockende, aber falsche Erklärung.':
    'Il voit dans la réserve une forme de politesse. Pour lui, l’égoïsme des villes est une explication tentante, mais fausse.',
  'Die gegenseitige Hilfe gab es wirklich, das bestätigt er. Der Preis dafür war die Überwachung, darum taugt das Dorf nicht als Vorbild.':
    'L’entraide existait vraiment, il le confirme. Le prix à payer était la surveillance, c’est pourquoi le village n’est pas un bon modèle.',
  'Wer um etwas bittet, erlaubt dem anderen dasselbe. An Festen redet man vor allem mit denen, die man schon kennt.':
    'Quand on demande un service, on permet à l’autre d’en demander aussi. Dans les fêtes, on parle surtout avec les gens qu’on connaît déjà.',
  'Kritik gehört ins direkte Gespräch, nicht in den Chat. Gelesen hat die Nachrichten der Soziologe für seine Studie, nicht ein Aufpasser.':
    'Les critiques se disent en face, pas dans le groupe de discussion. C’est le sociologue qui a lu les messages pour son étude, pas un surveillant.',
  'Regeln gelten weiterhin, und eine Trompete muss niemand ertragen. Sein eigentlicher Rat ist aber, die Beziehung vor dem Streit aufzubauen.':
    'Des règles restent valables, et personne n’est obligé de supporter une trompette. Mais son vrai conseil est de créer la relation avant le conflit.',
  Alltag: 'Quotidien',
  'Die Telefonistin wollte freundlichere Anrufende. Die Schule liefert nur die Gedichte, und der Bürgermeister wird ausdrücklich ausgeschlossen.':
    'La standardiste voulait des personnes plus aimables au bout du fil. L’école ne fournit que les poèmes, et le maire est expressément exclu.',
  'Sie findet die Idee reizend, aber man wartet gleich lang wie vorher. Die Musik vermisst niemand.':
    'Elle trouve l’idée ravissante, mais on attend aussi longtemps qu’avant. La musique ne manque à personne.',
  'Er denkt an seine Tochter, die nach der Arbeit keine Metro mehr hat. Er selbst ist nur ein einziges Mal gefahren.':
    'Il pense à sa fille, qui n’a plus de métro après le travail. Lui-même n’a roulé qu’une seule fois.',
  'Wer das Trottinett schlecht abstellt, soll weiterzahlen. Helm und Handschuhe kommen nur in der lustigen Geschichte vor.':
    'La personne qui gare mal sa trottinette doit continuer à payer. Le casque et les gants n’apparaissent que dans l’anecdote drôle.',
  'Ihm fehlt jemand, der abbricht, wenn einer vom Fischen erzählt. Verspätungen oder zu viele Themen erwähnt er nicht.':
    'Ce qui lui manque, c’est quelqu’un qui arrête la personne qui parle de pêche. Il ne mentionne ni retards ni sujets trop nombreux.',
  'Man hörte einander besser zu, und die Laptops blieben zu. Vom Mobiliar spricht der Mann, und zwar kritisch.':
    'On s’écoutait mieux, et les ordinateurs sont restés fermés. C’est l’homme qui parle du mobilier, et il le fait pour le critiquer.',
  'Reihum achtet jemand auf die Uhr, er fängt an. Zurück zu den Stühlen will niemand.':
    'À tour de rôle, quelqu’un surveille l’heure, et c’est l’homme qui commence. Personne ne veut revenir aux chaises.',
  'Kinder bekommen Applaus, Erwachsene müssen einen Zweck nennen. Eine Reise ist gar nicht geplant, und die Jungen lernen schneller.':
    'Les enfants reçoivent des applaudissements, les adultes doivent donner un but. Aucun voyage n’est prévu, et les jeunes apprennent plus vite.',
  'Als Ingenieur durfte er keine Fehler machen, jetzt schon. Die Prüfung im Juni betrifft nur die jungen Mitlernenden.':
    'Comme ingénieur, il n’avait pas le droit à l’erreur, maintenant si. L’examen de juin ne concerne que les jeunes qui apprennent avec lui.',
  'Die Plätze blieben leer, weil die Karten zu teuer waren. Die Schauspieler kommen vor, aber ihr Lohn ist kein Thema.':
    'Les places restaient vides parce que les billets étaient trop chers. Les comédiens apparaissent, mais leur salaire n’est pas un sujet.',
  'Wer nicht kommt, soll sich spätestens am Vortag abmelden. Die fünf Euro sind nur ein Beispiel, kein Mindestbetrag.':
    'La personne qui ne peut pas venir doit prévenir la veille au plus tard. Les cinq euros ne sont qu’un exemple, pas un montant minimum.',
  'Sie denkt an die Nachbarin, die ihr Budget mit Bargeld einteilt. Sie selbst zahlt mit dem Handy und hat kein Problem.':
    'Elle pense à sa voisine, qui gère son budget avec de l’argent liquide. Elle-même paie avec son téléphone et n’a aucun problème.',
  'Seit es keine Kasse mehr gibt, wird nicht mehr eingebrochen, und abends hat er mehr Zeit. Kunden hat er sogar verloren.':
    'Depuis qu’il n’y a plus de caisse, il n’y a plus de cambriolages, et il a plus de temps le soir. Il a même perdu des clients.',
  'Sie zahlt im Voraus bar, er führt Buch. Geschenkt wird nichts, und ein Sohn kommt nicht vor.':
    'Elle paie en espèces à l’avance, il tient les comptes. Rien n’est offert, et aucun fils n’apparaît.',
  'Eigentlich kündigt der Ausdruck eine Folge an, im Alltag füllt er aber vor allem Pausen. Von Jugendsprache ist nicht die Rede.':
    'En principe, l’expression annonce une conséquence, mais au quotidien, elle sert surtout à remplir les pauses. Il n’est pas question de langage des jeunes.',
  'Streng findet er die Sprachkritiker, nicht die Leute, die so reden. Das Spiel am Familientisch war ein Spass, keine Erziehung.':
    'Il trouve sévères les critiques de la langue, pas les gens qui parlent ainsi. Le jeu à la table familiale était un amusement, pas une leçon.',
  'Das Meer sehen und doch arbeiten müssen, das wäre frustrierend. Die Direktion erlaubt es ja, und über Kosten spricht sie nicht.':
    'Voir la mer et devoir quand même travailler, ce serait frustrant. La direction le permet bien, et elle ne parle pas des coûts.',
  'Arbeiten an einem schönen Ort ersetzt keine Ferien. Die Zeitverschiebung ist für ihn sogar ein Vorteil.':
    'Travailler dans un bel endroit ne remplace pas les vacances. Pour lui, le décalage horaire est même un avantage.',
  'Ein Plüschtier ist für ihn ein Notfall, weil ein Kind daran hängt. Seltsame oder teure Dinge beeindrucken ihn weniger.':
    'Pour lui, une peluche est une urgence, parce qu’un enfant y est attaché. Les objets bizarres ou chers l’impressionnent moins.',
  'Drei handgeschriebene Wörter machen das Buch unersetzlich. Es geht um dieses eine Buch, nicht um Bücher allgemein.':
    'Trois mots écrits à la main rendent le livre irremplaçable. Il s’agit de ce livre-là, pas des livres en général.',
  'Die Hochzeit fand statt, einfach in Jeans, darum braucht sie das Kleid nicht mehr. Das Drama hat sich nur der Angestellte ausgedacht.':
    'Le mariage a eu lieu, simplement en jeans, c’est pourquoi elle n’a plus besoin de la robe. Seul l’employé a imaginé le drame.',
  'Alle arbeiten drei Stunden im Monat gratis mit. Neue Mitglieder sucht Olivier selbst, das ist keine Pflicht der anderen.':
    'Tout le monde travaille gratuitement trois heures par mois. C’est Olivier qui cherche de nouveaux membres, ce n’est pas une obligation pour les autres.',
  'Zwei Monate Debatte und eine einzige Stimme Unterschied zeigen, wie mühsam gemeinsames Entscheiden ist. Verboten wurden die Bananen nicht.':
    'Deux mois de débat et une seule voix d’écart montrent à quel point il est difficile de décider ensemble. Les bananes n’ont pas été interdites.',
  'Im Beruf fehlt oft das sichtbare Ergebnis, im Video kommt es nach drei Minuten. Gespottet hat nur die Journalistin, ganz am Anfang.':
    'Au travail, on ne voit souvent pas de résultat, dans la vidéo, il arrive après trois minutes. Seule la journaliste s’est moquée, tout au début.',
  'Sie stört sich an der Werbung und am alten Rollenbild. Ihre eigene lange Nacht erzählt sie mit Humor, nicht als Kritik.':
    'Ce qui la dérange, c’est la publicité et l’image traditionnelle des rôles. Elle raconte sa propre longue nuit avec humour, pas comme une critique.',
  'Seine Schülerinnen und Schüler kaufen damit Noten. Er selbst verdient als Lehrer genug, das stellt er gleich klar.':
    'Ses élèves s’en servent pour acheter des partitions. Lui-même gagne assez comme enseignant, il le précise tout de suite.',
  'Im Saal klatschen alle aus Höflichkeit, in der Metro bleibt nur stehen, wer berührt ist. Über den Klang sagt er nichts.':
    'Dans la salle, tout le monde applaudit par politesse, dans le métro, seules les personnes touchées s’arrêtent. Il ne dit rien sur le son.',
  '«Recette» heisst hier Einnahme, er meint es aber im übertragenen Sinn. Die Frau gab nichts, doch ihre Rührung war ihm mehr wert.':
    'Ici, « recette » signifie l’argent gagné, mais il l’emploie au sens figuré. La femme n’a rien donné, mais son émotion valait plus pour lui.',
  'Arbeit und Umwelt': 'Travail et environnement',
  'Sie will hören, wie jemand über Misserfolge spricht. Diplome sind ihr weniger wichtig, aussortiert wird danach nicht.':
    'Elle veut entendre comment quelqu’un parle de ses échecs. Les diplômes comptent moins pour elle, on n’élimine personne sur cette base.',
  'Schon gibt es Hilfen für den perfekt formulierten Misserfolg. Dass jemand die Antwort verweigert, erwähnt sie nicht.':
    'Il existe déjà des aides pour présenter un échec de façon parfaite. Elle ne dit pas que quelqu’un refuse de répondre.',
  'Man erwartete weniger Umsatz, doch die Leute bleiben länger. An eine Panne glaubte nur ein Kunde wegen des schwachen Lichts.':
    'On s’attendait à vendre moins, mais les gens restent plus longtemps. Seul un client a cru à une panne à cause de la lumière faible.',
  'Am Dienstagnachmittag sind Eltern bei der Arbeit und Kinder in der Schule. Kritisiert wird der Zeitpunkt, nicht die Dauer.':
    'Le mardi après-midi, les parents sont au travail et les enfants à l’école. C’est le moment qui est critiqué, pas la durée.',
  'Zu viele Honigbienen fressen den Wildbienen die Nahrung weg. Über die Qualität des Honigs oder über Stiche sagt er nichts.':
    'Trop d’abeilles domestiques prennent la nourriture des abeilles sauvages. Il ne dit rien sur la qualité du miel ni sur les piqûres.',
  'Der Honigtopf mit Firmennamen ist auch Werbung, das sagt er mit leichter Ironie. Der Honig wird verschenkt, nicht verkauft.':
    'Le pot de miel au nom de l’entreprise, c’est aussi de la publicité : il le dit avec une légère ironie. Le miel est offert, pas vendu.',
  'Eine wilde Wiese wirkt ungepflegt, das gefällt den Chefs nicht. Teuer ist sie gerade nicht.':
    'Un pré sauvage paraît mal entretenu, et cela ne plaît pas aux chefs. En revanche, il ne coûte pas cher.',
  'Kultur und Medien': 'Culture et médias',
  'Die Musiker bleiben drei Tage und sind nahbar. Drei Stars hat das Festival verloren, und vom Sparen spricht er nicht.':
    'Les musiciens restent trois jours et sont accessibles. Le festival a perdu trois stars, et il ne parle pas d’économies.',
  'Halber Preis für Zug und Bus, kein Parkplatz mehr: beides zielt gegen das Auto. Drei Tage bleiben die Künstler, nicht das Publikum.':
    'Train et bus à moitié prix, plus de parking : les deux mesures visent la voiture. Ce sont les artistes qui restent trois jours, pas le public.',
  'Fabien war wütend und meinte es ironisch, die Software schrieb echte Freude auf. Verwechselt oder vergessen wurde nichts.':
    'Fabien était furieux et parlait avec ironie, le logiciel a noté une vraie joie. Rien n’a été confondu ni oublié.',
  'Sie behalten die Software, wollen aber eine kurze Kontrolle. Papier und Bleistift lehnt der Mann ausdrücklich ab.':
    'Ils gardent le logiciel, mais veulent un court contrôle. L’homme refuse clairement le papier et le crayon.',
  'Das Du muss man gemeinsam beschliessen, die Bank tut es allein. Die Häufigkeit der Nachrichten ist kein Thema.':
    'Le tutoiement se décide à deux, or la banque le décide seule. La fréquence des messages n’est pas un sujet.',
  'Dort ist das Du eine gemeinsame Gewohnheit. Dass sie selbst dort gelebt hätte, sagt sie nicht.':
    'Là-bas, le tutoiement est une habitude partagée. Elle ne dit pas qu’elle y a vécu elle-même.',
  'Sie nimmt die falsche Freundschaft beim Wort, das ist reine Ironie. Ein echter Kreditwunsch steckt nicht dahinter.':
    'Elle prend la fausse amitié au mot, c’est de la pure ironie. Elle n’a pas vraiment envie de demander un crédit.',
  'Er fühlte sich wie ein Möbelstück, über das man verfügt. Krank ist er nicht, das hat nur die Tochter vermutet.':
    'Il se sentait comme un meuble dont on dispose. Il n’est pas malade, seule sa fille l’a supposé.',
  'Jetzt fragt sie zuerst, ob er Zeit hat. Verstimmt war sie nur zwei Wochen, danach fand sie eine Lösung mit einer anderen Familie.':
    'Maintenant, elle lui demande d’abord s’il a le temps. Elle n’a été fâchée que deux semaines, puis elle a trouvé une solution avec une autre famille.',
  'Sie muss rund ein Drittel des Texts streichen. Wortspiele sind lösbar, und das Tempo ist ein Problem fürs Lesen, nicht fürs Verstehen.':
    'Elle doit supprimer environ un tiers du texte. Les jeux de mots ne sont pas un problème insoluble, et la vitesse gêne la lecture, pas la compréhension.',
  'Halber Lohn für fast gleich viel Arbeit, das ist ihr Vorwurf. Unbrauchbar nennt sie die Texte nicht, sie korrigiert sie ja.':
    'La moitié du salaire pour presque autant de travail, voilà son reproche. Elle ne dit pas que les textes sont inutilisables, puisqu’elle les corrige.',
  'Sie sahen darin ein Geschenk an Unordentliche. Finanziell bringt der Verzicht kaum etwas durcheinander, wie die Direktorin nachrechnet.':
    'Ils y voyaient un cadeau aux personnes désordonnées. Comme le calcule la directrice, ce renoncement ne change presque rien aux finances.',
  'Wer eine Busse schuldet, kommt nicht mehr. Die Sauce im Kochbuch ist nur ein Scherz, eine Petition gab es nicht.':
    'Quand on doit une amende, on ne vient plus. La sauce sur le livre de cuisine n’est qu’une plaisanterie, et il n’y a pas eu de pétition.',
  'Statt einer Busse gilt eine Ausleihsperre bis zur Rückgabe. Die Mahnbriefe gehören zum alten System.':
    'À la place d’une amende, on ne peut plus emprunter jusqu’au retour du livre. Les lettres de rappel appartiennent à l’ancien système.',
  Travail: 'Travail',
  'Die Regel hat erst nach Anpassungen funktioniert. Sitzungen gibt es weiterhin, und die Idee kam von einer Angestellten, nicht von oben.':
    'La règle n’a fonctionné qu’après des ajustements. Il y a toujours des réunions, et l’idée venait d’une employée, pas de la direction.',
  'Sie schickte allen eine kommentarlose Tabelle. Vorwürfe hat sie nur erwartet, nicht gemacht, und eine Beratungsfirma war nicht beteiligt.':
    'Elle a envoyé à tout le monde un tableau sans commentaire. Elle s’attendait à des reproches, elle n’en a pas fait, et aucune société de conseil n’a participé.',
  'Die Sitzungen rutschten auf den Dienstag. Von Verspätungen oder Überstunden steht nichts, die Lieferungen wurden sogar pünktlicher.':
    'Les réunions se sont déplacées au mardi. Il n’est question ni de retards ni d’heures supplémentaires, les livraisons sont même devenues plus ponctuelles.',
  'Für Robin waren Sitzungen ein Ort zum Lernen. Der Donnerstagskaffee kam erst nach seiner Bemerkung, er kritisiert ihn nicht.':
    'Pour Robin, les réunions étaient un lieu pour apprendre. Le café du jeudi n’est arrivé qu’après sa remarque, il ne le critique pas.',
  'Der Kaffee ist freiwillig und ohne Beschlüsse oder Protokoll. Die Firmen der Region laden Nadia ein, sie kommen nicht zum Kaffee.':
    'Le café est facultatif, sans décisions ni procès-verbal. Les entreprises de la région invitent Nadia, elles ne viennent pas au café.',
  'Sie kritisiert nur Sitzungen aus Gewohnheit. Der Nutzen für Neue ist Robins Argument, nicht ihres.':
    'Elle ne critique que les réunions tenues par habitude. L’utilité pour les nouveaux est l’argument de Robin, pas le sien.',
  Environnement: 'Environnement',
  'Erfolg kam, als die Frauen selbst entschieden. Die Firmen spielen kaum eine Rolle, und den Meeresanstieg stoppt laut Text keine Pflanzung.':
    'Le succès est venu quand les femmes ont décidé elles-mêmes. Les entreprises ne jouent presque aucun rôle, et selon le texte, aucune plantation n’arrête la montée de la mer.',
  'Ein Morgen, ein paar Fotos, dann weg: Das ist freundlicher Spott. Von Bezahlung ist nur bei den Frauen im Jahr 2009 die Rede.':
    'Une matinée, quelques photos, puis au revoir : c’est une moquerie gentille. Il n’est question de paiement que pour les femmes en 2009.',
  '«Les prises» sind die Fänge. Holz und Salzwasser erklären, warum die Mangrove verschwand, aber beunruhigt hat erst der Rückgang der Fische.':
    '« Les prises », ce sont les poissons pêchés. Le bois et l’eau salée expliquent pourquoi la mangrove a disparu, mais seule la baisse des poissons a inquiété.',
  'Die Sandbank war ungeeignet. Die Frauen haben mitgearbeitet, man hörte nur nicht auf sie.':
    'Le banc de sable ne convenait pas. Les femmes ont participé au travail, simplement on ne les écoutait pas.',
  'Der Honig gleicht die vier Monate ohne Austernernte aus. Vögel und Delegationen kommen im Text vor, haben aber nichts mit dem Honig zu tun.':
    'Le miel compense les quatre mois sans récolte d’huîtres. Les oiseaux et les délégations apparaissent dans le texte, mais n’ont rien à voir avec le miel.',
  'Fünf Jahre Unterhalt schrecken fast alle ab. Das Geld wird aber nicht grundsätzlich abgelehnt: «pas forcément éconduites».':
    'Cinq ans d’entretien découragent presque tout le monde. Mais l’argent n’est pas refusé par principe : « pas forcément éconduites ».',
  Médias: 'Médias',
  'Er will weniger Lärm, nicht weniger Information. Wer gar nichts mehr verfolgt, wird im zweiten Absatz ausdrücklich kritisiert.':
    'Il veut moins de bruit, pas moins d’information. Les personnes qui ne suivent plus rien du tout sont clairement critiquées dans le deuxième paragraphe.',
  'Ein Journalist ohne Nachrichten ist so paradox wie ein Bäcker, der kein Brot verträgt. Es geht um Selbstironie, nicht um Qualität oder Preise.':
    'Un journaliste sans actualités est aussi paradoxal qu’un boulanger qui ne supporte pas le pain. Il s’agit d’autodérision, pas de qualité ni de prix.',
  'Wegschauen ist ein Luxus. Die Müdigkeit dieser Leute nimmt er ernst: «Leur fatigue, je la comprends».':
    'Détourner les yeux est un luxe. Il prend au sérieux la fatigue de ces personnes : « Leur fatigue, je la comprends ».',
  'Viele Meldungen sterben «en chemin». Die Kollegen staunen über ihn, sie machen es nicht nach.':
    'Beaucoup d’informations meurent « en chemin ». Ses collègues s’étonnent de son attitude, mais ne l’imitent pas.',
  'Typische Konzession: «L’argument est sérieux», dann folgt «Mais». Er verlangt gute Kurzformate, keine Rückkehr zu den Alerts.':
    'Concession typique : « L’argument est sérieux », puis vient « Mais ». Il demande de bons formats courts, pas le retour des alertes.',
  '«Balayer devant sa porte» heisst: vor der eigenen Tür kehren. Die Redaktionen jagen selbst nach Klicks, genau wie die Plattformen.':
    '« Balayer devant sa porte » signifie : s’occuper d’abord de ses propres défauts. Les rédactions courent elles-mêmes après les clics, exactement comme les plateformes.',
  Éducation: 'Éducation',
  'Der Artikel zeigt Fortschritte und Grenzen nebeneinander. Er wirbt nicht, und die Geldfrage ist nur ein Aspekt am Schluss.':
    'L’article montre à la fois les progrès et les limites. Il ne fait pas de publicité, et la question de l’argent n’est qu’un aspect à la fin.',
  'Man verdächtigt sie, nur Spaziergänge zu machen. Dass sie dem Lehrplan folgt, betont sie selbst, das ist kein Vorwurf.':
    'On la soupçonne de ne faire que des promenades. Elle souligne elle-même qu’elle suit le programme, ce n’est pas un reproche.',
  'Ein Wasserschaden war der Auslöser, «presque par accident». Die Spenden zahlen das Projekt heute, sie haben es nicht gestartet.':
    'Un dégât des eaux a tout déclenché, « presque par accident ». Aujourd’hui, les dons financent le projet, mais ils ne l’ont pas lancé.',
  'Er sah seine Tochter freiwillig lesen. Reden haben ihn gerade nicht überzeugt, und für die Sekundarstufe fehlen ihm noch die Beweise.':
    'Il a vu sa fille lire de son plein gré. Ce ne sont donc pas des discours qui l’ont convaincu, et pour l’école secondaire, il lui manque encore des preuves.',
  'Der schöne Ort allein genügt nicht. Sie sagt nicht, dass die Lektionen im Wald schlecht seien.':
    'Le bel endroit ne suffit pas à lui seul. Elle ne dit pas que les leçons en forêt sont mauvaises.',
  '«L’obstacle principal» ist der zweite Lohn. Fehlender Wald betrifft nur interessierte Stadtschulen, und die behelfen sich mit einem Park.':
    '« L’obstacle principal », c’est le deuxième salaire. L’absence de forêt ne concerne que les écoles de ville intéressées, et elles se débrouillent avec un parc.',
  Consommation: 'Consommation',
  'Er will einen kleinen Betrag, kein Verbot und keine Sonderrechte. Menschen fern der Läden nennt er nur als Argument gegen ein Verbot.':
    'Il veut un petit montant, pas d’interdiction ni de droits spéciaux. Il ne cite les personnes éloignées des magasins que comme argument contre une interdiction.',
  '«Jeter la pierre» heisst verurteilen, und genau das tut er nicht. Das Lob am Anfang ist ironisch und bereitet den Widerspruch vor.':
    '« Jeter la pierre » signifie condamner, et c’est justement ce qu’il ne fait pas. L’éloge du début est ironique et prépare la contradiction.',
  'Die Rücksendekosten stecken in allen Preisen. Das Geld kommt laut Text schon nach drei Tagen zurück.':
    'Les frais de retour sont inclus dans tous les prix. Selon le texte, l’argent revient déjà après trois jours.',
  'Bei Billigware lohnt sich das Aufbereiten nicht. Vernichtet werden gerade «parfaitement neufs», also einwandfreie Kleider.':
    'Pour les articles bon marché, la remise en état n’est pas rentable. On détruit justement des vêtements « parfaitement neufs », donc impeccables.',
  'Es geht um Leute, die auf den Onlinehandel angewiesen sind. Fahrer und Preise kommen vor, aber nicht als Grund gegen ein Verbot.':
    'Il s’agit de personnes qui dépendent du commerce en ligne. Les livreurs et les prix apparaissent, mais pas comme raison contre une interdiction.',
  'Mit Gebühr hätte sie weniger bestellt, das stützt ihn. Dann erinnert sie ihn an seine eigenen Rücksendungen.':
    'Si les retours étaient payants, elle aurait commandé moins, ce qui lui donne raison. Puis elle lui rappelle ses propres retours.',
  'Vivre ensemble': 'Vivre ensemble',
  'Die Waschküche nervt, bringt die Leute aber ins Gespräch. Die Autorin kritisiert starre Regeln, will sie aber nicht abschaffen.':
    'La buanderie énerve, mais elle amène les gens à se parler. L’auteure critique les règles rigides, mais ne veut pas les supprimer.',
  'Ironie: Gemeint ist, dass es kein Verständnis geben wird. Als rührend empfindet sie die Zettel nicht.':
    'Ironie : il faut comprendre qu’il n’y aura aucune compréhension. Elle ne trouve pas les petits mots touchants.',
  'Zuerst lachte sie darüber, dann kamen Zweifel an ihrem Urteil: 14 Jahre ohne lauten Streit. «En douter» bezieht sich auf ihre alte Meinung, nicht auf das System.':
    'D’abord, elle en a ri, puis elle a douté de son jugement : 14 ans sans grosse dispute. « En douter » se rapporte à son ancienne opinion, pas au système.',
  'Er tauschte seinen Waschtag. Das Pouletrezept hat sie ebenfalls im Keller erfahren, aber nicht als Hilfe nach dem Unfall.':
    'Il a échangé son jour de lessive. Elle a aussi appris la recette du poulet à la cave, mais ce n’était pas une aide après l’accident.',
  'Schichtarbeit und Kinder passen nicht zum starren Plan. Von Kosten ist keine Rede, und in ihrem Haus gab es nie lauten Streit.':
    'Le travail en équipes et les enfants ne s’accordent pas avec le plan rigide. Il n’est pas question de coûts, et dans son immeuble, il n’y a jamais eu de grosse dispute.',
  'Kaum ist der Raum frei, soll es wieder einen Plan geben: eine liebevolle Pointe. Einen ernsten Konflikt deutet nichts an.':
    'À peine la pièce est-elle libre qu’il faut de nouveau un plan : une chute pleine de tendresse. Rien n’annonce un conflit sérieux.',
  Santé: 'Santé',
  'Das Singen ergänzt die Behandlung. Es ersetzt keine Medikamente, und es singen die Kranken, nicht das Personal.':
    'Le chant complète le traitement. Il ne remplace pas les médicaments, et ce sont les malades qui chantent, pas le personnel.',
  'Sie kannten die Übungen «parfaitement», machten sie aber nicht. Verständnis war also nicht das Problem.':
    'Les malades connaissaient « parfaitement » les exercices, mais ne les faisaient pas. Le problème n’était donc pas la compréhension.',
  'Sie geraten weniger in Panik. Der Text sagt klar, dass niemand geheilt wird, und die Sauerstoffflaschen stehen noch da.':
    'Les malades paniquent moins. Le texte dit clairement que personne ne guérit, et les bouteilles d’oxygène sont toujours là.',
  '«Un intérêt mêlé de retenue»: Er empfiehlt das Singen, bleibt aber vorsichtig. Definitive Ergebnisse gibt es für ihn noch nicht.':
    '« Un intérêt mêlé de retenue » : il recommande le chant, mais reste prudent. Pour lui, il n’y a pas encore de résultats définitifs.',
  'Er fühlt sich nicht mehr angestarrt und kommt wieder unter Leute. Einen Sängertraum hatte er nie, er kam «à reculons».':
    'Il ne se sent plus observé et il retourne parmi les gens. Il n’a jamais rêvé de chanter, il est venu « à reculons ».',
  'Begeisterung bezahlt auf Dauer keine Löhne. Über sinkende Motivation wegen der drei Euro sagt sie nichts.':
    'L’enthousiasme ne paie pas les salaires à long terme. Elle ne dit pas que la motivation baisse à cause des trois euros.',
  Technologie: 'Technologie',
  'Entscheidend ist die geschenkte Zeit. Den Stil der Maschine lobt sie sogar: Der Text war «remarquable».':
    'L’essentiel, c’est le temps offert. Elle fait même l’éloge du style de la machine : le texte était « remarquable ».',
  'Sie fand fast denselben Text bei einer anderen Bekannten. Ein Geständnis kommt im Text nicht vor.':
    'Elle a trouvé presque le même texte chez une autre connaissance. Il n’y a aucun aveu dans le texte.',
  '«Pourquoi se priver ?» ist eine rhetorische Frage und heisst: gern benutzen. Eine Bedrohung für ihren Beruf erwähnt sie nicht.':
    '« Pourquoi se priver ? » est une question rhétorique qui signifie : utilisez-le sans hésiter. Elle n’évoque pas de menace pour son métier.',
  'Der Nachbar weiss, was er sagen will, ihm fehlt nur die Form. Dass Fehler teuer sein können, betont sie ausdrücklich.':
    'Le voisin sait ce qu’il veut dire, il lui manque seulement la forme. Elle souligne clairement que les fautes peuvent coûter cher.',
  'Gute Absicht, aber Ehrlichkeit lässt sich nicht verordnen. Von Freiheit oder Zensur spricht sie nicht.':
    'L’intention est bonne, mais on ne peut pas imposer l’honnêteté. Elle ne parle ni de liberté ni de censure.',
  'Die Suppe steht für echte Anwesenheit. Schreiben bleibt sinnvoll, auch unbeholfen, und die Suppe ist kein Ersatz aus Bequemlichkeit.':
    'La soupe représente la vraie présence. Écrire garde son sens, même avec maladresse, et la soupe n’est pas une solution de facilité.',
  Voyages: 'Voyages',
  'Der Massenandrang ging zurück, Gäste sind weiter willkommen. Die Sperrung der Strasse wurde nur diskutiert.':
    'La foule a diminué, et les visiteurs sont toujours les bienvenus. La fermeture de la route a seulement été discutée.',
  'Zertrampelte Wiesen, blockierter Traktor, kaum Konsum. Absichtliche Schäden oder steigende Preise erwähnt der Text nicht.':
    'Des prés piétinés, un tracteur bloqué, presque pas de consommation. Le texte ne parle ni de dégâts volontaires ni de hausse des prix.',
  '«Le fou rire» ist der Lachanfall: Sie schwankt zwischen Wut und Lachen. Trauer oder Zustimmung zeigt sie nicht.':
    '« Le fou rire », c’est un rire qu’on ne peut pas arrêter : elle hésite entre la colère et le rire. Elle ne montre ni tristesse ni approbation.',
  'Dank der Gäste war er seine Schulden los. Der Traktor kommt nur vor, weil parkierte Autos ihn blockierten.':
    'Grâce aux clients, il a pu rembourser ses dettes. Le tracteur n’apparaît que parce que des voitures mal garées le bloquaient.',
  'Man muss vor Ort fragen. Online steht nichts, und die Tafel im Dorf verrät nur, dass man die Bank zu Fuss erreicht.':
    'Il faut demander sur place. Rien n’est publié en ligne, et le panneau du village indique seulement qu’on rejoint le banc à pied.',
  'Eine Bank lässt sich verschieben, ein Wasserfall nicht. Die Nachbardörfer haben zwar Bedenken, aber ein Treffen ist geplant.':
    'Un banc peut se déplacer, une cascade non. Les villages voisins ont des réserves, mais une rencontre est prévue.',
  Sport: 'Sport',
  'Begleiten ja, befehlen nein. Für Wiedereinsteiger findet sie die Uhren ausdrücklich ermutigend, also nicht nutzlos.':
    'Accompagner oui, commander non. Pour les personnes qui reprennent le sport, elle trouve les montres clairement encourageantes, donc pas inutiles.',
  'Der Mann sieht nur seine Zahl, nicht den Sonnenuntergang. Bewunderung für seinen Willen liest man da nur, wenn man die Ironie übersieht.':
    'L’homme ne voit que son chiffre, pas le coucher du soleil. On n’y lit de l’admiration pour sa volonté que si on ne voit pas l’ironie.',
  'Sie fühlte sich fit, bis die Uhr das Gegenteil meldete. Die Autorin meint nicht, dass die Uhr recht hatte: Die rhetorische Frage danach zeigt es.':
    'Elle se sentait en forme, jusqu’à ce que la montre annonce le contraire. L’auteure ne pense pas que la montre avait raison : la question rhétorique qui suit le montre.',
  'Ziele, Berichte, Vergleiche: Der Leistungsdruck wandert in die Freizeit. Um Stundenzahlen oder Kontakte geht es nicht.':
    'Objectifs, rapports, comparaisons : la pression de la performance s’installe dans les loisirs. Il ne s’agit ni de nombre d’heures ni de contacts.',
  'Ein Hammer beschwert sich nie, eine Uhr schon. Die Verantwortung der Nutzer ist das Argument der Kollegen, das sie nur teilweise annimmt.':
    'Un marteau ne se plaint jamais, une montre si. La responsabilité des utilisateurs est l’argument des collègues, qu’elle n’accepte qu’en partie.',
  'Mit Zahlen gegen Zahlen zu argumentieren, wäre widersprüchlich. Die Leistungen haben laut Text nicht gelitten.':
    'Utiliser des chiffres contre les chiffres serait contradictoire. Selon le texte, les performances n’ont pas souffert.',
  'Ville et campagne': 'Ville et campagne',
  'Die Broschüre spricht beide Seiten an und soll Konflikten vorbeugen. Der Titel klingt abschreckend, doch die Bürgermeisterin schätzt die Zugezogenen.':
    'La brochure s’adresse aux deux camps et doit prévenir les conflits. Le titre paraît dissuasif, mais la maire apprécie les nouveaux habitants.',
  'Die Beschwerdebriefe der Neuen waren der Anlass. Die Bauern finden die Broschüre gut, haben sie aber nicht verlangt.':
    'Les lettres de plainte des nouveaux venus ont tout déclenché. Les agriculteurs trouvent la brochure utile, mais ne l’ont pas demandée.',
  'Schule und Café verdanken ihnen viel. Mehr Strassenlampen wurden nur verlangt, von einer Zusage steht nichts.':
    'L’école et le café leur doivent beaucoup. On a seulement demandé plus de lampadaires, le texte ne parle d’aucune promesse.',
  'Test unter schlechtesten Bedingungen: Regen und Winter. Die Nachbarn lernte Nora erst später kennen.':
    'Un test dans les pires conditions : la pluie et l’hiver. Nora n’a connu ses voisins que plus tard.',
  'Das wahre Problem ist der Wohnraum. Die Klagen sind fast verschwunden, darüber freut er sich.':
    'Le vrai problème, c’est le logement. Les plaintes ont presque disparu, il s’en réjouit.',
  '«Y» meint das Wohnungsproblem, dafür plant sie sechs Wohnungen. Andere Gemeinden sollen den Text zuerst an ihre Lage anpassen.':
    '« Y » désigne le problème du logement, pour lequel elle prévoit six appartements. Les autres communes doivent d’abord adapter le texte à leur situation.',
  Culture: 'Culture',
  'Der Leitartikel will ergänzen, nicht abschaffen. Die Kosten kritisiert er nur, weil bei der Kunstvermittlung gespart wird.':
    'L’éditorial veut compléter, pas supprimer. Il ne critique les coûts que parce qu’on économise sur la médiation culturelle.',
  'Einstimmig ist der Rat sonst nur bei der Weihnachtsbeleuchtung: leiser Spott. Über deren Kosten steht nichts.':
    'D’habitude, le conseil n’est unanime que pour les décorations de Noël : une moquerie discrète. Le texte ne dit rien sur leur coût.',
  '«Les habitués» sind die Stammgäste. Der Besuch ist gestiegen, aber die Passanten gingen weiterhin vorbei.':
    '« Les habitués » sont les personnes qui viennent régulièrement. La fréquentation a augmenté, mais les passants continuaient de passer sans entrer.',
  'Gemeint ist eine Hemmschwelle. Der strenge Blick des Wärters ist nur ein Beispiel dafür, nicht das ganze Bild.':
    'Il s’agit d’un seuil psychologique. Le regard sévère du gardien n’en est qu’un exemple, pas toute l’image.',
  'Noten ohne Lehrer sind wie ein Gratisbillett ohne Vermittlung. Gespart wird bei den «médiateurs», nicht bei den Wärtern.':
    'Des partitions sans professeur, c’est comme un billet gratuit sans médiation. On économise sur les « médiateurs », pas sur les gardiens.',
  'Touristen sollen zahlen. Formulare lehnt der Text gerade ab, und ein Abend soll zusätzlich geöffnet sein, ohne dass etwas dafür schliesst.':
    'Les touristes doivent payer. Le texte refuse au contraire les formulaires, et le musée doit ouvrir un soir de plus, sans rien fermer en échange.',
  'Solène entlarvt die «discrétion» als Schutz für die Bevorteilten. Mamadou will auch mehr Licht, spricht aber über Prämien und Dienstpläne.':
    'Solène montre que la « discrétion » protège en réalité les personnes avantagées. Mamadou veut aussi plus de transparence, mais parle des primes et des horaires.',
  'Gaspard ist gegen Lohnungleichheit, will aber eine diskrete Kontrolle. Bei Mamadou werden Durchschnittswerte tatsächlich veröffentlicht.':
    'Gaspard est contre les inégalités de salaire, mais veut un contrôle discret. Chez Mamadou, des moyennes sont réellement publiées.',
  'Aïcha ist dafür, verlangt aber zuerst klare Kriterien. Gaspard warnt nicht vor dem Tempo, er lehnt die Sache ganz ab.':
    'Aïcha est pour, mais demande d’abord des critères clairs. Gaspard ne met pas en garde contre la vitesse, il refuse totalement l’idée.',
  '«À la tête du client» heisst: nach Sympathie. Nur Mamadou erwähnt Vorteile neben dem Lohn.':
    '« À la tête du client » signifie : selon la sympathie. Seul Mamadou mentionne des avantages en plus du salaire.',
  'Für Gaspard beginnt dann das gegenseitige Nachrechnen. Aïcha erlebte einen eisigen Monat, berichtet danach aber von einer besseren Lage.':
    'Pour Gaspard, c’est alors que tout le monde commence à comparer. Aïcha a vécu un mois glacial, mais dit ensuite que la situation est meilleure.',
  'Aïcha ist die Chefin und musste drei Löhne anpassen. Solène war dagegen selbst von einer Ungleichheit betroffen.':
    'Aïcha est la cheffe et a dû ajuster trois salaires. Solène, elle, avait été elle-même victime d’une inégalité.',
  'Bei Mamadou gibt es nur Durchschnitt und Bandbreite pro Beruf, ohne Namen. In Aïchas Agentur ist alles einsehbar, auch ihr eigener Lohn.':
    'Chez Mamadou, on publie seulement la moyenne et la fourchette par métier, sans noms. Dans l’agence d’Aïcha, tout est consultable, même son propre salaire.',
  'Étienne rechnet: Fehler, Diebstahl und Techniker waren teurer als eine Aushilfe. Thibault sagt das Gegenteil, nämlich dass die Firmen dabei sparen.':
    'Étienne fait le calcul : les erreurs, les vols et les techniciens coûtaient plus cher qu’une personne en renfort. Thibault dit le contraire : les entreprises y font des économies.',
  'Thibault verlangt Weiterbildung für das Personal. Auch Colette erwähnt eine «formation», aber als Angebot für sie als Kundin.':
    'Thibault demande une formation continue pour le personnel. Colette parle aussi d’une « formation », mais proposée à elle en tant que cliente.',
  'Fatou stört sich an den Stichproben. Étienne spricht auch von Diebstahl, aber aus der Sicht des Händlers.':
    'Ce qui dérange Fatou, ce sont les contrôles au hasard. Étienne parle aussi de vol, mais du point de vue du commerçant.',
  'Für Colette zählt das Plaudern ohne Zweck. Étienne schätzt das Gespräch ebenfalls, aber weil es den Umsatz hebt.':
    'Pour Colette, ce qui compte, c’est de bavarder sans but. Étienne apprécie aussi la conversation, mais parce qu’elle fait monter les ventes.',
  'Thibault hat selbst vier Jahre an der Kasse gearbeitet und kennt die Belastung. Die anderen beurteilen den Beruf nicht.':
    'Thibault a travaillé quatre ans à la caisse et connaît la pénibilité du métier. Les autres ne portent pas de jugement sur le métier.',
  'Fatou macht sich über das Argument der Gratisarbeit lustig. Colette lässt den Eiligen ihre Maschinen, benutzt sie aber selbst ungern.':
    'Fatou se moque de l’argument du travail gratuit. Colette laisse leurs machines aux gens pressés, mais elle n’aime pas les utiliser.',
  'Colette will Maschinen für die Eiligen und eine Kasse für die anderen. Étienne hat seine Maschine zurückgegeben.':
    'Colette veut des machines pour les gens pressés et une caisse pour les autres. Étienne a rendu sa machine.',
  Ville: 'Ville',
  '«Manger son chapeau» heisst: den Irrtum zugeben. Clémence hatte sogar eine Petition gegen die Fussgängerzone unterschrieben.':
    '« Manger son chapeau » signifie : reconnaître son erreur. Clémence avait même signé une pétition contre la zone piétonne.',
  'Bei Moussa stimmt die Reihenfolge nicht: zuerst Angebote, dann Verbote. Yann will eine Ausnahme, keine neuen Züge.':
    'Pour Moussa, l’ordre n’est pas le bon : d’abord des offres, puis des interdictions. Yann veut une exception, pas de nouveaux trains.',
  'Ingrid will ein festes Datum und kaum Ausnahmen. Yann verlangt genau das Gegenteil, eine Bewilligung für Handwerker.':
    'Ingrid veut une date fixe et presque pas d’exceptions. Yann demande exactement le contraire, une autorisation pour les artisans.',
  'Yann verrechnet die verlorene Zeit. Bei Clémence ist der Umsatz gestiegen, nicht der Preis.':
    'Yann facture le temps perdu. Chez Clémence, c’est le chiffre d’affaires qui a augmenté, pas les prix.',
  'Moussa wohnt weit draussen, weil die Mieten dort bezahlbar sind. Auch Yann fühlt sich übergangen, aber als Handwerker, nicht wegen der Wohnkosten.':
    'Moussa habite loin du centre parce que les loyers y sont abordables. Yann se sent aussi oublié, mais en tant qu’artisan, pas à cause du coût du logement.',
  'Clémence ist für die Massnahme, kritisiert aber die Bauphase. Yann beklagt sich über fehlende Mitsprache, nicht über Baustellen.':
    'Clémence est pour la mesure, mais critique la phase des travaux. Yann se plaint de ne pas avoir été consulté, pas des chantiers.',
  'Ingrid vergleicht mit Gurtpflicht und Rauchverbot. Clémence hat ihre Meinung geändert, sagt aber nichts über andere Massnahmen voraus.':
    'Ingrid compare avec l’obligation de la ceinture et l’interdiction de fumer. Clémence a changé d’avis, mais ne prévoit rien pour d’autres mesures.',
  'Olivier findet, Verlieren müsse man früh lernen. Leïla ist gerade skeptisch, wenn man vom «former le caractère» spricht.':
    'Olivier pense qu’il faut apprendre tôt à perdre. Leïla, au contraire, reste sceptique quand on parle de « former le caractère ».',
  'Bastien bietet zwei Turniere an und lässt wählen. Rachel beobachtet die Kinder genau, die Regel legt aber sie fest.':
    'Bastien propose deux tournois et laisse choisir. Rachel observe bien les enfants, mais c’est elle qui fixe la règle.',
  'Leïla kritisiert die frühe Talentsuche. Rachel hat früher die Stärksten bevorzugt, gibt das aber als eigenen Fehler zu.':
    'Leïla critique la recherche précoce des talents. Rachel favorisait autrefois les plus fortes, mais reconnaît que c’était une erreur.',
  'Rachels Spielerinnen zählen heimlich weiter. Bastien stellt fest, dass nur ein Teil der Kinder den Wettkampf mag.':
    'Les joueuses de Rachel continuent de compter en secret. Bastien constate que seule une partie des enfants aime la compétition.',
  'Leïla mied das Schwimmen zehn Jahre lang. Olivier erzählt von den Tränen seines Sohnes, der aber weitermachte.':
    'Leïla a évité la natation pendant dix ans. Olivier parle des larmes de son fils, qui a pourtant continué.',
  'Olivier würde aggressive Eltern heimschicken. Auch Rachel spricht von schreienden Eltern, löst das Problem aber ohne Resultattafel.':
    'Olivier renverrait les parents agressifs à la maison. Rachel parle aussi de parents qui crient, mais règle le problème sans tableau des résultats.',
  'Ohne Tabelle verteilt Rachel die Spielzeit gleichmässig. Bastien leitet Klassen und trennt sie nach Wunsch in zwei Turniere.':
    'Sans classement, Rachel répartit le temps de jeu de façon égale. Bastien dirige des classes et les sépare en deux tournois selon leurs envies.',
  'Khadija hat nur zwei Angestellte für die Betreuung. Noémie sorgt sich um die betagten Menschen, nicht um die Organisation.':
    'Khadija n’a que deux personnes employées pour l’encadrement. Noémie s’inquiète pour les personnes âgées, pas pour l’organisation.',
  'Damien will alle Altersgruppen einbeziehen. Laurent spricht von allen sozialen Schichten, aber nur bei den Jungen.':
    'Damien veut inclure toutes les générations. Laurent parle de toutes les classes sociales, mais seulement chez les jeunes.',
  'Laurent hofft auf Begegnungen zwischen den Milieus. Damien erwähnt seine Familie, um die finanziellen Folgen zu zeigen.':
    'Laurent espère des rencontres entre les milieux. Damien parle de sa famille pour montrer les conséquences financières.',
  '«La» steht für die Entschädigung. Khadija verlangt ebenfalls Geld, aber für die Vereine und nicht für die Freiwilligen.':
    '« La » désigne l’indemnité. Khadija demande aussi de l’argent, mais pour les associations et non pour les bénévoles.',
  'Laurent befürwortet die Pflicht nur, wenn sich niemand über Beziehungen drücken kann. «Avoir des relations» heisst hier: Leute mit Einfluss kennen.':
    'Laurent n’approuve l’obligation que si personne ne peut y échapper grâce à ses relations. « Avoir des relations » signifie ici : connaître des personnes influentes.',
  'Damien wehrt sich gegen das Bild der egoistischen Jugend. Khadija korrigiert eine falsche Vermutung, wird aber nicht angegriffen.':
    'Damien refuse l’image d’une jeunesse égoïste. Khadija corrige une supposition fausse, mais personne ne l’attaque.',
  'Noémie will keine lustlosen Helfer bei betagten Menschen. Khadija hat gegen die Pflicht «pas d’objection de principe».':
    'Noémie ne veut pas de bénévoles sans envie auprès des personnes âgées. Khadija n’a « pas d’objection de principe » contre l’obligation.',
  'Édouard setzt auf Übungen in der Klasse. Capucine ist auch gegen ein Verbot, verlangt aber mehr Personal für die Moderation.':
    'Édouard mise sur des exercices en classe. Capucine est aussi contre une interdiction, mais demande plus de personnel pour la modération.',
  'Hugo will die Identität nur für den Klagefall hinterlegen. Salimata lehnt genau eine solche Datenbank ab.':
    'Hugo veut que la plateforme connaisse l’identité et ne la transmette qu’en cas de plainte. C’est précisément cette base de données que Salimata refuse.',
  'Capucine widerspricht aus Erfahrung als Moderatorin. Salimata verteidigt die Anonymität, räumt aber «quelques imbéciles» ein.':
    'Capucine contredit cette idée grâce à son expérience de modératrice. Salimata défend l’anonymat, mais admet qu’il y a « quelques imbéciles ».',
  'Salimata rechnet mit Datendiebstahl. Hugo möchte solche Daten gerade bei der Plattform speichern lassen.':
    'Salimata s’attend à des vols de données. Hugo, au contraire, voudrait que la plateforme enregistre ces données.',
  'Capucine macht den Stellenabbau verantwortlich. Hugo spricht auch von Verlusten, aber von denen seines Restaurants.':
    'Capucine rend la suppression de postes responsable. Hugo parle aussi de pertes, mais de celles de son restaurant.',
  'Ohne Pseudonym hätte Salimata nie über ihre Krankheit geschrieben. Édouards Schüler vertrauen sich ihm an, aber nicht anonym.':
    'Sans pseudonyme, Salimata n’aurait jamais écrit sur sa maladie. Les élèves d’Édouard se confient à lui, mais pas de façon anonyme.',
  '«Contourner» heisst umgehen. Nur Édouard spricht über Jugendliche und ihren Umgang mit Verboten.':
    '« Contourner » signifie éviter un obstacle en passant à côté. Seul Édouard parle des jeunes et de leur rapport aux interdictions.',
  'Mirela spricht für ihr kleines Theater. Raphaël ist ebenfalls gegen ein Totalverbot, aber wegen der Gemeindekasse.':
    'Mirela parle pour son petit théâtre. Raphaël est aussi contre une interdiction totale, mais à cause des finances de la commune.',
  'Sparen sollen die Leute, die Bildschirme leuchten weiter: Diesen Widerspruch nennt nur Corentin.':
    'On demande aux gens d’économiser, mais les écrans restent allumés : seul Corentin relève cette contradiction.',
  'Violette kann eine Seite umblättern, einem Bildschirm entkommt sie nicht. Corentin stört vor allem der Stromverbrauch.':
    'Violette peut tourner une page, mais elle n’échappe pas à un écran. Corentin est surtout dérangé par la consommation d’électricité.',
  'Raphaël denkt als Gemeindepolitiker an die Einnahmen. Mirela spricht auch vom Budget, meint aber ihr eigenes.':
    'Raphaël, en élu communal, pense aux recettes. Mirela parle aussi de budget, mais du sien.',
  'Papier ja, digitale Tafeln nein: So klar trennt nur Corentin. Auch Violette stört sich an einem Bildschirm, sie will aber jede Werbung loswerden, der man nicht ausweichen kann.':
    'Le papier oui, les panneaux numériques non : seul Corentin fait une distinction aussi nette. Violette est aussi dérangée par un écran, mais elle veut supprimer toute publicité à laquelle on ne peut pas échapper.',
  'Laut Mirela weichen die Grossen aufs Handy aus. Violette erwähnt Magazine nur als Vergleich.':
    'Selon Mirela, les grandes entreprises passent au téléphone portable. Violette ne mentionne les magazines que comme comparaison.',
  'Raphaël hat mit der Plakatfirma verhandelt und die Hälfte rund um die Schulen entfernt. Mirela verlangt Regeln, die von Anfang an schriftlich feststehen.':
    'Raphaël a négocié avec l’entreprise d’affichage et retiré la moitié des panneaux autour des écoles. Mirela demande des règles fixées par écrit dès le début.',
  'Medien und Digitales': 'Médias et numérique',
  'Gesundheit und Alltag': 'Santé et vie quotidienne',
  'Stadt, Verkehr und Konsum': 'Ville, transports et consommation',
  Argumentieren: 'Argumenter',
  Wohnen: 'Logement',
  'Wissenschaft und Technik': 'Science et technique',
  'Kultur und Freizeit': 'Culture et loisirs',
  'Geld und Wirtschaft': 'Argent et économie',
  'Politik und Recht': 'Politique et droit',
  'Prüfungswörter: Arbeit, Schule, Alltag': 'Mots de l’examen : travail, école, quotidien',
  'Prüfungswörter: Texte und Meinungen': 'Mots de l’examen : textes et opinions',
  'Prüfungswörter: Gesellschaft und Wandel': 'Mots de l’examen : société et évolution',
  'Gefühle und Charakter': 'Sentiments et caractère',
  'Familie und Zusammenleben': 'Famille et vie en commun',
  'Starke Verben statt faire, dire, mettre': 'Des verbes précis au lieu de faire, dire, mettre',
  Redewendungen: 'Expressions idiomatiques',
  Schweiz: 'Suisse',
  Frankreich: 'France',
  Belgien: 'Belgique',
  'Québec, Kanada': 'Québec, Canada',
  Senegal: 'Sénégal',
  'Die Prüfung im Überblick': 'L’examen en un coup d’œil',
  'Vier Teile, je 25 Punkte. Wenn du weisst, wofür es Punkte gibt, übst du gezielter und bleibst am Prüfungstag ruhiger.':
    'Quatre parties, 25 points chacune. Si tu sais ce qui rapporte des points, tu t’entraînes de façon plus ciblée et tu restes plus calme le jour de l’examen.',
  'So wird gezählt': 'Comment on compte les points',
  'Insgesamt gibt es 100 Punkte: je 25 für Hören, Lesen, Schreiben und Sprechen.':
    'Il y a 100 points en tout : 25 pour la compréhension orale, 25 pour la compréhension écrite, 25 pour la production écrite et 25 pour la production orale.',
  'Bestanden hast du ab 50 Punkten. In jedem Teil brauchst du aber mindestens 5 von 25.':
    'Tu réussis à partir de 50 points. Mais dans chaque partie, il te faut au moins 5 points sur 25.',
  'Dein eigenes Ziel legst du unter «Stand» fest. Für 75 Punkte wären es im Schnitt knapp 19 pro Teil. Ein schwächerer Teil lässt sich mit einem starken ausgleichen.':
    'Tu fixes ton propre objectif sous « Progrès ». Pour 75 points, il faut en moyenne presque 19 points par partie. Une partie plus faible peut être compensée par une partie forte.',
  'Was dich in den vier Teilen erwartet': 'Ce qui t’attend dans les quatre parties',
  'Hören, etwa 30 Minuten: drei Übungen mit Multiple Choice (9, 9 und 7 Punkte). Übung 1 und 2 hörst du zweimal, die drei kurzen Dokumente der Übung 3 nur einmal.':
    'Compréhension orale, environ 30 minutes : trois exercices à choix multiples (9, 9 et 7 points). Tu écoutes les exercices 1 et 2 deux fois, mais les trois documents courts de l’exercice 3 une seule fois.',
  'Lesen, 60 Minuten: drei Übungen (9, 9 und 7 Punkte). Du kreuzt Antworten an und ordnest Meinungen vier Personen zu.':
    'Compréhension écrite, 60 minutes : trois exercices (9, 9 et 7 points). Tu coches des réponses et tu attribues des opinions à quatre personnes.',
  'Schreiben, 60 Minuten: ein argumentierender Text mit mindestens 250 Wörtern, zum Beispiel ein formeller Brief, ein Artikel oder ein Beitrag.':
    'Production écrite, 60 minutes : un texte argumentatif d’au moins 250 mots, par exemple une lettre formelle, un article ou une contribution à un forum.',
  'Sprechen: 30 Minuten Vorbereitung, dann 5 bis 7 Minuten Vortrag und 10 bis 13 Minuten Debatte. Von zwei Themen wählst du eines.':
    'Production orale : 30 minutes de préparation, puis 5 à 7 minutes d’exposé et 10 à 13 minutes de débat. Tu choisis un sujet parmi deux.',
  'Die Woche davor': 'La semaine d’avant',
  'Lerne nichts ganz Neues mehr. Wiederhole deine Wendungen, deinen Briefrahmen und deine häufigsten Fehler.':
    'N’apprends plus rien de tout à fait nouveau. Révise tes expressions, le cadre de ta lettre et tes erreurs les plus fréquentes.',
  'Höre jeden Tag etwas Französisches, damit dein Ohr wach bleibt. Zehn Minuten genügen.':
    'Écoute chaque jour quelque chose en français pour garder l’oreille éveillée. Dix minutes suffisent.',
  'Prüfe in deiner Einladung, was du mitbringen musst. Lege es am Vorabend bereit.': 'Vérifie sur ta convocation ce que tu dois apporter. Prépare tout la veille.',
  'Der Prüfungstag': 'Le jour de l’examen',
  'Plane für den Weg genug Reserve ein. Hetze kostet Konzentration.': 'Prévois assez de marge pour le trajet. Se presser fait perdre de la concentration.',
  'Wärme dich unterwegs auf: Beschreibe leise auf Französisch, was du siehst. «Le train est plein, mais personne ne se plaint.»':
    'Échauffe-toi en route : décris tout bas en français ce que tu vois. « Le train est plein, mais personne ne se plaint. »',
  'Lies jede Anweisung ganz, auch wenn du das Format kennst.': 'Lis chaque consigne en entier, même si tu connais le format.',
  'Ein Teil lief schlecht? Hake ihn ab. Der nächste beginnt wieder bei null, und du kannst dort Punkte aufholen.':
    'Une partie s’est mal passée ? N’y pense plus. La suivante repart de zéro et tu peux y rattraper des points.',
  'Hören: die langen Dokumente': 'Compréhension orale : les documents longs',
  'Du hörst jedes lange Dokument zweimal. Gib jedem Durchgang eine eigene Aufgabe, dann musst du nicht alles auf einmal verstehen.':
    'Tu écoutes chaque document long deux fois. Donne une tâche précise à chaque écoute : ainsi, tu n’as pas besoin de tout comprendre d’un coup.',
  'Vor dem Hören: Fragen lesen': 'Avant l’écoute : lire les questions',
  'Lies zuerst die Fragen, dann die Antworten. Die Fragen verraten dir Thema und Ablauf.':
    'Lis d’abord les questions, puis les réponses. Les questions t’indiquent le sujet et le déroulement.',
  'Unterstreiche in jeder Frage das Wort, auf das es ankommt: «pourquoi», «au début», «selon la journaliste».':
    'Dans chaque question, souligne le mot qui compte : « pourquoi », « au début », « selon la journaliste ».',
  'Überlege dir andere Wörter für die Antworten. Steht da «trop cher», hörst du vielleicht «hors de prix» oder «tout le monde ne peut pas se le permettre».':
    'Cherche d’autres mots pour dire les réponses. Si tu lis « trop cher », tu entendras peut-être « hors de prix » ou « tout le monde ne peut pas se le permettre ».',
  'Erster Durchgang: das Ganze verstehen': 'Première écoute : comprendre l’ensemble',
  'Kläre drei Dinge: Wer spricht? Worum geht es? Ist die Person dafür, dagegen oder unentschieden?':
    'Réponds à trois questions : Qui parle ? De quoi s’agit-il ? La personne est-elle pour, contre ou indécise ?',
  'Kreuze an, was sicher ist. Mach bei unsicheren Fragen einen Punkt neben zwei mögliche Antworten.':
    'Coche ce qui est sûr. Pour les questions où tu hésites, mets un point à côté de deux réponses possibles.',
  'Etwas verpasst? Geh sofort zur nächsten Frage. Du hörst das Dokument noch einmal.':
    'Tu as manqué quelque chose ? Passe tout de suite à la question suivante. Tu vas réécouter le document.',
  'Zweiter Durchgang: Lücken schliessen': 'Deuxième écoute : combler les lacunes',
  'Achte jetzt nur auf die offenen Fragen. Oft folgen die Fragen dem Ablauf des Dokuments.':
    'Maintenant, concentre-toi seulement sur les questions restées ouvertes. Les questions suivent souvent l’ordre du document.',
  'Horche auf nach «mais», «pourtant», «en réalité» und «ce qui compte, c’est …». Dort steht oft die eigentliche Aussage.':
    'Tends l’oreille après « mais », « pourtant », « en réalité » et « ce qui compte, c’est … ». C’est souvent là que se trouve le vrai message.',
  'Prüfe zum Schluss, ob überall ein Kreuz steht. Rate lieber, als eine Frage leer zu lassen.':
    'À la fin, vérifie qu’il y a une croix partout. Mieux vaut deviner que laisser une question sans réponse.',
  'Typische Fallen': 'Les pièges typiques',
  'Ein Wort aus dem Dokument steht in der falschen Antwort. Gleiches Wort heisst nicht gleiche Aussage.':
    'Un mot du document se trouve dans la mauvaise réponse. Le même mot ne veut pas dire la même idée.',
  'Jemand zitiert eine fremde Meinung: «On me dit souvent que c’est inutile. Eh bien, c’est faux !» Gefragt ist, was die Person selbst denkt.':
    'Quelqu’un cite l’opinion d’une autre personne : « On me dit souvent que c’est inutile. Eh bien, c’est faux ! » La question porte sur ce que la personne pense elle-même.',
  'Einschränkungen verändern alles: «presque», «à peine», «ne … que», «pas forcément».':
    'Les restrictions changent tout : « presque », « à peine », « ne … que », « pas forcément ».',
  'Hören: die kurzen Dokumente': 'Compréhension orale : les documents courts',
  'In Übung 3 hörst du drei kurze Dokumente, jedes nur einmal. Zusammen sind sie 7 Punkte wert. Hier zählt, was du vor dem Hören tust.':
    'Dans l’exercice 3, tu écoutes trois documents courts, chacun une seule fois. Ensemble, ils valent 7 points. Ici, c’est ce que tu fais avant l’écoute qui compte.',
  Vorbereiten: 'Se préparer',
  'Lies die Fragen zu einem Dokument, bevor es beginnt. Es gibt keine zweite Chance.':
    'Lis les questions d’un document avant qu’il commence. Il n’y a pas de deuxième chance.',
  'Sag dir in drei Wörtern, worauf du wartest, zum Beispiel: «Grund, Datum, Meinung».':
    'Dis-toi en trois mots ce que tu attends, par exemple : « raison, date, opinion ».',
  'Vergleiche die Antworten: Worin unterscheiden sie sich? Nur auf diesen Unterschied musst du achten.':
    'Compare les réponses : en quoi sont-elles différentes ? Tu dois seulement faire attention à cette différence.',
  'Während des Hörens': 'Pendant l’écoute',
  'Kreuze sofort an. Wenn du wartest, vergisst du den Anfang.': 'Coche tout de suite. Si tu attends, tu oublies le début.',
  'Übersetze nicht im Kopf. Halte dich an die betonten Wörter und an den Tonfall.': 'Ne traduis pas dans ta tête. Appuie-toi sur les mots accentués et sur le ton.',
  'Ein unbekanntes Wort? Lass es ziehen. Der nächste Satz erklärt es oft: «Il est radin, il ne paie jamais son café.»':
    'Un mot inconnu ? Laisse-le passer. La phrase suivante l’explique souvent : « Il est radin, il ne paie jamais son café. »',
  Danach: 'Après l’écoute',
  'Entscheide dich, auch wenn du unsicher bist, und schau zum nächsten Dokument.': 'Décide-toi, même si tu hésites, et passe au document suivant.',
  'Denke nicht über das letzte Dokument nach, während das nächste läuft. Sonst verlierst du zweimal.':
    'Ne pense plus au document précédent pendant que tu écoutes le suivant. Sinon, tu perds deux fois.',
  'Ändere ein Kreuz nur, wenn du einen klaren Grund hast.': 'Ne change une croix que si tu as une raison claire.',
  'So übst du es': 'Comment t’entraîner',
  'Höre kurze Radiobeiträge genau einmal. Sag danach in einem Satz, was die Hauptaussage war: «En gros, elle explique que …»':
    'Écoute de courts reportages à la radio exactement une fois. Résume ensuite le message principal en une phrase : « En gros, elle explique que … »',
  'Übe auch mit Stimmen aus der Westschweiz, aus Belgien, Québec oder dem Senegal. So überrascht dich kein Akzent.':
    'Entraîne-toi aussi avec des voix de Suisse romande, de Belgique, du Québec ou du Sénégal. Ainsi, aucun accent ne te surprendra.',
  'Lesen: Zeitplan und Fragetypen': 'Compréhension écrite : le temps et les types de questions',
  'Du hast 60 Minuten für drei Übungen. Die Zeit reicht, wenn du nicht jedes Wort verstehen willst.':
    'Tu as 60 minutes pour trois exercices. Le temps suffit si tu ne cherches pas à comprendre chaque mot.',
  'Ein Zeitplan, der funktioniert': 'Un minutage qui fonctionne',
  'Rechne je 20 Minuten für die beiden langen Texte und 15 Minuten für die Meinungen. So bleiben 5 Minuten zur Kontrolle.':
    'Compte 20 minutes pour chacun des deux textes longs et 15 minutes pour les opinions. Il te reste ainsi 5 minutes pour vérifier.',
  'Schau bei jedem Wechsel auf die Uhr. Notiere offene Fragen und geh weiter.':
    'Regarde l’heure à chaque changement d’exercice. Note les questions ouvertes et continue.',
  'Beginne mit der Übung, die dir am besten liegt, wenn dich das beruhigt.': 'Commence par l’exercice que tu réussis le mieux, si cela te rassure.',
  'In drei Schritten durch den Text': 'Lire le texte en trois étapes',
  'Überfliege zuerst Titel, ersten und letzten Absatz. Beantworte für dich: Welches Thema, welche Haltung?':
    'Survole d’abord le titre, le premier et le dernier paragraphe. Demande-toi : quel est le sujet, quelle est la position ?',
  'Lies dann die Fragen und suche zu jeder die Stelle im Text. Markiere sie.': 'Lis ensuite les questions et cherche pour chacune le passage dans le texte. Marque-le.',
  'Vergleiche die Stelle Wort für Wort mit den Antworten. Streiche, was falsch oder nicht erwähnt ist.':
    'Compare le passage avec les réponses, mot par mot. Barre ce qui est faux ou n’est pas mentionné.',
  'Die Fragetypen': 'Les types de questions',
  'Hauptaussage: Die richtige Antwort passt zum ganzen Text. Eine Antwort, die nur einen Absatz trifft, ist zu eng.':
    'Idée principale : la bonne réponse correspond à tout le texte. Une réponse qui ne concerne qu’un paragraphe est trop étroite.',
  'Detail: Die Antwort steht im Text, aber mit anderen Wörtern. «Les ventes ont reculé» wird zu «On vend moins qu’avant».':
    'Détail : la réponse est dans le texte, mais avec d’autres mots. « Les ventes ont reculé » devient « On vend moins qu’avant ».',
  'Haltung: Achte auf wertende Wörter. «Encore faut-il que …» zeigt einen Vorbehalt, «n’en déplaise aux sceptiques» klare Zustimmung.':
    'Position : fais attention aux mots qui expriment un jugement. « Encore faut-il que … » montre une réserve, « n’en déplaise aux sceptiques » un accord net.',
  'Schlussfolgerung: Die Antwort steht nicht direkt da, muss sich aber aus dem Text ergeben. Dein eigenes Wissen zählt nicht.':
    'Déduction : la réponse n’est pas écrite directement, mais elle découle du texte. Tes propres connaissances ne comptent pas.',
  'Unbekannte Wörter': 'Les mots inconnus',
  'Frag dich zuerst, ob du das Wort für die Frage überhaupt brauchst.': 'Demande-toi d’abord si tu as vraiment besoin de ce mot pour répondre à la question.',
  'Zerlege es: In «incontournable» stecken «in», «contourner» und «able». Man kommt also nicht darum herum.':
    'Décompose-le : dans « incontournable », il y a « in », « contourner » et « able ». On ne peut donc pas l’éviter.',
  'Lies den Satz davor und danach. Ein «c’est-à-dire» oder ein Beispiel hilft oft weiter.':
    'Lis la phrase d’avant et la phrase d’après. Un « c’est-à-dire » ou un exemple aide souvent.',
  'Lesen: Meinungen zuordnen': 'Compréhension écrite : attribuer des opinions',
  'Vier Personen äussern sich zum selben Thema. Du entscheidest, wer welche Meinung vertritt. Alle verwenden ähnliche Wörter, also zählt die Haltung.':
    'Quatre personnes s’expriment sur le même sujet. Tu dois trouver qui défend quelle opinion. Elles utilisent toutes des mots semblables, c’est donc la position qui compte.',
  'Zuerst die Personen': 'D’abord les personnes',
  'Lies die vier Beiträge und schreibe zu jeder Person drei Stichwörter: dafür oder dagegen, Hauptgrund, Bedingung.':
    'Lis les quatre contributions et note trois mots-clés pour chaque personne : pour ou contre, raison principale, condition.',
  'Ein Beispiel: «Awa: für, spart Zeit, nur freiwillig». Mit so einer Notiz findest du vieles ohne zweites Lesen.':
    'Un exemple : « Awa : pour, gain de temps, seulement si c’est volontaire ». Avec une note comme celle-ci, tu trouves beaucoup de réponses sans relire.',
  'Achte auf das Ende eines Beitrags. Dort steht oft die eigentliche Position.':
    'Fais attention à la fin de chaque contribution. C’est souvent là que se trouve la vraie position.',
  'Dann die Aussagen': 'Ensuite les affirmations',
  'Übersetze jede Aussage in einfache Wörter. «Cette personne émet des réserves» heisst: Sie ist nicht ganz überzeugt.':
    'Redis chaque affirmation avec des mots simples. « Cette personne émet des réserves » signifie : elle n’est pas tout à fait convaincue.',
  'Beginne mit den eindeutigen Aussagen. Die schwierigen werden leichter, wenn weniger übrig ist.':
    'Commence par les affirmations les plus claires. Les difficiles deviennent plus faciles quand il en reste moins.',
  'Suche für jede Zuordnung einen Satz als Beweis. Ohne Beweis bleibt es eine Vermutung.':
    'Pour chaque attribution, cherche une phrase qui sert de preuve. Sans preuve, ce n’est qu’une supposition.',
  'Dieselbe Person kann zu mehreren Aussagen passen. Rechne nicht mit einer gleichmässigen Verteilung.':
    'La même personne peut correspondre à plusieurs affirmations. Ne compte pas sur une répartition égale.',
  'Fallen erkennen': 'Reconnaître les pièges',
  'Zwei Personen nennen dasselbe Thema, aber nur eine bewertet es so, wie es in der Aussage steht.':
    'Deux personnes parlent du même aspect, mais une seule le juge comme le dit l’affirmation.',
  'Zugeständnis und Meinung verwechseln: «Certes, c’est pratique, mais je n’y crois pas.» Diese Person ist dagegen.':
    'Confondre concession et opinion : « Certes, c’est pratique, mais je n’y crois pas. » Cette personne est contre.',
  'Ironie: «Quelle merveilleuse idée de tout confier à une machine !» kann Kritik sein. Der Rest des Beitrags zeigt es dir.':
    'Ironie : « Quelle merveilleuse idée de tout confier à une machine ! » peut être une critique. Le reste de la contribution te le montre.',
  'Der Aufsatz in 60 Minuten': 'La rédaction en 60 minutes',
  'Ein guter Text entsteht zuerst auf dem Notizblatt. Zehn Minuten Planung sparen dir später viel Zeit.':
    'Un bon texte naît d’abord au brouillon. Dix minutes de planification te font gagner beaucoup de temps ensuite.',
  'Dein Zeitplan': 'Ton minutage',
  'Minute 0 bis 5: Aufgabe lesen. Unterstreiche Rolle, Adressat, Textsorte und alles, was du tun sollst («exposer», «proposer», «répondre»).':
    'De la minute 0 à 5 : lire la consigne. Souligne le rôle, le destinataire, le type de texte et tout ce que tu dois faire (« exposer », « proposer », « répondre »).',
  'Minute 5 bis 15: Ideen sammeln, zwei bis drei Argumente wählen, zu jedem ein Beispiel notieren.':
    'De la minute 5 à 15 : rassembler des idées, choisir deux ou trois arguments, noter un exemple pour chacun.',
  'Minute 15 bis 50: schreiben, Absatz für Absatz.': 'De la minute 15 à 50 : écrire, paragraphe par paragraphe.',
  'Minute 50 bis 60: Wörter zählen und gezielt korrigieren.': 'De la minute 50 à 60 : compter les mots et corriger de façon ciblée.',
  'Die Leitfrage (problématique)': 'La problématique',
  'Die Einleitung führt vom Thema zu einer Frage. Der Rest des Textes beantwortet sie.': 'L’introduction mène du sujet à une question. Le reste du texte y répond.',
  'Muster 1: «Faut-il pour autant interdire les voitures ?»': 'Modèle 1 : « Faut-il pour autant interdire les voitures ? »',
  'Muster 2: «Simple effet de mode ou véritable progrès ?»': 'Modèle 2 : « Simple effet de mode ou véritable progrès ? »',
  'Muster 3: «Comment concilier vie de famille et horaires de nuit ?»': 'Modèle 3 : « Comment concilier vie de famille et horaires de nuit ? »',
  'Ein Plan für fast jedes Thema': 'Un plan pour presque tous les sujets',
  'Einleitung: Situation und Leitfrage, drei bis vier Sätze.': 'Introduction : la situation et la problématique, en trois ou quatre phrases.',
  'Teil 1: Was für die andere Seite spricht. «Certes, cette mesure présente des avantages.»':
    'Partie 1 : ce qui parle en faveur de l’autre camp. « Certes, cette mesure présente des avantages. »',
  'Teil 2: Deine Position mit zwei Argumenten und Beispielen. «Toutefois, elle oublie l’essentiel.»':
    'Partie 2 : ta position, avec deux arguments et des exemples. « Toutefois, elle oublie l’essentiel. »',
  'Teil 3: Dein Vorschlag. «Mieux vaudrait commencer par une phase d’essai.»': 'Partie 3 : ta proposition. « Mieux vaudrait commencer par une phase d’essai. »',
  'Schluss: klare Antwort auf die Leitfrage, zwei bis drei Sätze.': 'Conclusion : une réponse claire à la problématique, en deux ou trois phrases.',
  'Die Länge': 'La longueur',
  'Verlangt sind mindestens 250 Wörter. Ziele auf 270 bis 300, dann bist du sicher.': 'Il faut au moins 250 mots. Vise 270 à 300, tu seras ainsi tranquille.',
  'Unter 125 Wörtern gibt es 0 Punkte. Wird die Zeit knapp, schreib zuerst den Text fertig und feile danach.':
    'En dessous de 125 mots, tu obtiens 0 point. Si le temps manque, termine d’abord ton texte et améliore-le ensuite.',
  'Zähle die Wörter von drei Zeilen, nimm den Schnitt und rechne ihn mal die Anzahl Zeilen. So schätzt du die Länge schnell.':
    'Compte les mots de trois lignes, fais la moyenne et multiplie-la par le nombre de lignes. Tu estimes ainsi vite la longueur.',
  'Die letzten zehn Minuten': 'Les dix dernières minutes',
  'Lies den Text dreimal mit je einem Ziel: zuerst die Verben, dann die Angleichungen, dann die Akzente.':
    'Relis ton texte trois fois, avec un seul objectif à chaque fois : d’abord les verbes, puis les accords, puis les accents.',
  'Prüfe besonders: «si» ohne Conditionnel, Subjonctif nach «bien que» und «pour que», «de» nach «beaucoup».':
    'Vérifie surtout : « si » sans conditionnel, le subjonctif après « bien que » et « pour que », « de » après « beaucoup ».',
  'Der formelle Brief': 'La lettre formelle',
  'Der Rahmen eines Briefs ist immer gleich. Wenn du ihn auswendig kannst, bleibt mehr Kraft für die Argumente.':
    'Le cadre d’une lettre est toujours le même. Si tu le connais par cœur, il te reste plus d’énergie pour les arguments.',
  'Der Rahmen': 'Le cadre',
  'Oben stehen Absender und Betreff: «Objet : fermeture de la piscine municipale».':
    'En haut figurent l’expéditeur et l’objet : « Objet : fermeture de la piscine municipale ».',
  'Die Anrede nennt die Funktion: «Madame la Directrice,», «Monsieur le Maire,». Kennst du die Person nicht, schreib «Madame, Monsieur,».':
    'La formule d’appel indique la fonction : « Madame la Directrice, », « Monsieur le Maire, ». Si tu ne connais pas la personne, écris « Madame, Monsieur, ».',
  'Der Schluss wiederholt die Anrede genau: «Je vous prie d’agréer, Madame la Directrice, mes salutations distinguées.»':
    'La formule finale reprend exactement la formule d’appel : « Je vous prie d’agréer, Madame la Directrice, mes salutations distinguées. »',
  'Der erste Absatz': 'Le premier paragraphe',
  'Sag, wer du bist, warum du schreibst und was du möchtest.': 'Dis qui tu es, pourquoi tu écris et ce que tu souhaites.',
  'Beispiel: «Habitante du quartier depuis dix ans, je me permets de vous écrire au sujet de la fermeture de la piscine.»':
    'Exemple : « Habitante du quartier depuis dix ans, je me permets de vous écrire au sujet de la fermeture de la piscine. »',
  'Schreibst du für eine Gruppe, dann sag es: «Au nom des locataires de l’immeuble, …»':
    'Si tu écris au nom d’un groupe, dis-le : « Au nom des locataires de l’immeuble, … »',
  'Überzeugen, ohne anzugreifen': 'Convaincre sans attaquer',
  'Zeig zuerst Verständnis: «Je suis consciente que votre budget est limité.» Ein Mann schreibt «conscient».':
    'Montre d’abord de la compréhension : « Je suis consciente que votre budget est limité. » Un homme écrit « conscient ».',
  'Nenne dann die Folgen für die Betroffenen, mit einem konkreten Beispiel.': 'Indique ensuite les conséquences pour les personnes concernées, avec un exemple concret.',
  'Schlage etwas Machbares vor: «Ne pourrait-on pas réduire les horaires plutôt que de tout fermer ?»':
    'Propose une solution réalisable : « Ne pourrait-on pas réduire les horaires plutôt que de tout fermer ? »',
  'Bitte zum Schluss um eine Antwort oder ein Treffen: «Je serais heureuse d’en discuter avec vous.»':
    'Pour finir, demande une réponse ou un rendez-vous : « Je serais heureuse d’en discuter avec vous. »',
  'Der richtige Ton': 'Le bon ton',
  'Bleib durchgehend bei «vous». Achte auf «votre» und «vos».': 'Garde le « vous » du début à la fin. Fais attention à « votre » et « vos ».',
  'Das Conditionnel macht Forderungen höflich: «Je souhaiterais que vous réexaminiez cette décision.»':
    'Le conditionnel rend les demandes polies : « Je souhaiterais que vous réexaminiez cette décision. »',
  'Vermeide Umgangssprache: statt «ça» besser «cela», statt «truc» das genaue Wort, und das «ne» der Verneinung nie weglassen.':
    'Évite le langage familier : préfère « cela » à « ça », remplace « truc » par le mot exact et n’oublie jamais le « ne » de la négation.',
  'Schreiben: von 15 auf 19 Punkte': 'Production écrite : passer de 15 à 19 points',
  'Fünf Kriterien zählen: Aufgabe, Aufbau, Register, Wortschatz und Grammatik. Für jedes gibt es 0, 1, 3 oder 5 Punkte. Fünfmal 3 ergibt 15. Schaffst du bei zwei Kriterien 5 statt 3, bist du bei 19.':
    'Cinq critères comptent : la tâche, la structure, le registre, le vocabulaire et la grammaire. Chacun vaut 0, 1, 3 ou 5 points. Cinq fois 3 font 15. Si tu obtiens 5 au lieu de 3 pour deux critères, tu arrives à 19.',
  'Wo du am leichtesten zulegst': 'Où progresser le plus facilement',
  'Aufgabe: Hake auf dem Aufgabenblatt jeden Auftrag ab. Steht dort «proposez des solutions», braucht es mindestens zwei.':
    'La tâche : coche chaque demande sur la feuille de l’examen. Si la consigne dit « proposez des solutions », il en faut au moins deux.',
  'Aufbau: ein Gedanke pro Absatz, und jeder Absatz beginnt mit einem Satz, der ihn ankündigt.':
    'La structure : une idée par paragraphe, et chaque paragraphe commence par une phrase qui l’annonce.',
  'Register: Briefrahmen, höfliche Formen, keine Umgangssprache. Das kannst du auswendig lernen.':
    'Le registre : le cadre de la lettre, des formules polies, pas de langage familier. Tu peux l’apprendre par cœur.',
  'Satzbau abwechseln': 'Varier la construction des phrases',
  'Beginne nicht jeden Satz mit dem Subjekt. Statt «Les habitants sont fatigués par le bruit et ils partent» schreibst du «Fatigués par le bruit, les habitants partent».':
    'Ne commence pas chaque phrase par le sujet. Au lieu de « Les habitants sont fatigués par le bruit et ils partent », écris « Fatigués par le bruit, les habitants partent ».',
  'Baue einen Satz mit Gérondif ein: «En réduisant la vitesse, on protège aussi les enfants.»':
    'Ajoute une phrase avec un gérondif : « En réduisant la vitesse, on protège aussi les enfants. »',
  'Baue einen Relativsatz mit «dont», «où» oder «auquel» ein: «C’est un problème auquel personne n’avait pensé.»':
    'Ajoute une proposition relative avec « dont », « où » ou « auquel » : « C’est un problème auquel personne n’avait pensé. »',
  'Hebe etwas hervor: «Ce qui manque, ce n’est pas l’argent, c’est la volonté.»':
    'Mets un élément en relief : « Ce qui manque, ce n’est pas l’argent, c’est la volonté. »',
  'Setze nach drei langen Sätzen einen kurzen. Das wirkt.': 'Après trois phrases longues, place une phrase courte. Cela fait de l’effet.',
  'Genauere Wörter': 'Des mots plus précis',
  'Ersetze «faire»: «prendre une décision», «commettre une erreur», «mener une enquête».':
    'Remplace « faire » : « prendre une décision », « commettre une erreur », « mener une enquête ».',
  'Ersetze «dire»: «affirmer», «reconnaître», «prétendre», «souligner».': 'Remplace « dire » : « affirmer », « reconnaître », « prétendre », « souligner ».',
  'Ersetze «beaucoup de»: «de nombreux», «bien des», «un grand nombre de».': 'Remplace « beaucoup de » : « de nombreux », « bien des », « un grand nombre de ».',
  'Ersetze «problème» beim zweiten Mal: «difficulté», «inconvénient», «obstacle».':
    'La deuxième fois, remplace « problème » : « difficulté », « inconvénient », « obstacle ».',
  'Verbinden ohne Wiederholung': 'Relier sans répéter',
  'Nimm nicht dreimal «mais». Wechsle ab: «toutefois», «en revanche», «or», «cela dit».':
    'N’écris pas trois fois « mais ». Varie : « toutefois », « en revanche », « or », « cela dit ».',
  'Fasse das Gesagte mit einem Nomen zusammen: «Cette hausse …», «Une telle décision …».':
    'Résume ce qui précède avec un nom : « Cette hausse … », « Une telle décision … ».',
  'Setze Verbindungswörter nur dort, wo wirklich eine Verbindung besteht. Zu viele wirken mechanisch.':
    'Ne mets des connecteurs que là où il y a vraiment un lien. S’il y en a trop, le texte paraît mécanique.',
  'Deine Liste vor der Abgabe': 'Ta liste avant de rendre le texte',
  'Habe ich einen Subjonctif, einen Satz mit «si» und einen Relativsatz verwendet, und sind alle drei richtig?':
    'Ai-je utilisé un subjonctif, une phrase avec « si » et une proposition relative, et les trois sont-ils corrects ?',
  'Bin ich bei einer Struktur unsicher, vereinfache ich sie. Ein richtiger einfacher Satz ist besser als ein falscher schwieriger.':
    'Si j’hésite sur une structure, je la simplifie. Une phrase simple et correcte vaut mieux qu’une phrase compliquée et fausse.',
  'Sprechen: der Vortrag': 'Production orale : l’exposé',
  'Ein kurzer Text ist dein Auslöser. Du sollst ihn nicht nacherzählen, sondern daraus eine Frage machen und deinen Standpunkt 5 bis 7 Minuten lang vertreten.':
    'Un court texte sert de déclencheur. Tu ne dois pas le raconter, mais en tirer une question et défendre ton point de vue pendant 5 à 7 minutes.',
  'Das Thema wählen': 'Choisir le sujet',
  'Du hast zwei Themen zur Auswahl. Lies beide kurz und entscheide dich rasch, denn die Wahl kostet Vorbereitungszeit.':
    'Tu as le choix entre deux sujets. Lis-les rapidement tous les deux et décide-toi vite, car ce choix prend du temps de préparation.',
  'Nimm das Thema, zu dem dir sofort zwei Beispiele aus deinem Leben einfallen. Es muss nicht das interessantere sein.':
    'Prends le sujet qui te fait tout de suite penser à deux exemples tirés de ta vie. Ce n’est pas forcément le plus intéressant.',
  '30 Minuten Vorbereitung': '30 minutes de préparation',
  '5 Minuten: Wähle das Thema und suche im Text das Problem. Wer ist dafür, wer dagegen, was steht auf dem Spiel?':
    '5 minutes : choisis le sujet et cherche le problème dans le texte. Qui est pour, qui est contre, quel est l’enjeu ?',
  '10 Minuten: Schreibe deine Leitfrage, deinen Standpunkt und zwei bis drei Argumente mit Beispielen auf.':
    '10 minutes : note ta problématique, ton point de vue et deux ou trois arguments avec des exemples.',
  '10 Minuten: Formuliere den ersten und den letzten Satz ganz aus. Für den Rest genügen Stichwörter.':
    '10 minutes : rédige en entier la première et la dernière phrase. Pour le reste, des mots-clés suffisent.',
  '5 Minuten: Geh den Vortrag im Kopf durch und überlege dir zwei mögliche Einwände.':
    '5 minutes : repasse ton exposé dans ta tête et imagine deux objections possibles.',
  'Vom Auslöser zur Leitfrage': 'Du déclencheur à la problématique',
  'Nehmen wir an, der Text berichtet von einem Café, das Kindern den Zutritt verbietet.': 'Imaginons que le texte parle d’un café qui interdit l’entrée aux enfants.',
  'Fasse ihn in einem Satz zusammen: «Le document présente un café qui n’accepte plus les enfants.»':
    'Résume-le en une phrase : « Le document présente un café qui n’accepte plus les enfants. »',
  'Öffne das Thema: «Au-delà de cet exemple, on peut se demander quelle place notre société accorde aux enfants.»':
    'Élargis le sujet : « Au-delà de cet exemple, on peut se demander quelle place notre société accorde aux enfants. »',
  'Sag, wohin du gehst: «Je comprends le besoin de calme, mais je montrerai que l’exclusion n’est pas la bonne réponse.»':
    'Dis où tu vas : « Je comprends le besoin de calme, mais je montrerai que l’exclusion n’est pas la bonne réponse. »',
  'Aufbau zum Mitsprechen': 'Un plan à dire à voix haute',
  'Teil 1: «Il faut d’abord reconnaître que certains clients viennent pour travailler.»':
    'Partie 1 : « Il faut d’abord reconnaître que certains clients viennent pour travailler. »',
  'Teil 2: «Cependant, exclure une partie du public me paraît dangereux, et ce, pour deux raisons.»':
    'Partie 2 : « Cependant, exclure une partie du public me paraît dangereux, et ce, pour deux raisons. »',
  'Teil 3: «À mon sens, il existe de meilleures solutions, comme un espace réservé aux familles.»':
    'Partie 3 : « À mon sens, il existe de meilleures solutions, comme un espace réservé aux familles. »',
  'Schluss: «Pour conclure, je dirais qu’un café sans enfants est peut-être plus calme, mais certainement moins vivant.»':
    'Conclusion : « Pour conclure, je dirais qu’un café sans enfants est peut-être plus calme, mais certainement moins vivant. »',
  'Beim Sprechen': 'Pendant que tu parles',
  'Lies nicht ab. Schau auf ein Stichwort, heb den Blick, sprich.': 'Ne lis pas tes notes. Regarde un mot-clé, lève les yeux, parle.',
  'Kündige Übergänge an: «J’en viens maintenant à mon deuxième argument.» Die kleine Pause tut allen gut.':
    'Annonce les transitions : « J’en viens maintenant à mon deuxième argument. » La petite pause fait du bien à tout le monde.',
  'Bist du zu schnell fertig? Hänge ein Beispiel an: «Je pense par exemple à ce que j’ai vécu à …»':
    'Tu as fini trop vite ? Ajoute un exemple : « Je pense par exemple à ce que j’ai vécu à … »',
  'Sprechen: die Debatte': 'Production orale : le débat',
  'Nach dem Vortrag folgen 10 bis 13 Minuten Debatte. Einwände sind kein Zeichen, dass du etwas falsch gemacht hast. Sie geben dir die Gelegenheit, mehr zu zeigen.':
    'Après l’exposé vient le débat, qui dure 10 à 13 minutes. Les objections ne signifient pas que tu as fait une erreur. Elles te donnent l’occasion de montrer davantage.',
  'Antworten in drei Schritten': 'Répondre en trois étapes',
  'Aufnehmen: «Vous avez raison de poser la question.» oder «Je comprends cette inquiétude.»':
    'Accueillir : « Vous avez raison de poser la question. » ou « Je comprends cette inquiétude. »',
  'Position beziehen: «Je reste néanmoins convaincue que …» Ein Mann sagt «convaincu».':
    'Prendre position : « Je reste néanmoins convaincue que … » Un homme dit « convaincu ».',
  'Belegen: «Dans mon entreprise, par exemple, …» Antworte in drei bis vier Sätzen, nie nur mit «oui» oder «non».':
    'Justifier : « Dans mon entreprise, par exemple, … » Réponds en trois ou quatre phrases, jamais seulement par « oui » ou « non ».',
  'Zeit gewinnen und nachfragen': 'Gagner du temps et faire préciser',
  'Frage verstanden, aber keine Idee: «Je n’y avais pas pensé. À première vue, je dirais que …»':
    'Tu as compris la question, mais tu n’as pas d’idée : « Je n’y avais pas pensé. À première vue, je dirais que … »',
  'Frage nicht verstanden: «Pourriez-vous reformuler la question, s’il vous plaît ?» Nachfragen ist besser als am Thema vorbeizureden.':
    'Tu n’as pas compris la question : « Pourriez-vous reformuler la question, s’il vous plaît ? » Mieux vaut demander que répondre à côté du sujet.',
  'Halb verstanden: «Si j’ai bien compris, vous voulez savoir si …»': 'Tu as compris à moitié : « Si j’ai bien compris, vous voulez savoir si … »',
  'Standhaft und beweglich': 'Ferme et souple à la fois',
  'Verteidige deinen Standpunkt, aber wiederhole nicht einfach deinen Vortrag. Bring ein neues Beispiel oder eine Bedingung.':
    'Défends ton point de vue, mais ne répète pas simplement ton exposé. Apporte un nouvel exemple ou une condition.',
  'Ein Zugeständnis zeigt Stärke: «Sur ce point, je vous rejoins. En revanche, …»': 'Une concession montre ta force : « Sur ce point, je vous rejoins. En revanche, … »',
  'Du darfst präzisieren: «Je ne dis pas qu’il faut tout interdire, je dis qu’il faut des règles.»':
    'Tu as le droit de préciser ta pensée : « Je ne dis pas qu’il faut tout interdire, je dis qu’il faut des règles. »',
  'Gib den Ball zurück, wenn es passt: «Ne pensez-vous pas que les parents ont aussi un rôle à jouer ?»':
    'Renvoie la balle quand cela convient : « Ne pensez-vous pas que les parents ont aussi un rôle à jouer ? »',
  'Wenn ein Wort fehlt oder ein Fehler passiert': 'Quand un mot manque ou qu’une erreur arrive',
  'Umschreibe: «Le mot m’échappe, mais c’est l’appareil qui sert à …»': 'Utilise une périphrase : « Le mot m’échappe, mais c’est l’appareil qui sert à … »',
  'Verbessere dich kurz und sprich weiter: «Il faut que les gens sont, pardon, soient mieux informés.»':
    'Corrige-toi rapidement et continue : « Il faut que les gens sont, pardon, soient mieux informés. »',
  'Wechsle nicht ins Deutsche. Ein einfacheres französisches Wort tut es auch.': 'Ne passe pas à l’allemand. Un mot français plus simple fait aussi l’affaire.',
  'Was bewertet wird': 'Ce qui est évalué',
  'Beim Sprechen zählen Vortrag, Debatte, Wortschatz, Grammatik und Aussprache.':
    'À l’oral, on évalue l’exposé, le débat, le vocabulaire, la grammaire et la prononciation.',
  'Ein Akzent ist kein Problem, solange man dich gut versteht. Sprich lieber etwas langsamer und die Endungen sauber.':
    'Un accent n’est pas un problème tant qu’on te comprend bien. Parle plutôt un peu plus lentement et soigne les fins de mots.',
  '«u» oder «ou»: «tu» ist nicht «tout»': '« u » ou « ou » : « tu » n’est pas « tout »',
  'Die Lippen sind bei beiden Lauten rund und weit vorne, wie beim Pfeifen. Nur die Zunge wandert: Für «u» drückt sie vorne gegen die unteren Zähne (wie «ü» in «Tür»), für «ou» ziehst du sie nach hinten (wie «u» in «Kuh»). Übe den Wechsel, ohne die Lippen zu bewegen.':
    'Pour les deux sons, les lèvres sont arrondies et bien en avant, comme pour siffler. Seule la langue se déplace : pour « u », elle appuie à l’avant contre les dents du bas (comme « ü » dans l’allemand « Tür ») ; pour « ou », tu la tires vers l’arrière (comme « u » dans l’allemand « Kuh »). Entraîne-toi à passer de l’un à l’autre sans bouger les lèvres.',
  'Nasalvokale: «an», «on», «in»': 'Les voyelles nasales : « an », « on », « in »',
  'Lass die Luft gleichzeitig durch Mund und Nase strömen und schliess den Mund am Ende nicht: kein «n», kein «m», kein «ng». «on»: Lippen klein und rund. «an»: Mund weit offen, Kiefer unten. «in»: Lippen breit wie bei einem Lächeln. Kontrolle: Halt dir die Nase zu, dann muss sich der Klang verändern.':
    'Laisse l’air passer à la fois par la bouche et par le nez, et ne ferme pas la bouche à la fin : pas de « n », pas de « m », pas de « ng ». « on » : lèvres petites et rondes. « an » : bouche grande ouverte, mâchoire basse. « in » : lèvres étirées comme pour sourire. Contrôle : pince-toi le nez, le son doit alors changer.',
  '«é», «è» und «ê»: geschlossen oder offen': '« é », « è » et « ê » : fermé ou ouvert',
  'Für «é» lächelst du: Lippen breit, Mund fast zu, wie «ee» in «See», aber kurz. Für «è» und «ê» lässt du den Kiefer fallen, die Zunge liegt flach, wie «ä» in «Bär». «ai» am Wortende klingt meist wie «è». Darum hörst du den Unterschied zwischen «parlé» und «parlait».':
    'Pour « é », tu souris : lèvres étirées, bouche presque fermée, comme « ee » dans l’allemand « See », mais bref. Pour « è » et « ê », tu laisses tomber la mâchoire et la langue reste à plat, comme « ä » dans l’allemand « Bär ». À la fin d’un mot, « ai » se prononce généralement comme « è ». C’est pourquoi tu entends la différence entre « parlé » et « parlait ».',
  '«eu», «œu» und das kleine «e»': '« eu », « œu » et le petit « e »',
  'Runde die Lippen wie für «ö». In «deux» und «feu» ist der Mund fast zu («schön»), in «peur» und «sœur» weit offen («können»). Das «e» in «je» und «le» ist kurz und braucht ebenfalls runde Lippen: Sprich nie «jé» oder «lé», sonst wird aus «je» ein «j’ai». In der Alltagssprache fällt es oft ganz weg: «samedi» klingt wie «sam’di».':
    'Arrondis les lèvres comme pour le « ö » allemand. Dans « deux » et « feu », la bouche est presque fermée (comme dans « schön ») ; dans « peur » et « sœur », elle est grande ouverte (comme dans « können »). Le « e » de « je » et de « le » est bref et demande aussi des lèvres rondes : ne dis jamais « jé » ou « lé », sinon « je » devient « j’ai ». Dans la langue de tous les jours, il disparaît souvent : « samedi » se prononce « sam’di ».',
  'Stimmhaft oder stimmlos: «poisson» oder «poison»': 'Sonore ou sourde : « poisson » ou « poison »',
  'Leg zwei Finger an den Kehlkopf. Bei «b, d, g, z, j» muss er von Anfang an summen, bei «p, t, k, s, ch» nicht. Bei «p, t, k» darf kein Luftstoss kommen: Ein Blatt Papier vor dem Mund bleibt fast still. Am Wortende bleibt «d» ein «d»: «vide» klingt nie wie «vite».':
    'Pose deux doigts sur ta gorge, au niveau du larynx. Pour « b, d, g, z, j », il doit vibrer dès le début ; pour « p, t, k, s, ch », non. Pour « p, t, k », aucun souffle d’air ne doit sortir : une feuille de papier devant la bouche reste presque immobile. À la fin d’un mot, « d » reste un « d » : « vide » ne sonne jamais comme « vite ».',
  'Stumme Endungen: hören, was fehlt': 'Les fins muettes : entendre ce qui manque',
  'Am Wortende sind «s, t, d, x, p, z» und «-ent» bei Verben meist stumm: Lass den Mund nach dem Vokal einfach offen stehen. Steht danach noch ein «e», sprichst du den Konsonanten klar aus und löst die Zunge ganz ab. So hörst du «petit» oder «petite», «il part» oder «ils partent».':
    'À la fin d’un mot, « s, t, d, x, p, z » et le « -ent » des verbes sont généralement muets : après la voyelle, laisse simplement la bouche ouverte. S’il y a encore un « e » après la consonne, tu la prononces nettement et tu détaches complètement la langue. C’est ainsi qu’on distingue « petit » de « petite », « il part » de « ils partent ».',
  'Liaison: der unsichtbare Klebstoff': 'La liaison : la colle invisible',
  'Ein stummer Endkonsonant erwacht vor einem Vokal und beginnt die nächste Silbe: «les amis» klingt wie «lé-zami». «s» und «x» werden zum summenden «z», «d» wird zu «t» («un grand homme»). Setz davor keinen Knacklaut in der Kehle wie im Deutschen. Nie verbinden: nach «et» und vor h aspiré («les | haricots»).':
    'Une consonne finale muette se réveille devant une voyelle et commence la syllabe suivante : « les amis » se prononce « lé-zami ». « s » et « x » deviennent un « z » qui vibre, « d » devient « t » (« un grand homme »). Ne fais pas devant la voyelle le petit coup de glotte de l’allemand. Ne fais jamais la liaison après « et » ni devant un h aspiré (« les | haricots »).',
  'Verkettung und Rhythmus: Sätze wie Perlenketten': 'Enchaînement et rythme : des phrases comme des colliers de perles',
  'Französisch läuft gleichmässig: Jede Silbe ist etwa gleich lang, nur die letzte der Wortgruppe wird gedehnt. Zieh den letzten Konsonanten zum nächsten Vokal: «avec elle» wird zu «a-vè-quelle». Lass die Zunge dafür ohne Pause weitergleiten und den Kehlkopf locker. Klopf mit dem Finger jede Silbe gleich stark.':
    'Le français coule de façon régulière : chaque syllabe a à peu près la même durée, seule la dernière du groupe de mots est allongée. Attache la dernière consonne à la voyelle suivante : « avec elle » devient « a-vè-quelle ». Pour cela, laisse ta langue glisser sans pause et garde la gorge détendue. Tape chaque syllabe du doigt avec la même force.',
  'Satzmelodie: fragen, aufzählen, betonen': 'L’intonation : questionner, énumérer, insister',
  'Bei Ja-Nein-Fragen steigt die Stimme auf der letzten Silbe deutlich. Bei Fragen mit «où», «quand» oder «pourquoi» beginnt sie oben und sinkt meist. In Aufzählungen steigt jedes Glied, erst das letzte fällt. Betonen kannst du mit «c’est… qui» oder mit einem kräftigen Anfang: «C’est FORmidable !» Runde oder öffne die Lippen dabei bis zur letzten Silbe voll, statt das Wortende zu verschlucken.':
    'Dans les questions auxquelles on répond par oui ou non, la voix monte nettement sur la dernière syllabe. Dans les questions avec « où », « quand » ou « pourquoi », elle commence en haut et descend généralement. Dans une énumération, la voix monte à chaque élément et ne descend qu’au dernier. Pour insister, tu peux utiliser « c’est… qui » ou attaquer le mot avec force : « C’est FORmidable ! » Arrondis ou ouvre bien les lèvres jusqu’à la dernière syllabe, au lieu d’avaler la fin du mot.',
  'Thema oder Textsorte verfehlt': 'Sujet ou type de texte non respecté',
  'Standpunkt unklar oder kaum begründet': 'Point de vue peu clair ou à peine justifié',
  'Klarer Standpunkt, zwei bis drei Argumente mit Beispielen, alle Punkte der Aufgabe behandelt':
    'Point de vue clair, deux ou trois arguments avec des exemples, tous les points de la consigne traités',
  'Überzeugend und genau: Argumente gewichtet, Gegenargument entkräftet, starke Beispiele':
    'Convaincant et précis : arguments hiérarchisés, contre-argument réfuté, exemples forts',
  'Kein erkennbarer Aufbau': 'Aucune structure reconnaissable',
  'Absätze oder Verbindungen fehlen oft': 'Les paragraphes ou les liens manquent souvent',
  'Einleitung, Hauptteil und Schluss, Absätze klar verbunden': 'Introduction, développement et conclusion, paragraphes clairement reliés',
  'Lückenloser Gedankengang mit vielfältigen Verbindungen': 'Raisonnement sans faille avec des connecteurs variés',
  'Ton passt nicht zum Gegenüber': 'Le ton ne convient pas au destinataire',
  'Ton schwankt, Umgangssprache rutscht hinein': 'Ton irrégulier, du langage familier s’y glisse',
  'Durchgehend passender Ton, bei Briefen richtige Anrede und Schlussformel': 'Ton toujours adapté, formule d’appel et formule finale correctes dans les lettres',
  'Ton fein auf Gegenüber und Ziel abgestimmt': 'Ton finement adapté au destinataire et au but',
  'Wortschatz reicht nicht aus, um verstanden zu werden': 'Vocabulaire insuffisant pour se faire comprendre',
  'Einfache Wörter, viele Wiederholungen oder Schreibfehler': 'Mots simples, beaucoup de répétitions ou de fautes d’orthographe',
  'Breiter Wortschatz zum Thema, wenige Schreibfehler': 'Vocabulaire étendu sur le sujet, peu de fautes d’orthographe',
  'Genau und abwechslungsreich, feste Wendungen sitzen': 'Précis et varié, expressions figées bien maîtrisées',
  'Fehler verhindern das Verstehen': 'Les erreurs empêchent la compréhension',
  'Viele Fehler, fast nur einfache Sätze': 'Beaucoup d’erreurs, presque uniquement des phrases simples',
  'Komplexe Sätze gelingen meist, einzelne Fehler stören nicht': 'Phrases complexes généralement réussies, quelques erreurs qui ne gênent pas',
  'Sehr sicher, auch bei subjonctif, conditionnel und Relativsätzen': 'Grande sûreté, aussi avec le subjonctif, le conditionnel et les propositions relatives',
  Vortrag: 'Exposé',
  'Kein erkennbarer Standpunkt': 'Aucun point de vue reconnaissable',
  'Standpunkt da, aber kaum begründet oder schwer zu folgen': 'Point de vue présent, mais à peine justifié ou difficile à suivre',
  'Klarer Standpunkt mit Argumenten und Beispielen, meist gut gegliedert': 'Point de vue clair avec des arguments et des exemples, généralement bien structuré',
  'Viele Argumente, flüssig aufgebaut, vielfältige Verbindungen': 'Nombreux arguments, construction fluide, connecteurs variés',
  'Fragen beantworten': 'Répondre aux questions',
  'Kann nicht antworten': 'Ne peut pas répondre',
  'Kurze Antworten, weicht aus oder braucht viel Hilfe': 'Réponses courtes, esquive ou a besoin de beaucoup d’aide',
  'Geht auf Fragen und Einwände ein und verteidigt den Standpunkt': 'Réagit aux questions et aux objections et défend son point de vue',
  'Reagiert überzeugend, auch auf Unerwartetes, und bringt neue Ideen ein': 'Réagit de façon convaincante, même à l’imprévu, et apporte de nouvelles idées',
  Wortschatz: 'Vocabulaire',
  'Fast nur einzelne Wörter': 'Presque uniquement des mots isolés',
  'Einfache Wörter, sucht oft lange': 'Mots simples, cherche souvent longtemps',
  'Breiter Wortschatz, umschreibt fehlende Wörter': 'Vocabulaire étendu, contourne les mots qui manquent',
  'Sehr reicher und genauer Wortschatz': 'Vocabulaire très riche et précis',
  Grammatik: 'Grammaire',
  'Kaum verständliche Sätze': 'Phrases à peine compréhensibles',
  'Viele Fehler, nur einfache Sätze': 'Beaucoup d’erreurs, seulement des phrases simples',
  'Gute Beherrschung, einige Fehler ohne Missverständnisse': 'Bonne maîtrise, quelques erreurs sans malentendus',
  'Sicher und vielfältig, nur vereinzelte Fehler': 'Sûre et variée, seulement de rares erreurs',
  Aussprache: 'Prononciation',
  'Kaum verständlich': 'À peine compréhensible',
  'Oft nachfragen nötig': 'Il faut souvent faire répéter',
  'Klar verständlich, Akzent hörbar': 'Clairement compréhensible, accent audible',
  'Natürliche Satzmelodie, sehr angenehm zu folgen': 'Intonation naturelle, très agréable à suivre',
  'Absender: Wer schreibt, und für wen? Eine Zeile genügt. Die Rolle aus der Aufgabe muss sichtbar sein.':
    'Expéditeur : qui écrit, et au nom de qui ? Une ligne suffit. Le rôle donné dans la consigne doit être visible.',
  'Betreff: kurz, ohne Verb und ohne Punkt. Beginne mit «Objet :» und einem Nomen.': 'Objet : court, sans verbe et sans point. Commence par « Objet : » et un nom.',
  'Anrede: Funktion gross geschrieben, danach ein Komma. Kein «Cher» und kein Nachname.':
    'Formule d’appel : la fonction avec une majuscule, puis une virgule. Pas de « Cher » et pas de nom de famille.',
  'Einleitung: Anlass, Rolle und Ziel in zwei Sätzen. Zum Übernehmen: «C’est avec une vive inquiétude que …», «je me permets de vous écrire afin de …», «revenir sur une décision».':
    'Introduction : l’occasion, ton rôle et ton but en deux phrases. À réutiliser : « C’est avec une vive inquiétude que … », « je me permets de vous écrire afin de … », « revenir sur une décision ».',
  'Verständnis zeigen, dann widersprechen. Das wirkt höflich und überzeugt mehr. «Comprendre que» im Sinn von Verständnis haben steht mit dem Subjonctif: «que vous deviez».':
    'Montrer de la compréhension, puis contredire. C’est poli et plus convaincant. « Comprendre que », au sens de se montrer compréhensif, est suivi du subjonctif : « que vous deviez ».',
  'Hauptteil: drei Folgen, klar geordnet mit «tout d’abord», «de plus», «enfin». Ein Beispiel mit einer echten Person macht das Argument greifbar. Das Conditionnel zeigt, was passieren würde.':
    'Développement : trois conséquences, clairement ordonnées avec « tout d’abord », « de plus », « enfin ». L’exemple d’une personne réelle rend l’argument concret. Le conditionnel montre ce qui se passerait.',
  'Vorschläge: konkret und machbar. Zum Übernehmen: «Plutôt que de …, ne pourrait-on pas … ?», «mettre à l’essai». Der Satz mit «si» und Imparfait bringt eine anspruchsvolle Struktur.':
    'Propositions : concrètes et réalisables. À réutiliser : « Plutôt que de …, ne pourrait-on pas … ? », « mettre à l’essai ». La phrase avec « si » et l’imparfait apporte une structure exigeante.',
  'Einladung zum Gespräch mit einem kleinen Augenzwinkern. Ein feiner Scherz ist erlaubt, solange der Ton höflich bleibt.':
    'Invitation à discuter, avec un petit clin d’œil. Une touche d’humour est permise tant que le ton reste poli.',
  'Grussformel: auswendig lernen. Die Anrede wird genau gleich wiederholt, zwischen zwei Kommas.':
    'Formule de politesse : à apprendre par cœur. La formule d’appel est reprise exactement, entre deux virgules.',
  'Unterschrift: nur der Name.': 'Signature : seulement le nom.',
  'Absender: Im eigenen Betrieb genügen Name und Abteilung.': 'Expéditeur : dans ta propre entreprise, le nom et le service suffisent.',
  'Betreff: Das Anliegen steht als Nomen da, hier «création de».': 'Objet : la demande est exprimée par un nom, ici « création de ».',
  'Anrede: höflich mit Funktion, auch wenn man sich im Betrieb kennt.': 'Formule d’appel : polie, avec la fonction, même si on se connaît dans l’entreprise.',
  'Einleitung: Wer bin ich, was schlage ich vor? Der Einstieg «Employée au service clients depuis six ans, je …» spart einen Satz und klingt elegant. Merke dir «soumettre une idée».':
    'Introduction : qui suis-je, qu’est-ce que je propose ? Le début « Employée au service clients depuis six ans, je … » économise une phrase et fait élégant. Retiens « soumettre une idée ».',
  'Das Problem aufwerfen: Der Einwand wird mit Humor vorweggenommen, dann folgt mit «pourtant» die Wende. Drei kurze Beobachtungen genügen als Beschreibung.':
    'Poser le problème : l’objection est anticipée avec humour, puis « pourtant » marque le tournant. Trois brèves observations suffisent comme description.',
  'Zwei Vorteile mit «d’une part … d’autre part». Der eine wird mit einer Erfahrung belegt, der andere zeigt den Nutzen für die Leserin. Zum Übernehmen: «J’en ai moi-même fait l’expérience», «un argument de poids».':
    'Deux avantages avec « d’une part … d’autre part ». L’un est prouvé par une expérience, l’autre montre l’intérêt pour la destinataire. À réutiliser : « J’en ai moi-même fait l’expérience », « un argument de poids ».',
  'Einwände entkräften: «Certes …, toutefois …» ist das wichtigste Paar für einen B2-Text. «Quant à» führt den nächsten Punkt ein. Nach «craindre que» steht der Subjonctif. Das «n’» davor ist hier keine Verneinung.':
    'Réfuter les objections : « Certes …, toutefois … » est le duo le plus important pour un texte de niveau B2. « Quant à » introduit le point suivant. Après « craindre que », on met le subjonctif. Le « n’ » placé devant n’est pas ici une négation.',
  'Vorschlag und nächster Schritt: Eine Testphase macht das Ja leicht. Zum Übernehmen: «Je vous suggère de tenter l’expérience», «lors d’un entretien».':
    'Proposition et prochaine étape : une phase d’essai permet de dire oui facilement. À réutiliser : « Je vous suggère de tenter l’expérience », « lors d’un entretien ».',
  'Grussformel: Dank und Gruss in einem Satz. Achtung: Nach «En vous remerciant …» muss «je» folgen.':
    'Formule de politesse : remerciement et salutation en une seule phrase. Attention : après « En vous remerciant … », il faut continuer avec « je ».',
  'Absender: Name und Rolle. So ist klar, dass du für eine Gruppe sprichst.': 'Expéditeur : le nom et le rôle. On voit ainsi que tu parles au nom d’un groupe.',
  'Betreff: «maintien de» ist das passende Nomen, wenn etwas erhalten bleiben soll.':
    'Objet : « maintien de » est l’expression qui convient quand quelque chose doit être conservé.',
  'Anrede für eine Gruppe. Schreibst du an eine Stelle und kennst die Person nicht, nimm «Madame, Monsieur,».':
    'Formule d’appel pour un groupe. Si tu écris à un service et que tu ne connais pas la personne, prends « Madame, Monsieur, ».',
  'Einleitung: Bezug, Gefühl, Position. Zum Übernehmen: «Suite à votre courrier du …», «faire part de», «nous restons néanmoins convaincus que …».':
    'Introduction : référence, sentiment, position. À réutiliser : « Suite à votre courrier du … », « faire part de », « nous restons néanmoins convaincus que … ».',
  'Erstes Argument mit persönlichem Beispiel. Schau dir «dont elle est encore très fière» an: ein Relativsatz mit «dont» (fier de) zeigt sichere Grammatik.':
    'Premier argument avec un exemple personnel. Observe « dont elle est encore très fière » : une proposition relative avec « dont » (fier de) montre que tu maîtrises la grammaire.',
  'Zweites Argument auf einer anderen Ebene: nach dem Persönlichen das Soziale. «Tandis que» stellt zwei Gruppen gegenüber.':
    'Deuxième argument sur un autre plan : après l’aspect personnel, l’aspect social. « Tandis que » oppose deux groupes.',
  'Auf die Gründe der Gegenseite eingehen und Lösungen bieten. Zum Übernehmen: «Vous évoquez …», «Ces difficultés sont réelles, mais …». Nach «à condition que» steht der Subjonctif.':
    'Répondre aux raisons de l’autre camp et proposer des solutions. À réutiliser : « Vous évoquez … », « Ces difficultés sont réelles, mais … ». Après « à condition que », on met le subjonctif.',
  'Schluss mit klarer Bitte. Zwei Subjonctifs in einem Satz («devienne», «acceptiez») wirken natürlich: «avant que» und «nous aimerions que» verlangen sie.':
    'Conclusion avec une demande claire. Deux subjonctifs dans une phrase (« devienne », « acceptiez ») sont naturels : « avant que » et « nous aimerions que » les exigent.',
  'Grussformel in der Wir-Form: «nous vous prions», «nos salutations». Bleib bis zum Schluss bei derselben Person.':
    'Formule de politesse à la forme « nous » : « nous vous prions », « nos salutations ». Garde la même personne jusqu’à la fin.',
  'Titel: Ein Artikel braucht einen. Eine Frage oder ein Augenzwinkern macht neugierig. Kein Punkt am Ende.':
    'Titre : un article en a besoin. Une question ou un clin d’œil éveille la curiosité. Pas de point à la fin.',
  'Einleitung: vom Alltag zur Leitfrage. «Qui n’a jamais … ?» holt die Leser ab, «Or» bringt das Problem, die letzte Frage ist die «problématique».':
    'Introduction : du quotidien à la problématique. « Qui n’a jamais … ? » interpelle les lecteurs, « Or » amène le problème, la dernière question est la « problématique ».',
  'Zuerst einräumen: Du zeigst, dass du die andere Seite kennst. Zum Übernehmen: «Avouons-le», «Il serait trop facile de …», «faire la morale à quelqu’un».':
    'D’abord concéder : tu montres que tu connais l’autre point de vue. À réutiliser : « Avouons-le », « Il serait trop facile de … », « faire la morale à quelqu’un ».',
  'Gegenargumente in drei Schritten: Menschen, Umwelt, Qualität. Das eigene Beispiel ist kurz und beweist etwas. Zum Übernehmen: «laisser à désirer», «si bien que» für eine Folge.':
    'Des contre-arguments en trois temps : les personnes, l’environnement, la qualité. L’exemple personnel est court et prouve quelque chose. À réutiliser : « laisser à désirer », « si bien que » pour une conséquence.',
  'Eigene Position und eine konkrete Lösung. «La solution n’est pas de …, mais de …» macht den Standpunkt scharf. «À laquelle» ist ein gutes Relativpronomen für den Aufsatz.':
    'Ta position et une solution concrète. « La solution n’est pas de …, mais de … » rend le point de vue net. « À laquelle » est un bon pronom relatif pour la rédaction.',
  'Den Blick öffnen: nach dem Einzelnen die Firmen. «Il faudrait que» mit Subjonctif ist eine höfliche Forderung.':
    'Élargir la réflexion : après l’individu, les entreprises. « Il faudrait que » suivi du subjonctif est une façon polie d’exiger quelque chose.',
  'Schluss: Die Position wird zu einem praktischen Rat. Der letzte Satz bleibt im Kopf. «En vouloir à quelqu’un» heisst jemandem böse sein.':
    'Conclusion : la position devient un conseil pratique. La dernière phrase reste en tête. « En vouloir à quelqu’un » signifie être fâché contre cette personne.',
  'Titel: kurz, ohne Verb, mit einer Überraschung. So einen Titel kannst du am Schluss formulieren, wenn der Text steht.':
    'Titre : court, sans verbe, avec une surprise. Tu peux trouver un tel titre à la fin, quand le texte est terminé.',
  'Einleitung mit einer Szene statt mit einer Definition. Danach die Leitfrage in der Form «Simple … ou véritable … ?». Dieses Muster passt zu fast jedem Artikel.':
    'Une introduction avec une scène plutôt qu’avec une définition. Puis la problématique sous la forme « Simple … ou véritable … ? ». Ce modèle convient à presque tous les articles.',
  'Erstes Argument: zwei Probleme, eine Lösung. Zum Übernehmen: «répondre à un problème», «peiner à faire quelque chose», «relever du bon sens».':
    'Premier argument : deux problèmes, une solution. À réutiliser : « répondre à un problème », « peiner à faire quelque chose », « relever du bon sens ».',
  'Zweites Argument: die Menschen kommen zurück. «Ne … pas seulement» leitet zur nächsten Ebene über. «Moussa, lui, …» stellt zwei Personen einander gegenüber.':
    'Deuxième argument : les personnes reviennent au premier plan. « Ne … pas seulement » fait passer au niveau suivant. « Moussa, lui, … » oppose deux personnes.',
  'Grenzen zeigen, dann die eigene Meinung mit Bedingung. Zum Übernehmen: «Il serait naïf de croire que …», «aller de soi», «ne … que si», «avoir un rôle à jouer».':
    'Montrer les limites, puis donner son avis avec une condition. À réutiliser : « Il serait naïf de croire que … », « aller de soi », « ne … que si », « avoir un rôle à jouer ».',
  'Schluss: klares, massvolles Fazit. Das letzte Bild nimmt die Teller vom Anfang wieder auf. Dieser Rahmen macht einen Artikel rund.':
    'Conclusion : un bilan clair et mesuré. La dernière image reprend les assiettes du début. Ce cadre donne une belle unité à l’article.',
  'Ein Forumsbeitrag darf mit einem kurzen Gruss beginnen. Der Ton ist persönlicher als im Brief, aber nicht umgangssprachlich.':
    'Une contribution à un forum peut commencer par une courte salutation. Le ton est plus personnel que dans une lettre, mais pas familier.',
  'Einleitung: eigene Situation, Leitfrage, Ankündigung. Zum Übernehmen: «J’aimerais partager ici mon expérience». Die Frage mit Umstellung («rend-il») wirkt gepflegt.':
    'Introduction : ta situation, la problématique, l’annonce. À réutiliser : « J’aimerais partager ici mon expérience ». La question avec inversion (« rend-il ») fait soigné.',
  'Einräumen mit einer kleinen Geschichte. «Je reconnais volontiers que …» eröffnet, die Anekdote belegt. Das Plus-que-parfait («avait vexé») zeigt, was vorher geschah.':
    'Concéder avec une petite histoire. « Je reconnais volontiers que … » ouvre, l’anecdote sert de preuve. Le plus-que-parfait (« avait vexé ») montre ce qui s’était passé avant.',
  'Die Wende kommt mit «Cela dit». Dann drei Argumente, jedes mit kurzer Begründung. Zum Übernehmen: «il me semble que», «c’est lui qui …», «n’avoir rien de» mit Adjektiv.':
    'Le tournant arrive avec « Cela dit ». Puis trois arguments, chacun brièvement justifié. À réutiliser : « il me semble que », « c’est lui qui … », « n’avoir rien de » suivi d’un adjectif.',
  'Eigene Position als Unterscheidung: nicht A ist das Problem, sondern B. «Il vaudrait mieux que» verlangt den Subjonctif («puisse», «ait»). Gérard macht den Text lebendig.':
    'Ta position sous forme de distinction : le problème n’est pas A, mais B. « Il vaudrait mieux que » demande le subjonctif (« puisse », « ait »). Gérard rend le texte vivant.',
  'Schluss: Kernaussage, dann eine Frage an die anderen. Diese Einladung zur Antwort passt nur zum Forumsbeitrag, nicht zum Brief.':
    'Conclusion : l’idée essentielle, puis une question aux autres. Cette invitation à répondre convient seulement à une contribution à un forum, pas à une lettre.',
  Einleiten: 'Introduire',
  'Das Problem aufwerfen': 'Poser le problème',
  'Die Meinung sagen': 'Donner son avis',
  'Begründen und Folgen zeigen': 'Justifier et montrer les conséquences',
  'Ein Beispiel geben': 'Donner un exemple',
  'Einräumen und widersprechen': 'Concéder et contredire',
  'Vorschlagen und fordern': 'Proposer et demander',
  Schliessen: 'Conclure',
  'Brief: Anfang und Schluss': 'La lettre : début et fin',
  'Debatte: nachfragen und Zeit gewinnen': 'Débat : faire préciser et gagner du temps',
  'Debatte: höflich widersprechen': 'Débat : contredire poliment',
  'Sich korrigieren und umschreiben': 'Se corriger et reformuler',
  ...exams,
  ...more,
}
