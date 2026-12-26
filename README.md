# Lernplattform DELF B2

Web-App für das Niveau B2, mit oder ohne Prüfung. Läuft auf https://simonwieland9.github.io/delf-b2/, ein Push auf `main` veröffentlicht.

- `npm run dev` startet lokal, `npm test` prüft Inhalte und Lernlogik, `npm run build` erstellt `dist/`.
- `src/content` enthält alle Aufgaben. Sie sind selbst verfasst, keine offiziellen Prüfungsaufgaben. Karten hängen an der Position in der Liste: Zeilen nur ändern oder anfügen, nie löschen oder umsortieren. In jede Lücke darf genau eine Lösung passen: Zeit, Bedeutung oder Anfangsbuchstabe in Klammern dazuschreiben, wo der Satz mehr zulässt, und gleichwertige Schreibweisen als Antwort eintragen.
- `grammar-more.ts` und `vocab-more.ts` ergänzen die Themen aus `grammar.ts` und `vocab.ts`. Die Reihenfolge beim Lernen steht dort in `order`. Zusatzthemen (`extra`) kommen zuletzt und erhöhen das Tagespensum nicht.
- `theory.ts` führt in jedes Grammatikthema in drei Schritten ein (Beispiele, raten, Regel), `lesson-quiz.ts` enthält die Fragen in den Lektionen.
- `grammar-exam.ts` und `theory-exam.ts` enthalten die Themen, die beim Abgleich mit den Anforderungen der Prüfung dazukamen. `programme.ts` ordnet alles für die Seite «Prüfungsstoff» (`src/views/Programme.tsx`): Jedes Grammatikthema braucht dort eine Gruppe und einen Satz, wofür es gut ist. Eine offizielle, abgeschlossene Liste von Wörtern oder Regeln gibt es für das DELF B2 nicht. Grundlage sind die Bewertungsraster für Schreiben und Sprechen, die Descripteurs B2, das «Inventaire linguistique des contenus clés aux niveaux du CECRL» (CIEP und Eaquals) und das Verzeichnis A1 bis B2 der Universität Aix-Marseille.
- `wordlist.ts` enthält Wörter zum Nachschlagen. Sie werden erst Karten (`o:…`), wenn sie jemand übernimmt, und dürfen in `vocab.ts` nicht noch einmal stehen.
- `src/content/atelier` enthält die Schreib- und Sprechwerkstatt: Theorie zum Mitmachen, Sätze, Absätze, Schreibpläne, bewertete Texte, Reflexe, Sprechkarten, Vorbilder und mögliche Antworten zu den Debatten. `src/lib/atelier.ts` ordnet die Übungen und bestimmt, was in den Tagesplan kommt. Punkte und Texte zum Bewerten sind eigene Setzungen. Übersetzt wird in `fr-atelier.ts` und `fr-ui-atelier.ts`.
- `verbs.ts` listet die Verben, `src/lib/conjugation.ts` bildet daraus alle Formen. `pastSimple` ist nur zum Nachlesen. Falsche Formen werden Karten `k:Verb|Zeit|Person`.
- `src/lib` enthält die Lernlogik ohne Oberfläche. Reise, Abzeichen und Prognose werden aus dem Protokoll (`log`) berechnet und nirgends gespeichert.
- `src/content/boutique.ts` listet Kleider, Futter und Spielzeug, `src/scenes/clothes.tsx` zeichnet die Kleider unter derselben Kennung, `src/scenes/Avatar.tsx` die Figur. Kennungen nie ändern oder löschen, daran hängen die Einkäufe.
- Die Figur gibt es weiblich und männlich (`body`, ohne Angabe weiblich). Kleider zeichnet man nur einmal, auf die weibliche Figur. `src/scenes/broad.ts` zieht ihre Umrisse für die männliche breiter, dafür brauchen sie Pfade mit absoluten Befehlen (`M`, `L`, `Q`, `C`, `H`, `V`). `cut` in `boutique.ts` ordnet Schrank und Boutiquen, tragen dürfen alle alles.
- Beispielantworten, Aufgaben und Anreden sind für eine Frau geschrieben. `src/content/masculine.ts` enthält jeden Text, der für die männliche Figur anders lautet, `fit` aus `src/lib/forms.ts` tauscht ihn beim Anzeigen aus, `ownLine` wählt die Stimme. Wer einen solchen Text ändert oder neu schreibt («je suis sûre», «Madame» als Anrede), passt ihn dort mit an und erzeugt den Ton neu.
- `src/views/Tour.tsx` ist der Rundgang beim ersten Mal (`#/rundgang`, auch unter «Profil»): Konto, Figur, Hund, dann je Bereich eine Seite. Kommt ein Bereich oder Werkzeug dazu, gehört es dort hinein. `useArrival` öffnet ihn nur ohne Lernstand und wartet nach dem Anmelden den Abgleich ab. `tour` im Lernstand merkt sich, ob er begonnen oder fertig ist.
- Den Hund legt man einmal fest (`dog.fixed`). Danach lässt `setDog` nur noch das Halstuch ändern, und beim Abgleich geht der festgelegte Hund vor. Wer sich vor den vier neuen Hunden festgelegt hatte (`canRechoose` in `dog.ts`), darf einmal neu wählen (`dog.again`).
- `src/lib/dog.ts` listet die Hunderassen und Fellfarben, `src/scenes/breeds.tsx` zeichnet Ohren, Schwänze und Muster. Neue Fellfarben nur anhängen, gespeichert ist ihre Nummer.
- `src/lib/purse.ts` rechnet die Kirschen: verdient aus Protokoll und Karten, abzüglich `purse` (Einkäufe, Futter, Spiele). Der n-te Lerntag in Folge bringt n Kirschen dazu, zwei Pausentage pro Woche unterbrechen die Folge nicht. Dieselbe Übung zählt einmal am Tag mit dem besten Ergebnis, von den Blitzrunden die drei besten (`counted` in `journey.ts`, gilt ab dem 26.12.2026). Das Guthaben selbst wird nie gespeichert. Wer `kilometres` senkt, senkt auch Verdientes.
- `src/content/life` enthält den Alltag: Situationen mit Cerise (`dog`), im Leben (`daily`) und im Beruf (`jobs-a`, `jobs-b`, `jobs-c`), dazu Begegnungen auf dem Spaziergang (`walks`). Die richtige Antwort steht immer zuerst, ein Stern kennzeichnet falsches Französisch (es kommt als Fehlerkarte wieder). Kennungen nie ändern, daran hängen Tagebuch und Beruf. Begegnungen nur anhängen. Orte und Personen zeichnet `src/scenes/places.tsx`, gespielt wird in `src/views/LifeRun.tsx`.
- `src/content/outings` enthält die Ausflüge: zu jeder Station einen mit Cerise und einen allein (`#/ausflug/m-3`, `#/ausflug/m-3-hund`), jeder mit zwei Orten und einem Andenken. Kennungen nie ändern, daran hängen die Andenken. `src/scenes/sights.tsx` zeichnet die Orte, `souvenirs.tsx` die Andenken. Die drei Stellen zum Antippen stehen mit ihren Massen in der Zeichnung (320 × 200) beim Text. Der letzte Schritt muss eine freie Antwort sein. Texte so schreiben, dass sie für Frau und Mann passen. Zahlen und Jahre nachschlagen, Personen und Begebenheiten sind erfunden.
- `src/lib/cerise.ts` rechnet Glück, Bedürfnisse und Krankheit von Cerise aus Futter, Spielen und Protokoll, gespeichert wird nichts davon. Sie wird immer wieder gesund, auch ohne Praxis nach vier Tagen, und bleibt in den letzten zwei Wochen vor der Prüfung gesund. `src/lib/life.ts` wählt die Situation des Tages.
- `src/lib/pay.ts` sagt zu jeder Adresse, wie viele Kirschen die Übung bringt. Neue Übungen brauchen dort einen Eintrag und `<Pay href>` in ihrer Liste, sonst bleibt die Anzeige leer. Den Umfang der Runden liefert `src/lib/rounds.ts`.
- `src/i18n` schaltet die Bedienung zwischen Deutsch und Französisch um. Der deutsche Text im Code ist der Schlüssel: Jeder neue braucht einen Eintrag in einer der Dateien `fr-ui*.ts` (Bedienung, geprüft von TypeScript) oder `fr-content.ts` (Regeln, Erklärungen, Tipps, geprüft von einem Test). Aufgaben, Texte, Situationen und Titel sind immer französisch.
- `src/lib/route.ts` merkt sich, von welcher Seite eine Übung geöffnet wurde. «X», «Zurück» und der Abschluss führen dorthin, und eine Liste steht wieder an derselben Stelle. Lange Listen kürzt `Fold` in `ui.tsx` auf das, was noch nicht gemacht ist.
- `src/lib/goal.ts` kennt das Prüfungsziel (`settings.goal`, 50 bis 95 Punkte, ohne Wahl 75). Dazu kommt `settings.aim`: auf eine Prüfung hin lernen (`exam`, Datum in `settings.exam`, ohne Wahl der 20. März 2027) oder ohne Prüfung besser werden (`french`). Nie ein festes Datum einbauen: `examOf(state)` liefert den Termin oder null, `phasesOf` und `mocksOf` in `plan.ts` rechnen Lernphasen und Probeprüfungen daraus. Gewählt wird alles im Rundgang und unter «Stand» (`src/views/Goal.tsx`). Daran hängen Wochenpensum (`weeklyFor`), Richtwerte der Probeprüfungen (`mockTarget`), neue Karten, Abstand der Wiederholungen und Reihenfolge der Prüfungsteile. Das Abzeichen «Soixante-quinze» bleibt bei 75, weil verdiente Abzeichen nicht wieder verschwinden sollen.
- `src/scenes` zeichnet Reiseorte, den Hund Cerise, Kirschen und Daumen als SVG. `src/styles` enthält Farben und Grundregeln (`base`), Bausteine (`parts`), Seiten (`pages`) und Bewegung (`motion`). Alle Regeln gelten überall: Vor einem neuen Klassennamen prüfen, ob es ihn schon gibt.
- `duration.ts` schätzt die Dauer jeder Übung aus ihrem Umfang, `pay.ts` ihren Verdienst. Tagesplan und Anzeige nehmen dieselben Zahlen, neue Übungen brauchen an beiden Orten einen Eintrag und eine Art in `tempo.ts`. Der Tagesplan geht höchstens 20 % über die gewählte Zeit, ausser ein Prüfungsteil allein dauert länger. Was nicht mehr passt, steht als Zugabe da.
- `past.ts` sammelt für «Nochmals lösen» (`#/ueben/erledigt`), was schon gemacht ist, mit erstem, letztem und bestem Ergebnis. Neue Übungsarten brauchen dort einen Eintrag. `restart` in `route.ts` beginnt die offene Übung von vorn. Eine Hör- oder Leseübung, die in den letzten 28 Tagen schon aufgelöst wurde, zählt nicht für die Prognose (`isRepeat` in `forecast.ts`).
- `stopwatch.ts` misst unsichtbar, wie lange sie wirklich braucht, ohne Pausen und Hintergrund. `tempo.ts` macht daraus ein Tempo je Übungsart, das auf ähnliche Übungen abfärbt, und den Vergleich mit der Prüfungszeit unter «Stand».
- Die Kennung einer Karte ist ihre Position im Thema (`subj-3`). In `grammar.ts` und `vocab.ts` neue Zeilen nur ans Ende eines Themas setzen und nie eine löschen oder verschieben, sonst wandert der Lernstand auf andere Karten.
- `account.ts` trennt mehrere Personen auf einem Gerät: Offen liegt immer nur ein Lernstand, die anderen liegen unter `delf-b2-stand:…`. Neue Schlüssel im localStorage, die mit `delf-b2` beginnen, gehören damit automatisch zur Person.
- `backup.ts` legt täglich eine Kopie des Lernstands in IndexedDB ab, sieben Tage zurück. Ist der Lernstand unlesbar, bietet `Rescue.tsx` sie an.
- Der Build schreibt `dateien.json`, die Liste, die `public/sw.js` für den Betrieb ohne Netz vorlädt.
- Der Lernstand liegt auf dem Gerät. Sind `VITE_SUPABASE_URL` und `VITE_SUPABASE_KEY` (Publishable Key) in `.env` gesetzt, gleicht `src/lib/sync.ts` ihn nach dem Login ab. `supabase/setup.sql` richtet das Projekt ein. Nie einen Secret Key eintragen.
- Konten erstellt man in der App unter «Profil» (`signUp` in `sync.ts`). Es funktioniert mit und ohne «Confirm email» in Supabase. Mit Bestätigung braucht es einen eigenen SMTP-Server, sonst gehen Mails nur an Mitglieder der Supabase-Organisation, und die Adresse der Seite muss unter «URL Configuration» stehen.
- «Passwort vergessen» (`requestPassword`) braucht den eigenen SMTP-Server, ohne ihn sagt die Seite, dass keine Mail möglich ist. Der Link aus der Mail führt ins Profil, `useMailLink` merkt ihn sich über das Neuladen hinweg. Das Passwort ändern geht angemeldet auch ohne Mail.
- «Konto löschen» ruft `konto_loeschen` in der Datenbank auf (`supabase/setup.sql`) und leert danach das Gerät.
- `src/views/Privacy.tsx` (`#/datenschutz`) sagt, was gespeichert wird, wo und wie lange. Bei jedem neuen Dienst und jeder neuen Art von Daten anpassen. Dort stehen auch Zustimmung zur KI (`settings.aiConsent`, ohne sie geht kein Text an Groq) und die Auskunft (`meine_daten` in der Datenbank).
- Die Datenbank räumt jede Nacht auf (`aufraeumen` mit pg_cron): Konten zwölf Monate nach der letzten Nutzung, gezählte Korrekturen nach 30 Tagen.
- `policy` in `vite.config.ts` erlaubt der fertigen Seite nur Verbindungen zu sich selbst und zu Supabase. Ein neuer Dienst muss dort dazu.
- `public/vorschau.jpg` ist das Bild, das beim Verschicken des Links erscheint (Angaben dazu in `index.html`).
- `src/lib/recognition.ts` lässt den Browser Gesprochenes mitschreiben (Web Speech API, freiwillig zuschaltbar). Auf Handys läuft die Erkennung anstelle der Aufnahme, weil sich beide das Mikrofon oft nicht teilen.
- Direkte Korrektur beim Schreiben: Wer angemeldet ist, schickt den Text an die Funktion `korrektur` bei Supabase (`supabase/korrektur.ts`), und die fragt Groq. Der Schlüssel steht nur dort als Geheimnis `GROQ_API_KEY`. `supabase/korrektur.sql` begrenzt auf 40 Korrekturen am Tag: 10 fest für Personen mit Vorrang (`korrektur_vorrang`), höchstens 5 für jede andere. Die Zahlen stehen in der Tabelle `korrektur_regeln`. Beide SQL-Dateien gehören zusammen, zuerst `setup.sql`. Ohne Anmeldung oder bei einem Ausfall geht es über Kopieren und Einfügen in der Claude-App.
- Der Auftrag an die KI steht in `src/lib/assignment.ts`. Nach einer Änderung `node scripts/funktion.mjs` ausführen und `supabase/functions/korrektur/index.ts` im Supabase-Dashboard neu einfügen. Der Workflow «KI-Korrektur testen» misst mit Testtexten, wie gut die Korrektur ist.

## Ton

Die Dateien in `public/audio` heissen nach Stimme und Text. Nach jeder Textänderung neu erzeugen, vorhandene bleiben unverändert:

```
node scripts/audio-list.mjs liste.json
python scripts/audio.py liste.json modellordner
```

Das Skript braucht `sherpa-onnx` 1.x (geprüft mit 1.13.8), mit 2.x läuft es nicht.

Fehlt eine Datei, liest die Stimme des Geräts.

## Fremde Bestandteile

- Stimmen «julie», «marc» und «paul»: Piper-Modell fr_FR-upmc-medium, Sprachdaten der Université Pierre et Marie Curie, CC BY-SA 4.0. Die Tondateien dieser Stimmen stehen unter derselben Lizenz.
- Stimme «claire»: Kokoro-82M, Apache 2.0.
- Einzelne Wörter, Debattenfragen und einzelne schwierige Sätze: Supertonic 3, Lizenz OpenRAIL-M.
- Wortliste `public/data/fr-1.txt`: aus dem Wörterbuch von Grammalecte (dictionary-fr), MPL 2.0, siehe `public/data/fr-LICENSE.txt`.
- Schriften Gabarito, Figtree und Literata: SIL Open Font License 1.1. Symbole: Lucide, ISC.
