import type { Lesson } from '../lib/types'

export const lessons: Lesson[] = [
  {
    id: 'le-1',
    title: 'Die Prüfung im Überblick',
    skill: 'exam',
    minutes: 6,
    intro: 'Vier Teile, je 25 Punkte. Wenn du weisst, wofür es Punkte gibt, übst du gezielter und bleibst am Prüfungstag ruhiger.',
    sections: [
      {
        title: 'So wird gezählt',
        points: [
          'Insgesamt gibt es 100 Punkte: je 25 für Hören, Lesen, Schreiben und Sprechen.',
          'Bestanden hast du ab 50 Punkten. In jedem Teil brauchst du aber mindestens 5 von 25.',
          'Dein eigenes Ziel legst du unter «Stand» fest. Für 75 Punkte wären es im Schnitt knapp 19 pro Teil. Ein schwächerer Teil lässt sich mit einem starken ausgleichen.',
        ],
      },
      {
        title: 'Was dich in den vier Teilen erwartet',
        points: [
          'Hören, etwa 30 Minuten: drei Übungen mit Multiple Choice (9, 9 und 7 Punkte). Übung 1 und 2 hörst du zweimal, die drei kurzen Dokumente der Übung 3 nur einmal.',
          'Lesen, 60 Minuten: drei Übungen (9, 9 und 7 Punkte). Du kreuzt Antworten an und ordnest Meinungen vier Personen zu.',
          'Schreiben, 60 Minuten: ein argumentierender Text mit mindestens 250 Wörtern, zum Beispiel ein formeller Brief, ein Artikel oder ein Beitrag.',
          'Sprechen: 30 Minuten Vorbereitung, dann 5 bis 7 Minuten Vortrag und 10 bis 13 Minuten Debatte. Von zwei Themen wählst du eines.',
        ],
      },
      {
        title: 'Die Woche davor',
        points: [
          'Lerne nichts ganz Neues mehr. Wiederhole deine Wendungen, deinen Briefrahmen und deine häufigsten Fehler.',
          'Höre jeden Tag etwas Französisches, damit dein Ohr wach bleibt. Zehn Minuten genügen.',
          'Prüfe in deiner Einladung, was du mitbringen musst. Lege es am Vorabend bereit.',
        ],
      },
      {
        title: 'Der Prüfungstag',
        points: [
          'Plane für den Weg genug Reserve ein. Hetze kostet Konzentration.',
          'Wärme dich unterwegs auf: Beschreibe leise auf Französisch, was du siehst. «Le train est plein, mais personne ne se plaint.»',
          'Lies jede Anweisung ganz, auch wenn du das Format kennst.',
          'Ein Teil lief schlecht? Hake ihn ab. Der nächste beginnt wieder bei null, und du kannst dort Punkte aufholen.',
        ],
      },
    ],
  },
  {
    id: 'le-2',
    title: 'Hören: die langen Dokumente',
    skill: 'listening',
    minutes: 6,
    intro: 'Du hörst jedes lange Dokument zweimal. Gib jedem Durchgang eine eigene Aufgabe, dann musst du nicht alles auf einmal verstehen.',
    sections: [
      {
        title: 'Vor dem Hören: Fragen lesen',
        points: [
          'Lies zuerst die Fragen, dann die Antworten. Die Fragen verraten dir Thema und Ablauf.',
          'Unterstreiche in jeder Frage das Wort, auf das es ankommt: «pourquoi», «au début», «selon la journaliste».',
          'Überlege dir andere Wörter für die Antworten. Steht da «trop cher», hörst du vielleicht «hors de prix» oder «tout le monde ne peut pas se le permettre».',
        ],
      },
      {
        title: 'Erster Durchgang: das Ganze verstehen',
        points: [
          'Kläre drei Dinge: Wer spricht? Worum geht es? Ist die Person dafür, dagegen oder unentschieden?',
          'Kreuze an, was sicher ist. Mach bei unsicheren Fragen einen Punkt neben zwei mögliche Antworten.',
          'Etwas verpasst? Geh sofort zur nächsten Frage. Du hörst das Dokument noch einmal.',
        ],
      },
      {
        title: 'Zweiter Durchgang: Lücken schliessen',
        points: [
          'Achte jetzt nur auf die offenen Fragen. Oft folgen die Fragen dem Ablauf des Dokuments.',
          'Horche auf nach «mais», «pourtant», «en réalité» und «ce qui compte, c’est …». Dort steht oft die eigentliche Aussage.',
          'Prüfe zum Schluss, ob überall ein Kreuz steht. Rate lieber, als eine Frage leer zu lassen.',
        ],
      },
      {
        title: 'Typische Fallen',
        points: [
          'Ein Wort aus dem Dokument steht in der falschen Antwort. Gleiches Wort heisst nicht gleiche Aussage.',
          'Jemand zitiert eine fremde Meinung: «On me dit souvent que c’est inutile. Eh bien, c’est faux !» Gefragt ist, was die Person selbst denkt.',
          'Einschränkungen verändern alles: «presque», «à peine», «ne … que», «pas forcément».',
        ],
      },
    ],
  },
  {
    id: 'le-3',
    title: 'Hören: die kurzen Dokumente',
    skill: 'listening',
    minutes: 5,
    intro: 'In Übung 3 hörst du drei kurze Dokumente, jedes nur einmal. Zusammen sind sie 7 Punkte wert. Hier zählt, was du vor dem Hören tust.',
    sections: [
      {
        title: 'Vorbereiten',
        points: [
          'Lies die Fragen zu einem Dokument, bevor es beginnt. Es gibt keine zweite Chance.',
          'Sag dir in drei Wörtern, worauf du wartest, zum Beispiel: «Grund, Datum, Meinung».',
          'Vergleiche die Antworten: Worin unterscheiden sie sich? Nur auf diesen Unterschied musst du achten.',
        ],
      },
      {
        title: 'Während des Hörens',
        points: [
          'Kreuze sofort an. Wenn du wartest, vergisst du den Anfang.',
          'Übersetze nicht im Kopf. Halte dich an die betonten Wörter und an den Tonfall.',
          'Ein unbekanntes Wort? Lass es ziehen. Der nächste Satz erklärt es oft: «Il est radin, il ne paie jamais son café.»',
        ],
      },
      {
        title: 'Danach',
        points: [
          'Entscheide dich, auch wenn du unsicher bist, und schau zum nächsten Dokument.',
          'Denke nicht über das letzte Dokument nach, während das nächste läuft. Sonst verlierst du zweimal.',
          'Ändere ein Kreuz nur, wenn du einen klaren Grund hast.',
        ],
      },
      {
        title: 'So übst du es',
        points: [
          'Höre kurze Radiobeiträge genau einmal. Sag danach in einem Satz, was die Hauptaussage war: «En gros, elle explique que …»',
          'Übe auch mit Stimmen aus der Westschweiz, aus Belgien, Québec oder dem Senegal. So überrascht dich kein Akzent.',
        ],
      },
    ],
  },
  {
    id: 'le-4',
    title: 'Lesen: Zeitplan und Fragetypen',
    skill: 'reading',
    minutes: 6,
    intro: 'Du hast 60 Minuten für drei Übungen. Die Zeit reicht, wenn du nicht jedes Wort verstehen willst.',
    sections: [
      {
        title: 'Ein Zeitplan, der funktioniert',
        points: [
          'Rechne je 20 Minuten für die beiden langen Texte und 15 Minuten für die Meinungen. So bleiben 5 Minuten zur Kontrolle.',
          'Schau bei jedem Wechsel auf die Uhr. Notiere offene Fragen und geh weiter.',
          'Beginne mit der Übung, die dir am besten liegt, wenn dich das beruhigt.',
        ],
      },
      {
        title: 'In drei Schritten durch den Text',
        points: [
          'Überfliege zuerst Titel, ersten und letzten Absatz. Beantworte für dich: Welches Thema, welche Haltung?',
          'Lies dann die Fragen und suche zu jeder die Stelle im Text. Markiere sie.',
          'Vergleiche die Stelle Wort für Wort mit den Antworten. Streiche, was falsch oder nicht erwähnt ist.',
        ],
      },
      {
        title: 'Die Fragetypen',
        points: [
          'Hauptaussage: Die richtige Antwort passt zum ganzen Text. Eine Antwort, die nur einen Absatz trifft, ist zu eng.',
          'Detail: Die Antwort steht im Text, aber mit anderen Wörtern. «Les ventes ont reculé» wird zu «On vend moins qu’avant».',
          'Haltung: Achte auf wertende Wörter. «Encore faut-il que …» zeigt einen Vorbehalt, «n’en déplaise aux sceptiques» klare Zustimmung.',
          'Schlussfolgerung: Die Antwort steht nicht direkt da, muss sich aber aus dem Text ergeben. Dein eigenes Wissen zählt nicht.',
        ],
      },
      {
        title: 'Unbekannte Wörter',
        points: [
          'Frag dich zuerst, ob du das Wort für die Frage überhaupt brauchst.',
          'Zerlege es: In «incontournable» stecken «in», «contourner» und «able». Man kommt also nicht darum herum.',
          'Lies den Satz davor und danach. Ein «c’est-à-dire» oder ein Beispiel hilft oft weiter.',
        ],
      },
    ],
  },
  {
    id: 'le-5',
    title: 'Lesen: Meinungen zuordnen',
    skill: 'reading',
    minutes: 5,
    intro: 'Vier Personen äussern sich zum selben Thema. Du entscheidest, wer welche Meinung vertritt. Alle verwenden ähnliche Wörter, also zählt die Haltung.',
    sections: [
      {
        title: 'Zuerst die Personen',
        points: [
          'Lies die vier Beiträge und schreibe zu jeder Person drei Stichwörter: dafür oder dagegen, Hauptgrund, Bedingung.',
          'Ein Beispiel: «Awa: für, spart Zeit, nur freiwillig». Mit so einer Notiz findest du vieles ohne zweites Lesen.',
          'Achte auf das Ende eines Beitrags. Dort steht oft die eigentliche Position.',
        ],
      },
      {
        title: 'Dann die Aussagen',
        points: [
          'Übersetze jede Aussage in einfache Wörter. «Cette personne émet des réserves» heisst: Sie ist nicht ganz überzeugt.',
          'Beginne mit den eindeutigen Aussagen. Die schwierigen werden leichter, wenn weniger übrig ist.',
          'Suche für jede Zuordnung einen Satz als Beweis. Ohne Beweis bleibt es eine Vermutung.',
          'Dieselbe Person kann zu mehreren Aussagen passen. Rechne nicht mit einer gleichmässigen Verteilung.',
        ],
      },
      {
        title: 'Fallen erkennen',
        points: [
          'Zwei Personen nennen dasselbe Thema, aber nur eine bewertet es so, wie es in der Aussage steht.',
          'Zugeständnis und Meinung verwechseln: «Certes, c’est pratique, mais je n’y crois pas.» Diese Person ist dagegen.',
          'Ironie: «Quelle merveilleuse idée de tout confier à une machine !» kann Kritik sein. Der Rest des Beitrags zeigt es dir.',
        ],
      },
    ],
  },
  {
    id: 'le-6',
    title: 'Der Aufsatz in 60 Minuten',
    skill: 'writing',
    minutes: 7,
    intro: 'Ein guter Text entsteht zuerst auf dem Notizblatt. Zehn Minuten Planung sparen dir später viel Zeit.',
    sections: [
      {
        title: 'Dein Zeitplan',
        points: [
          'Minute 0 bis 5: Aufgabe lesen. Unterstreiche Rolle, Adressat, Textsorte und alles, was du tun sollst («exposer», «proposer», «répondre»).',
          'Minute 5 bis 15: Ideen sammeln, zwei bis drei Argumente wählen, zu jedem ein Beispiel notieren.',
          'Minute 15 bis 50: schreiben, Absatz für Absatz.',
          'Minute 50 bis 60: Wörter zählen und gezielt korrigieren.',
        ],
      },
      {
        title: 'Die Leitfrage (problématique)',
        points: [
          'Die Einleitung führt vom Thema zu einer Frage. Der Rest des Textes beantwortet sie.',
          'Muster 1: «Faut-il pour autant interdire les voitures ?»',
          'Muster 2: «Simple effet de mode ou véritable progrès ?»',
          'Muster 3: «Comment concilier vie de famille et horaires de nuit ?»',
        ],
      },
      {
        title: 'Ein Plan für fast jedes Thema',
        points: [
          'Einleitung: Situation und Leitfrage, drei bis vier Sätze.',
          'Teil 1: Was für die andere Seite spricht. «Certes, cette mesure présente des avantages.»',
          'Teil 2: Deine Position mit zwei Argumenten und Beispielen. «Toutefois, elle oublie l’essentiel.»',
          'Teil 3: Dein Vorschlag. «Mieux vaudrait commencer par une phase d’essai.»',
          'Schluss: klare Antwort auf die Leitfrage, zwei bis drei Sätze.',
        ],
      },
      {
        title: 'Die Länge',
        points: [
          'Verlangt sind mindestens 250 Wörter. Ziele auf 270 bis 300, dann bist du sicher.',
          'Unter 125 Wörtern gibt es 0 Punkte. Wird die Zeit knapp, schreib zuerst den Text fertig und feile danach.',
          'Zähle die Wörter von drei Zeilen, nimm den Schnitt und rechne ihn mal die Anzahl Zeilen. So schätzt du die Länge schnell.',
        ],
      },
      {
        title: 'Die letzten zehn Minuten',
        points: [
          'Lies den Text dreimal mit je einem Ziel: zuerst die Verben, dann die Angleichungen, dann die Akzente.',
          'Prüfe besonders: «si» ohne Conditionnel, Subjonctif nach «bien que» und «pour que», «de» nach «beaucoup».',
        ],
      },
    ],
  },
  {
    id: 'le-7',
    title: 'Der formelle Brief',
    skill: 'writing',
    minutes: 6,
    intro: 'Der Rahmen eines Briefs ist immer gleich. Wenn du ihn auswendig kannst, bleibt mehr Kraft für die Argumente.',
    sections: [
      {
        title: 'Der Rahmen',
        points: [
          'Oben stehen Absender und Betreff: «Objet : fermeture de la piscine municipale».',
          'Die Anrede nennt die Funktion: «Madame la Directrice,», «Monsieur le Maire,». Kennst du die Person nicht, schreib «Madame, Monsieur,».',
          'Der Schluss wiederholt die Anrede genau: «Je vous prie d’agréer, Madame la Directrice, mes salutations distinguées.»',
        ],
      },
      {
        title: 'Der erste Absatz',
        points: [
          'Sag, wer du bist, warum du schreibst und was du möchtest.',
          'Beispiel: «Habitante du quartier depuis dix ans, je me permets de vous écrire au sujet de la fermeture de la piscine.»',
          'Schreibst du für eine Gruppe, dann sag es: «Au nom des locataires de l’immeuble, …»',
        ],
      },
      {
        title: 'Überzeugen, ohne anzugreifen',
        points: [
          'Zeig zuerst Verständnis: «Je suis consciente que votre budget est limité.» Ein Mann schreibt «conscient».',
          'Nenne dann die Folgen für die Betroffenen, mit einem konkreten Beispiel.',
          'Schlage etwas Machbares vor: «Ne pourrait-on pas réduire les horaires plutôt que de tout fermer ?»',
          'Bitte zum Schluss um eine Antwort oder ein Treffen: «Je serais heureuse d’en discuter avec vous.»',
        ],
      },
      {
        title: 'Der richtige Ton',
        points: [
          'Bleib durchgehend bei «vous». Achte auf «votre» und «vos».',
          'Das Conditionnel macht Forderungen höflich: «Je souhaiterais que vous réexaminiez cette décision.»',
          'Vermeide Umgangssprache: statt «ça» besser «cela», statt «truc» das genaue Wort, und das «ne» der Verneinung nie weglassen.',
        ],
      },
    ],
  },
  {
    id: 'le-8',
    title: 'Schreiben: von 15 auf 19 Punkte',
    skill: 'writing',
    minutes: 7,
    intro: 'Fünf Kriterien zählen: Aufgabe, Aufbau, Register, Wortschatz und Grammatik. Für jedes gibt es 0, 1, 3 oder 5 Punkte. Fünfmal 3 ergibt 15. Schaffst du bei zwei Kriterien 5 statt 3, bist du bei 19.',
    sections: [
      {
        title: 'Wo du am leichtesten zulegst',
        points: [
          'Aufgabe: Hake auf dem Aufgabenblatt jeden Auftrag ab. Steht dort «proposez des solutions», braucht es mindestens zwei.',
          'Aufbau: ein Gedanke pro Absatz, und jeder Absatz beginnt mit einem Satz, der ihn ankündigt.',
          'Register: Briefrahmen, höfliche Formen, keine Umgangssprache. Das kannst du auswendig lernen.',
        ],
      },
      {
        title: 'Satzbau abwechseln',
        points: [
          'Beginne nicht jeden Satz mit dem Subjekt. Statt «Les habitants sont fatigués par le bruit et ils partent» schreibst du «Fatigués par le bruit, les habitants partent».',
          'Baue einen Satz mit Gérondif ein: «En réduisant la vitesse, on protège aussi les enfants.»',
          'Baue einen Relativsatz mit «dont», «où» oder «auquel» ein: «C’est un problème auquel personne n’avait pensé.»',
          'Hebe etwas hervor: «Ce qui manque, ce n’est pas l’argent, c’est la volonté.»',
          'Setze nach drei langen Sätzen einen kurzen. Das wirkt.',
        ],
      },
      {
        title: 'Genauere Wörter',
        points: [
          'Ersetze «faire»: «prendre une décision», «commettre une erreur», «mener une enquête».',
          'Ersetze «dire»: «affirmer», «reconnaître», «prétendre», «souligner».',
          'Ersetze «beaucoup de»: «de nombreux», «bien des», «un grand nombre de».',
          'Ersetze «problème» beim zweiten Mal: «difficulté», «inconvénient», «obstacle».',
        ],
      },
      {
        title: 'Verbinden ohne Wiederholung',
        points: [
          'Nimm nicht dreimal «mais». Wechsle ab: «toutefois», «en revanche», «or», «cela dit».',
          'Fasse das Gesagte mit einem Nomen zusammen: «Cette hausse …», «Une telle décision …».',
          'Setze Verbindungswörter nur dort, wo wirklich eine Verbindung besteht. Zu viele wirken mechanisch.',
        ],
      },
      {
        title: 'Deine Liste vor der Abgabe',
        points: [
          'Habe ich einen Subjonctif, einen Satz mit «si» und einen Relativsatz verwendet, und sind alle drei richtig?',
          'Bin ich bei einer Struktur unsicher, vereinfache ich sie. Ein richtiger einfacher Satz ist besser als ein falscher schwieriger.',
        ],
      },
    ],
  },
  {
    id: 'le-9',
    title: 'Sprechen: der Vortrag',
    skill: 'speaking',
    minutes: 7,
    intro: 'Ein kurzer Text ist dein Auslöser. Du sollst ihn nicht nacherzählen, sondern daraus eine Frage machen und deinen Standpunkt 5 bis 7 Minuten lang vertreten.',
    sections: [
      {
        title: 'Das Thema wählen',
        points: [
          'Du hast zwei Themen zur Auswahl. Lies beide kurz und entscheide dich rasch, denn die Wahl kostet Vorbereitungszeit.',
          'Nimm das Thema, zu dem dir sofort zwei Beispiele aus deinem Leben einfallen. Es muss nicht das interessantere sein.',
        ],
      },
      {
        title: '30 Minuten Vorbereitung',
        points: [
          '5 Minuten: Wähle das Thema und suche im Text das Problem. Wer ist dafür, wer dagegen, was steht auf dem Spiel?',
          '10 Minuten: Schreibe deine Leitfrage, deinen Standpunkt und zwei bis drei Argumente mit Beispielen auf.',
          '10 Minuten: Formuliere den ersten und den letzten Satz ganz aus. Für den Rest genügen Stichwörter.',
          '5 Minuten: Geh den Vortrag im Kopf durch und überlege dir zwei mögliche Einwände.',
        ],
      },
      {
        title: 'Vom Auslöser zur Leitfrage',
        points: [
          'Nehmen wir an, der Text berichtet von einem Café, das Kindern den Zutritt verbietet.',
          'Fasse ihn in einem Satz zusammen: «Le document présente un café qui n’accepte plus les enfants.»',
          'Öffne das Thema: «Au-delà de cet exemple, on peut se demander quelle place notre société accorde aux enfants.»',
          'Sag, wohin du gehst: «Je comprends le besoin de calme, mais je montrerai que l’exclusion n’est pas la bonne réponse.»',
        ],
      },
      {
        title: 'Aufbau zum Mitsprechen',
        points: [
          'Teil 1: «Il faut d’abord reconnaître que certains clients viennent pour travailler.»',
          'Teil 2: «Cependant, exclure une partie du public me paraît dangereux, et ce, pour deux raisons.»',
          'Teil 3: «À mon sens, il existe de meilleures solutions, comme un espace réservé aux familles.»',
          'Schluss: «Pour conclure, je dirais qu’un café sans enfants est peut-être plus calme, mais certainement moins vivant.»',
        ],
      },
      {
        title: 'Beim Sprechen',
        points: [
          'Lies nicht ab. Schau auf ein Stichwort, heb den Blick, sprich.',
          'Kündige Übergänge an: «J’en viens maintenant à mon deuxième argument.» Die kleine Pause tut allen gut.',
          'Bist du zu schnell fertig? Hänge ein Beispiel an: «Je pense par exemple à ce que j’ai vécu à …»',
        ],
      },
    ],
  },
  {
    id: 'le-10',
    title: 'Sprechen: die Debatte',
    skill: 'speaking',
    minutes: 6,
    intro: 'Nach dem Vortrag folgen 10 bis 13 Minuten Debatte. Einwände sind kein Zeichen, dass du etwas falsch gemacht hast. Sie geben dir die Gelegenheit, mehr zu zeigen.',
    sections: [
      {
        title: 'Antworten in drei Schritten',
        points: [
          'Aufnehmen: «Vous avez raison de poser la question.» oder «Je comprends cette inquiétude.»',
          'Position beziehen: «Je reste néanmoins convaincue que …» Ein Mann sagt «convaincu».',
          'Belegen: «Dans mon entreprise, par exemple, …» Antworte in drei bis vier Sätzen, nie nur mit «oui» oder «non».',
        ],
      },
      {
        title: 'Zeit gewinnen und nachfragen',
        points: [
          'Frage verstanden, aber keine Idee: «Je n’y avais pas pensé. À première vue, je dirais que …»',
          'Frage nicht verstanden: «Pourriez-vous reformuler la question, s’il vous plaît ?» Nachfragen ist besser als am Thema vorbeizureden.',
          'Halb verstanden: «Si j’ai bien compris, vous voulez savoir si …»',
        ],
      },
      {
        title: 'Standhaft und beweglich',
        points: [
          'Verteidige deinen Standpunkt, aber wiederhole nicht einfach deinen Vortrag. Bring ein neues Beispiel oder eine Bedingung.',
          'Ein Zugeständnis zeigt Stärke: «Sur ce point, je vous rejoins. En revanche, …»',
          'Du darfst präzisieren: «Je ne dis pas qu’il faut tout interdire, je dis qu’il faut des règles.»',
          'Gib den Ball zurück, wenn es passt: «Ne pensez-vous pas que les parents ont aussi un rôle à jouer ?»',
        ],
      },
      {
        title: 'Wenn ein Wort fehlt oder ein Fehler passiert',
        points: [
          'Umschreibe: «Le mot m’échappe, mais c’est l’appareil qui sert à …»',
          'Verbessere dich kurz und sprich weiter: «Il faut que les gens sont, pardon, soient mieux informés.»',
          'Wechsle nicht ins Deutsche. Ein einfacheres französisches Wort tut es auch.',
        ],
      },
      {
        title: 'Was bewertet wird',
        points: [
          'Beim Sprechen zählen Vortrag, Debatte, Wortschatz, Grammatik und Aussprache.',
          'Ein Akzent ist kein Problem, solange man dich gut versteht. Sprich lieber etwas langsamer und die Endungen sauber.',
        ],
      },
    ],
  },
]
