// Prüft ohne Anmeldung, ob bei Supabase alles für Konten und direkte Korrektur eingerichtet ist: node --env-file=.env scripts/ki-test/einrichtung.mjs
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_KEY: apikey } = process.env

async function call(name, path, init) {
  const antwort = await fetch(url + path, { ...init, headers: { apikey, 'Content-Type': 'application/json' } })
  console.log(`${name}: ${antwort.status} ${(await antwort.text()).slice(0, 300)}`)
}

// Erwartet: 200 bereit
await call('Funktion und Schlüssel', '/functions/v1/korrektur', { method: 'OPTIONS' })
// Erwartet: abgelehnt, weil niemand angemeldet ist
await call('Funktion ohne Anmeldung', '/functions/v1/korrektur', { method: 'POST', body: JSON.stringify({ task: 'Test', text: 'Bonjour.' }) })
// Erwartet: 42501, die Funktion gibt es, sie ist aber gesperrt. PGRST202 heisst: SQL fehlt.
await call('Tageslimit', '/rest/v1/rpc/korrektur_zaehlen', { method: 'POST', body: '{}' })
await call('Zahlen gesperrt', '/rest/v1/korrektur_nutzung?select=*', { method: 'GET' })
// Zum Vergleich: Diese Tabelle gibt es sicher, sie ist ohne Anmeldung ebenso gesperrt.
await call('Lernstand gesperrt', '/rest/v1/learning_state?select=user_id', { method: 'GET' })
// Erwartet: 42501, die Funktion gibt es, sie ist aber gesperrt. PGRST202 heisst: supabase/setup.sql noch einmal ausführen.
await call('Konto löschen', '/rest/v1/rpc/konto_loeschen', { method: 'POST', body: '{}' })

// Öffentliche Einstellungen der Anmeldung
const settings = await (await fetch(`${url}/auth/v1/settings`, { headers: { apikey } })).json()
console.log(`Neue Konten: ${settings.disable_signup ? 'gesperrt' : 'möglich'}`)
console.log(`Bestätigung per Mail: ${settings.mailer_autoconfirm ? 'aus, man ist sofort angemeldet' : 'an, das braucht einen eigenen Mailversand'}`)
