import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { renderPage } from './src/page'

// Writes the copy into the HTML at build time, so each language is a real static page.
const staticPages: Plugin = {
  name: 'static-pages',
  transformIndexHtml: {
    order: 'pre',
    handler: (html, ctx) => renderPage(html, /[\\/]id[\\/]/.test(ctx.filename) ? 'id' : 'en'),
  },
}

export default defineConfig({
  base: './',
  plugins: [staticPages],
  build: {
    rolldownOptions: {
      input: {
        en: resolve(import.meta.dirname, 'index.html'),
        id: resolve(import.meta.dirname, 'id/index.html'),
      },
    },
  },
})
