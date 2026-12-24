import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Liste aller erzeugten Dateien. Der Service Worker legt sie ab, damit auch später geladene Teile ohne Netz da sind. */
const fileList = (): Plugin => ({
  name: 'dateiliste',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((name) => name.startsWith('assets/'))
    this.emitFile({ type: 'asset', fileName: 'dateien.json', source: JSON.stringify(files) })
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), fileList()],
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
