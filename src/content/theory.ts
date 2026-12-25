import type { TheoryStep } from '../lib/types'
import { examTheory } from './theory-exam'

/**
 * Theorie zum Entdecken: erst zwei Beispiele mit *Hervorhebung*, dann eine Frage, dann die Regel.
 * Schlüssel ist die Kennung des Grammatikthemas.
 */
export const theory: Record<string, TheoryStep[]> = {
  subj: [
    {
      title: 'Wunsch, Gefühl, Notwendigkeit',
      examples: [
        { fr: 'Je veux que tu *viennes*.', de: 'Ich will, dass du kommst.' },
        { fr: 'Il faut qu’il *soit* là.', de: 'Er muss da sein.' },
      ],
      prompt: 'Je suis triste que tu ___ malade.',
      options: ['es', 'sois', 'seras'],
      answer: 'sois',
      rule: 'Drückt der erste Teil Wille, Gefühl oder Notwendigkeit aus, folgt nach «que» der Subjonctif.',
    },
    {
      title: 'Was sicher ist, bleibt im Indikativ',
      examples: [
        { fr: 'Je pense qu’elle *a* raison.', de: 'Ich denke, dass sie recht hat.' },
        { fr: 'Je ne pense pas qu’elle *ait* raison.', de: 'Ich denke nicht, dass sie recht hat.' },
      ],
      prompt: 'Je crois que le bus ___ en retard.',
      options: ['est', 'soit', 'sois'],
      answer: 'est',
      rule: 'Penser, croire und trouver stehen bejaht mit dem Indikativ. Verneint drücken sie Zweifel aus, dann kommt der Subjonctif.',
    },
    {
      title: 'Kleine Wörter mit Subjonctif',
      examples: [
        { fr: '*Bien qu’*il soit tard, on continue.', de: 'Obwohl es spät ist, machen wir weiter.' },
        { fr: 'Je t’écris *pour que* tu saches tout.', de: 'Ich schreibe dir, damit du alles weisst.' },
      ],
      prompt: 'Rentrons avant qu’il ne ___ nuit.',
      options: ['fait', 'fasse', 'fera'],
      answer: 'fasse',
      rule: 'Diese Konjunktionen lösen den Subjonctif aus: bien que, pour que, avant que, à condition que, sans que. «Après que» gehört nicht dazu.',
    },
  ],
  cond: [
    {
      title: 'Möglich: si + Präsens',
      examples: [
        { fr: 'Si j’*ai* le temps, je *viendrai*.', de: 'Wenn ich Zeit habe, komme ich.' },
        { fr: 'S’il *pleut*, on *restera* ici.', de: 'Wenn es regnet, bleiben wir hier.' },
      ],
      prompt: 'Si tu ___ demain, je serai content.',
      options: ['viens', 'viendras', 'viendrais'],
      answer: 'viens',
      rule: 'Was wirklich eintreten kann: si + présent, dann futur. Nach «si» steht nie das Futur.',
    },
    {
      title: 'Geträumt: si + Imparfait',
      examples: [
        { fr: 'Si j’*avais* un chien, je *marcherais* plus.', de: 'Wenn ich einen Hund hätte, würde ich mehr gehen.' },
        { fr: 'Si on *habitait* plus près, on se *verrait* souvent.', de: 'Wenn wir näher wohnen würden, sähen wir uns oft.' },
      ],
      prompt: 'Si j’étais toi, j’___ cette offre.',
      options: ['accepte', 'accepterai', 'accepterais'],
      answer: 'accepterais',
      rule: 'Was jetzt nicht so ist: si + imparfait, dann conditionnel présent. Merkhilfe: Das «-rais» steht nie im Teil mit «si».',
    },
    {
      title: 'Zu spät: si + Plus-que-parfait',
      examples: [
        { fr: 'Si j’*avais su*, je *serais restée*.', de: 'Hätte ich es gewusst, wäre ich geblieben.' },
        { fr: 'S’il *avait appelé*, on *aurait attendu*.', de: 'Hätte er angerufen, hätten wir gewartet.' },
      ],
      prompt: 'Si tu m’avais prévenu, je ___ venu.',
      options: ['serai', 'serais', 'étais'],
      answer: 'serais',
      rule: 'Was nicht mehr zu ändern ist: si + plus-que-parfait, dann conditionnel passé (aurais oder serais + Partizip).',
    },
  ],
  pron: [
    {
      title: 'Wen oder wem?',
      examples: [
        { fr: 'Je connais Paul : je *le* connais.', de: 'Ich kenne ihn.' },
        { fr: 'Je parle à Paul : je *lui* parle.', de: 'Ich spreche mit ihm.' },
      ],
      prompt: 'Tu téléphones à ta mère ? Oui, je ___ téléphone.',
      options: ['la', 'lui', 'leur'],
      answer: 'lui',
      rule: 'Ohne Präposition: le, la, les. Mit «à» + Person: lui, leur. Entscheidend ist das französische Verb, nicht das deutsche.',
    },
    {
      title: 'Y für «à», en für «de»',
      examples: [
        { fr: 'Je pense à l’examen : j’*y* pense.', de: 'Ich denke daran.' },
        { fr: 'Je parle de l’examen : j’*en* parle.', de: 'Ich spreche davon.' },
      ],
      prompt: 'Tu as besoin de ce livre ? Oui, j’___ ai besoin.',
      options: ['y', 'en', 'le'],
      answer: 'en',
      rule: 'Für Sachen: «à + Sache» wird zu y, «de + Sache» wird zu en. Auch Mengen stehen mit en: j’en ai deux.',
    },
    {
      title: 'Zwei Pronomen, eine Reihenfolge',
      examples: [
        { fr: 'Il *me le* donne.', de: 'Er gibt es mir.' },
        { fr: 'Il *le lui* donne.', de: 'Er gibt es ihm.' },
      ],
      prompt: 'Les clés ? Je ___ ai données. (à Marie)',
      options: ['lui les', 'les lui', 'les y'],
      answer: 'les lui',
      rule: 'Me, te, se, nous, vous zuerst, dann le, la, les, dann lui, leur, dann y, zuletzt en.',
    },
  ],
  rel: [
    {
      title: 'Qui oder que?',
      examples: [
        { fr: 'La femme *qui* parle est médecin.', de: 'Die Frau, die spricht, ist Ärztin.' },
        { fr: 'La femme *que* je connais est médecin.', de: 'Die Frau, die ich kenne, ist Ärztin.' },
      ],
      prompt: 'Voici le gâteau ___ j’ai fait.',
      options: ['qui', 'que', 'dont'],
      answer: 'que',
      rule: 'Folgt direkt ein Verb, brauchst du «qui» (Subjekt). Folgt ein neues Subjekt wie «je», brauchst du «que».',
    },
    {
      title: 'Dont steckt voller «de»',
      examples: [
        { fr: 'Le film *dont* je parle est belge.', de: 'Der Film, von dem ich spreche, ist belgisch.' },
        { fr: 'Un ami *dont* le père est pilote.', de: 'Ein Freund, dessen Vater Pilot ist.' },
      ],
      prompt: 'C’est l’outil ___ j’ai besoin.',
      options: ['que', 'dont', 'où'],
      answer: 'dont',
      rule: 'Verlangt das Verb «de» (parler de, avoir besoin de, se souvenir de), verbindest du mit «dont».',
    },
    {
      title: 'Nach einer Präposition: lequel',
      examples: [
        { fr: 'Le projet *auquel* je pense.', de: 'Das Projekt, an das ich denke.' },
        { fr: 'La raison *pour laquelle* il part.', de: 'Der Grund, warum er geht.' },
      ],
      prompt: 'La chaise sur ___ tu es assis est cassée.',
      options: ['lequel', 'laquelle', 'que'],
      answer: 'laquelle',
      rule: 'Präposition + lequel, laquelle, lesquels, lesquelles, je nach Nomen. Mit «à» verschmilzt es: auquel, auxquels.',
    },
  ],
  passe: [
    {
      title: 'Ereignis oder Hintergrund?',
      examples: [
        { fr: 'Il *pleuvait*.', de: 'Es regnete (Hintergrund).' },
        { fr: 'Soudain, le téléphone *a sonné*.', de: 'Plötzlich klingelte das Telefon (Ereignis).' },
      ],
      prompt: 'Je dormais quand, soudain, tu ___.',
      options: ['appelais', 'as appelé', 'appelles'],
      answer: 'as appelé',
      rule: 'Das imparfait malt das Bild, das passé composé bringt die Handlung voran.',
    },
    {
      title: 'Noch früher: Plus-que-parfait',
      examples: [
        { fr: 'Le train *était parti* quand je suis arrivée.', de: 'Der Zug war weg, als ich ankam.' },
        { fr: 'Elle *avait oublié* son sac.', de: 'Sie hatte ihre Tasche vergessen.' },
      ],
      prompt: 'J’ai perdu le livre que tu m’___ prêté.',
      options: ['avais', 'as eu', 'aurais'],
      answer: 'avais',
      rule: 'Was vor einem anderen vergangenen Ereignis geschah: avais oder étais + Partizip.',
    },
    {
      title: 'Depuis, pendant, il y a',
      examples: [
        { fr: 'J’habite ici *depuis* deux ans.', de: 'Ich wohne seit zwei Jahren hier.' },
        { fr: 'J’ai habité là *pendant* deux ans.', de: 'Ich habe zwei Jahre dort gewohnt.' },
      ],
      prompt: 'Je l’ai rencontrée ___ trois ans.',
      options: ['depuis', 'pendant', 'il y a'],
      answer: 'il y a',
      rule: 'Depuis: Es dauert noch an, das Verb steht im présent. Pendant: abgeschlossene Dauer. Il y a: ein Zeitpunkt in der Vergangenheit.',
    },
  ],
  disc: [
    {
      title: 'Die Zeit rutscht zurück',
      examples: [
        { fr: '« Je *suis* prête. »', de: '«Ich bin bereit.»' },
        { fr: 'Elle a dit qu’elle *était* prête.', de: 'Sie sagte, sie sei bereit.' },
      ],
      prompt: '« Il viendra. » En 2010, elle a dit qu’il ___.',
      options: ['viendra', 'viendrait', 'venait'],
      answer: 'viendrait',
      rule: 'Nach «il a dit que» wird présent zu imparfait, passé composé zu plus-que-parfait und futur zu conditionnel.',
    },
    {
      title: 'Fragen weitergeben',
      examples: [
        { fr: '« Tu viens ? » Il demande *si* je viens.', de: 'Er fragt, ob ich komme.' },
        { fr: '« Que fais-tu ? » Il demande *ce que* je fais.', de: 'Er fragt, was ich mache.' },
      ],
      prompt: 'Je ne sais pas ___ tu veux.',
      options: ['qu’est-ce que', 'ce que', 'quoi'],
      answer: 'ce que',
      rule: 'Ja-Nein-Frage: si. «Qu’est-ce que» wird zu «ce que», «qu’est-ce qui» zu «ce qui». Die Wortstellung bleibt normal.',
    },
    {
      title: 'Morgen wird zum nächsten Tag',
      examples: [
        { fr: '« Je pars *demain*. »', de: '«Ich fahre morgen.»' },
        { fr: 'Il a dit qu’il partait *le lendemain*.', de: 'Er sagte, er fahre am nächsten Tag.' },
      ],
      prompt: '« Je l’ai vu hier. » Elle a dit qu’elle l’avait vu ___.',
      options: ['hier', 'la veille', 'le lendemain'],
      answer: 'la veille',
      rule: 'Hier wird zu la veille, demain zu le lendemain, aujourd’hui zu ce jour-là.',
    },
  ],
  accord: [
    {
      title: 'Mit être: wie ein Adjektiv',
      examples: [
        { fr: '*Elle* est parti*e*.', de: 'Sie ist gegangen.' },
        { fr: '*Ils* sont parti*s*.', de: 'Sie sind gegangen.' },
      ],
      prompt: 'Les filles sont ___.',
      options: ['arrivé', 'arrivés', 'arrivées'],
      answer: 'arrivées',
      rule: 'Mit être richtet sich das Partizip nach dem Subjekt: e für weiblich, s für die Mehrzahl.',
    },
    {
      title: 'Mit avoir: steht das Objekt davor?',
      examples: [
        { fr: 'J’ai écrit *la lettre*.', de: 'Ich habe den Brief geschrieben.' },
        { fr: '*La lettre que* j’ai écrit*e*.', de: 'Der Brief, den ich geschrieben habe.' },
      ],
      prompt: 'Ces photos, je les ai ___ hier.',
      options: ['pris', 'prise', 'prises'],
      answer: 'prises',
      rule: 'Mit avoir gleichst du nur an, wenn das direkte Objekt vor dem Verb steht, zum Beispiel als «que» oder «les».',
    },
    {
      title: 'Reflexive Verben',
      examples: [
        { fr: 'Elle s’est *lavée*.', de: 'Sie hat sich gewaschen.' },
        { fr: 'Elle s’est *lavé* les mains.', de: 'Sie hat sich die Hände gewaschen.' },
      ],
      prompt: 'Elles se sont ___ au téléphone.',
      options: ['parlé', 'parlées', 'parlés'],
      answer: 'parlé',
      rule: 'Ist «se» direktes Objekt, gleichst du an. Bei «parler à», «écrire à» oder wenn ein Objekt folgt, bleibt das Partizip gleich.',
    },
  ],
  conn: [
    {
      title: 'Grund: positiv oder negativ',
      examples: [
        { fr: '*Grâce à* toi, j’ai réussi.', de: 'Dank dir habe ich es geschafft.' },
        { fr: '*À cause de* la pluie, on a annulé.', de: 'Wegen des Regens wurde abgesagt.' },
      ],
      prompt: 'Le match est annulé ___ de la neige.',
      options: ['grâce', 'à cause', 'afin'],
      answer: 'à cause',
      rule: 'Grâce à für einen guten Grund, à cause de für einen schlechten, en raison de für einen neutralen und formellen.',
    },
    {
      title: 'Trotz und obwohl',
      examples: [
        { fr: '*Malgré* la pluie, on sort.', de: 'Trotz des Regens gehen wir raus.' },
        { fr: '*Bien qu’*il pleuve, on sort.', de: 'Obwohl es regnet, gehen wir raus.' },
      ],
      prompt: '___ son âge, il court dix kilomètres.',
      options: ['Bien que', 'Malgré', 'Pourtant'],
      answer: 'Malgré',
      rule: 'Malgré + Nomen, bien que + Satz im Subjonctif, pourtant am Anfang eines neuen Satzes.',
    },
    {
      title: 'Folge und Gegensatz',
      examples: [
        { fr: 'Il est tard, *c’est pourquoi* je rentre.', de: 'Es ist spät, darum gehe ich nach Hause.' },
        { fr: 'Lui aime la ville ; elle, *en revanche*, préfère la mer.', de: 'Er mag die Stadt, sie hingegen das Meer.' },
      ],
      prompt: 'Les prix montent ; ___, les gens achètent moins.',
      options: ['par conséquent', 'en revanche', 'pourtant'],
      answer: 'par conséquent',
      rule: 'Folge: donc, c’est pourquoi, par conséquent. Gegensatz: en revanche, alors que, cependant.',
    },
  ],
  prep: [
    {
      title: 'Verben mit «à»',
      examples: [
        { fr: 'J’hésite *à* partir.', de: 'Ich zögere zu gehen.' },
        { fr: 'Il a réussi *à* dormir.', de: 'Es ist ihm gelungen zu schlafen.' },
      ],
      prompt: 'Elle apprend ___ nager.',
      options: ['à', 'de', '–'],
      answer: 'à',
      rule: 'Oft geht es um ein Ziel oder einen Anfang: commencer à, apprendre à, réussir à, aider à, s’habituer à.',
    },
    {
      title: 'Verben mit «de»',
      examples: [
        { fr: 'J’ai oublié *de* fermer.', de: 'Ich habe vergessen abzuschliessen.' },
        { fr: 'Évite *de* crier.', de: 'Vermeide es zu schreien.' },
      ],
      prompt: 'Il a décidé ___ rester.',
      options: ['à', 'de', '–'],
      answer: 'de',
      rule: 'Oft geht es um Entscheiden, Beenden oder Vermeiden: décider de, arrêter de, oublier de, refuser de, éviter de.',
    },
    {
      title: 'Ohne alles',
      examples: [
        { fr: 'J’espère *réussir*.', de: 'Ich hoffe zu bestehen.' },
        { fr: 'Elle préfère *attendre*.', de: 'Sie wartet lieber.' },
      ],
      prompt: 'Je voudrais ___ un café.',
      options: ['prendre', 'de prendre', 'à prendre'],
      answer: 'prendre',
      rule: 'Nach vouloir, pouvoir, devoir, savoir, espérer, préférer und aimer folgt direkt der Infinitiv.',
    },
  ],
  part: [
    {
      title: 'Passiv: wer oder was wird getan?',
      examples: [
        { fr: 'Le Parlement *vote* la loi.', de: 'Das Parlament verabschiedet das Gesetz.' },
        { fr: 'La loi *est votée* par le Parlement.', de: 'Das Gesetz wird vom Parlament verabschiedet.' },
      ],
      prompt: 'La lettre ___ hier.',
      options: ['a envoyé', 'a été envoyée', 'est envoyant'],
      answer: 'a été envoyée',
      rule: 'Être in der richtigen Zeit + Partizip, angeglichen an das Subjekt. Der Handelnde folgt mit «par».',
    },
    {
      title: 'En + -ant: zwei Dinge zugleich',
      examples: [
        { fr: 'Il chante *en travaillant*.', de: 'Er singt beim Arbeiten.' },
        { fr: 'On apprend *en écoutant*.', de: 'Man lernt durch Zuhören.' },
      ],
      prompt: 'Je me suis blessé en ___ la vitre.',
      options: ['nettoyer', 'nettoyant', 'nettoyé'],
      answer: 'nettoyant',
      rule: 'Der gérondif zeigt Gleichzeitigkeit, Mittel oder Bedingung. Stamm der nous-Form + -ant: nous finissons, finissant.',
    },
    {
      title: 'Ohne «en»: ein Grund, formell',
      examples: [
        { fr: '*Étant* malade, il reste au lit.', de: 'Da er krank ist, bleibt er im Bett.' },
        { fr: '*N’ayant* pas d’argent, elle marche.', de: 'Da sie kein Geld hat, geht sie zu Fuss.' },
      ],
      prompt: 'Ne ___ pas la ville, il a pris un plan.',
      options: ['connaissant', 'connu', 'en connaître'],
      answer: 'connaissant',
      rule: 'Das participe présent ohne «en» ersetzt oft «parce que». Es macht einen Aufsatz eleganter.',
    },
  ],
  neg: [
    {
      title: 'Mehr als «pas»',
      examples: [
        { fr: 'Je *ne* fume *plus*.', de: 'Ich rauche nicht mehr.' },
        { fr: 'Il *ne* dit *rien*.', de: 'Er sagt nichts.' },
      ],
      prompt: 'Elle a arrêté le café : elle n’en boit ___.',
      options: ['personne', 'plus', 'rien'],
      answer: 'plus',
      rule: 'Plus heisst «nicht mehr», jamais «nie», rien «nichts», personne «niemand». «Pas» fällt dann weg.',
    },
    {
      title: 'Ne … que heisst «nur»',
      examples: [
        { fr: 'Je *n’*ai *que* dix francs.', de: 'Ich habe nur zehn Franken.' },
        { fr: 'Il *ne* mange *que* des fruits.', de: 'Er isst nur Früchte.' },
      ],
      prompt: 'Il ne reste ___ deux jours.',
      options: ['seulement', 'que', 'ni'],
      answer: 'que',
      rule: 'Ne … que verneint nicht, es schränkt ein. «Que» steht direkt vor dem, was eingeschränkt wird.',
    },
    {
      title: 'Die Stellung',
      examples: [
        { fr: 'Il vaut mieux *ne pas* répondre.', de: 'Besser nicht antworten.' },
        { fr: '*Personne n’*est venu.', de: 'Niemand ist gekommen.' },
      ],
      prompt: 'Je te demande de ___ crier.',
      options: ['ne pas', 'ne crier pas', 'pas ne'],
      answer: 'ne pas',
      rule: 'Vor dem Infinitiv stehen beide Teile zusammen: ne pas crier. Als Subjekt stehen personne und rien vorn, das «ne» bleibt.',
    },
  ],
  nom: [
    {
      title: 'Menge? Dann nur «de»',
      examples: [
        { fr: 'beaucoup *de* temps', de: 'viel Zeit' },
        { fr: 'un kilo *de* pommes', de: 'ein Kilo Äpfel' },
      ],
      prompt: 'Il y a trop ___ bruit.',
      options: ['du', 'de', 'des'],
      answer: 'de',
      rule: 'Nach beaucoup, peu, trop, assez, un kilo, une tasse steht «de» ohne Artikel. Ausnahme: la plupart des gens.',
    },
    {
      title: 'Kein? Auch «de»',
      examples: [
        { fr: 'J’ai *un* chien.', de: 'Ich habe einen Hund.' },
        { fr: 'Je n’ai *pas de* chien.', de: 'Ich habe keinen Hund.' },
      ],
      prompt: 'Elle ne mange jamais ___ viande.',
      options: ['de la', 'de', 'la'],
      answer: 'de',
      rule: 'Nach der Verneinung werden un, une, du, de la und des zu «de». Nur nach «être» bleibt der Artikel: ce n’est pas un chien.',
    },
    {
      title: 'Meilleur oder mieux?',
      examples: [
        { fr: 'un *meilleur* livre', de: 'ein besseres Buch' },
        { fr: 'il écrit *mieux*', de: 'er schreibt besser' },
      ],
      prompt: 'Ce café est ___ que l’autre.',
      options: ['mieux', 'meilleur', 'plus bon'],
      answer: 'meilleur',
      rule: 'Bon wird zu meilleur (beim Nomen), bien wird zu mieux (beim Verb). «Plus bon» gibt es nicht.',
    },
  ],
  temps: [
    {
      title: 'Quand + Futur',
      examples: [
        { fr: 'Quand tu *seras* grand, tu comprendras.', de: 'Wenn du gross bist, wirst du verstehen.' },
        { fr: 'Dès que je *pourrai*, je viendrai.', de: 'Sobald ich kann, komme ich.' },
      ],
      prompt: 'Quand je ___ à Paris, je t’écrirai.',
      options: ['suis', 'serai', 'serais'],
      answer: 'serai',
      rule: 'Liegt es in der Zukunft, steht auch nach quand, dès que und tant que das Futur. Im Deutschen nimmst du das Präsens.',
    },
    {
      title: 'Dans, en, d’ici',
      examples: [
        { fr: 'Je pars *dans* une heure.', de: 'Ich gehe in einer Stunde.' },
        { fr: 'Je l’ai fait *en* une heure.', de: 'Ich habe es in einer Stunde geschafft.' },
      ],
      prompt: 'Le film commence ___ dix minutes.',
      options: ['en', 'dans', 'depuis'],
      answer: 'dans',
      rule: 'Dans: von jetzt an gerechnet. En: so lange dauert es. D’ici: spätestens bis dann.',
    },
    {
      title: 'Vorher fertig: Futur antérieur',
      examples: [
        { fr: 'Quand tu *auras fini*, on sortira.', de: 'Wenn du fertig bist, gehen wir raus.' },
        { fr: 'Demain, elle *sera partie*.', de: 'Morgen wird sie weg sein.' },
      ],
      prompt: 'Dès que j’___ mangé, je t’appellerai.',
      options: ['ai', 'aurai', 'avais'],
      answer: 'aurai',
      rule: 'Aurai oder serai + Partizip zeigt, was in der Zukunft zuerst abgeschlossen ist.',
    },
  ],
  logique: [
    {
      title: 'So viel, dass …',
      examples: [
        { fr: 'Il fait *si* froid *que* le lac gèle.', de: 'Es ist so kalt, dass der See gefriert.' },
        { fr: 'Il a neigé, *si bien que* tout est fermé.', de: 'Es hat geschneit, sodass alles zu ist.' },
      ],
      prompt: 'Il a ___ mangé qu’il est malade.',
      options: ['très', 'tellement', 'trop'],
      answer: 'tellement',
      rule: 'Eine tatsächliche Folge steht im Indikativ: si, tellement oder tant … que, si bien que.',
    },
    {
      title: 'Damit oder um zu',
      examples: [
        { fr: 'Je parle fort *pour que* tu entendes.', de: 'Ich spreche laut, damit du es hörst.' },
        { fr: 'Je parle fort *pour* être entendu.', de: 'Ich spreche laut, um gehört zu werden.' },
      ],
      prompt: 'Je t’écris ___ t’inviter.',
      options: ['pour', 'pour que', 'afin que'],
      answer: 'pour',
      rule: 'Gleiches Subjekt: pour oder afin de + Infinitiv. Verschiedene Subjekte: pour que oder afin que + Subjonctif.',
    },
    {
      title: 'Avoir beau: vergeblich',
      examples: [
        { fr: 'J’*ai beau* chercher, je ne trouve rien.', de: 'Ich kann noch so suchen, ich finde nichts.' },
        { fr: 'Il *a beau* être riche, il s’ennuie.', de: 'Er mag reich sein, er langweilt sich trotzdem.' },
      ],
      prompt: 'Tu as ___ crier, il n’entend pas.',
      options: ['beau', 'bien', 'belle'],
      answer: 'beau',
      rule: 'Avoir beau + Infinitiv heisst: Man tut es, aber es nützt nichts. «Beau» verändert sich nie. Das wirkt in der Debatte sehr gewandt.',
    },
  ],
  relief: [
    {
      title: 'C’est … qui, c’est … que',
      examples: [
        { fr: '*C’est* Marie *qui* a gagné.', de: 'Marie hat gewonnen (und niemand sonst).' },
        { fr: '*C’est* demain *que* je pars.', de: 'Morgen fahre ich (und nicht heute).' },
      ],
      prompt: 'C’est à Lyon ___ j’ai étudié.',
      options: ['qui', 'que', 'où'],
      answer: 'que',
      rule: 'Qui hebt das Subjekt hervor, que alles andere, auch Orte und Zeiten.',
    },
    {
      title: 'C’est moi qui suis',
      examples: [
        { fr: 'C’est *moi* qui *ai* raison.', de: 'Ich habe recht.' },
        { fr: 'C’est *vous* qui *décidez*.', de: 'Sie entscheiden.' },
      ],
      prompt: 'C’est toi qui ___ la clé.',
      options: ['a', 'as', 'ai'],
      answer: 'as',
      rule: 'Das Verb richtet sich nach dem hervorgehobenen Wort, nicht nach «qui».',
    },
    {
      title: 'Ce qui …, c’est …',
      examples: [
        { fr: '*Ce qui* me plaît, *c’est* le calme.', de: 'Was mir gefällt, ist die Ruhe.' },
        { fr: '*Ce que* je veux, *c’est* dormir.', de: 'Was ich will, ist schlafen.' },
      ],
      prompt: '___ me gêne, c’est le prix.',
      options: ['ce que', 'ce qui', 'ce dont'],
      answer: 'ce qui',
      rule: 'So kündigst du deinen wichtigsten Punkt an. Perfekt für die Debatte: Ce qui me dérange, c’est …',
    },
  ],
  verbes: [
    {
      title: 'Stiefel-Verben',
      examples: [
        { fr: 'je *bois*, ils *boivent*', de: 'ich trinke, sie trinken' },
        { fr: 'nous *buvons*, vous *buvez*', de: 'wir trinken, ihr trinkt' },
      ],
      prompt: 'Nous ___ le train. (prendre)',
      options: ['prendons', 'prenons', 'prennons'],
      answer: 'prenons',
      rule: 'Oft teilen sich je, tu, il und ils einen Stamm, nous und vous haben einen anderen. Umrandest du sie in der Tabelle, entsteht ein Stiefel.',
    },
    {
      title: 'Futur: ein Stamm für alle',
      examples: [
        { fr: 'je *ser*ai, nous *ser*ons', de: 'ich werde sein, wir werden sein' },
        { fr: 'il *viendr*a', de: 'er wird kommen' },
      ],
      prompt: 'Demain, nous ___ la vérité. (savoir)',
      options: ['savrons', 'saurons', 'savons'],
      answer: 'saurons',
      rule: 'Lerne nur einen Stamm pro Verb: ser-, aur-, ir-, fer-, pourr-, verr-, viendr-, saur-. Mit -ais wird daraus das conditionnel.',
    },
    {
      title: 'Subjonctif aus «ils»',
      examples: [
        { fr: 'ils *vienn*ent', de: 'sie kommen' },
        { fr: 'que je *vienn*e', de: 'dass ich komme' },
      ],
      prompt: 'Il faut que tu ___ ce médicament. (prendre)',
      options: ['prends', 'prennes', 'prenes'],
      answer: 'prennes',
      rule: 'Nimm die ils-Form, streiche -ent und hänge -e, -es, -e, -ent an. Nous und vous lauten wie im imparfait: que nous prenions.',
    },
  ],
  homo: [
    {
      title: 'Die Ersatzprobe',
      examples: [
        { fr: 'Il *a* faim. Il *avait* faim.', de: 'Er hat Hunger. Er hatte Hunger.' },
        { fr: 'Il va *à* Bâle.', de: 'Er geht nach Basel.' },
      ],
      prompt: 'Elle ___ peur du noir.',
      options: ['a', 'à', 'as'],
      answer: 'a',
      rule: 'Kannst du «avait» einsetzen, schreibst du a. Sonst à mit Akzent.',
    },
    {
      title: 'Ce oder se?',
      examples: [
        { fr: 'Il *se* lève.', de: 'Er steht auf.' },
        { fr: '*Ce* matin, il pleut.', de: 'Heute Morgen regnet es.' },
      ],
      prompt: 'Ils ___ connaissent depuis longtemps.',
      options: ['ce', 'se', 'ceux'],
      answer: 'se',
      rule: 'Se gehört zu einem Verb: Setze «je me» ein. Ce zeigt auf etwas.',
    },
    {
      title: 'Leur oder leurs?',
      examples: [
        { fr: 'Je *leur* parle.', de: 'Ich spreche mit ihnen.' },
        { fr: '*leurs* enfants', de: 'ihre Kinder' },
      ],
      prompt: 'Je ___ ai écrit une lettre.',
      options: ['leur', 'leurs', 'l’heure'],
      answer: 'leur',
      rule: 'Vor einem Verb nie ein s. Vor einem Nomen in der Mehrzahl immer.',
    },
  ],
  fin: [
    {
      title: 'Die Vendre-Probe',
      examples: [
        { fr: 'Je veux *manger*, je veux *vendre*.', de: 'Ich will essen, ich will verkaufen.' },
        { fr: 'J’ai *mangé*, j’ai *vendu*.', de: 'Ich habe gegessen, ich habe verkauft.' },
      ],
      prompt: 'Il faut ___ la porte.',
      options: ['fermé', 'fermer', 'fermez'],
      answer: 'fermer',
      rule: 'Passt «vendre»: -er. Passt «vendu»: -é. So hörst du, was sonst gleich klingt.',
    },
    {
      title: 'Wer ist das Subjekt?',
      examples: [
        { fr: '*Vous* parl*ez* bien.', de: 'Sie sprechen gut.' },
        { fr: 'Je veux vous parl*er*.', de: 'Ich will mit Ihnen sprechen.' },
      ],
      prompt: 'Je peux vous ___ ?',
      options: ['aidez', 'aider', 'aidé'],
      answer: 'aider',
      rule: '-ez steht nur, wenn «vous» wirklich das Subjekt ist. Steht davor schon ein anderes Verb, brauchst du -er.',
    },
    {
      title: '-ai oder -ais?',
      examples: [
        { fr: 'Demain, je *parlerai*.', de: 'Morgen werde ich sprechen.' },
        { fr: 'À ta place, je *parlerais*.', de: 'An deiner Stelle würde ich sprechen.' },
      ],
      prompt: 'Si j’étais riche, je ___ moins.',
      options: ['travaillerai', 'travaillerais', 'travaillé'],
      answer: 'travaillerais',
      rule: 'Setze «nous» ein: nous parlerons (Futur, -ai), nous parlerions (conditionnel, -ais).',
    },
  ],
  acc: [
    {
      title: 'é oder è?',
      examples: [
        { fr: '*é*t*é*', de: 'Sommer' },
        { fr: 'p*è*re', de: 'Vater' },
      ],
      prompt: 'Mon ___ habite ici.',
      options: ['frére', 'frère', 'frere'],
      answer: 'frère',
      rule: 'É klingt geschlossen, è offen. Folgt eine Silbe mit stummem e, steht meistens è: père, collège, j’achète.',
    },
    {
      title: 'Falsch gemerkt aus Deutsch und Englisch',
      examples: [
        { fr: 'une a*d*resse', de: 'eine Adresse' },
        { fr: 'un ex*e*mple', de: 'ein Beispiel' },
      ],
      prompt: 'C’est un bon ___.',
      options: ['example', 'exemple', 'exempel'],
      answer: 'exemple',
      rule: 'Eine adresse hat ein d, ein exemple zwei e, le langage kein u, agressif nur ein g.',
    },
    {
      title: 'Das verschwundene s',
      examples: [
        { fr: 'h*ô*pital', de: 'Spital, Hospital' },
        { fr: 'for*ê*t', de: 'Wald, Forst' },
      ],
      prompt: 'Une ___ au bord de la mer.',
      options: ['côte', 'cote', 'côté'],
      answer: 'côte',
      rule: 'Der Zirkumflex steht oft für ein altes s, das im Deutschen oder Englischen noch da ist: côte (Küste), île (Insel), fête (Fest).',
    },
  ],
  constr: [
    {
      title: 'Direkt, wo Deutsch einen Umweg macht',
      examples: [
        { fr: 'J’attends *le* bus.', de: 'Ich warte auf den Bus.' },
        { fr: 'Je cherche *mes* clés.', de: 'Ich suche nach meinen Schlüsseln.' },
      ],
      prompt: 'Elle écoute ___ musique.',
      options: ['à la', 'la', 'de la part de'],
      answer: 'la',
      rule: 'Attendre, chercher, écouter, regarder, demander quelque chose, aider und remercier haben ein direktes Objekt.',
    },
    {
      title: 'Demander à quelqu’un',
      examples: [
        { fr: 'Je demande *à* Paul de venir.', de: 'Ich bitte Paul zu kommen.' },
        { fr: 'Je *lui* demande de venir.', de: 'Ich bitte ihn zu kommen.' },
      ],
      prompt: 'Demande ___ ton frère de t’aider !',
      options: ['–', 'à', 'de'],
      answer: 'à',
      rule: 'Bei demander, téléphoner, répondre, plaire, conseiller und permettre steht die Person mit «à», als Pronomen lui oder leur.',
    },
    {
      title: 'Tu me manques',
      examples: [
        { fr: '*Tu* me manques.', de: 'Ich vermisse dich.' },
        { fr: '*Ma sœur* me manque.', de: 'Ich vermisse meine Schwester.' },
      ],
      prompt: '(Ich vermisse Paris.) ___',
      options: ['Je manque Paris.', 'Paris me manque.', 'Je me manque Paris.'],
      answer: 'Paris me manque.',
      rule: 'Im Französischen ist Subjekt, wer oder was fehlt. Denk an «fehlen»: Paris fehlt mir.',
    },
  ],
  genre: [
    {
      title: 'Endungen, die Weiblich verraten',
      examples: [
        { fr: 'une solu*tion*', de: 'eine Lösung' },
        { fr: 'la liber*té*', de: 'die Freiheit' },
      ],
      prompt: 'C’est ___ décision difficile.',
      options: ['un', 'une', 'le'],
      answer: 'une',
      rule: '-tion, -sion, -té, -ence, -ance, -ure, -ette und -ie sind fast immer weiblich.',
    },
    {
      title: 'Endungen, die Männlich verraten',
      examples: [
        { fr: 'le chôm*age*', de: 'die Arbeitslosigkeit' },
        { fr: 'un change*ment*', de: 'eine Veränderung' },
      ],
      prompt: 'J’aime ___ paysage.',
      options: ['ce', 'cette', 'cet'],
      answer: 'ce',
      rule: '-age, -ment, -isme, -eau und -ème sind meistens männlich, auch wenn das deutsche Wort weiblich ist.',
    },
    {
      title: 'Die Verräter',
      examples: [
        { fr: 'une *image*, une *page*, une *plage*', de: 'ein Bild, eine Seite, ein Strand' },
        { fr: 'le *silence*, le *musée*', de: 'die Stille, das Museum' },
      ],
      prompt: 'On va à ___ plage ?',
      options: ['la', 'le', 'l’'],
      answer: 'la',
      rule: 'Lerne diese Ausnahmen als Reim: une image sur une page, une cage sur la plage. Männlich sind le silence, le musée, le lycée.',
    },
  ],
  mode: [
    {
      title: 'Probable oder possible?',
      examples: [
        { fr: 'Il est *probable* qu’il *viendra*.', de: 'Wahrscheinlich kommt er.' },
        { fr: 'Il est *possible* qu’il *vienne*.', de: 'Möglicherweise kommt er.' },
      ],
      prompt: 'Il est possible que tu ___ raison.',
      options: ['as', 'aies', 'auras'],
      answer: 'aies',
      rule: 'Bei probable bist du dir ziemlich sicher: Indikativ. Bei possible ist alles offen: Subjonctif.',
    },
    {
      title: 'Gleiches Subjekt: Infinitiv',
      examples: [
        { fr: 'Je suis content *de partir*.', de: 'Ich freue mich zu gehen.' },
        { fr: 'Je suis content *que tu partes*.', de: 'Ich freue mich, dass du gehst.' },
      ],
      prompt: 'Je voudrais ___ plus tôt. (moi-même)',
      options: ['que je parte', 'partir', 'que je pars'],
      answer: 'partir',
      rule: 'Geht es beide Male um dieselbe Person, sagst du nicht «que», sondern nimmst den Infinitiv.',
    },
    {
      title: 'Subjonctif passé',
      examples: [
        { fr: 'Je regrette qu’il *soit parti*.', de: 'Ich bedaure, dass er gegangen ist.' },
        { fr: 'Je suis fière que tu *aies réussi*.', de: 'Ich bin stolz, dass du es geschafft hast.' },
      ],
      prompt: 'Dommage que vous ___ manqué le début !',
      options: ['avez', 'ayez', 'aviez'],
      answer: 'ayez',
      rule: 'Ist die Handlung schon vorbei: aie oder sois + Partizip.',
    },
  ],
  indef: [
    {
      title: 'Vier Formen von «tout»',
      examples: [
        { fr: '*tout* le monde, *toute* la nuit', de: 'alle, die ganze Nacht' },
        { fr: '*tous* les jours, *toutes* les idées', de: 'jeden Tag, alle Ideen' },
      ],
      prompt: '___ les voisins sont venus.',
      options: ['Tout', 'Tous', 'Toutes'],
      answer: 'Tous',
      rule: 'Tout richtet sich nach dem Nomen dahinter. Ohne Nomen spricht man das s von tous: ils sont tous là.',
    },
    {
      title: 'Chaque und chacun',
      examples: [
        { fr: '*Chaque* pays a ses règles.', de: 'Jedes Land hat seine Regeln.' },
        { fr: '*Chacun* a ses règles.', de: 'Jeder hat seine Regeln.' },
      ],
      prompt: '___ enfant reçoit un cadeau.',
      options: ['Chacun', 'Chaque', 'Chaques'],
      answer: 'Chaque',
      rule: 'Chaque braucht ein Nomen, immer in der Einzahl. Chacun steht allein.',
    },
    {
      title: 'Gruppen gegenüberstellen',
      examples: [
        { fr: '*Certains* sont pour, *d’autres* sont contre.', de: 'Die einen sind dafür, andere dagegen.' },
        { fr: '*Plusieurs* personnes hésitent.', de: 'Mehrere Personen zögern.' },
      ],
      prompt: 'J’ai vu ___ films hier.',
      options: ['plusieurs de', 'plusieurs', 'chaque'],
      answer: 'plusieurs',
      rule: 'Certains … d’autres … ist ideal für deine Einleitung. Plusieurs steht ohne «de».',
    },
  ],
  demo: [
    {
      title: 'Celui de, celui qui',
      examples: [
        { fr: 'mon vélo et *celui de* Paul', de: 'mein Velo und das von Paul' },
        { fr: '*ceux qui* attendent', de: 'diejenigen, die warten' },
      ],
      prompt: 'Ma veste est noire, ___ de Léa est bleue.',
      options: ['celui', 'celle', 'cette'],
      answer: 'celle',
      rule: 'Celui, celle, ceux, celles ersetzen das Nomen. Danach folgt immer etwas: de, qui, que, -ci oder -là.',
    },
    {
      title: 'C’est oder il est?',
      examples: [
        { fr: '*C’est* un acteur.', de: 'Das ist ein Schauspieler.' },
        { fr: '*Il est* acteur.', de: 'Er ist Schauspieler.' },
      ],
      prompt: '___ une bonne idée.',
      options: ['Il est', 'C’est', 'Elle est'],
      answer: 'C’est',
      rule: 'Steht ein Artikel vor dem Nomen, sagst du c’est. Bei einem Beruf ohne Artikel oder einem Adjektiv über eine Person: il est.',
    },
    {
      title: 'Le mien, la tienne',
      examples: [
        { fr: 'ton avis et *le mien*', de: 'deine Meinung und meine' },
        { fr: 'vos idées et *les nôtres*', de: 'eure Ideen und unsere' },
      ],
      prompt: 'Ta maison est plus grande que la ___.',
      options: ['mien', 'mienne', 'ma'],
      answer: 'mienne',
      rule: 'Artikel + mien, tien, sien, nôtre, vôtre, leur, je nach dem Nomen, das du ersetzt.',
    },
  ],
  adv: [
    {
      title: 'Gehört es zum Nomen oder zum Verb?',
      examples: [
        { fr: 'une réponse *rapide*', de: 'eine schnelle Antwort' },
        { fr: 'elle répond *rapidement*', de: 'sie antwortet schnell' },
      ],
      prompt: 'Il conduit ___.',
      options: ['prudent', 'prudemment', 'prudents'],
      answer: 'prudemment',
      rule: 'Im Deutschen sieht beides gleich aus. Im Französischen braucht das Verb ein Adverb, meist mit -ment.',
    },
    {
      title: 'So baust du es',
      examples: [
        { fr: 'lente, lente*ment*', de: 'langsam' },
        { fr: 'vrai, vrai*ment*', de: 'wirklich' },
      ],
      prompt: 'doux : Il parle ___.',
      options: ['douxment', 'doucement', 'doument'],
      answer: 'doucement',
      rule: 'Nimm die weibliche Form und hänge -ment an. Endet das Adjektiv auf einen Vokal, reicht die männliche Form.',
    },
    {
      title: '-amment und -emment',
      examples: [
        { fr: 'constant, const*amment*', de: 'ständig' },
        { fr: 'évident, évid*emment*', de: 'natürlich' },
      ],
      prompt: 'fréquent : Il pleut ___.',
      options: ['fréquentement', 'fréquemment', 'fréquamment'],
      answer: 'fréquemment',
      rule: '-ant wird zu -amment, -ent zu -emment. Beides spricht man «amment» aus.',
    },
  ],
  nominal: [
    {
      title: 'Aus dem Verb wird ein Nomen',
      examples: [
        { fr: 'Les prix *augmentent*.', de: 'Die Preise steigen.' },
        { fr: 'L’*augmentation* des prix', de: 'der Anstieg der Preise' },
      ],
      prompt: 'On ferme l’école. La ___ de l’école est prévue en juin.',
      options: ['fermation', 'fermeture', 'fermage'],
      answer: 'fermeture',
      rule: 'So verdichtest du zwei Sätze zu einem. Lerne zu jedem wichtigen Verb gleich das Nomen.',
    },
    {
      title: 'Die häufigsten Endungen',
      examples: [
        { fr: 'réduire, la réduc*tion*', de: 'verringern, die Verringerung' },
        { fr: 'changer, le change*ment*', de: 'ändern, die Änderung' },
      ],
      prompt: 'recycler : le ___',
      options: ['recyclement', 'recyclage', 'recyclation'],
      answer: 'recyclage',
      rule: '-tion ist weiblich, -ment und -age sind männlich. Manche Nomen haben keine Endung: le refus, le choix, la baisse.',
    },
    {
      title: 'Den letzten Gedanken aufnehmen',
      examples: [
        { fr: 'Le maire *a refusé*. *Ce refus* a choqué.', de: 'Der Bürgermeister lehnte ab. Diese Ablehnung schockierte.' },
      ],
      prompt: 'Il a décidé de partir. Cette ___ m’étonne.',
      options: ['décidement', 'décision', 'décidation'],
      answer: 'décision',
      rule: 'Ce, cet oder cette + Nomen verknüpft zwei Sätze ganz ohne Konnektor. Das gibt Punkte beim Aufbau.',
    },
  ],
  reform: [
    {
      title: 'Satz oder Nomen',
      examples: [
        { fr: '*Bien qu’*il soit malade, il travaille.', de: 'Obwohl er krank ist, arbeitet er.' },
        { fr: '*Malgré* sa maladie, il travaille.', de: 'Trotz seiner Krankheit arbeitet er.' },
      ],
      prompt: 'Parce qu’il pleut. = ___ de la pluie.',
      options: ['À cause', 'Malgré', 'Grâce'],
      answer: 'À cause',
      rule: 'Viele Konnektoren gibt es doppelt: einmal vor einem Satz, einmal vor einem Nomen. Lerne sie als Paar.',
    },
    {
      title: 'Den Blickwinkel drehen',
      examples: [
        { fr: 'Le train est *plus* rapide que le bus.', de: 'Der Zug ist schneller als der Bus.' },
        { fr: 'Le bus est *moins* rapide que le train.', de: 'Der Bus ist weniger schnell als der Zug.' },
      ],
      prompt: 'On a construit un pont. Un pont ___ construit.',
      options: ['a', 'a été', 'est été'],
      answer: 'a été',
      rule: 'Vergleich umkehren, aktiv zu passiv, Grund zu Folge: So wiederholst du dich im Text nicht.',
    },
    {
      title: 'Umschreiben, wenn ein Wort fehlt',
      examples: [
        { fr: 'C’est *une sorte de* chaise.', de: 'Das ist eine Art Stuhl.' },
        { fr: 'C’est *ce qui sert à* ouvrir une bouteille.', de: 'Damit öffnet man eine Flasche.' },
      ],
      prompt: 'Un marteau, c’est un outil qui ___ à planter des clous.',
      options: ['sert', 'aide de', 'fait'],
      answer: 'sert',
      rule: 'Une sorte de, ce qui sert à, le contraire de, autrement dit: Mit diesen vier Wendungen kommst du in der mündlichen Prüfung immer weiter.',
    },
  ],
  lieu: [
    {
      title: 'En, au oder aux?',
      examples: [
        { fr: '*en* Suisse, *en* Italie', de: 'in der Schweiz, in Italien' },
        { fr: '*au* Canada, *aux* Pays-Bas', de: 'in Kanada, in den Niederlanden' },
      ],
      prompt: 'Elle travaille ___ Japon.',
      options: ['en', 'au', 'à'],
      answer: 'au',
      rule: 'Weiblich (endet oft auf -e) oder mit Vokal: en. Männlich: au. Mehrzahl: aux. Städte: à.',
    },
    {
      title: 'Zu wem? Chez!',
      examples: [
        { fr: 'Je vais *chez* le médecin.', de: 'Ich gehe zum Arzt.' },
        { fr: 'Je vais *à* l’hôpital.', de: 'Ich gehe ins Spital.' },
      ],
      prompt: 'On mange ___ mes parents.',
      options: ['à', 'chez', 'dans'],
      answer: 'chez',
      rule: 'Chez + Person, à + Ort. Darum: chez le boulanger, aber à la boulangerie.',
    },
    {
      title: 'Kleine Unterschiede zum Deutschen',
      examples: [
        { fr: '*dans* la rue', de: 'auf der Strasse' },
        { fr: '*sur* Internet', de: 'im Internet' },
      ],
      prompt: 'Je l’ai entendu ___ la radio.',
      options: ['dans', 'à', 'sur'],
      answer: 'à',
      rule: 'Merke dir ganze Ausdrücke: dans la rue, sur Internet, à la télé, à la radio, dans le journal.',
    },
  ],
  causatif: [
    {
      title: 'Faire: jemand anders tut es',
      examples: [
        { fr: 'Je répare ma voiture.', de: 'Ich repariere mein Auto.' },
        { fr: 'Je *fais réparer* ma voiture.', de: 'Ich lasse mein Auto reparieren.' },
      ],
      prompt: 'Elle ___ construire une maison.',
      options: ['met', 'fait', 'rend'],
      answer: 'fait',
      rule: '«Lassen» im Sinn von «veranlassen» heisst faire + Infinitiv. Die zwei Verben bleiben zusammen.',
    },
    {
      title: 'Laisser: ich erlaube es',
      examples: [
        { fr: 'Je *laisse* le chat dormir.', de: 'Ich lasse die Katze schlafen.' },
        { fr: '*Laisse-moi* essayer !', de: 'Lass es mich versuchen!' },
      ],
      prompt: 'Mes parents me ___ sortir.',
      options: ['mettent', 'laissent', 'rendent'],
      answer: 'laissent',
      rule: '«Lassen» im Sinn von «erlauben» heisst laisser + Infinitiv.',
    },
    {
      title: 'Rendre + Adjektiv',
      examples: [
        { fr: 'Cette musique me *rend* heureuse.', de: 'Diese Musik macht mich glücklich.' },
        { fr: 'Cette musique me *fait* danser.', de: 'Diese Musik bringt mich zum Tanzen.' },
      ],
      prompt: 'Le bruit me ___ fou.',
      options: ['fait', 'rend', 'met'],
      answer: 'rend',
      rule: '«Machen» vor einem Adjektiv heisst rendre, vor einem Verb faire.',
    },
  ],
  registre: [
    {
      title: 'Drei Stufen',
      examples: [
        { fr: '*T’as* pas un *truc* ?', de: 'Hast du nicht so ein Ding? (locker)' },
        { fr: '*Auriez-vous* un stylo ?', de: 'Hätten Sie einen Stift? (formell)' },
      ],
      prompt: 'Dans une lettre, j’écris : ___',
      options: ['C’est nul.', 'Je suis déçue.', 'Ça craint.'],
      answer: 'Je suis déçue.',
      rule: 'Unter Freunden ist lockere Sprache richtig. In Brief, Artikel und Prüfungsgespräch gilt die gepflegte.',
    },
    {
      title: 'Höflich mit dem Conditionnel',
      examples: [
        { fr: 'Je *veux* un rendez-vous.', de: 'Ich will einen Termin.' },
        { fr: 'Je *souhaiterais* un rendez-vous.', de: 'Ich hätte gern einen Termin.' },
      ],
      prompt: 'La forme la plus polie : ___-vous m’aider ?',
      options: ['Pouvez', 'Pourriez', 'Pouviez'],
      answer: 'Pourriez',
      rule: 'Je voudrais, je souhaiterais, pourriez-vous, il faudrait: Das conditionnel nimmt der Bitte die Härte.',
    },
    {
      title: 'Drei schnelle Ersetzungen',
      examples: [
        { fr: '*Ça* pose problème.', de: 'Das ist ein Problem.' },
        { fr: '*Cela* pose problème.', de: 'Dies stellt ein Problem dar.' },
      ],
      prompt: 'Du coup, on part. = ___, nous partons.',
      options: ['Genre', 'Par conséquent', 'Bref'],
      answer: 'Par conséquent',
      rule: 'Ça wird zu cela, du coup zu par conséquent, plein de zu de nombreux. Und das «ne» der Verneinung bleibt immer stehen.',
    },
  ],
  pluriel: [
    {
      title: '-al, -eau, -eu',
      examples: [
        { fr: 'un journ*al*, des journ*aux*', de: 'eine Zeitung, Zeitungen' },
        { fr: 'un bur*eau*, des bur*eaux*', de: 'ein Büro, Büros' },
      ],
      prompt: 'des ___ (animal)',
      options: ['animals', 'animaux', 'animales'],
      answer: 'animaux',
      rule: '-al wird zu -aux, -eau und -eu bekommen ein x. Ausnahmen: des festivals, des pneus.',
    },
    {
      title: 'Weiblich: der Schluss ändert sich',
      examples: [
        { fr: 'acti*f*, acti*ve*', de: 'aktiv' },
        { fr: 'heureu*x*, heureu*se*', de: 'glücklich' },
      ],
      prompt: 'une personne ___ (sportif)',
      options: ['sportife', 'sportive', 'sportiffe'],
      answer: 'sportive',
      rule: '-if wird zu -ive, -eux zu -euse, -er zu -ère, -teur oft zu -trice.',
    },
    {
      title: 'Schön vor Vokal',
      examples: [
        { fr: 'un *nouveau* vélo', de: 'ein neues Velo' },
        { fr: 'un *nouvel* ami', de: 'ein neuer Freund' },
      ],
      prompt: 'un ___ arbre',
      options: ['beau', 'bel', 'belle'],
      answer: 'bel',
      rule: 'Vor Vokal oder stummem h: nouvel, bel, vieil. So stossen keine zwei Vokale zusammen.',
    },
  ],
  ...examTheory,
}
