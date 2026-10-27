# Discount Movers & Packers — website

Marketing site for **Discount Movers & Packers**, a moving and packing company in the UAE.
Built with **React 19 + Vite + Tailwind CSS v4**, mobile-first, and fully bilingual
(English / Arabic with RTL).

> **Status:** foundation only. Routing, shared layout (sticky header + footer), the
> floating WhatsApp button and the language system are in place. Page content is
> added in the next step — every route currently renders a styled placeholder.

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
  i18n/
    translations.js      # EN + AR dictionaries (dot-notation keys)
    LanguageContext.jsx   # language state, <html lang|dir> sync, t()
  components/
    layout/
      Layout.jsx         # header + <Outlet /> + footer + floating WhatsApp
      Header.jsx         # utility strip + sticky bar + menu toggle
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
      Icons.jsx          # inline SVG icon set
  pages/
    Home.jsx  Services.jsx  ServiceDetail.jsx
    Areas.jsx AreaDetail.jsx About.jsx Contact.jsx NotFound.jsx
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
| `/about`              | About us                                |
| `/contact`            | Contact                                 |
| `*`                   | 404                                     |

Unknown service/area slugs fall back to the 404 page.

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
