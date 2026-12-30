import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { movedPages, pageMeta } from './src/routes/pageMeta.ts'

const SITE_URL = 'https://alca-mm.github.io/moon-esports'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * GitHub Pages answers unknown paths with status 404, so without these files every
 * subpage would be a 404 for search engines. Writes team.html, about.html, … with
 * their own title, description and canonical URL. Moved pages point at their new address.
 */
function staticRoutePages(): Plugin {
  return {
    name: 'static-route-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') return this.error('index.html missing from the bundle')
      const html = String(index.source)
      const home = pageMeta['/']
      for (const text of [home.title, home.description, `${SITE_URL}/"`]) {
        if (!html.includes(text)) this.error(`index.html does not contain "${text}"`)
      }
      const pages = Object.keys(pageMeta).filter((route) => route !== '/').map((route) => [route, route])
      for (const [route, canonical] of [...pages, ...Object.entries(movedPages)]) {
        const meta = pageMeta[canonical]
        this.emitFile({
          type: 'asset',
          fileName: `${route.slice(1)}.html`,
          source: html
            .replaceAll(home.title, () => escapeHtml(meta.title))
            .replaceAll(home.description, () => escapeHtml(meta.description))
            .replaceAll(`${SITE_URL}/"`, `${SITE_URL}${canonical}"`),
        })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRoutePages()],
  base: '/moon-esports/',
})
