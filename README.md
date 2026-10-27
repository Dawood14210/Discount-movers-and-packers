# Discount Movers & Packers — website

Marketing site for **Discount Movers & Packers**, a moving and packing company in the UAE.
Built with **React 19 + Vite + Tailwind CSS v4**, mobile-first, and fully bilingual
(English / Arabic with RTL).

> **Status:** Home, Services, About, Areas, Gallery and Contact are built. Only the
> per-service and per-area detail pages still show a placeholder shell.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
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
    usePageTitle.js      # keeps document.title in sync with page + language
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
      FinalCta.jsx       # phone-first closing banner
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
    Gallery.jsx  NotFound.jsx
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

Every page ends with `<CtaBanner>` — the same phone-first banner, driven by the `cta`
translation group. Pass `title` / `subtitle` / `phoneLabel` to override the copy per page.

### Gallery photos

Placeholders live in `public/gallery/01.svg … 09.svg`. To use real photos, drop them in
`public/gallery/` and point `src` in `src/config/gallery.js` at the new files (keep nine
entries, or add/remove entries and matching captions in `translations.js` →
`galleryPage.captions`).

### Before launch

The Contact page intentionally ships with placeholders:

- email — `contactPage.emailValue` (`hello@discountmovers.example`)
- opening hours — `contactPage.hoursValue` / `hoursNote`
- map — the dashed panel is a stand-in for the Google Maps embed (`contactPage.mapPlaceholder`)

Replace those strings (and the matching Arabic) and swap the gallery images.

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
