# Lernplattform DELF B2

Web-App für eine Lernende, Prüfung am 20. März 2027. Stand: Kern.

- `npm run dev` startet lokal, `npm test` prüft Inhalte und Lernlogik, `npm run build` erstellt `dist/`.
- `src/content` enthält alle Aufgaben. Sie sind selbst verfasst, keine offiziellen Prüfungsaufgaben.
- `src/lib` enthält die Lernlogik ohne Oberfläche.
- Der Lernstand liegt auf dem Gerät. Sind `VITE_SUPABASE_URL` und `VITE_SUPABASE_KEY` (Publishable Key) in `.env` gesetzt, gleicht `src/lib/sync.ts` ihn nach dem Login ab. `supabase/setup.sql` richtet das Projekt ein. Nie einen Secret Key eintragen.
- KI wird mit `setAsk` in `src/lib/ai.ts` zugeschaltet. Ohne KI läuft die Korrektur über Kopieren und Einfügen in der Claude-App.
