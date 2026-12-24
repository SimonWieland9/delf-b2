// Macht die Seite ohne Netz nutzbar. Dateien mit Hash im Namen und Ton ändern sich nie und kommen aus dem Speicher.
const pages = 'seite-1'
// Ändert sich ein Ton oder das Wörterbuch unter gleichem Namen, muss diese Nummer steigen.
const files = 'dateien-1'

/** Legt schon beim ersten Besuch ab, was die Seite zum Starten braucht. */
async function prepare() {
  const response = await fetch('./', { cache: 'no-cache' })
  if (!response.ok) return
  const html = await response.clone().text()
  await (await caches.open(pages)).put(self.registration.scope, response)
  const assets = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((match) => match[1])
  const cache = await caches.open(files)
  await cache.addAll([...assets, './data/fr-1.txt'])
  // Die Schriften stehen nur im Stylesheet, ihre Pfade gelten von dort aus.
  const fonts = []
  for (const asset of assets.filter((path) => path.endsWith('.css'))) {
    const css = await (await cache.match(asset)).text()
    for (const match of css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) fonts.push(new URL(match[1], new URL(asset, self.registration.scope)).href)
  }
  await cache.addAll(fonts)
}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(prepare())
})
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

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

async function fromNetwork(event) {
  try {
    const response = await fetch(event.request)
    keep(event, pages, response)
    return response
  } catch (error) {
    const hit = await (await caches.open(pages)).match(event.request, { ignoreSearch: true, ignoreVary: true })
    if (hit) return hit
    throw error
  }
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return
  event.respondWith(/\/(?:audio|assets|data)\//.test(url.pathname) ? fromCache(event) : fromNetwork(event))
})
