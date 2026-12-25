import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/** Liste aller erzeugten Dateien. Der Service Worker legt sie ab, damit auch später geladene Teile ohne Netz da sind. */
const fileList = (): Plugin => ({
  name: 'dateiliste',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((name) => name.startsWith('assets/'))
    this.emitFile({ type: 'asset', fileName: 'dateien.json', source: JSON.stringify(files) })
  },
})

/** Erlaubt der fertigen Seite nur Verbindungen zu sich selbst und zu Supabase. Beim Entwickeln braucht Vite mehr. */
const policy = (): Plugin => ({
  name: 'schutzregeln',
  apply: 'build',
  transformIndexHtml(html) {
    const { VITE_SUPABASE_URL: server = '' } = loadEnv('production', process.cwd())
    const rules = [
      "default-src 'self'",
      `connect-src 'self' ${server}`,
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "media-src 'self' data: blob:",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'self'",
    ]
    const meta = (attributes: Record<string, string>) => ({ tag: 'meta', attrs: attributes, injectTo: 'head-prepend' as const })
    return { html, tags: [meta({ 'http-equiv': 'Content-Security-Policy', content: rules.join('; ') }), meta({ name: 'referrer', content: 'no-referrer' })] }
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), fileList(), policy()],
  build: {
    chunkSizeWarningLimit: 1500,
    rolldownOptions: {
      output: {
        // Getrennt, weil sie sich selten gemeinsam ändern: So lädt eine neue Fassung nur, was wirklich neu ist.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules\/(react|react-dom|scheduler)\// },
            { name: 'inhalt', test: /src\/content\// },
          ],
        },
      },
    },
  },
})
