/** Was die Prüfung verlangt, geordnet zum Nachschlagen. Eine offizielle, abgeschlossene Liste gibt es nicht: Grundlage sind die Bewertungsraster und die Verzeichnisse zum Niveau B2 (siehe README). */
export interface Demand {
  title: string
  text: string
  /** Wo man das in der App übt */
  href: string
}

export interface ExamPart {
  id: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen'
  intro: string
  demands: Demand[]
}

export const examParts: ExamPart[] = [
  {
    id: 'hoeren',
    intro: 'Drei Übungen, etwa 30 Minuten, 25 Punkte. Zwei lange Dokumente hörst du zweimal, drei kurze nur einmal. Alle Fragen sind zum Ankreuzen.',
    demands: [
      { title: 'Interviews, Berichte und Gespräche verstehen', text: 'Thema, Hauptaussagen und wichtige Einzelheiten in normalem Tempo.', href: 'ueben/hoeren' },
      { title: 'Haltung und Absicht erkennen', text: 'Ist die Person dafür, dagegen oder unentschieden? Was will sie erreichen?', href: 'ueben/lektion/le-2' },
      { title: 'Kurze Dokumente beim ersten Mal verstehen', text: 'Drei Ausschnitte, die du nur einmal hörst.', href: 'ueben/lektion/le-3' },
      { title: 'Umschreibungen erkennen', text: 'Die Antworten sagen dasselbe mit anderen Worten.', href: 'ueben/stoff/reform' },
      { title: 'Gesprochenes Französisch verstehen', text: 'Verschluckte Laute, «on» statt «nous», fehlendes «ne».', href: 'ueben/stoff/registre' },
      { title: 'Laute genau unterscheiden', text: 'Nasalvokale, Bindungen und stumme Endungen.', href: 'ueben/programm/aussprache' },
    ],
  },
  {
    id: 'lesen',
    intro: 'Drei Übungen, 60 Minuten, 25 Punkte. Zwei Artikel mit Fragen zum Ankreuzen und ein Forum, in dem du Meinungen zuordnest.',
    demands: [
      { title: 'Sachtexte und Argumente verstehen', text: 'Informationen finden und dem Gedankengang folgen.', href: 'ueben/lesen' },
      { title: 'Tatsache und Meinung trennen', text: 'Was ist belegt, und was findet jemand nur?', href: 'ueben/lektion/le-4' },
      { title: 'Meinungen den Personen zuordnen', text: 'Vier Personen, mehrere Aussagen: Wer meint was?', href: 'ueben/lektion/le-5' },
      { title: 'Unbekannte Wörter erschliessen', text: 'Aus dem Zusammenhang und aus den Wortteilen.', href: 'ueben/stoff/derivation' },
      { title: 'Verbindungen und Bezüge verstehen', text: 'Worauf beziehen sich «celui-ci», «ce dernier» oder «or»?', href: 'ueben/stoff/reprise' },
      { title: 'Passé simple erkennen', text: 'Du musst es nicht schreiben, aber beim Lesen verstehen.', href: 'ueben/stoff/psimple' },
    ],
  },
  {
    id: 'schreiben',
    intro: 'Ein Text, 60 Minuten, 25 Punkte: fünf Kriterien mit je höchstens 5 Punkten. Verlangt sind mindestens 250 Wörter.',
    demands: [
      { title: 'Die Aufgabe erfüllen', text: 'Klarer Standpunkt, begründete Argumente mit Beispielen, alle Punkte der Aufgabe.', href: 'ueben/lektion/le-6' },
      { title: 'Aufbau und Zusammenhang', text: 'Einleitung, Hauptteil, Schluss, Absätze und passende Verbindungen.', href: 'ueben/stoff/conn' },
      { title: 'Zeichensetzung und Gestaltung', text: 'Sie gehören zum Kriterium Aufbau.', href: 'ueben/stoff/ponct' },
      { title: 'Der richtige Ton', text: 'Anrede, Höflichkeit und Stil passen zum Gegenüber.', href: 'ueben/stoff/registre' },
      { title: 'Wortschatz und Rechtschreibung', text: 'Genau, abwechslungsreich und richtig geschrieben.', href: 'ueben/programm/wortschatz' },
      { title: 'Grammatik', text: 'Auch längere, verschachtelte Sätze gelingen.', href: 'ueben/programm/grammatik' },
      { title: 'Den formellen Brief beherrschen', text: 'Sich beschweren, etwas verlangen, einen Vorschlag machen.', href: 'ueben/lektion/le-7' },
      { title: 'Artikel und Beiträge schreiben', text: 'Themen mit Gerüst und Mustertexten.', href: 'ueben/schreiben' },
    ],
  },
  {
    id: 'sprechen',
    intro: '30 Minuten Vorbereitung, dann etwa 20 Minuten Prüfung, 25 Punkte: Vortrag, Debatte, Wortschatz, Grammatik und Aussprache zählen je 5.',
    demands: [
      { title: 'Vortrag halten', text: 'Das Problem des Dokuments herausarbeiten, Stellung nehmen, gegliedert begründen.', href: 'ueben/lektion/le-9' },
      { title: 'Debattieren', text: 'Deine Meinung verteidigen, nachfragen, auf Einwände eingehen.', href: 'ueben/lektion/le-10' },
      { title: 'Themen üben', text: 'Kurze Dokumente wie in der Prüfung, mit Aufnahme.', href: 'ueben/sprechen' },
      { title: 'Wortschatz und Umschreibungen', text: 'Fehlt dir ein Wort, erklärst du es mit anderen.', href: 'ueben/wendungen/ph-12' },
      { title: 'Grammatik beim Sprechen', text: 'Sicher sprechen und eigene Fehler verbessern.', href: 'ueben/programm/grammatik' },
      { title: 'Aussprache und Satzmelodie', text: 'Deutliche Laute, natürlicher Rhythmus, passende Betonung.', href: 'ueben/programm/aussprache' },
    ],
  },
]

/** Grammatikthemen in sechs Gruppen. Ein Test prüft, dass keines fehlt. */
export const grammarGroups: { title: string; topics: string[] }[] = [
  { title: 'Zeiten und Modi', topics: 'passe temps periph simult psimple subj mode cond'.split(' ') },
  { title: 'Verben und was zu ihnen gehört', topics: 'verbes constr prep infpasse imperson causatif part accord accverbe adjverb'.split(' ') },
  { title: 'Nomen, Artikel und Adjektive', topics: 'article nom genre adjplace adv lieu'.split(' ') },
  { title: 'Pronomen und Bezüge', topics: 'pron rel demo indef reprise'.split(' ') },
  { title: 'Sätze bauen und verbinden', topics: 'neg question disc conn logique concess'.split(' ') },
  { title: 'Genauer und freier ausdrücken', topics: 'relief nuance reform nominal registre derivation'.split(' ') },
]

/** Wofür ein Thema in der Prüfung gut ist */
export const topicUse: Record<string, string> = {
  passe: 'Erlebnisse und Beispiele erzählen, im Aufsatz wie im Vortrag.',
  temps: 'Folgen, Pläne und Zeiträume beschreiben.',
  periph: 'Zeigen, dass etwas gerade beginnt, läuft oder fast passiert wäre.',
  simult: 'Ereignisse in Berichten und Beispielen richtig ordnen.',
  psimple: 'Nur zum Lesen: Es kommt in Biografien, Reportagen und literarischen Texten vor.',
  subj: 'Wünsche, Zweifel, Gefühle und Forderungen: in jeder Stellungnahme brauchbar.',
  mode: 'Nach «il est probable que» anders als nach «il est possible que».',
  cond: 'Vorschläge, höfliche Bitten und Annahmen.',
  verbes: 'Die häufigsten unregelmässigen Formen müssen sitzen.',
  constr: 'Typische Fehler von Deutschsprachigen vermeiden.',
  prep: '«À», «de» oder nichts: zählt bei der Grammatik in jedem Text.',
  infpasse: 'Danken, bedauern und Sätze kürzen: «après avoir lu …».',
  imperson: 'Sachlich fordern und beurteilen, ohne ständig «je» zu sagen.',
  causatif: 'Sagen, dass man etwas machen lässt oder veranlasst.',
  part: 'Sachlicher Stil in Artikeln, Handlungen verbinden.',
  accord: 'Häufige Fehlerquelle beim Schreiben.',
  accverbe: '«La plupart», «chacun», «c’est moi qui»: Wer bestimmt die Verbform?',
  adjverb: 'Feine Unterschiede in der Schreibung, vor allem beim Schreiben wichtig.',
  article: 'Kleine Wörter, die in jedem Satz vorkommen.',
  nom: 'Mengen, Zahlen und Vergleiche in Argumenten.',
  genre: 'Vom Geschlecht hängen Artikel, Adjektiv und Partizip ab.',
  adjplace: 'Genau beschreiben, ohne den Sinn zu verdrehen.',
  adv: 'Sagen, wie etwas geschieht.',
  lieu: 'Über Länder, Städte und Orte sprechen.',
  pron: 'Wiederholungen vermeiden. Das zählt beim Zusammenhang des Textes.',
  rel: 'Kurze Sätze zu längeren verbinden.',
  demo: 'Vergleichen und zuordnen, ohne das Nomen zu wiederholen.',
  indef: 'Verallgemeinern, ohne zu übertreiben.',
  reprise: 'Beim Lesen verstehen, worauf sich ein Wort bezieht, und beim Schreiben sauber anknüpfen.',
  neg: 'Einschränken und widersprechen: «ne … que», «ni … ni».',
  question: 'Nachfragen in der Debatte, Leitfrage im Vortrag.',
  disc: 'Wiedergeben, was andere gesagt haben.',
  conn: 'Der rote Faden in Text und Vortrag.',
  logique: 'Der Kern jeder Argumentation.',
  concess: 'Einwände aufnehmen und trotzdem bei deiner Meinung bleiben.',
  relief: 'Das Wichtigste betonen: «ce qui compte, c’est …».',
  nuance: 'Vorteile und Nachteile abwägen, Aussagen abschwächen oder verstärken.',
  reform: 'Der Schlüssel zu den Fragen beim Hören und Lesen und gegen Wiederholungen.',
  nominal: 'Titel, Betreff und sachlicher Stil.',
  registre: 'Der Ton im Brief ist ein eigenes Kriterium. Beim Hören begegnet dir Umgangssprache.',
  derivation: 'Unbekannte Wörter in Artikeln verstehen.',
  homo: 'Fehler, die beim Schreiben sofort auffallen.',
  fin: '«-er», «-é» oder «-ez»: klingt gleich, wird verschieden geschrieben.',
  acc: 'Akzente können den Sinn ändern: «ou» und «où».',
  pluriel: 'Unregelmässige Formen wie «travaux» und «créatrice».',
  ponct: 'Zählt beim Kriterium Aufbau und macht lange Sätze lesbar.',
  majus: 'Anders als im Deutschen: «un Suisse», aber «le français».',
}
