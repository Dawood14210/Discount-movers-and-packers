/**
 * Writes public/sitemap.xml and public/robots.txt from the PAGE_META table in
 * src/lib/seo.js, so the sitemap can never drift from the routes.
 *
 * Run with: npm run sitemap   (also runs automatically before `npm run build`)
 */
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { PAGE_META, SITE_URL } from '../src/lib/seo.js'

const publicDir = path.join(process.cwd(), 'public')

// Every language-specific page key, de-duplicated by path (both languages share a URL).
const pages = new Map()
for (const table of Object.values(PAGE_META)) {
  for (const [key, entry] of Object.entries(table)) {
    if (entry.noindex) continue
    if (!pages.has(entry.path)) pages.set(entry.path, { path: entry.path, prio: 0.5 })
  }
}

// Simple priority hints: home first, hub pages next, detail pages after.
const priorityFor = (routePath) => {
  if (routePath === '/') return '1.0'
  if (['/quote', '/services', '/areas', '/contact'].includes(routePath)) return '0.9'
  if (routePath.startsWith('/services/') || routePath.startsWith('/areas/')) return '0.8'
  return '0.6'
}

const today = new Date().toISOString().slice(0, 10)
const urls = [...pages.values()]
  .sort((a, b) => Number(priorityFor(b.path)) - Number(priorityFor(a.path)) || a.path.localeCompare(b.path))
  .map(({ path: routePath }) => {
    const loc = `${SITE_URL}${routePath === '/' ? '' : routePath}`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priorityFor(routePath)}</priority>`,
      '  </url>',
    ].join('\n')
  })
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

await writeFile(path.join(publicDir, 'sitemap.xml'), sitemap)
await writeFile(path.join(publicDir, 'robots.txt'), robots)
console.log(`Wrote public/sitemap.xml (${pages.size} URLs) and public/robots.txt`)
