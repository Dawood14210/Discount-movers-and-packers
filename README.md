# Discount Movers & Packers — website

Marketing site for **Discount Movers & Packers**, a moving and packing company in the UAE.
Built with **React 19 + Vite + Tailwind CSS v4**, mobile-first, and fully bilingual
(English / Arabic with RTL).

> **Status:** feature-complete. All pages, the quote form, bilingual copy, SEO metadata,
> structured data, sitemap and tests are in place. The only remaining work is swapping
> placeholders for real content — see **Before launch** at the end.

---

## Quick start

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # sitemap + production build in dist/
npm run preview        # preview the production build

npm run test           # quote logic (phone, validation, WhatsApp message)
npm run test:dom       # every link, the language toggle and the quote form (jsdom)
npm run test:seo       # head tags, JSON-LD, sitemap, robots, favicons
npm run audit:mobile   # 360px layout rules (fixed widths, grids, images)
npm run test:all       # all of the above

npm run images         # regenerate og-image.png + PNG favicons (sharp)
npm run sitemap        # regenerate sitemap.xml + robots.txt
```

Node 20+ recommended (built with Node 22).

---

## Project structure

```
public/
  favicon.svg            # placeholder favicon (red DM + roof)
  _redirects             # SPA fallback for Netlify-style hosting
src/
  App.jsx                # route table (all routes render inside <Layout>)
  main.jsx               # React root: BrowserRouter + LanguageProvider
  index.css              # Tailwind entry, design tokens, base styles
  config/
    site.js              # phone / WhatsApp / services / areas / languages
    navigation.js        # primary nav items (shared by header + drawer)
    gallery.js           # gallery photo list (swap the src values)
  hooks/
    usePageMeta.js       # per-page title, description, keywords, canonical, OG/Twitter
  lib/
    quote.js             # quote validation, UAE phone parsing, WhatsApp message builder
    seo.js               # page metadata table (EN/AR) + SITE_URL
  components/
    quote/
      QuoteForm.jsx      # reusable validated quote form
  i18n/
    translations.js      # EN + AR dictionaries (dot-notation keys)
    LanguageContext.jsx   # language state, <html lang|dir> sync, t()
  components/
    home/
      Hero.jsx           # navy hero, gold diagonals, big phone, Call / Get quote
      ServicesStrip.jsx  # 4 service cards
      WhyChooseUs.jsx    # 4 reasons
      HowItWorks.jsx     # 4 numbered steps
      AreasSection.jsx   # 7 areas + "All UAE" card
      Reviews.jsx        # 3 placeholder reviews
    sections/
      CtaBanner.jsx      # closing call-to-action banner (last on every page)
    gallery/
      Lightbox.jsx       # keyboard-accessible image lightbox
    layout/
      Layout.jsx         # header + <Outlet /> + footer + floating WhatsApp
      Header.jsx         # utility strip + sticky bar + menu toggle
      PageHero.jsx       # shared inner-page hero (breadcrumbs + title)
      MobileNav.jsx      # accessible slide-in drawer
      Footer.jsx         # nav, services, areas, contact, bottom bar
      FloatingWhatsApp.jsx
      ScrollToTop.jsx
    ui/
      Logo.jsx           # placeholder DM / roof / truck mark
      LanguageToggle.jsx  # segmented (EN | ع) + compact variant
      CallButton.jsx      # red "Call Now" (tel:)
      WhatsAppButton.jsx  # green / outline / ghost variants
      PagePlaceholder.jsx # temporary page shell used by every route
      Reveal.jsx         # subtle scroll-in animation wrapper
      SectionHeading.jsx # eyebrow + title + subtitle (+ optional action link)
      Icons.jsx          # inline SVG icon set
      ServiceIcons.jsx   # service / value icons
  pages/
    Home.jsx  Services.jsx  ServiceDetail.jsx
    Areas.jsx AreaDetail.jsx About.jsx Contact.jsx
    Gallery.jsx  Quote.jsx  NotFound.jsx
public/
  sitemap.xml  robots.txt  og-image.png  favicon.svg  favicon-32.png
  apple-touch-icon.png  gallery/01–09.svg
scripts/
  make-sitemap.mjs     # sitemap + robots from the page table
  make-images.mjs      # Open Graph image + PNG icons (sharp)
  audit-mobile.mjs     # 360px layout checks
tests/
  quote.test.mjs  seo.test.mjs  dom.test.mjs  harness.jsx  setup-dom.mjs
```

---

## Routes

| Path                  | Page                                    |
| --------------------- | --------------------------------------- |
| `/`                   | Home                                    |
| `/services`           | Services overview                       |
| `/services/:slug`     | `packing`, `shifting`, `handyman`, `furniture-moving` |
| `/areas`              | Areas overview                          |
| `/areas/:slug`        | `abu-dhabi`, `al-ain`, `dubai`, `sharjah`, `ras-al-khaimah`, `fujairah`, `ruwais` |
| `/gallery`            | Photo gallery with lightbox              |
| `/quote`              | Get a free quote (validated form)        |
| `/about`              | About us                                |
| `/contact`            | Contact                                 |
| `*`                   | 404                                     |

Unknown service/area slugs fall back to the 404 page.

---

## Home page

Sections, in order (`src/pages/Home.jsx`):

1. **Hero** — navy with gold diagonal shapes, headline “Discount Movers & Packers”, the
   Arabic line “تخفيض لنقل الاثاث”, the phone number in large white type, and
   **Call Now** + **Get Free Quote** buttons.
2. **Services strip** — Packing, Shifting, Handyman, Furniture Moving; icon + one-line
   description each, linking to the service pages.
3. **Why choose us** — trained crew, careful handling, on-time service, fair prices.
4. **How it works** — call/message → free quote → pack and move → setup.
5. **Areas we serve** — map-style grid of the seven areas plus an “All UAE” card.
6. **Customer reviews** — three samples, each badged “Sample review”, with a note that
   they are placeholders.
7. **Final CTA** — phone number plus Call / WhatsApp / quote buttons.

### Scroll animations

`<Reveal>` (`src/components/ui/Reveal.jsx`) adds `is-visible` when an element enters the
viewport, which animates opacity + a 14px lift over **500ms** with a small stagger
(`delay={index * 70}`). It is intentionally quick and understated:

- fires once, then disconnects the observer;
- respects `prefers-reduced-motion` (content is shown immediately, CSS also forces the
  visible state);
- starts slightly before the element is fully on screen (`rootMargin: -8%`).

All copy for these sections lives under the `home` group in `translations.js`, and the
Arabic line uses the dedicated `--font-arabic` (Cairo) token.

---

## Pages

| Page      | Content                                                                                   |
| --------- | ----------------------------------------------------------------------------------------- |
| Home      | Hero, services, why choose us, how it works, areas, reviews, CTA banner                     |
| Services  | One section per service: short description, “What’s included” list, **Request this service** |
| About     | Company story, crew (4 roles), five working values                                          |
| Areas     | One block per emirate: moves within, moves between emirates, local neighbourhoods, quote link |
| Gallery   | 9-photo grid with keyboard-accessible lightbox (←/→, Esc, click-outside)                     |
| Contact   | Phone, WhatsApp, email placeholder, hours placeholder, map placeholder                      |
| Quote     | Form → WhatsApp message: name, phone, service, from/to emirate + area, date, size, notes    |
| 404       | Helpful links, phone, WhatsApp, closing CTA (marked `noindex`)                              |

Every page ends with `<CtaBanner>` — the same phone-first banner, driven by the `cta`
translation group. Pass `title` / `subtitle` / `phoneLabel` to override the copy per page.

### Gallery photos

Placeholders live in `public/gallery/01.svg … 09.svg`. To use real photos, drop them in
`public/gallery/` and point `src` in `src/config/gallery.js` at the new files (keep nine
entries, or add/remove entries and matching captions in `translations.js` →
`galleryPage.captions`).

### Before launch — what is still a placeholder

| Replace | Where |
| --- | --- |
| **Logo** (real file) | `src/components/ui/Logo.jsx` + `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` |
| **Gallery photos** | `public/gallery/01–09.svg` → real photos; update `src/config/gallery.js` |
| **Reviews** | `home.reviews.*` in `src/i18n/translations.js` (badged “Sample review”) |
| **Email** | `contactPage.emailValue` — `hello@discountmovers.example` |
| **Opening hours** | `contactPage.hoursValue` / `hoursNote` (currently 7 AM – 11 PM, badged placeholder) |
| **Map** | `contactPage.mapPlaceholder` → Google Maps `<iframe>` |
| **Domain** | `SITE_URL` in `src/lib/seo.js` + absolute URLs in `index.html` |
| **Social preview** | regenerate `og-image.png` with `npm run images` once the logo is final |

---

## Quote form

`src/components/quote/QuoteForm.jsx` is reusable: pass `defaultService` to preselect a
service, or `compact` to embed it without the card wrapper. Logic lives in
`src/lib/quote.js` so it can be tested without React.

- **Validation** — name (2+ characters), phone (UAE mobile `5XXXXXXXX` or landline
  `2/3/4/6/7 XXXXXXX`), service, both emirates, both areas, date (today or later) and
  property size. Notes are optional, capped at 500 characters (counter shown).
  Errors render inline with `aria-invalid` + `role="alert"`, and focus jumps to the
  first invalid field. `novalidate` is set so the messages stay consistent and translated.
- **Phone format** — input is normalised to **+971 50 509 1592**; accepted forms include
  `050 509 1592`, `0505091592`, `+971 50 509 1592`, `00971505091592` and `971505091592`.
- **Submit** — builds a message and opens
  `https://wa.me/971505091592?text=<encoded details>`, then shows an inline success panel
  with a fallback link (for popup-blocked browsers) and a “Send another request” reset.

### SEO

- Per-page titles, descriptions and keywords live in `src/lib/seo.js` (EN + AR) and are
  applied by `usePageMeta`, which also writes canonical, `hreflang`, Open Graph and
  Twitter tags. The 404 route is `noindex`.
- Static LocalBusiness/`MovingCompany` JSON-LD (phone, opening hours, 7 areas + country,
  service catalog) sits in `index.html`, so crawlers see it without running JS.
- `sitemap.xml` and `robots.txt` are generated from the same page table, so they cannot
  drift: run `npm run sitemap` (the build does this automatically).
- **Set the real domain** in one place: `SITE_URL` in `src/lib/seo.js` (and the absolute
  URLs in `index.html`).

### Performance

- Every route except Home is code-split (`React.lazy` + one `<Suspense>` in `Layout`).
- Gallery images use `width`/`height`, `loading="lazy"` and `decoding="async"`.
- Cairo (Arabic font) is injected on demand — English visitors never download it.

---

## Design tokens

Defined in `src/index.css` under `@theme`, so they are available as Tailwind
utilities (`bg-navy`, `text-gold`, `border-brand-red`, …).

| Token                  | Value     | Use                                        |
| ---------------------- | --------- | ------------------------------------------ |
| `navy`                 | `#0B1630` | Primary dark surface, headings, footer      |
| `navy-600/500/700`     | tints     | Hover states, subtle panels                 |
| `gold`                 | `#C9A24B` | Accents, eyebrows, rules, active underline  |
| `brand-red`            | `#E31B23` | **Call Now** CTA only                       |
| `azure`                | `#2A2AFF` | Rare highlights (e.g. inline links)         |
| `whatsapp`             | `#25D366` | Floating WhatsApp / WhatsApp buttons        |

Typography: **Poppins** for headings, **Inter** for body, **Cairo** for Arabic.
The font stacks are swapped automatically for RTL via `[dir='rtl']`.

Helpful component classes: `.container-page` (consistent gutters) and `.eyebrow`.

---

## Language system (EN / AR + RTL)

- `LanguageProvider` (`src/i18n/LanguageContext.jsx`) holds the active language,
  persists it in `localStorage` (`dmp:lang`), and writes `lang` + `dir` onto
  `<html>`. Tailwind's logical utilities (`ms/me`, `ps/pe`, `start/end`) and the
  `rtl:` variant then handle direction automatically.
- On first visit the browser language is respected (`ar*` → Arabic).
- Components call `const { t } = useLanguage()` and then `t('nav.services')`.
  Missing Arabic keys fall back to English, then to the key itself.
- Interpolation is supported: `t('key', { name: 'Dubai' })` → `{{name}}`.

Adding a string:

1. Add the key to **both** `en` and `ar` in `src/i18n/translations.js`.
2. Use `t('group.key')` in the component.

The utilities strip shows a compact single-button toggle on the smallest phones
and a segmented `EN | ع` control from `sm` upwards, so the header never overflows.

---

## Company details

All business data lives in `src/config/site.js`:

- Phone / WhatsApp: **050 509 1592** → `tel:+971505091592`, `wa.me/971505091592`
- Services: Packing, Shifting, Handyman, Furniture Moving
- Areas: Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah, Ruwais, all UAE
- Tagline: “We help you move”

Update the number in one place and every CTA (header, drawer, footer, floating
button, WhatsApp deep links) follows.

---

## Logo placeholder

`src/components/ui/Logo.jsx` renders a temporary inline SVG: red **DM** letters
with a gold house roof and a small truck. When the real logo is ready:

1. Drop the file in `public/` (e.g. `public/logo.svg`).
2. Replace the `<LogoMark />` contents with an `<img src="/logo.svg" alt="" />`
   (keep the same height classes, `h-10 sm:h-11`), or swap the artwork inside the
   SVG. The wordmark, link behaviour and light/dark (`variant`) support stay put.
3. Optionally replace `public/favicon.svg` with the real mark.

---

## Deployment

The app is a single-page app, so the host must rewrite unknown paths to
`index.html`:

- **Netlify / similar:** `public/_redirects` is already included.
- **Vercel:** add `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.
- **Nginx:** `try_files $uri $uri/ /index.html;`

Build output: `npm run build` → `dist/`.
