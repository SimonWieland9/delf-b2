// Schreibt die Liste aller Sprechtexte als JSON: node scripts/audio-list.mjs ziel.json
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { audioList } = await server.ssrLoadModule('/scripts/audio-list.ts')
writeFileSync(process.argv[2], JSON.stringify(audioList()))
await server.close()
