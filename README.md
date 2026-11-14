# Discount Movers & Packers — Website

A static website for **Discount Movers & Packers** (UAE). No build step — plain HTML/CSS/JS.

**We help you move** — Packing · Shifting · Handyman — serving Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah & Ruwais (All UAE). Phone: **0505091592**

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage — hero slider with quick-quote form, services, pricing steps, FAQ |
| `about.html` | Story, values, trust & credentials, stats |
| `services.html` | Full service grid linking to each service page, how-it-works, FAQ |
| `contact.html` | Quote form (opens WhatsApp prefilled; email fallback), contact cards |
| `house-shifting.html` `villa-moves.html` `office-shifting.html` `packing-services.html` `handyman-services.html` | Service landing pages (FAQ + schema) |
| `movers-dubai.html` `movers-abu-dhabi.html` `movers-sharjah.html` `movers-al-ain.html` | City landing pages (FAQ + schema) |
| `privacy.html` | Privacy policy (UAE PDPL) |
| `404.html` | Branded not-found page (`noindex`) |
| `robots.txt` / `sitemap.xml` | SEO plumbing — replace `[DOMAIN]` before deploying |

## Placeholders — must be replaced before launch

See **PLACEHOLDERS.md** for the full list (domain, GTM ID, GSC verification, trade licence, prices, insurance details, review links, etc.).

## Design system

- **Font:** Poppins — **self-hosted** (weights 400/500/600/700 in `assets/fonts/`, OFL licence included). No Google Fonts requests.
- **Container:** 1140px
- **Colors:** navy `#1B3C89` (primary), red `#D8232A` (accent), blue `#1565C0`, grey text `#595959` (WCAG AA), light `#F7F7F7`, WhatsApp `#0F7A6E`
- **Components:** loading screen (animated truck preloader), top bar, sticky header with inline desktop nav (≥1025px) + fullscreen overlay menu (mobile), hero slider with autoplay (pauses on hover/focus), coverage marquee, flip service cards (hover/tap/keyboard), stat counters, FAQ accordions (`<details>`), quick-quote form at the bottom of the homepage, mega footer, floating contact buttons

## Images

- `assets/img/*.webp` — WebP versions (all under 150 KB), served via `<picture>` with the JPG as fallback; CSS backgrounds use `image-set()`.
- `truck.jpg` is the client's photo (resized to 1200px); most others are AI-generated placeholders — replace with real photos when available.
- `og-share.jpg` is the social-share card; `apple-touch-icon.png` / `favicon.ico` are generated brand icons.

## Caching / cache-busting

There is no build step, so assets are referenced with a `?v=N` query string (currently **39**). Whenever you edit `style.css`, `main.js` or an image, bump the number in every page (find & replace `?v=39`). If you later add a build step, switch to content-hashed filenames and drop the query strings.

## Analytics

- Google Tag Manager snippet with placeholder ID `GTM-XXXXXXX` in every page — replace with the real container ID.
- `main.js` pushes `dataLayer` events: `click_call`, `click_whatsapp`, `click_email`, `form_submit_quote`.

## Run locally

```bash
python3 tools/preview_server.py 8080
# open http://localhost:8080  (sends no-cache headers, so edits always show)
```

## Tools

- `tools/build_landing_pages.py` — regenerates the 9 landing pages + `privacy.html` + `404.html` (edit copy there and re-run).
- `tools/test-quote-form.js` — `node tools/test-quote-form.js` verifies the WhatsApp/email message builders (regression test for the `&` encoding bug).
- `tools/brand_images.py` — composites the real truck livery onto photos.
