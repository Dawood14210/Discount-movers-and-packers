/**
 * DOM tests: every internal link, the language toggle and the quote form.
 * Run with `npm run test:dom` (builds the harness with vite first).
 */
import assert from 'node:assert/strict'
import { createDom } from './setup-dom.mjs'

createDom()
const { mountApp, ROUTES, act } = await import('../.test-build/harness.js')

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

/** Wait for lazy chunks + effects to settle. */
const settle = async (ms = 60) => {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms))
  })
}

const mount = async (path, lang = 'en') => {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = mountApp(container, path, lang)
  await settle()
  return { container, ...app }
}

const click = async (element) => {
  await act(async () => {
    element.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  })
  await settle(40)
}

const setValue = async (element, value) => {
  const proto = element.tagName === 'SELECT' ? window.HTMLSelectElement : element.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement : window.HTMLInputElement
  const setter = Object.getOwnPropertyDescriptor(proto.prototype, 'value').set
  await act(async () => {
    setter.call(element, value)
    element.dispatchEvent(new window.Event('input', { bubbles: true }))
    element.dispatchEvent(new window.Event('change', { bubbles: true }))
  })
}

// ---------------------------------------------------------------- links
const KNOWN_STATIC = new Set(ROUTES.filter((route) => !route.startsWith('/this-page')))
const isKnownInternal = (href) => {
  const clean = href.split('#')[0].split('?')[0]
  if (!clean.startsWith('/')) return false
  return KNOWN_STATIC.has(clean)
}

/** In-page anchors (#main-content, #packing, …) must point at a real element. */
const anchorTargetExists = (container, href) => {
  const id = href.slice(1)
  if (!id) return true
  return [...container.querySelectorAll('[id]')].some((node) => node.id === id)
}

const externalLinkChecks = (href, label) => {
  if (href.startsWith('tel:')) {
    assert.equal(href, 'tel:+971505091592', `${label}: tel link must be the UAE number`)
    return true
  }
  if (href.startsWith('mailto:')) {
    assert.match(href, /^mailto:[^\s@]+@[^\s@]+\.[a-z]+$/i, `${label}: malformed mailto`)
    return true
  }
  if (href.startsWith('https://wa.me/')) {
    const url = new URL(href)
    assert.equal(url.pathname, '/971505091592', `${label}: wrong WhatsApp number`)
    return true
  }
  if (href.startsWith('https://')) {
    assert.doesNotThrow(() => new URL(href), `${label}: malformed url`)
    return true
  }
  throw new Error(`${label}: unexpected link scheme ${href}`)
}

const collectLinks = (container) =>
  [...container.querySelectorAll('a[href]')].map((a) => ({
    href: a.getAttribute('href'),
    label: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 40),
  }))

for (const lang of ['en', 'ar']) {
  await test(`every link on every page resolves (${lang})`, async () => {
    let checked = 0
    for (const route of ROUTES) {
      const { container, unmount } = await mount(route, lang)
      const links = collectLinks(container)
      assert.ok(links.length > 10, `${route}: expected links, found ${links.length}`)
      for (const { href, label } of links) {
        if (href.startsWith('#')) {
          assert.ok(anchorTargetExists(container, href), `${route} (${lang}): dangling anchor "${href}"`)
        } else if (href.startsWith('/')) {
          assert.ok(isKnownInternal(href), `${route} (${lang}): broken internal link "${href}" on "${label}"`)
        } else {
          externalLinkChecks(href, `${route} (${lang}) "${label}"`)
        }
        checked++
      }
      unmount()
      container.remove()
    }
    console.log(`    checked ${checked} links across ${ROUTES.length} routes`)
  })
}

await test('every in-app route renders a known heading', async () => {
  for (const route of ROUTES) {
    const { container, unmount } = await mount(route, 'en')
    const h1 = container.querySelector('h1')
    assert.ok(h1, `${route}: missing <h1>`)
    assert.ok(h1.textContent.trim().length > 2, `${route}: empty <h1>`)
    assert.ok(container.querySelector('header'), `${route}: missing header`)
    assert.ok(container.querySelector('footer'), `${route}: missing footer`)
    assert.ok(
      container.querySelector('[aria-label="Chat with us on WhatsApp"]'),
      `${route}: missing floating WhatsApp button`,
    )
    assert.ok(container.querySelector('#cta-banner-heading'), `${route}: missing closing CTA banner`)
    unmount()
    container.remove()
  }
})

await test('unknown routes render the 404 page', async () => {
  const { container, unmount } = await mount('/this-page-does-not-exist', 'en')
  assert.match(container.querySelector('h1').textContent, /Page not found/i)
  assert.equal(document.title, 'Page not found | Discount Movers & Packers')
  unmount()
  container.remove()
})

// -------------------------------------------------- language toggle
await test('language toggle switches to Arabic, flips dir and persists', async () => {
  window.localStorage.clear()
  document.documentElement.lang = 'en'
  document.documentElement.dir = 'ltr'

  const { container, unmount } = await mount('/', 'en')
  assert.match(container.querySelector('h1').textContent, /Moving made simple/i, 'English hero headline missing')
  assert.ok(container.textContent.includes('Call Now'), 'English CTA missing')

  // The segmented toggle exposes both options; "العربية" switches to Arabic.
  const arabicButton = [...container.querySelectorAll('button')].find(
    (b) => b.getAttribute('lang') === 'ar' || b.textContent.trim() === 'ع',
  )
  assert.ok(arabicButton, 'Arabic language button not found')
  await click(arabicButton)

  assert.equal(document.documentElement.lang, 'ar', 'html lang should be ar')
  assert.equal(document.documentElement.dir, 'rtl', 'html dir should be rtl')
  assert.equal(window.localStorage.getItem('dmp:lang'), 'ar', 'language should persist')
  assert.ok(container.textContent.includes('اتصل الآن'), 'Arabic CTA missing after switch')
  assert.ok(!container.textContent.includes('Call Now'), 'English CTA still visible after switch')
  assert.match(document.title, /نقل وتغليف|ديسكاونت/, 'Arabic title not applied')

  // Switch back with the compact/segmented EN button.
  const englishButton = [...container.querySelectorAll('button')].find((b) => b.textContent.trim() === 'EN')
  assert.ok(englishButton, 'English language button not found')
  await click(englishButton)

  assert.equal(document.documentElement.lang, 'en')
  assert.equal(document.documentElement.dir, 'ltr')
  assert.equal(window.localStorage.getItem('dmp:lang'), 'en')
  assert.ok(container.textContent.includes('Call Now'))

  unmount()
  container.remove()
})

await test('compact toggle (mobile) switches language too', async () => {
  const { container, unmount } = await mount('/quote', 'en')
  const compact = [...container.querySelectorAll('button')].find((b) =>
    (b.getAttribute('aria-label') ?? '').includes('Switch language'),
  )
  assert.ok(compact, 'compact language toggle not found in header')
  await click(compact)
  assert.equal(document.documentElement.dir, 'rtl')
  assert.ok(container.querySelector('h1').textContent.includes('عرض سعر'))
  unmount()
  container.remove()
  window.localStorage.clear()
  document.documentElement.lang = 'en'
  document.documentElement.dir = 'ltr'
})

// ------------------------------------------------------- quote form
await test('quote form blocks submission when empty and shows errors', async () => {
  window.__opened.length = 0
  const { container, unmount } = await mount('/quote', 'en')
  const form = container.querySelector('form')
  assert.ok(form, 'quote form not found')

  await act(async () => {
    form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }))
  })
  await settle(30)

  const alerts = [...container.querySelectorAll('[role="alert"]')].map((n) => n.textContent.trim())
  assert.equal(alerts.length, 9, `expected 9 field errors, got ${alerts.length}: ${alerts.join(' | ')}`)
  assert.equal(window.__opened.length, 0, 'WhatsApp must not open for an invalid form')
  assert.ok(!container.textContent.includes('Your request is ready'), 'success panel shown on invalid submit')

  const invalidFields = [...container.querySelectorAll('[aria-invalid="true"]')]
  assert.equal(invalidFields.length, 9, 'fields should be marked aria-invalid')

  unmount()
  container.remove()
})

await test('quote form validates the phone number format', async () => {
  const { container, unmount } = await mount('/quote', 'en')
  const phone = container.querySelector('input[name="phone"]')
  await setValue(phone, '12345')
  await act(async () => {
    container.querySelector('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }))
  })
  await settle(30)
  const phoneError = container
    .querySelector('input[name="phone"]')
    .closest('div')
    .querySelector('[role="alert"]')
  assert.match(phoneError.textContent, /UAE number/i)
  assert.equal(window.__opened.length, 0)
  unmount()
  container.remove()
})

await test('valid submission opens WhatsApp with every detail and shows success', async () => {
  window.__opened.length = 0
  const { container, unmount } = await mount('/quote', 'en')

  const values = {
    name: 'Ahmed Khan',
    phone: '050 509 1592',
    service: 'shifting',
    fromEmirate: 'dubai',
    fromArea: 'Business Bay',
    toEmirate: 'abu-dhabi',
    toArea: 'Al Reem Island',
    date: '2030-06-12',
    propertySize: '2br',
    notes: 'Third floor, no lift.',
  }

  for (const [name, value] of Object.entries(values)) {
    const field = container.querySelector(`[name="${name}"]`)
    assert.ok(field, `field ${name} missing`)
    await setValue(field, value)
  }

  await act(async () => {
    container.querySelector('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }))
  })
  await settle(40)

  assert.equal(window.__opened.length, 1, 'WhatsApp should open exactly once')
  const { href, target } = window.__opened[0]
  assert.equal(target, '_blank')
  const url = new URL(href)
  assert.equal(url.origin + url.pathname, 'https://wa.me/971505091592')

  const text = url.searchParams.get('text')
  for (const expected of [
    'Name: Ahmed Khan',
    'Phone: +971 50 509 1592',
    'Service: Shifting',
    'Moving from: Dubai — Business Bay',
    'Moving to: Abu Dhabi — Al Reem Island',
    'Moving date: 12 Jun 2030',
    'Property size: 2 bedrooms',
    'Notes: Third floor, no lift.',
  ]) {
    assert.ok(text.includes(expected), `WhatsApp message missing "${expected}"\n---\n${text}`)
  }

  // Success panel
  const status = container.querySelector('[role="status"]')
  assert.ok(status, 'success panel not rendered')
  assert.match(status.textContent, /Your request is ready/)
  assert.ok(
    status.querySelector('a[href^="https://wa.me/"]'),
    'success panel should link back to WhatsApp',
  )

  // "Send another request" clears the form
  const again = [...status.querySelectorAll('button')].find((b) => /send another/i.test(b.textContent))
  assert.ok(again, 'reset button missing')
  await click(again)
  assert.equal(container.querySelector('input[name="name"]').value, '')
  assert.equal(container.querySelector('[role="status"]'), null)

  unmount()
  container.remove()
})

await test('quote form message is localised in Arabic', async () => {
  window.__opened.length = 0
  const { container, unmount } = await mount('/quote', 'ar')
  const values = {
    name: 'أحمد',
    phone: '+971 50 509 1592',
    service: 'packing',
    fromEmirate: 'sharjah',
    fromArea: 'النهدة',
    toEmirate: 'dubai',
    toArea: 'ديرة',
    date: '2030-06-12',
    propertySize: 'studio',
  }
  for (const [name, value] of Object.entries(values)) {
    await setValue(container.querySelector(`[name="${name}"]`), value)
  }
  await act(async () => {
    container.querySelector('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }))
  })
  await settle(40)

  assert.equal(window.__opened.length, 1)
  const text = new URL(window.__opened[0].href).searchParams.get('text')
  assert.ok(text.includes('طلب عرض سعر جديد'), 'Arabic heading missing')
  assert.ok(text.includes('الاسم: أحمد'))
  assert.ok(text.includes('الانتقال من: الشارقة — النهدة'))
  assert.ok(text.includes('+971 50 509 1592'))
  unmount()
  container.remove()
  window.localStorage.clear()
})

await test('quote form is embedded and reachable from every CTA', async () => {
  const { container, unmount } = await mount('/', 'en')
  const quoteLinks = [...container.querySelectorAll('a[href="/quote"]')]
  assert.ok(quoteLinks.length >= 2, 'home page should link to /quote from hero and CTA')
  unmount()
  container.remove()
})

// -------------------------------------------------------------- SEO meta
await test('every route sets a unique title, description and Open Graph tags', async () => {
  const seenTitles = new Map()
  const seenDescriptions = new Map()

  for (const route of ROUTES) {
    const { container, unmount } = await mount(route, 'en')

    const title = document.title
    assert.ok(title.length >= 20 && title.length <= 75, `${route}: title length ${title.length} — "${title}"`)

    const description = document.head.querySelector('meta[name="description"]')?.getAttribute('content')
    assert.ok(description, `${route}: missing meta description`)
    assert.ok(
      description.length >= 70 && description.length <= 320,
      `${route}: description length ${description.length}`,
    )

    const keywords = document.head.querySelector('meta[name="keywords"]')?.getAttribute('content') ?? ''
    assert.ok(keywords.length > 10, `${route}: missing keywords`)

    const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
    assert.match(canonical, /^https:\/\/[^/]+/, `${route}: missing canonical`)
    assert.ok(
      document.head.querySelector('meta[property="og:title"]'),
      `${route}: missing og:title`,
    )
    assert.equal(
      document.head.querySelector('meta[property="og:title"]').getAttribute('content'),
      title,
      `${route}: og:title should match the page title`,
    )
    const ogImage = document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')
    assert.match(ogImage, /^https:\/\/.+\/og-image\.png$/, `${route}: bad og:image`)
    assert.ok(document.head.querySelector('meta[property="og:url"]'), `${route}: missing og:url`)
    assert.ok(document.head.querySelector('meta[name="twitter:card"]'), `${route}: missing twitter card`)

    const robots = document.head.querySelector('meta[name="robots"]')?.getAttribute('content') ?? ''
    if (route.startsWith('/this-page')) {
      assert.match(robots, /noindex/, '404 must be noindex')
    } else {
      assert.match(robots, /index/, `${route}: should be indexable`)
      if (seenTitles.has(title)) throw new Error(`${route}: duplicate title with ${seenTitles.get(title)}`)
      if (seenDescriptions.has(description))
        throw new Error(`${route}: duplicate description with ${seenDescriptions.get(description)}`)
      seenTitles.set(title, route)
      seenDescriptions.set(description, route)
    }

    unmount()
    container.remove()
  }
})

await test('keywords target the requested search phrases', async () => {
  const required = {
    '/': 'movers and packers Dubai',
    '/areas/abu-dhabi': 'furniture shifting Abu Dhabi',
    '/areas/dubai': 'movers and packers Dubai',
    '/services/shifting': 'house moving UAE',
  }
  for (const [route, phrase] of Object.entries(required)) {
    const { container, unmount } = await mount(route, 'en')
    const keywords = document.head.querySelector('meta[name="keywords"]').getAttribute('content')
    const haystack = `${keywords} ${document.title} ${document.head.querySelector('meta[name="description"]').getAttribute('content')}`
    assert.ok(
      haystack.toLowerCase().includes(phrase.toLowerCase()),
      `${route}: expected phrase "${phrase}" in title/description/keywords`,
    )
    unmount()
    container.remove()
  }
})

// ---------------------------------------------------------- images / a11y
await test('all images have alt text and lazy loading', async () => {
  for (const route of ['/', '/gallery', '/about', '/areas', '/services']) {
    const { container, unmount } = await mount(route, 'en')
    const images = [...container.querySelectorAll('img')]
    for (const img of images) {
      assert.ok(img.hasAttribute('alt'), `${route}: <img src="${img.getAttribute('src')}"> has no alt`)
      const alt = img.getAttribute('alt').trim()
      // Decorative images are allowed an empty alt; informative ones need real text.
      assert.ok(alt.length === 0 || alt.length > 3, `${route}: alt text too short ("${alt}")`)
      assert.ok(img.getAttribute('width') && img.getAttribute('height'), `${route}: image missing dimensions`)
    }

    // Exactly the above-the-fold photo may load eagerly (with high priority);
    // everything below the fold must be lazy.
    const eager = images.filter((img) => img.getAttribute('loading') !== 'lazy')
    assert.ok(eager.length <= 1, `${route}: ${eager.length} images are not lazy-loaded`)
    for (const img of eager) {
      assert.equal(img.getAttribute('fetchpriority'), 'high', `${route}: eager image should be high priority`)
      assert.ok(img.getAttribute('alt').length > 3, `${route}: the hero image needs real alt text`)
    }
    if (route === '/gallery') {
      assert.ok(images.length >= 8, 'gallery should render at least 8 photos')
      const alts = images.map((img) => img.getAttribute('alt'))
      assert.equal(new Set(alts).size, alts.length, 'gallery alts should be unique')
    }
    unmount()
    container.remove()
  }
})

console.log(`\n${passed} DOM tests passed${failed ? `, ${failed} failed` : ''}`)
