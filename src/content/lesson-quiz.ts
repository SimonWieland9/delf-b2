/** Kurze Fragen zu den Lektionen. `after` ist die Nummer des Abschnitts, nach dem die Frage kommt, von 0 an. */
export interface LessonQuestion {
  after: number
  question: string
  options: string[]
  answer: string
  why: string
}

export const lessonQuiz: Record<string, LessonQuestion[]> = {
  'le-1': [
    {
      after: 0,
      question: 'Du hast 22, 20, 18 und 4 Punkte. Hast du bestanden?',
      options: ['Ja, es sind zusammen 64 Punkte', 'Nein, ein Teil liegt unter 5'],
      answer: 'Nein, ein Teil liegt unter 5',
      why: 'Die Summe reicht, aber jeder Teil braucht mindestens 5 Punkte. Lass also nie einen Teil ganz links liegen.',
    },
    {
      after: 1,
      question: 'Welche Dokumente hörst du nur einmal?',
      options: ['Die beiden langen', 'Die drei kurzen', 'Alle'],
      answer: 'Die drei kurzen',
      why: 'Die drei kurzen Dokumente der Übung 3 laufen einmal. Darum liest du dort die Fragen besonders genau vorher.',
    },
    {
      after: 3,
      question: 'Das Hören ging schief, jetzt kommt das Lesen. Was hilft?',
      options: ['Abhaken und neu beginnen', 'Die Antworten im Kopf nochmals durchgehen'],
      answer: 'Abhaken und neu beginnen',
      why: 'Am Hören änderst du nichts mehr, beim Lesen sind noch alle 25 Punkte zu holen.',
    },
  ],
  'le-2': [
    {
      after: 0,
      question: 'In der Antwort steht «trop cher». Worauf horchst du?',
      options: ['Nur auf genau diese zwei Wörter', 'Auch auf «hors de prix»'],
      answer: 'Auch auf «hors de prix»',
      why: 'Die richtige Antwort sagt meist dasselbe mit anderen Wörtern.',
    },
    {
      after: 1,
      question: 'Beim ersten Hören verpasst du Frage 3. Was tust du?',
      options: ['Weiter zu Frage 4', 'Nachdenken, bis sie klar ist'],
      answer: 'Weiter zu Frage 4',
      why: 'Beim zweiten Hören schliesst du die Lücke. Wer stehen bleibt, verpasst auch die nächste Antwort.',
    },
    {
      after: 3,
      question: '«On me dit souvent que c’est inutile. Eh bien, c’est faux !» Was denkt die Person selbst?',
      options: ['Es ist nützlich', 'Es ist nutzlos'],
      answer: 'Es ist nützlich',
      why: 'Der erste Satz gibt die Meinung anderer wieder. Mit «c’est faux» widerspricht die Person.',
    },
  ],
  'le-3': [
    {
      after: 0,
      question: 'Die drei Antworten lauten «lundi», «mardi» und «jeudi». Worauf achtest du?',
      options: ['Auf den Wochentag', 'Auf jedes Wort'],
      answer: 'Auf den Wochentag',
      why: 'Nur worin sich die Antworten unterscheiden, entscheidet. Alles andere darf vorbeiziehen.',
    },
    {
      after: 1,
      question: '«Il est radin, il ne paie jamais son café.» Was heisst «radin»?',
      options: ['müde', 'geizig', 'arm'],
      answer: 'geizig',
      why: 'Der zweite Satzteil erklärt das Wort. Darum lohnt es sich, nach einem unbekannten Wort weiterzuhören.',
    },
    {
      after: 2,
      question: 'Du bist bei Dokument 1 unsicher, Dokument 2 beginnt. Was tust du?',
      options: ['Schnell etwas ankreuzen und zuhören', 'Die Frage leer lassen', 'Noch kurz überlegen'],
      answer: 'Schnell etwas ankreuzen und zuhören',
      why: 'Eine geratene Antwort kann Punkte bringen, eine leere nicht. Und Dokument 2 läuft nur einmal.',
    },
  ],
  'le-4': [
    {
      after: 0,
      question: 'Nach 20 Minuten fehlen dir beim ersten Text zwei Antworten. Was tust du?',
      options: ['Notieren und zum nächsten Text gehen', 'Beim Text bleiben, bis alles gelöst ist'],
      answer: 'Notieren und zum nächsten Text gehen',
      why: 'Im nächsten Text warten leichtere Punkte. Für die offenen Fragen hast du am Schluss noch 5 Minuten.',
    },
    {
      after: 2,
      question: 'Eine Antwort stimmt, betrifft aber nur den zweiten Absatz. Ist sie die Hauptaussage?',
      options: ['Ja', 'Nein, sie ist zu eng'],
      answer: 'Nein, sie ist zu eng',
      why: 'Die Hauptaussage muss zum ganzen Text passen. Solche halb richtigen Antworten sind die häufigste Falle.',
    },
    {
      after: 3,
      question: 'Was bedeutet «incontournable»?',
      options: ['etwas, was man unmöglich zählen kann', 'etwas, worum man nicht herumkommt'],
      answer: 'etwas, worum man nicht herumkommt',
      why: 'In «contourner» steckt «tour»: um etwas herumgehen. «In-» verneint, «-able» heisst, dass man es tun kann.',
    },
  ],
  'le-5': [
    {
      after: 0,
      question: 'Wo im Beitrag steht oft die eigentliche Position?',
      options: ['Am Anfang', 'Am Ende'],
      answer: 'Am Ende',
      why: 'Viele beginnen mit einem Zugeständnis und sagen erst danach, was sie wirklich denken.',
    },
    {
      after: 1,
      question: '«Cette personne émet des réserves.» Zu wem passt das?',
      options: ['Zu jemandem, der von der Sache begeistert ist', 'Zu jemandem, der nicht ganz überzeugt ist'],
      answer: 'Zu jemandem, der nicht ganz überzeugt ist',
      why: '«Émettre des réserves» heisst Vorbehalte äussern. Im Beitrag findest du dann etwa «à condition que» oder «encore faut-il que».',
    },
    {
      after: 2,
      question: '«Certes, c’est pratique, mais je n’y crois pas.» Dafür oder dagegen?',
      options: ['Dafür', 'Dagegen'],
      answer: 'Dagegen',
      why: 'Nach «certes» kommt das Zugeständnis, nach «mais» die Meinung. Nur die Meinung zählt.',
    },
  ],
}
