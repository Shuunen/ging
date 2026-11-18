import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { uniqueMark } from 'shuutils/plugins'
import components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import vuetify from 'vite-plugin-vuetify'
import { cspNonce } from './src/plugins/csp-nonce.ts'

// https://vitejs.dev/config/
// oxlint-disable-next-line import/no-default-export
export default defineConfig({
  build: { reportCompressedSize: false },
  plugins: [
    vue(),
    tailwindcss(),
    vuetify(),
    components(),
    uniqueMark(),
    cspNonce(),
    // oxlint-disable-next-line new-cap
    VitePWA({
      // the manifest is public/manifest.webmanifest, linked from index.html
      manifest: false,
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'] },
    }),
  ],
  // dedicated ports, so apps never collide when running together
  preview: { port: 4102, strictPort: true },
  server: { port: 5102, strictPort: true },
})
