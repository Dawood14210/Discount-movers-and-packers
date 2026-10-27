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
npm run test:a11y      # WCAG AA contrast for every token pairing in use
npm run test:design    # palette/design-system regression guard
npm run audit:mobile   # overflow rules for 320–1920px
npm run test:all       # all of the above

npm run photos         # rebuild responsive WebP/JPEG + src/config/images.js (sharp)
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
  config/
    images.js           # generated photo manifest (dimensions, srcsets, alt text)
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
      TrustStrip.jsx     # verified facts (coverage, hours, quote channel)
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
      Button.jsx         # one button for the whole site (variants + sizes)
      Photo.jsx          # responsive <picture> with WebP/JPEG srcsets
      Logo.jsx           # original DM / roof / truck mark in a navy lockup
      LanguageToggle.jsx  # segmented (EN | ع) + compact variant
      CallButton.jsx      # red "Call Now" (tel:)
      WhatsAppButton.jsx  # green / outline / ghost variants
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
  apple-touch-icon.png  images/ (responsive photo sets)
scripts/
  make-photos.mjs      # responsive WebP/JPEG + photo manifest
  make-sitemap.mjs     # sitemap + robots from the page table
  make-images.mjs      # Open Graph image + PNG icons (sharp)
  audit-mobile.mjs     # 360px layout checks
tests/
  quote.test.mjs  seo.test.mjs  a11y.test.mjs  design.test.mjs  dom.test.mjs
  harness.jsx  setup-dom.mjs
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
| Home      | Hero (photo + 2 CTAs), trust strip, services, why choose us, how it works, areas, reviews, CTA |
| Services  | One section per service: photo, description, “What’s included”, **Request this service**      |
| Service detail | Photo, included list, 3-step process, areas sidebar, other services, request CTA        |
| Area detail    | Within / between emirates, neighbourhoods, available services, quote link               |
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
| **Logo** (real file) | `src/components/ui/Logo.jsx` (mark preserved in the new lockup) + `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` |
| **Gallery photos** | AI placeholder photography in `public/images/src` → real photos of your moves; then `npm run photos` |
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

## Design system

Modern corporate logistics: navy structure, orange actions, light-grey section
rhythm, real photography. All tokens live in `src/index.css` under `@theme`, so they
are used directly as utilities (`bg-navy`, `text-muted`, `border-line`, …).

| Token | Value | Use |
| --- | --- | --- |
| `navy` | `#102A43` | Header, footer, headings, dark CTA blocks |
| `navy-700` | `#243B53` | Secondary navy: sub-headlines, hover states |
| `orange` | `#F5A623` | Primary CTAs, active nav underline, icons on navy |
| `orange-700` | `#8F5308` | Orange used as **text** on light surfaces (6.2:1) |
| `orange-100` | `#FDF1DC` | Icon tiles, highlight panel |
| `surface` | `#F5F7FA` | Alternating section background |
| `ink` / `muted` | `#182230` / `#526273` | Body copy / supporting copy |
| `line` | `#DCE3EA` | Card and section borders |
| `field-line` | `#7D8B99` | Form-control borders (3.5:1 non-text contrast) |
| `success` / `error` | `#237A57` / `#C0392B` | Confirmation / validation |
| `whatsapp` | `#0F7A42` | WhatsApp buttons (white text passes AA) |
| `logo-red` | `#E31B23` | Inside the logo mark only — the original brand red |

Typography: **Manrope** for headings (800/700), **Inter** for body, **Cairo** for
Arabic (loaded on demand). Heading sizes use `clamp()` — hero `2rem → 3.75rem`,
section headings `1.6rem → 2.4rem`, body `15–16px`.

Reusable pieces:

- `.container-page` — 1320px max width with fluid gutters
- `.section` — responsive vertical rhythm
- `.card` / `.card-hover` — one card shell and one hover behaviour
- `.eyebrow` — small uppercase label
- `Button` — variants `primary | secondary | outline | outline-light | ghost | whatsapp`
  with 40/44/52px heights and shared focus rings
- `Photo` — responsive `<picture>` (WebP + JPEG srcsets, dimensions, lazy or priority)
- `SectionHeading`, `PageHero`, `CtaBanner`, `Reveal`, `QuoteForm`

Photography lives in `public/images` (responsive WebP/JPEG generated by
`npm run photos` from `public/images/src`) and is described in `src/config/images.js`,
which `Photo` reads for dimensions, srcsets and alt text.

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
