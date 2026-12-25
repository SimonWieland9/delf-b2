import type { TheoryStep } from '../lib/types'

/** Theorie zu den Themen aus `grammar-exam.ts`, Aufbau wie in `theory.ts`. */
export const examTheory: Record<string, TheoryStep[]> = {
  article: [
    {
      title: 'Allgemein gemeint: le, la, les',
      examples: [
        { fr: 'J’aime *le* chocolat.', de: 'Ich mag Schokolade.' },
        { fr: '*La* musique adoucit les mœurs.', de: 'Musik macht die Menschen sanfter.' },
      ],
      prompt: 'Je déteste ___ bruit.',
      options: ['du', 'le', 'de'],
      answer: 'le',
      rule: 'Redest du über die Sache an sich, steht im Französischen der bestimmte Artikel, auch wo das Deutsche keinen hat.',
    },
    {
      title: 'Eine gewisse Menge: du, de la, des',
      examples: [
        { fr: 'Je mange *du* chocolat.', de: 'Ich esse Schokolade.' },
        { fr: 'Elle a *de la* chance.', de: 'Sie hat Glück.' },
      ],
      prompt: 'On entend ___ musique au loin.',
      options: ['la', 'de la', 'de'],
      answer: 'de la',
      rule: 'Kannst du im Deutschen «etwas» oder «ein paar» dazudenken, brauchst du du, de la, de l’ oder des.',
    },
    {
      title: 'Wenn nur «de» übrig bleibt',
      examples: [
        { fr: 'Il n’a pas *de* voiture.', de: 'Er hat kein Auto.' },
        { fr: 'un verre *d’*eau', de: 'ein Glas Wasser' },
      ],
      prompt: 'Elle a trop ___ travail.',
      options: ['du', 'le', 'de'],
      answer: 'de',
      rule: 'Nach Verneinung und Mengenwörtern steht «de» ohne Artikel. Nur bei «être» bleibt er: ce n’est pas du café.',
    },
  ],
  adjplace: [
    {
      title: 'Davor oder danach?',
      examples: [
        { fr: 'une *petite* table *ronde*', de: 'ein kleiner runder Tisch' },
        { fr: 'un *bon* film *italien*', de: 'ein guter italienischer Film' },
      ],
      prompt: 'C’est ___.',
      options: ['une bleue porte', 'une porte bleue', 'une porte bleu'],
      answer: 'une porte bleue',
      rule: 'Kurz und häufig (petit, grand, beau, bon, jeune, vieux): davor. Farbe, Form, Herkunft und lange Adjektive: danach.',
    },
    {
      title: 'Gleiches Wort, anderer Sinn',
      examples: [
        { fr: 'mon *ancien* bureau', de: 'mein früheres Büro' },
        { fr: 'un bureau *ancien*', de: 'ein altes Büro' },
      ],
      prompt: 'Il est très connu, c’est un ___.',
      options: ['homme grand', 'grand homme', 'grande homme'],
      answer: 'grand homme',
      rule: 'Vor dem Nomen ist der Sinn eher übertragen: un grand homme, bedeutend. Danach wörtlich: un homme grand, gross gewachsen.',
    },
    {
      title: 'Farben, die sich nie ändern',
      examples: [
        { fr: 'des chaussures *vertes*', de: 'grüne Schuhe' },
        { fr: 'des chaussures *orange*', de: 'orange Schuhe' },
      ],
      prompt: 'des volets ___',
      options: ['marrons', 'marron', 'marronnes'],
      answer: 'marron',
      rule: 'Kommt die Farbe von einer Frucht oder Sache (marron, orange), bleibt sie gleich. Ausnahme: rose gleicht sich an.',
    },
  ],
  accverbe: [
    {
      title: 'Tout le monde und la plupart',
      examples: [
        { fr: 'Tout le monde *est* là.', de: 'Alle sind da.' },
        { fr: 'La plupart des gens *sont* là.', de: 'Die meisten sind da.' },
      ],
      prompt: 'Tout le monde ___ venir.',
      options: ['veulent', 'veut', 'voulons'],
      answer: 'veut',
      rule: '«Tout le monde» heisst «alle», ist aber Einzahl. «La plupart des» ist Mehrzahl.',
    },
    {
      title: 'Das Subjekt suchen',
      examples: [
        { fr: '*Le bruit* des voitures *est* fort.', de: 'Der Lärm der Autos ist laut.' },
        { fr: 'Les livres *que lit Marie* *sont* longs.', de: 'Die Bücher, die Marie liest, sind lang.' },
      ],
      prompt: 'L’avis des spécialistes ___ partagé.',
      options: ['sont', 'est', 'êtes'],
      answer: 'est',
      rule: 'Frag: Wer oder was ist so? Das Nomen direkt vor dem Verb ist oft eine Falle.',
    },
    {
      title: 'Toi, moi und qui',
      examples: [
        { fr: 'Toi et moi, nous *sommes* d’accord.', de: 'Du und ich sind uns einig.' },
        { fr: 'C’est moi qui *ai* raison.', de: 'Ich habe recht.' },
      ],
      prompt: 'C’est nous qui ___ gagné.',
      options: ['ont', 'avons', 'a'],
      answer: 'avons',
      rule: 'Nach «qui» steht das Verb in der Person davor: moi qui ai, nous qui avons, vous qui avez.',
    },
  ],
  adjverb: [
    {
      title: 'Beschreibt oder tut?',
      examples: [
        { fr: 'une histoire *passionnante*', de: 'eine spannende Geschichte' },
        { fr: 'une histoire *passionnant* les enfants', de: 'eine Geschichte, die Kinder begeistert' },
      ],
      prompt: 'des films ___ (intéresser)',
      options: ['intéressant', 'intéressants', 'intéressante'],
      answer: 'intéressants',
      rule: 'Steht dahinter ein Objekt, ist es ein Verb und bleibt gleich. Sonst ist es ein Adjektiv und gleicht sich an.',
    },
    {
      title: 'Zwei Schreibweisen',
      examples: [
        { fr: 'un travail *fatigant*', de: 'eine ermüdende Arbeit' },
        { fr: 'un travail *fatiguant* toute l’équipe', de: 'eine Arbeit, die das ganze Team ermüdet' },
      ],
      prompt: 'une preuve ___',
      options: ['convainquante', 'convaincante', 'convainquant'],
      answer: 'convaincante',
      rule: 'Das Verb behält gu und qu: fatiguant, convainquant. Das Adjektiv hat g und c: fatigant, convaincant.',
    },
    {
      title: '-ant oder -ent',
      examples: [
        { fr: 'le jour *précédent*', de: 'der Tag davor' },
        { fr: 'le jour *précédant* la fête', de: 'der Tag vor dem Fest' },
      ],
      prompt: 'deux avis ___',
      options: ['différants', 'différents', 'différant'],
      answer: 'différents',
      rule: 'Einige Adjektive enden auf -ent: différent, précédent, excellent, négligent. Das Partizip endet immer auf -ant.',
    },
  ],
  infpasse: [
    {
      title: 'Nach Präpositionen: Infinitiv',
      examples: [
        { fr: 'Il part *sans dire* un mot.', de: 'Er geht, ohne ein Wort zu sagen.' },
        { fr: 'Elle économise *pour voyager*.', de: 'Sie spart, um zu reisen.' },
      ],
      prompt: 'Réfléchis avant de ___.',
      options: ['parlant', 'parler', 'parles'],
      answer: 'parler',
      rule: 'Nach sans, pour, avant de, au lieu de steht der Infinitiv. Nur «en» hat die Form auf -ant.',
    },
    {
      title: 'Après: zuerst geschehen',
      examples: [
        { fr: 'Après *avoir mangé*, il sort.', de: 'Nachdem er gegessen hat, geht er hinaus.' },
        { fr: 'Après *être arrivée*, elle appelle.', de: 'Nachdem sie angekommen ist, ruft sie an.' },
      ],
      prompt: 'Après ___ ses clés, elle est partie.',
      options: ['trouver', 'avoir trouvé', 'trouvant'],
      answer: 'avoir trouvé',
      rule: 'Nach «après» steht avoir oder être + Partizip. «Après manger» ist umgangssprachlich.',
    },
    {
      title: 'Danken und bedauern',
      examples: [
        { fr: 'Merci *d’être venu*.', de: 'Danke, dass du gekommen bist.' },
        { fr: 'Je regrette *d’avoir crié*.', de: 'Ich bedaure, dass ich geschrien habe.' },
      ],
      prompt: 'Excusez-moi de vous ___ hier.',
      options: ['déranger', 'avoir dérangé', 'être dérangé'],
      answer: 'avoir dérangé',
      rule: 'Ist es schon vorbei, steht nach merci de, regretter de, s’excuser de der infinitif passé. Nützlich in jedem Brief.',
    },
  ],
  imperson: [
    {
      title: 'De + Infinitiv oder que?',
      examples: [
        { fr: 'Il est utile *de lire*.', de: 'Es ist nützlich zu lesen.' },
        { fr: 'Il est utile *que tu lises*.', de: 'Es ist nützlich, dass du liest.' },
      ],
      prompt: 'Il est important ___ un avis.',
      options: ['donner', 'de donner', 'que donner'],
      answer: 'de donner',
      rule: 'Allgemein: de + Infinitiv. Geht es um eine bestimmte Person: que + Subjonctif.',
    },
    {
      title: 'Il s’agit de',
      examples: [
        { fr: '*Il s’agit d’*un village.', de: 'Es geht um ein Dorf.' },
        { fr: 'Dans ce film, *il s’agit d’*une amitié.', de: 'In diesem Film geht es um eine Freundschaft.' },
      ],
      prompt: 'Dans cet article, ___ de l’école.',
      options: ['il s’agit', 'l’article s’agit', 's’agit'],
      answer: 'il s’agit',
      rule: 'Subjekt ist immer «il». Willst du mit dem Text beginnen, sag: L’article parle de … oder traite de …',
    },
    {
      title: 'Sicher oder nicht?',
      examples: [
        { fr: 'Il est clair qu’il *a* raison.', de: 'Es ist klar, dass er recht hat.' },
        { fr: 'Il se peut qu’il *ait* raison.', de: 'Es kann sein, dass er recht hat.' },
      ],
      prompt: 'Il est possible qu’elle ___ malade.',
      options: ['est', 'soit', 'sera'],
      answer: 'soit',
      rule: 'Klar, sicher, wahrscheinlich: Indikativ. Möglich, wichtig, schade, selten: Subjonctif.',
    },
  ],
  simult: [
    {
      title: 'Während: vor Nomen, vor Satz',
      examples: [
        { fr: '*pendant* le repas', de: 'während des Essens' },
        { fr: '*pendant que* nous mangeons', de: 'während wir essen' },
      ],
      prompt: '___ les vacances, il lit beaucoup.',
      options: ['Pendant que', 'Pendant', 'Tandis'],
      answer: 'Pendant',
      rule: 'Vor einem Nomen pendant, vor einem ganzen Satz pendant que. Gleich bei depuis und depuis que.',
    },
    {
      title: 'Noch nicht geschehen: Subjonctif',
      examples: [
        { fr: '*avant qu’*il *parte*', de: 'bevor er geht' },
        { fr: '*après qu’*il *est parti*', de: 'nachdem er gegangen ist' },
      ],
      prompt: 'J’attends jusqu’à ce qu’elle ___.',
      options: ['vient', 'vienne', 'viendra'],
      answer: 'vienne',
      rule: 'Avant que, jusqu’à ce que, en attendant que: Es ist noch offen, also Subjonctif. Après que: Es ist geschehen, also Indikativ.',
    },
    {
      title: 'Sobald etwas fertig ist',
      examples: [
        { fr: '*Dès que* j’*aurai fini*, je viendrai.', de: 'Sobald ich fertig bin, komme ich.' },
        { fr: '*Une fois* rentrée, elle a dormi.', de: 'Zu Hause angekommen, schlief sie.' },
      ],
      prompt: 'Quand tu ___ mangé, on partira.',
      options: ['as', 'auras', 'aurais'],
      answer: 'auras',
      rule: 'Geht es um die Zukunft, steht nach quand, dès que, une fois que das Futur oder das futur antérieur.',
    },
  ],
  periph: [
    {
      title: 'Eben, jetzt, gleich',
      examples: [
        { fr: 'Il *vient de* sortir.', de: 'Er ist eben hinausgegangen.' },
        { fr: 'Il *est en train de* sortir.', de: 'Er geht gerade hinaus.' },
      ],
      prompt: 'Attends, je ___ finir, encore une minute.',
      options: ['viens de', 'vais', 'suis en train'],
      answer: 'vais',
      rule: 'Venir de blickt kurz zurück, être en train de zeigt das Jetzt, aller blickt voraus.',
    },
    {
      title: 'Dasselbe in der Vergangenheit',
      examples: [
        { fr: 'Il *venait de* sortir.', de: 'Er war eben hinausgegangen.' },
        { fr: 'Il *allait* sortir.', de: 'Er wollte gerade hinausgehen.' },
      ],
      prompt: 'Je ___ m’endormir quand le chien a aboyé.',
      options: ['vais', 'allais', 'suis allé'],
      answer: 'allais',
      rule: 'Im Rückblick stehen diese Verben im imparfait, nie im passé composé.',
    },
    {
      title: 'Beinahe und am Ende doch',
      examples: [
        { fr: 'J’*ai failli* tomber.', de: 'Ich wäre beinahe gestürzt.' },
        { fr: 'J’*ai fini par* comprendre.', de: 'Am Ende habe ich es doch verstanden.' },
      ],
      prompt: 'Il a ___ oublier son passeport, mais je le lui ai rappelé.',
      options: ['fini par', 'failli', 'venu de'],
      answer: 'failli',
      rule: 'Faillir: Es ist nicht passiert. Finir par: Es ist passiert, aber es hat gedauert.',
    },
  ],
  psimple: [
    {
      title: 'Drei Endungen erkennen',
      examples: [
        { fr: 'il parl*a*, ils parl*èrent*', de: 'er sprach, sie sprachen' },
        { fr: 'il pr*it*, ils voul*urent*', de: 'er nahm, sie wollten' },
      ],
      prompt: '« Ils ___ longtemps. » (marcher, passé simple)',
      options: ['marchèrent', 'marchaient', 'marcheront'],
      answer: 'marchèrent',
      rule: '-a und -èrent, -it und -irent, -ut und -urent: Siehst du diese Endungen in einer Erzählung, ist es das passé simple.',
    },
    {
      title: 'Die kurzen Formen',
      examples: [
        { fr: 'Il *fut* roi.', de: 'Er war König.' },
        { fr: 'Il *eut* peur.', de: 'Er bekam Angst.' },
      ],
      prompt: '« Elle fit demi-tour. » « Fit » vient de ___.',
      options: ['finir', 'faire', 'fuir'],
      answer: 'faire',
      rule: 'Fut (être), eut (avoir), fit (faire), vint (venir), vit (voir), mit (mettre): Diese sechs lohnen sich auswendig.',
    },
    {
      title: 'Handlung und Hintergrund',
      examples: [
        { fr: 'Il *pleuvait* quand elle *arriva*.', de: 'Es regnete, als sie ankam.' },
      ],
      prompt: 'Dans « il dormait quand le téléphone sonna », l’action soudaine est « ___ ».',
      options: ['dormait', 'sonna', 'quand'],
      answer: 'sonna',
      rule: 'Das passé simple übernimmt die Rolle des passé composé: Es treibt die Geschichte voran. Das imparfait bleibt Hintergrund.',
    },
  ],
  question: [
    {
      title: 'Drei Arten zu fragen',
      examples: [
        { fr: '*Est-ce que* tu viens ?', de: 'Kommst du?' },
        { fr: '*Viens-tu* ?', de: 'Kommst du? (gepflegt)' },
      ],
      prompt: 'Dans une lettre : ___ nous recevoir ?',
      options: ['Vous pourriez', 'Pourriez-vous', 'Est-ce vous pourriez'],
      answer: 'Pourriez-vous',
      rule: 'Im Gespräch ist alles möglich. In Brief und Aufsatz wirkt die Inversion am besten.',
    },
    {
      title: 'Mit Nomen: zweimal nennen',
      examples: [
        { fr: '*Le maire* a-t-*il* raison ?', de: 'Hat der Bürgermeister recht?' },
        { fr: '*Les prix* vont-*ils* baisser ?', de: 'Werden die Preise sinken?' },
      ],
      prompt: 'Cette loi est-___ juste ?',
      options: ['il', 'elle', 'ce'],
      answer: 'elle',
      rule: 'Das Nomen steht zuerst, das passende Pronomen folgt nach dem Verb. So baust du jede Leitfrage.',
    },
    {
      title: 'Indirekt fragen',
      examples: [
        { fr: 'Que fait-il ? Je sais *ce qu’il fait*.', de: 'Ich weiss, was er tut.' },
        { fr: 'Vient-il ? Je ne sais pas *s’il vient*.', de: 'Ich weiss nicht, ob er kommt.' },
      ],
      prompt: 'On ignore ___ il est parti.',
      options: ['pourquoi', 'pourquoi est-ce qu’', 'pourquoi est'],
      answer: 'pourquoi',
      rule: 'Kein «est-ce que», keine Inversion, kein Fragezeichen: Fragewort, Subjekt, Verb.',
    },
  ],
  concess: [
    {
      title: 'Bedingung: Satz, Infinitiv oder Nomen',
      examples: [
        { fr: '*à condition que* tu *viennes*', de: 'unter der Bedingung, dass du kommst' },
        { fr: '*à condition de* venir', de: 'unter der Bedingung, zu kommen' },
      ],
      prompt: '___ problème, appelez-moi.',
      options: ['En cas de', 'Au cas où', 'Si'],
      answer: 'En cas de',
      rule: 'Vor einem Nomen en cas de, vor einem Satz si oder au cas où + conditionnel.',
    },
    {
      title: 'Wie auch immer',
      examples: [
        { fr: '*quel que soit* le temps', de: 'wie das Wetter auch ist' },
        { fr: '*quoi que* tu dises', de: 'was du auch sagst' },
      ],
      prompt: '___ que soit la réponse, écris-moi.',
      options: ['Quelle', 'Quelque', 'Quoi'],
      answer: 'Quelle',
      rule: 'Vor soit steht quel in zwei Wörtern und angeglichen. Danach immer der Subjonctif.',
    },
    {
      title: 'Même si gegen bien que',
      examples: [
        { fr: '*même s’*il *est* tard', de: 'auch wenn es spät ist' },
        { fr: '*bien qu’*il *soit* tard', de: 'obwohl es spät ist' },
      ],
      prompt: 'Même si c’___ cher, c’est utile.',
      options: ['soit', 'est', 'serait'],
      answer: 'est',
      rule: 'Gleiche Idee, anderer Modus: même si mit Indikativ, bien que und quoique mit Subjonctif.',
    },
  ],
  nuance: [
    {
      title: 'Aussi oder autant?',
      examples: [
        { fr: 'Il est *aussi* rapide que toi.', de: 'Er ist so schnell wie du.' },
        { fr: 'Il court *autant* que toi.', de: 'Er läuft so viel wie du.' },
      ],
      prompt: 'Elle a ___ de patience que lui.',
      options: ['aussi', 'autant', 'si'],
      answer: 'autant',
      rule: 'Aussi vor Adjektiv und Adverb, autant bei Verb und «de» + Nomen.',
    },
    {
      title: 'Umso mehr, als',
      examples: [
        { fr: 'C’est *d’autant plus* utile *que* c’est gratuit.', de: 'Das ist umso nützlicher, als es gratis ist.' },
      ],
      prompt: 'Je suis ___ content que je n’y croyais plus.',
      options: ['d’autant plus', 'autant plus', 'tant plus'],
      answer: 'd’autant plus',
      rule: 'Mit d’autant plus … que verbindest du Wertung und Grund in einem Satz. Das zeigt B2.',
    },
    {
      title: 'Nicht übertreiben',
      examples: [
        { fr: 'C’est *plutôt* rare.', de: 'Das ist eher selten.' },
        { fr: '*La plupart du temps*, ça marche.', de: 'Meistens klappt es.' },
      ],
      prompt: 'Presque tous = ___',
      options: ['tous sans exception', 'la grande majorité', 'quelques-uns'],
      answer: 'la grande majorité',
      rule: 'Plutôt, relativement, dans la plupart des cas, en partie: So bleibt deine Aussage haltbar, wenn die Jury nachfragt.',
    },
  ],
  reprise: [
    {
      title: 'Einen Satz in ein Wort packen',
      examples: [
        { fr: 'Les prix baissent. *Cette baisse* étonne.', de: 'Die Preise sinken. Dieser Rückgang erstaunt.' },
        { fr: 'On ferme l’usine. *Cette décision* choque.', de: 'Man schliesst die Fabrik. Dieser Entscheid schockiert.' },
      ],
      prompt: 'Il a menti. Ce ___ a tout changé.',
      options: ['mentir', 'mensonge', 'menteur'],
      answer: 'mensonge',
      rule: 'Ce, cet, cette + Nomen knüpft an den vorigen Satz an. Immer brauchbar: cette situation, ce phénomène, cette idée.',
    },
    {
      title: 'Ce qui, ce que für alles davor',
      examples: [
        { fr: 'Il est venu, *ce qui* m’a fait plaisir.', de: 'Er ist gekommen, was mich gefreut hat.' },
        { fr: 'Il est venu, *ce que* j’ai apprécié.', de: 'Er ist gekommen, was ich geschätzt habe.' },
      ],
      prompt: 'Elle a crié, ___ est rare.',
      options: ['qui', 'ce qui', 'que'],
      answer: 'ce qui',
      rule: 'Mit Komma und ce qui (Subjekt) oder ce que (Objekt) kommentierst du den ganzen Satz.',
    },
    {
      title: 'Beim Lesen: Wer ist gemeint?',
      examples: [
        { fr: 'Léa a vu Anne. *Celle-ci* souriait.', de: 'Lea sah Anne. Diese lächelte.' },
      ],
      prompt: '« Luc attend son père. Ce dernier est en retard. » C’est ___ qui est en retard.',
      options: ['Luc', 'le père', 'la mère'],
      answer: 'le père',
      rule: 'Celui-ci und ce dernier meinen das zuletzt Genannte. Prüfungsfragen spielen gern damit.',
    },
  ],
  derivation: [
    {
      title: 'Vorne: das Gegenteil',
      examples: [
        { fr: '*im*patient, *ir*réel', de: 'ungeduldig, unwirklich' },
        { fr: '*dé*faire, *dés*habiller', de: 'rückgängig machen, ausziehen' },
      ],
      prompt: 'le contraire de « égal » : ___',
      options: ['dégal', 'inégal', 'malégal'],
      answer: 'inégal',
      rule: 'In-, im-, il-, ir- stehen vor Adjektiven, dé- und dés- vor Verben.',
    },
    {
      title: 'Hinten: was für ein Wort?',
      examples: [
        { fr: 'lav*able*', de: 'waschbar' },
        { fr: 'un lav*eur*, le lav*age*', de: 'ein Wäscher, das Waschen' },
      ],
      prompt: 'quelque chose que l’on peut boire : ___',
      options: ['buveur', 'buvable', 'buvage'],
      answer: 'buvable',
      rule: 'Die Nachsilbe verrät, ob es eine Person, eine Handlung oder eine Eigenschaft ist.',
    },
    {
      title: 'In der Prüfung zerlegen',
      examples: [
        { fr: '*in*-contourn-*able*', de: 'unumgänglich' },
        { fr: '*re*-boise-*ment*', de: 'Wiederaufforstung' },
      ],
      prompt: '« Préretraite » : la période ___ la retraite',
      options: ['avant', 'après', 'sans'],
      answer: 'avant',
      rule: 'Suche den Kern, den du kennst. Vorsilbe und Nachsilbe geben den Rest.',
    },
  ],
  ponct: [
    {
      title: 'Weniger Kommas als im Deutschen',
      examples: [
        { fr: 'Je crois *que* tu as raison.', de: 'Ich glaube, dass du recht hast.' },
        { fr: 'Il essaie *de* dormir.', de: 'Er versucht, zu schlafen.' },
      ],
      prompt: '___ est juste.',
      options: ['Il dit, qu’il vient.', 'Il dit qu’il vient.', 'Il dit qu’il, vient.'],
      answer: 'Il dit qu’il vient.',
      rule: 'Vor que, qu’ und de + Infinitiv steht kein Komma. Das ist der häufigste Fehler von Deutschsprachigen.',
    },
    {
      title: 'Was vorne steht, bekommt ein Komma',
      examples: [
        { fr: '*Demain,* je pars.', de: 'Morgen fahre ich weg.' },
        { fr: '*Quand il pleut,* je lis.', de: 'Wenn es regnet, lese ich.' },
      ],
      prompt: '___ nous avons gagné.',
      options: ['Hier soir', 'Hier, soir', 'Hier soir,'],
      answer: 'Hier soir,',
      rule: 'Zeit, Ort, Konnektor oder Nebensatz am Anfang: Komma. Steht derselbe Teil hinten, fällt es meist weg.',
    },
    {
      title: 'Doppelpunkt und Guillemets',
      examples: [
        { fr: 'Une idée simple *:* partager.', de: 'Eine einfache Idee: teilen.' },
        { fr: 'Il dit *: «* Entrez *! »*', de: 'Er sagt: «Treten Sie ein!»' },
      ],
      prompt: 'Avant une citation, on met ___.',
      options: ['un point', 'deux-points', 'un tiret'],
      answer: 'deux-points',
      rule: 'Der Doppelpunkt kündigt an: Erklärung, Liste oder Zitat. Sätze in Guillemets beginnen gross.',
    },
  ],
  majus: [
    {
      title: 'Menschen gross, Eigenschaften klein',
      examples: [
        { fr: 'un *Suisse*', de: 'ein Schweizer' },
        { fr: 'un train *suisse*, parler *allemand*', de: 'ein Schweizer Zug, Deutsch sprechen' },
      ],
      prompt: 'C’est une ___ qui habite à Berne.',
      options: ['belge', 'Belge', 'BELGE'],
      answer: 'Belge',
      rule: 'Nur der Mensch als Nomen und das Land sind gross. Adjektive, Sprachen, Tage und Monate sind klein.',
    },
    {
      title: 'Kleine Striche',
      examples: [
        { fr: '*Viendrez-vous* ?', de: 'Kommen Sie?' },
        { fr: '*Dites-le-moi*.', de: 'Sagen Sie es mir.' },
      ],
      prompt: 'A___il compris ?',
      options: ['-t-', 't-', '-t’'],
      answer: '-t-',
      rule: 'Verb und nachgestelltes Pronomen hängen zusammen: a-t-il, dis-moi, vas-y, allez-vous-en.',
    },
    {
      title: 'Vingt und cent',
      examples: [
        { fr: 'deux *cents* pages', de: 'zweihundert Seiten' },
        { fr: 'deux *cent* dix pages', de: 'zweihundertzehn Seiten' },
      ],
      prompt: 'quatre ___ euros (400)',
      options: ['cent', 'cents', 'centes'],
      answer: 'cents',
      rule: 'Mehrere Hunderter und nichts danach: mit s. Folgt eine Zahl: ohne s. Mille bleibt immer gleich.',
    },
  ],
}
