/**
 * Static SEO checks: index.html head, JSON-LD, favicons, Open Graph image,
 * sitemap.xml and robots.txt.
 * Run with `npm run test:seo`.
 */
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const read = (file) => readFile(path.join(root, file), 'utf8')
const exists = async (file) => {
  try {
    const info = await stat(path.join(root, file))
    return info.size > 0
  } catch {
    return false
  }
}

let passed = 0
let failed = 0
const test = async (name, fn) => {
  try {
    await fn()
    passed++
    console.log('✓', name)
  } catch (error) {
    failed++
    console.error('✗', name, '\n   ', error.message)
    process.exitCode = 1
  }
}

const html = await read('index.html')

await test('index.html has title, description and keywords', async () => {
  assert.match(html, /<title>[^<]{20,}<\/title>/)
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1]
  assert.ok(description && description.length > 70, 'description missing or short')
  assert.match(html, /name="keywords"/)
  assert.match(html, /name="viewport"[^>]*width=device-width/)
})

await test('index.html has Open Graph + Twitter tags', async () => {
  for (const property of ['og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt']) {
    assert.match(html, new RegExp(`property="${property}"`), `missing ${property}`)
  }
  const image = html.match(/property="og:image"\s+content="([^"]+)"/)?.[1]
  assert.match(image, /^https:\/\/.+\/og-image\.png$/)
  assert.match(html, /name="twitter:card"/)
  assert.match(html, /<html lang="en" dir="ltr">/)
})

await test('favicons are linked and present', async () => {
  assert.match(html, /rel="icon"[^>]*href="\/favicon\.svg"/)
  assert.match(html, /rel="icon"[^>]*href="\/favicon-32\.png"/)
  assert.match(html, /rel="apple-touch-icon"[^>]*href="\/apple-touch-icon\.png"/)
  for (const file of ['public/favicon.svg', 'public/favicon-32.png', 'public/apple-touch-icon.png', 'public/og-image.png']) {
    assert.ok(await exists(file), `${file} is missing`)
  }
})

await test('JSON-LD is valid LocalBusiness structured data', async () => {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, 'JSON-LD block missing')
  const data = JSON.parse(match[1])

  assert.equal(data['@context'], 'https://schema.org')
  assert.equal(data['@type'], 'MovingCompany')
  assert.equal(data.name, 'Discount Movers & Packers')
  assert.equal(data.telephone, '+971505091592')
  assert.match(data.url, /^https:\/\//)
  assert.ok(Array.isArray(data.areaServed))
  assert.ok(data.areaServed.length >= 8, 'should list the 7 areas plus the country')

  const cityNames = data.areaServed.filter((entry) => entry['@type'] === 'City').map((entry) => entry.name)
  for (const city of ['Abu Dhabi', 'Al Ain', 'Dubai', 'Sharjah', 'Ras Al Khaimah', 'Fujairah', 'Ruwais']) {
    assert.ok(cityNames.includes(city), `areaServed missing ${city}`)
  }

  assert.ok(data.openingHoursSpecification?.[0]?.opens === '07:00')
  assert.ok(data.openingHoursSpecification?.[0]?.closes === '23:00')
  assert.equal(data.hasOfferCatalog.itemListElement.length, 4)
})

await test('sitemap.xml lists every indexable route', async () => {
  const sitemap = await read('public/sitemap.xml')
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/)
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/)

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.ok(locs.length === new Set(locs).size, 'duplicate URLs in sitemap')
  assert.ok(locs.length >= 18, `expected at least 18 URLs, found ${locs.length}`)

  const paths = locs.map((loc) => new URL(loc).pathname)
  for (const expected of [
    '/',
    '/services',
    '/services/packing',
    '/services/shifting',
    '/services/handyman',
    '/services/furniture-moving',
    '/areas',
    '/areas/abu-dhabi',
    '/areas/al-ain',
    '/areas/dubai',
    '/areas/sharjah',
    '/areas/ras-al-khaimah',
    '/areas/fujairah',
    '/areas/ruwais',
    '/gallery',
    '/about',
    '/quote',
    '/contact',
  ]) {
    assert.ok(paths.includes(expected), `sitemap missing ${expected}`)
  }
  assert.ok(!paths.includes('/404'), '404 must not be in the sitemap')
})

await test('robots.txt allows crawling and points at the sitemap', async () => {
  const robots = await read('public/robots.txt')
  assert.match(robots, /User-agent: \*/)
  assert.match(robots, /Allow: \//)
  assert.match(robots, /Sitemap: https:\/\/[^\s]+\/sitemap\.xml/)
})

await test('SPA fallback file is present for static hosts', async () => {
  assert.ok(await exists('public/_redirects'))
})

console.log(`\n${passed} SEO tests passed${failed ? `, ${failed} failed` : ''}`)
