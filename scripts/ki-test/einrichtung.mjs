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
// Erwartet: 42501
await call('Datenauskunft', '/rest/v1/rpc/meine_daten', { method: 'POST', body: '{}' })
await call('Aufräumen gesperrt', '/rest/v1/rpc/aufraeumen', { method: 'POST', body: '{}' })
// Erwartet: 42501. PGRST205 heisst: Die neue Verteilung aus korrektur.sql fehlt.
await call('Verteilung gesperrt', '/rest/v1/korrektur_regeln?select=*', { method: 'GET' })
await call('Vorrang gesperrt', '/rest/v1/korrektur_vorrang?select=*', { method: 'GET' })

// Erwartet: 200 null, denn den Code gibt es nicht. PGRST202 heisst: supabase/setup.sql noch einmal ausführen.
await call('Wochenbericht', '/rest/v1/rpc/wochenbericht_lesen', { method: 'POST', body: JSON.stringify({ mein_code: 'gibt-es-nicht' }) })
// Erwartet: 42501
await call('Wochenbericht gesperrt', '/rest/v1/wochenbericht?select=code', { method: 'GET' })

// Öffentliche Einstellungen der Anmeldung
const settings = await (await fetch(`${url}/auth/v1/settings`, { headers: { apikey } })).json()
console.log(`Neue Konten: ${settings.disable_signup ? 'gesperrt' : 'möglich'}`)
console.log(`Bestätigung per Mail: ${settings.mailer_autoconfirm ? 'aus, man ist sofort angemeldet' : 'an, das braucht einen eigenen Mailversand'}`)

// Region der Datenbank, steht auf der Seite «Datenschutz». Amazon veröffentlicht, welche Adressen zu welcher Region gehören.
const { resolve6 } = await import('node:dns/promises')
const bits = (address) => {
  const [head, tail = ''] = address.split('::')
  const left = head.split(':')
  const right = tail ? tail.split(':') : []
  const words = address.includes('::') ? [...left, ...Array(8 - left.length - right.length).fill('0'), ...right] : left
  return words.map((word) => parseInt(word || '0', 16).toString(2).padStart(16, '0')).join('')
}
try {
  const [address] = await resolve6(`db.${new URL(url).hostname}`)
  const { ipv6_prefixes: ranges } = await (await fetch('https://ip-ranges.amazonaws.com/ip-ranges.json')).json()
  const hits = ranges.filter(({ ipv6_prefix: range }) => {
    const [start, length] = range.split('/')
    return bits(address).startsWith(bits(start).slice(0, Number(length)))
  })
  console.log(`Region der Datenbank: ${[...new Set(hits.map(({ region }) => region))].join(', ') || 'unbekannt'}`)
} catch (error) {
  console.log(`Region der Datenbank: nicht zu ermitteln (${error.message})`)
}
