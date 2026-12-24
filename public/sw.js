// Macht die Seite ohne Netz nutzbar. Dateien mit Hash im Namen und Ton ändern sich nie und kommen aus dem Speicher.
const pages = 'seite-1'
// Ändert sich ein Ton oder das Wörterbuch unter gleichem Namen, muss diese Nummer steigen.
const files = 'dateien-2'

const scope = self.registration.scope

/** Legt ab, was die Seite zum Starten braucht, auch Teile, die sie erst später lädt. Bekanntes wird nicht neu geladen. */
async function prepare() {
  const [page, list] = await Promise.all([fetch('./', { cache: 'no-cache' }), fetch('./dateien.json', { cache: 'no-cache' })])
  if (!page.ok || !list.ok) return
  const wanted = [...(await list.json()), 'data/fr-1.txt'].map((path) => new URL(path, scope).href)
  const cache = await caches.open(files)
  const missing = []
  for (const url of wanted) if (!(await cache.match(url, { ignoreVary: true }))) missing.push(url)
  await cache.addAll(missing)
  // Erst wenn alle Teile da sind, gilt die neue Seite. Sonst fehlte ihr ohne Netz etwas.
  await (await caches.open(pages)).put(scope, page)
  return wanted
}

/** Entfernt Skripte früherer Fassungen und Speicher mit alter Nummer. Aktueller Ton bleibt liegen. */
async function tidy(wanted) {
  for (const name of await caches.keys()) if (name.startsWith('dateien-') && name !== files) await caches.delete(name)
  const cache = await caches.open(files)
  for (const request of await cache.keys()) if (request.url.startsWith(`${scope}assets/`) && !wanted.includes(request.url)) await cache.delete(request)
}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(prepare())
})
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
// Die Seite meldet sich nach dem Start: Dann läuft sicher die neue Fassung, und die alte darf weg.
self.addEventListener('message', (event) => {
  if (event.data !== 'gestartet') return
  event.waitUntil(
    prepare()
      .then((wanted) => wanted && tidy(wanted))
      .catch(() => undefined),
  )
})

/** Legt eine Kopie ab, ohne die Antwort aufzuhalten. Ist der Speicher voll, geht es ohne Kopie weiter. */
function keep(event, name, response) {
  if (!response.ok) return
  const copy = response.clone()
  event.waitUntil(
    caches
      .open(name)
      .then((cache) => cache.put(event.request, copy))
      .catch(() => undefined),
  )
}

async function fromCache(event) {
  const cache = await caches.open(files)
  // Skripte werden mit anderen Kopfzeilen angefragt, als sie beim Vorbereiten geladen wurden.
  const hit = await cache.match(event.request, { ignoreVary: true })
  if (hit) return hit
  const response = await fetch(event.request)
  keep(event, files, response)
  return response
}

/** Bei schwachem Netz nach drei Sekunden die abgelegte Seite, sonst wartet man im Zug vor einem leeren Bildschirm. */
async function fromNetwork(event) {
  const stored = async () => (await caches.open(pages)).match(event.request, { ignoreSearch: true, ignoreVary: true })
  const network = fetch(event.request).then((response) => {
    // Die Startseite legt nur prepare() ab, zusammen mit ihren Skripten.
    if (event.request.mode !== 'navigate') keep(event, pages, response)
    return response
  })
  const slow = new Promise((resolve) => setTimeout(resolve, 3000)).then(stored)
  try {
    return (await Promise.race([network, slow])) ?? (await network)
  } catch (error) {
    const hit = await stored()
    if (hit) return hit
    throw error
  }
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(scope)) return
  event.respondWith(/\/(?:audio|assets|data)\//.test(url.pathname) ? fromCache(event) : fromNetwork(event))
})
