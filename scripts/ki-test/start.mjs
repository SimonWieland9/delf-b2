// Lässt die Testtexte von den Gratismodellen bei Groq korrigieren: GROQ_API_KEY=… node scripts/ki-test/start.mjs
import { createServer } from 'vite'

const key = process.env.GROQ_API_KEY
if (!key) throw new Error('GROQ_API_KEY fehlt.')
const modelle = (process.env.MODELLE || 'openai/gpt-oss-120b,qwen/qwen3.8-27b').split(',')
const anzahl = Number(process.env.ANZAHL || 99)
const aufwand = process.env.AUFWAND || 'medium'
const warte = (sekunden) => new Promise((fertig) => setTimeout(fertig, sekunden * 1000))

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { texte, auftrag, bewerte, schema } = await server.ssrLoadModule('/scripts/ki-test/auswertung.ts')

async function frage(modell, test) {
  for (let versuch = 1; versuch <= 4; versuch++) {
    const antwort = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: modell,
        messages: [{ role: 'user', content: auftrag(test) }],
        max_completion_tokens: 7000,
        ...(modell.includes('gpt-oss') ? { reasoning_effort: aufwand } : {}),
        response_format: { type: 'json_schema', json_schema: { name: 'korrektur', strict: true, schema: schema(test.art) } },
      }),
    })
    const daten = await antwort.json().catch(() => ({}))
    if (antwort.ok) return daten
    // Manchmal bricht das Modell mitten im JSON ab, ein zweiter Versuch gelingt meist.
    if (antwort.status === 400 && /JSON/.test(daten.error?.message ?? '')) {
      console.log(`${modell} ${test.id}: kein gültiges JSON, Versuch ${versuch}`)
      await warte(45)
      continue
    }
    if (antwort.status !== 429 && antwort.status < 500) throw new Error(`${antwort.status}: ${daten.error?.message}`)
    await warte(Number(antwort.headers.get('retry-after')) || 60)
  }
  throw new Error('Nach vier Versuchen keine Antwort')
}

async function pruefe(modell) {
  const zeilen = []
  for (const test of texte.slice(0, anzahl)) {
    const start = Date.now()
    try {
      const daten = await frage(modell, test)
      const ergebnis = bewerte(test, daten.choices[0].message.content)
      zeilen.push({ modell, id: test.id, ...ergebnis, tokens: daten.usage?.total_tokens, sekunden: (Date.now() - start) / 1000 })
    } catch (error) {
      zeilen.push({ modell, id: test.id, ausfall: error.message })
    }
    console.log(JSON.stringify(zeilen.at(-1)))
    // Gratis sind 8000 Tokens pro Minute und Modell erlaubt.
    await warte(45)
  }
  return zeilen
}

const alle = (await Promise.all(modelle.map(pruefe))).flat()
for (const modell of modelle) {
  const eigene = alle.filter((zeile) => zeile.modell === modell)
  const summe = (feld) => eigene.reduce((zahl, zeile) => zahl + (zeile[feld]?.length ?? 0), 0)
  console.log(
    `SUMME ${modell}: gefunden ${summe('gefunden')}, verpasst ${summe('verpasst')}, zusätzlich ${summe('zusaetzlich')}, Ausfälle ${eigene.filter((zeile) => zeile.ausfall).length}`,
  )
}
await server.close()
