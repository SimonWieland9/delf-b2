// Fasst supabase/korrektur.ts zu einer Datei zusammen, die man im Supabase-Dashboard einfügen kann: node scripts/funktion.mjs
import { writeFile } from 'node:fs/promises'
import { build } from 'vite'

export async function bundle() {
  const { output } = await build({
    configFile: false,
    publicDir: false,
    logLevel: 'error',
    build: { write: false, minify: false, target: 'es2022', lib: { entry: 'supabase/korrektur.ts', formats: ['es'] } },
  }).then((result) => (Array.isArray(result) ? result[0] : result))
  return `// Erzeugt aus supabase/korrektur.ts mit «node scripts/funktion.mjs». Hier nichts von Hand ändern.\n${output[0].code}`
}

if (process.argv[1]?.endsWith('funktion.mjs')) await writeFile('supabase/functions/korrektur/index.ts', await bundle())
