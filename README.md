# Lernplattform DELF B2

Web-App für eine Lernende, Prüfung am 20. März 2027. Stand: Kern.

- `npm run dev` startet lokal, `npm test` prüft Inhalte und Lernlogik, `npm run build` erstellt `dist/`.
- `src/content` enthält alle Aufgaben. Sie sind selbst verfasst, keine offiziellen Prüfungsaufgaben.
- `src/lib` enthält die Lernlogik ohne Oberfläche.
- Speicher (`Storage` in `src/lib/store.ts`) und KI (`setAsk` in `src/lib/ai.ts`) sind austauschbar. Ohne KI läuft die Korrektur über Kopieren und Einfügen in der Claude-App.
