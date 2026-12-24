// Macht die Seite ohne Netz nutzbar. Dateien mit Hash im Namen und Ton ändern sich nie und kommen aus dem Speicher.
const pages = 'seite-1'
const files = 'dateien-1'

/** Legt schon beim ersten Besuch ab, was die Seite zum Starten braucht. */
async function prepare() {
  const response = await fetch('./', { cache: 'no-cache' })
  if (!response.ok) return
  const html = await response.clone().text()
  await (await caches.open(pages)).put(self.registration.scope, response)
  const assets = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((match) => match[1])
  await (await caches.open(files)).addAll([...assets, './data/fr.txt'])
}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(prepare())
})
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

async function fromCache(request) {
  const cache = await caches.open(files)
  // Skripte werden mit anderen Kopfzeilen angefragt, als sie beim Vorbereiten geladen wurden.
  const hit = await cache.match(request, { ignoreVary: true })
  if (hit) return hit
  const response = await fetch(request)
  if (response.ok) await cache.put(request, response.clone())
  return response
}

async function fromNetwork(request) {
  const cache = await caches.open(pages)
  try {
    const response = await fetch(request)
    if (response.ok) await cache.put(request, response.clone())
    return response
  } catch (error) {
    const hit = await cache.match(request, { ignoreSearch: true, ignoreVary: true })
    if (hit) return hit
    throw error
  }
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return
  const path = url.pathname
  event.respondWith(/\/(?:audio|assets|data)\//.test(path) ? fromCache(event.request) : fromNetwork(event.request))
})
