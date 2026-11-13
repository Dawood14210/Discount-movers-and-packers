# Website Audit — Discount Movers & Packers

**Audit date:** 13 November 2026
**Audit subject:** Static site in this repository at commit `d16a240` (branch `main`), 4 pages: `index.html`, `about.html`, `services.html`, `contact.html`
**Deployed URL (per repo metadata):** https://discount-moversandpackers.vercel.app
**Business type:** Local / regional service business (movers & packers, UAE)
**Inferred primary goal:** Lead generation — phone calls, WhatsApp chats, and quote-form submissions
**Inferred target audience:** UAE residents and businesses moving home/office (expats and locals, English-first, heavy WhatsApp users)

> **Important scope note.** The audit request arrived with placeholder values (URL `example.com`, no attached Lighthouse/Search Console/analytics data, no competitors). Rather than invent findings, this audit uses the **complete source code of the site** — which I fully examined — as primary evidence, plus computed checks (link integrity, image weights/dimensions, WCAG contrast math). Anything that can only be measured on the live deployment or in external tools is explicitly marked **NOT VERIFIED** with instructions for how to check it.

---

## 1. Data Coverage Summary

| # | Audit area | Data I had | Confidence |
|---|---|---|---|
| 1 | Technical SEO | Full source: all 4 HTML files, robots/sitemap/404/favicon checks, 58 internal reference checks, heading/ID/anchor analysis | **High** (code) / **None** (live indexation, redirects) |
| 2 | On-Page SEO & Content | Full text of every page; titles, metas, headings, alt text, keyword targeting reviewed | **High** |
| 3 | Performance & Core Web Vitals | Exact image weights & dimensions (computed), CSS/JS sizes, font loading strategy, lazy-loading audit | **Medium** — byte-level evidence is exact; no Lighthouse/PSI field or lab data supplied |
| 4 | UX & Design | Full HTML/CSS/JS review, responsive breakpoint logic, interaction patterns | **Medium-High** (no visual screenshots or user session data) |
| 5 | Conversion (CRO) | Full funnel code review incl. the quote form → WhatsApp flow (line-by-line) | **High** (code) / **None** (actual conversion rates) |
| 6 | Accessibility | Computed WCAG contrast ratios for 15 color pairs; keyboard/focus/ARIA/autoplay/motion audit of code | **Medium-High** (no screen-reader or WAVE run on live site) |
| 7 | Security & Compliance | Static-site attack surface, external-link hygiene, form handling, hosting notes | **Medium** (headers/SSL on live host NOT VERIFIED) |
| 8 | Analytics & Tracking | Grep of all HTML/JS for tags — **nothing installed** | **High** (absence is verifiable from code) |
| 9 | Off-Page & Brand | Footer/social code, README, repo metadata | **Low** — no backlink/GBP/review data supplied |
| 10 | Competitive Benchmark | README names leaderrelocations.com as the design reference; no crawl possible from this environment | **Low** |

**Missing data — provide these to raise confidence:**

1. **PageSpeed Insights / Lighthouse reports** (mobile + desktop) for the deployed URL — needed to confirm LCP/INP/CLS/TTFB numbers I can only predict from bytes.
2. **Google Search Console** (or confirmation none exists): performance, indexing coverage, Core Web Vitals report. If no property exists, that is itself a finding.
3. **Analytics export** (GA4/Plausible/etc.) — traffic sources, top pages, events. If none exists, that is a finding (it does not — see F9).
4. **Screenshots** of the site on mobile (especially the homepage hero and the contact page) to confirm the rendering issues predicted from CSS.
5. **Google Business Profile** status: does the business have one? Review count/rating? (Local movers live and die by GBP + reviews.)
6. **Live-host checks**: output from securityheaders.com and a `curl -I` of the http/https and www/non-www variants of the final domain.
7. **Confirmation of the final domain**: the site currently answers on a `vercel.app` subdomain while emails use `@discountmovers.ae`. Which domain is canonical?
8. **Competitor list** (2–3 UAE movers you actually compete with) for the benchmark section.
9. **Real business facts**: are "12+ years, 5,000+ families, 98%, 60+ team" and the 6 testimonials accurate and substantiable? (See F13.)

---

## 2. Executive Summary

### Overall health score: **47 / 100**

### Top 5 strengths

1. **Lean, dependency-free architecture.** Plain HTML/CSS/JS: 30 KB CSS, 7 KB JS, zero frameworks, zero third-party scripts. Nothing to break, patch, or bloat.
2. **Consistent brand and a clear 5-second value proposition.** "We help you move — across all the UAE," navy/red system, Poppins type, identical header/footer across all 4 pages; every page has a unique, well-written title and meta description.
3. **Conversion-minded layout.** Persistent top-bar "Free Quote" button, floating Contact/WhatsApp/Phone/Email buttons on every page, repeated CTA bands, and a WhatsApp-first quote flow — exactly right for the UAE market.
4. **Zero broken internal links or assets.** All 58 internal hrefs/src/CSS `url()` references resolve; no duplicate IDs; no broken anchors; cache-busting (`?v=3`) applied consistently.
5. **Solid semantic baseline.** `lang="en"`, one H1 per page, alt text on all 15 `<img>` tags, labels on all form fields, `aria-label`s on icon-only buttons, `rel="noopener"` on `_blank` links.

### Top 5 issues

1. **Every quote-form submission is silently truncated** — the WhatsApp prefill bug (F1) means the customer's name, phone, move details never reach you. Critical.
2. **~3.76 MB of images on the homepage, 2.23 MB of it in the first hero slide** (F2) — the mobile LCP is almost certainly poor, and first impressions for a "fast, affordable mover" suffer.
3. **Zero analytics or conversion tracking** (F9) — no GA4, no events on calls/WhatsApp clicks/form submits. You cannot see what works.
4. **No local-SEO foundation** (F3–F6): no LocalBusiness schema, no Open Graph cards (so WhatsApp shares show no preview — in a WhatsApp-first market), no sitemap/robots/404, and the site lives on a `vercel.app` subdomain instead of `discountmovers.ae`.
5. **WCAG 2.2 AA failures** (F11): body text contrast 4.29:1 (needs 4.5:1), focus outline removed from form fields, flip-card CTAs invisible to keyboard users, auto-playing carousels with no pause, 11-px hero dots as the only mobile slider control.

### Verdict

This is a well-built brochure site with a genuinely good conversion *design* — but the single most important conversion *path* (the quote form) is broken in a way that loses leads silently, the site has never been measured (no analytics), and the local-SEO layer that would let UAE customers find it doesn't exist yet. Fix F1 today, compress images and install analytics this week, and ship the SEO/a11y foundation within 30 days; the score should then sit in the 70s.

---

## 3. Scorecard

| Area | Score /10 | One-line rationale |
|---|---|---|
| 1. Technical SEO | **4** | Clean URLs and zero broken links, but no sitemap, robots.txt, canonicals, 404 page, or structured data, and hosted on a subdomain. |
| 2. On-Page SEO & Content | **5** | Good titles/metas/headings, but only 4 thin pages, no city landing pages, weak H1 on home, and unverifiable proof points. |
| 3. Performance & Core Web Vitals | **4** | Tiny CSS/JS is excellent, but 3.76 MB of JPEGs with a 2.23 MB first-slide image, no lazy loading, no image dimensions, 6 font weights. |
| 4. UX & Design | **6** | Clear, consistent, mobile-aware layout; hurt by hamburger-only desktop nav, an uncontrollable mobile testimonial carousel, and hover-only flip cards. |
| 5. Conversion (CRO) | **5** | Great CTA placement and channel fit, undermined by the broken form, no trust proof, and no measurement. |
| 6. Accessibility (WCAG 2.2 AA) | **4** | Good alt text/labels/ARIA basics; fails on contrast, focus visibility, keyboard access to flip-card CTAs, and autoplay without pause. |
| 7. Security & Compliance | **6** | Static site = tiny attack surface, safe external links; but no privacy policy and live headers/SSL NOT VERIFIED. |
| 8. Analytics & Tracking | **1** | Nothing installed anywhere — no analytics, no tag manager, no events, no GSC/Bing verification found in code. |
| 9. Off-Page & Brand | **2** | Social links are `#` placeholders, no GBP/review data supplied, brand split between `vercel.app` and `discountmovers.ae`. |
| 10. Competitive Benchmark | **n/a** | README names leaderrelocations.com as the design reference; no crawl possible from this environment — needs competitor list + live data. |

---

## 4. Detailed Findings

Legend: **Severity** = Critical / High / Medium / Low. **Effort** = Low (<1 hr) / Medium (half day) / High (multi-day). All file/line references are to commit `d16a240`.

---

### F1. Quote form drops every customer detail — WhatsApp message is truncated at the first `&` ⚠️ CRITICAL

- **Affected:** `contact.html` (the quote form), `assets/js/main.js` lines 177–190
- **Evidence (VERIFIED — code):** `main.js:177` builds the message as
  `"Hello Discount Movers & Packers!%0A" + "Name: " + encodeURIComponent(name) + …`
  and `main.js:184` opens `https://wa.me/971505091592?text=` **+ that raw string**. The greeting is the only part never passed through `encodeURIComponent()`. In a URL query string, an unencoded `&` ends the `text` parameter — so WhatsApp receives only **"Hello Discount Movers "** and everything after the ampersand (name, phone, from, to, service, details) is discarded as junk query parameters. Compounding it: `main.js:190` calls `form.reset()` immediately, wiping the customer's typed data, and there is no fallback if the browser blocks the `window.open` popup (the lead is then lost with zero feedback).
- **Why it matters:** This is the site's **only form** and the primary conversion path. Every lead that uses it arrives in WhatsApp with no name, no phone, no move details. The customer thinks they sent a full request; the business receives a greeting. Silent lead loss on the money page.
- **Severity:** Critical
- **Fix (step-by-step):**
  1. Encode the whole message at once:
     ```js
     var lines = [
       "Hello Discount Movers & Packers!",
       "Name: " + name,
       "Phone: " + phone,
       "From: " + (from || "-"),
       "To: " + (to || "-"),
       "Service: " + svc,
       "Details: " + (msg || "-")
     ];
     var url = "https://wa.me/971505091592?text=" + encodeURIComponent(lines.join("\n"));
     ```
  2. Replace `window.open(url, "_blank")` with a fallback:
     ```js
     var w = window.open(url, "_blank");
     if (!w) window.location.href = url; // popup blocked → navigate instead
     ```
  3. Only call `form.reset()` after the open succeeded.
  4. Add validation before opening (see F10) and an `aria-live` status message instead of overwriting `#formNote`'s inner text.
- **Effort:** Low

---

### F2. 3.76 MB of images; the first hero slide alone is 2.23 MB — poor mobile LCP is near-certain

- **Affected:** `index.html` (hero, services, about, why-us sections), `services.html`
- **Evidence (VERIFIED — measured):** Image inventory (computed from files):

  | File | Dimensions | Weight | Used as |
  |---|---|---|---|
  | `truck.jpg` | 2752×1536 | **2,230 KB** | Hero slide 1 (LCP candidate) + 2 cards |
  | `service-office.jpg` | 1600×900 | 301 KB | Cards |
  | `service-loading.jpg` | 1600×900 | 290 KB | Card + why-us image |
  | `hero-shifting.jpg` | 1600×900 | 289 KB | Hero slide 3 + page-hero + commitment bg (all 4 pages) |
  | `about-team.jpg` | 1600×900 | 266 KB | About + cards |
  | `hero-packing.jpg` | 1408×768 | 191 KB | Hero slide 2 + cards |
  | `hero-handyman.jpg` | 1376×768 | 145 KB | Hero slide 4 + cards |
  | `service-packing.jpg` | 1408×768 | 141 KB | Cards |
  | **Total** | | **3,758 KB** | |

  Homepage first-load transfers essentially all of it: all four hero slides are inline CSS `background-image`s (they all fetch immediately), every service-card front is a background image, and **no `<img>` in the site has `loading="lazy"` or `width`/`height` attributes** (verified across all 15 `<img>` tags). LCP/INP/CLS themselves: **NOT VERIFIED** — run PageSpeed Insights on the deployed URL to capture the actual numbers.
- **Why it matters:** A "fast, careful, affordable" mover with a 4 MB homepage makes mobile visitors wait several seconds before they can read "We help you move" — directly hurting the 5-second first impression, conversion rate, and Google's mobile ranking signals.
- **Severity:** High
- **Fix:**
  1. Re-encode every image to **WebP** at real display size: hero backgrounds max 1600 px wide / quality ~70 (target < 150 KB each); card thumbs 800 px wide (target < 60 KB). `truck.jpg` especially: it displays at ~600 px height — 2752×1536 is ~3× oversized. A tool like Squoosh, `sharp`, or `cwebp -q 70` does this in minutes. Expected result: homepage images drop from ~3.76 MB to **< 600 KB**.
  2. Add `width` and `height` attributes to every `<img>` (prevents CLS — the images "jumping" as they load).
  3. Add `loading="lazy" decoding="async"` to every below-the-fold `<img>`.
  4. Preload the first hero image in `<head>`: `<link rel="preload" as="image" href="assets/img/truck.webp">` (background images can't `preload` themselves; CSS fetches them late).
  5. Bump the global `?v=3` cache-buster to `?v=4` so returning visitors get the new files.
- **Effort:** Medium

---

### F3. No structured data at all — invisible as a local business in search

- **Affected:** All 4 pages
- **Evidence (VERIFIED):** `grep` for `application/ld+json` across all HTML: zero matches. No LocalBusiness, MovingCompany, Service, FAQPage, or BreadcrumbList markup anywhere.
- **Why it matters:** For "movers and packers" searches, Google heavily uses structured data to show business name, phone, hours, rating, and service area. Without it you compete for clicks at a structural disadvantage against every competitor that has it.
- **Severity:** High
- **Fix:** Add one JSON-LD block to `index.html` (validate at validator.schema.org afterwards):
  ```json
  {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "name": "Discount Movers & Packers",
    "telephone": "+971505091592",
    "email": "info@discountmovers.ae",
    "url": "https://YOUR-FINAL-DOMAIN/",
    "areaServed": ["Abu Dhabi","Al Ain","Dubai","Sharjah","Ras Al Khaimah","Fujairah","Ruwais"],
    "openingHours": "Mo-Su 08:00-20:00",
    "priceRange": "$",
    "sameAs": ["https://www.facebook.com/YOURPAGE","https://www.instagram.com/YOURPAGE"]
  }
  ```
  (Opening hours taken from `contact.html` "7 days a week — 8am to 8pm" — confirm they're accurate.) Later add `Service` schema per service and `FAQPage` for common questions.
- **Effort:** Low

---

### F4. No Open Graph / Twitter cards — WhatsApp shares show a bare link

- **Affected:** All 4 pages
- **Evidence (VERIFIED):** `grep` for `og:` and `twitter:` across all HTML: zero matches.
- **Why it matters:** This is a **WhatsApp-first business in a WhatsApp-first market** (the site's own form composes WhatsApp messages, `contact.html` calls WhatsApp "Fastest replies"). When a happy customer pastes your URL into a group chat today, it renders as a plain grey link — no title, no image, no description. Referral sharing is a top channel for movers; OG cards are how you look credible in that channel.
- **Severity:** High
- **Fix:** Add to each page's `<head>` (per-page title/description):
  ```html
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Discount Movers & Packers">
  <meta property="og:title" content="…same as/briefer than <title>…">
  <meta property="og:description" content="…same as meta description…">
  <meta property="og:image" content="https://YOUR-DOMAIN/assets/img/og-cover.jpg">
  <meta property="og:url" content="https://YOUR-DOMAIN/THIS-PAGE">
  <meta name="twitter:card" content="summary_large_image">
  ```
  Create one 1200×630 `og-cover.jpg` (the truck photo with logo works). Test with the WhatsApp "link preview" on your own phone and with the Facebook Sharing Debugger.
- **Effort:** Low

---

### F5. Site lives on a `vercel.app` subdomain while the brand email is `@discountmovers.ae`

- **Affected:** Whole site / brand
- **Evidence (VERIFIED — repo metadata):** Repo homepage = `https://discount-moversandpackers.vercel.app`; every email on the site is `info@discountmovers.ae`, implying the company owns `discountmovers.ae`. Whether the custom domain is already connected: **NOT VERIFIED** (this environment cannot reach the live host).
- **Why it matters:** A `vercel.app` URL looks like a placeholder business, splits brand signals between two names, can't build domain authority for "discountmovers.ae", and (if it ever happened) Vercel can remove a subdomain for TOS issues. All SEO work in F3/F4/F6 is wasted if done on the wrong host.
- **Severity:** High (strategic)
- **Fix:** 1) Connect `discountmovers.ae` (and `www.`) to the Vercel project in the Vercel dashboard (DNS A/CNAME records at your registrar). 2) 301-redirect the `vercel.app` URL to the custom domain (Vercel does this automatically once the domain is primary). 3) Re-run every OG/URL/schema reference against the final domain. 4) Then set up GSC on the custom domain.
- **Effort:** Medium

---

### F6. No `robots.txt`, no `sitemap.xml`, no custom 404 page, favicon is SVG-only

- **Affected:** Whole site
- **Evidence (VERIFIED):** Filesystem check — `robots.txt`, `sitemap.xml`, `404.html`, `favicon.ico`, `site.webmanifest` all missing. The only favicon is `logo.svg` (`<link rel="icon" type="image/svg+xml">` in all 4 heads) — Safari and iOS Safari don't use SVG favicons, and there's no `apple-touch-icon`.
- **Why it matters:** Sitemaps speed up discovery of a new domain; a missing custom 404 dumps lost visitors onto Vercel's generic error page (dead end, no CTA); missing PNG/ICO favicons show a blank tab icon on iPhones/Mac Safari — a small but visible trust detail.
- **Severity:** Medium
- **Fix:** 1) Add `robots.txt` (`User-agent: *` / `Allow: /` + `Sitemap:` line). 2) Add `sitemap.xml` listing the 4 pages on the final domain. 3) Add a branded `404.html` ("Looks like you took a wrong turn — here's the way home" + links to Home/Contact + phone). 4) Generate 180×180 `apple-touch-icon.png` + 32×32 `favicon.ico` from the logo and reference them.
- **Effort:** Low

---

### F7. No city/area landing pages — the biggest content gap for a local mover

- **Affected:** Site-wide content strategy; `services.html`, footer
- **Evidence (VERIFIED):** The footer's "Coverage" column links the anchor text "Abu Dhabi", "Dubai", "Sharjah", "Al Ain", "All UAE" — every one points to the same generic `services.html`. There are no URLs targeting "movers in Dubai", "movers and packers Abu Dhabi", "villa moving Sharjah" etc. Only 4 pages exist site-wide; `services.html` describes 9 services in ~40 words each.
- **Why it matters:** Local-intent searches ("movers in Dubai") are how this business gets found. One page per city with genuinely useful content (coverage notes, common move types in that city, photos, a quote CTA, `areaServed` schema) is the standard playbook for movers — and it's exactly what the footer pretends exists already.
- **Severity:** High (opportunity) / Medium (defect)
- **Fix:** Start with 3 pages (Dubai, Abu Dhabi, Sharjah — highest volume), each with 400+ words of unique content, then point the footer city links at them. Add Al Ain / RAK / Fujairah / Ruwais later. Keep URLs flat and hyphenated: `movers-dubai.html` or `/movers/dubai/`.
- **Effort:** High (content), done incrementally

---

### F8. Homepage H1 says only "We help you move"; `services.html` skips heading level

- **Affected:** `index.html:67` (H1 = "We help you move"), `services.html` (H1 → then nine H3s, no H2 until "How It Works")
- **Evidence (VERIFIED):** Heading extraction per page — index: `H1 > H2…` (fine); services: `H1 > H3×9 > H2` (skips H2); about/contact fine.
- **Why it matters:** The H1 is a strong relevance signal. "We help you move" is great for humans but contains no service/geo keywords ("movers and packers", "UAE"). The skipped H2 on services is a minor structure flaw (WCAG heading-order best practice + SEO).
- **Severity:** Low-Medium
- **Fix:** 1) Homepage H1 → `We Help You Move — Movers & Packers Across the UAE` (keeps the message, adds intent). 2) On `services.html`, add an H2 intro above the grid (e.g., "Packing, shifting and handyman services") and/or demote the nine H3 cards to H3 under it — simplest: change the section intro paragraph spot to include an H2.
- **Effort:** Low

---

### F9. Zero analytics, zero conversion tracking, no GSC/Bing verification

- **Affected:** All pages
- **Evidence (VERIFIED):** `grep` for `googletagmanager`, `gtag`, `analytics`, and any tracking script across all HTML/JS: zero matches. No GSC/Bing site-verification meta tags.
- **Why it matters:** You cannot answer "where do leads come from — Google, WhatsApp shares, Instagram bio?" or "which page loses people?" For a spend-driven local business this is the difference between marketing and guessing. It also makes every other fix here unmeasurable.
- **Severity:** High
- **Fix:**
  1. Install GA4 (or privacy-light Plausible/Fathom) with the tag in all 4 pages.
  2. Track the three conversion events in one small script: `tel:+971…` clicks, `wa.me` clicks (all of them incl. the form submit), and form submissions:
     ```html
     <script>
     document.addEventListener('click', function (e) {
       var a = e.target.closest('a');
       if (!a) return;
       if (a.href.indexOf('wa.me') > -1) gtag('event', 'whatsapp_click');
       if (a.href.indexOf('tel:') === 0) gtag('event', 'call_click');
     });
     </script>
     ```
  3. Verify the final domain in Google Search Console and Bing Webmaster Tools (DNS or meta tag), submit `sitemap.xml`.
- **Effort:** Medium

---

### F10. Form validation disabled — empty submissions "succeed"; no error handling, no autocomplete

- **Affected:** `contact.html:79` (`<form id="quoteForm" novalidate>`)
- **Evidence (VERIFIED):** `novalidate` switches off browser validation; the JS handler in `main.js` never checks the `required` Name/Phone fields before opening WhatsApp; there are no error messages anywhere, and no `autocomplete="name"` / `autocomplete="tel"` attributes.
- **Why it matters:** Blank or phone-less leads; screen-reader users get no feedback (WCAG 3.3.1 Error identification); mobile users must type their name/phone manually instead of letting the browser autofill (friction on the money page).
- **Severity:** Medium
- **Fix:** 1) Remove `novalidate` (or validate in JS): block submit when Name/Phone are empty, show an inline error message linked via `aria-describedby`, and focus the first invalid field. 2) Add `autocomplete="name"` and `autocomplete="tel"`. 3) Add `inputmode="tel"` on the phone field.
- **Effort:** Low

---

### F11. Accessibility failures (WCAG 2.2 AA) — contrast, focus, keyboard, autoplay, target size

- **Affected:** Site-wide CSS/JS
- **Evidence (VERIFIED — computed ratios and code):**
  - **Contrast:** body text `--text: #7A7A7A` (style.css:14) at 14 px = **4.29:1 on white, 4.01:1 on `#F7F7F7` sections, 3.94:1 on `#F5F5F5`** — all below the 4.5:1 AA minimum for normal text. (Buttons/navy/red combinations all pass: white-on-red 5.01:1, white-on-navy 10.22:1, footer text 5.9–9.2:1.)
  - **Focus visibility:** `style.css:608` — form inputs `:focus { outline: none; … }` with only a 1-px border-color change as replacement; no `:focus-visible` styles anywhere.
  - **Keyboard trap-invisible content:** the flip cards' back-face "Get a Quote" links (index.html services grid) are focusable but the card only flips on `:hover`/tap — a keyboard user tabs to a link they cannot see.
  - **Autoplay without pause (WCAG 2.2.2):** hero slider auto-advances every 5.5 s, testimonial carousel every 6 s, and the coverage marquee (`style.css:300`) animates forever — none pause on hover/focus, and there's no `prefers-reduced-motion` handling anywhere (verified: zero matches).
  - **Target size:** hero dots are 11×11 px (`style.css` `.hero-dot`) and are the **only** hero control on mobile (arrows are `display:none` under 767 px) — below the 24×24 px minimum.
  - **No skip link** to main content.
- **Why it matters:** Beyond legal/ethical obligations, these affect real conversion: low-contrast grey text is hard to read on phones in sunlight; invisible focus makes tab-filling the form confusing; motion-sensitive users get a page that never stops moving.
- **Severity:** High
- **Fix (each is small):**
  1. `--text: #6B6B6B` (≈5.3:1 on white, 5.0:1 on grey — passes everywhere).
  2. Global focus style: `a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 3px solid #1565C0; outline-offset: 2px; }` and delete `outline: none` from the form rule.
  3. One-line flip-card fix: `.flip-card:focus-within .flip-inner { transform: rotateY(180deg); }`.
  4. Pause carousels on hover/focus and add a visible pause control, or simply stop auto-advance (keep manual arrows/dots).
  5. `@media (prefers-reduced-motion: reduce)` block: kill the marquee animation, set `.reveal { opacity:1; transform:none; }`, `html { scroll-behavior:auto; }`.
  6. Enlarge dots to a 24×24+ hit area (keep the 11 px visual dot, add padding) and mark the active dot with `aria-current="true"`; give the slides region an `aria-live="polite"` label or make the slider respect the reduced-motion kill-switch.
  7. Add `<a class="skip-link" href="#hero">Skip to content</a>` as the first element in `<body>`.
- **Effort:** Medium (an afternoon, all seven items)

---

### F12. Mobile testimonial carousel can't be operated; no-JS users see a blank page and "0+" stats

- **Affected:** `index.html` testimonials; `style.css:670` (`.testi-nav { display: none; }` ≤767 px); `style.css:635` (`.reveal { opacity: 0; }`); `index.html:364` (counters start at "0")
- **Evidence (VERIFIED):** On phones the arrows are hidden, there is **no touch/swipe handler** in `main.js`, yet the carousel still auto-advances — users can watch but not control. Separately: every `.reveal` section starts at `opacity: 0` and only becomes visible via JavaScript; with JS disabled or a JS error, the page body stays invisible. The stat counters render "0" until JS animates them — a no-JS visitor reads "0+ Years of Experience, 0K+ Families Relocated".
- **Why it matters:** Mobile is the majority traffic for this audience; a read-only carousel is a dead zone. The no-JS scenario is rare but it's also how some crawlers/preview bots (and Outlook/older WhatsApp in-app browsers) render — "0+ years experience" is the worst possible trust signal.
- **Severity:** Medium
- **Fix:** 1) Easiest robust carousel: make `.testi-track` a horizontal scroll container with `overflow-x:auto; scroll-snap-type: x mandatory;` and hide the JS transform logic on mobile — native swipe, zero JS. 2) Put real numbers in the initial HTML (`<span class="counter" data-target="12">12</span>`) — the animation then counts up from 12→12 harmlessly or can be skipped. 3) Add `<noscript><style>.reveal{opacity:1;transform:none}</style></noscript>` and the same in the reduced-motion block.
- **Effort:** Medium

---

### F13. Trust signals are unverifiable (and one is misspelled) — E-E-A-T risk

- **Affected:** `index.html` (testimonials, stats), `about.html`
- **Evidence (VERIFIED — present in code; truth NOT VERIFIED):** Six 5-star testimonials with full names and routes; stats "12+ Years / 5K+ Families / 98% Satisfied / 60+ Trained Team". The repo README states the site was built from a template design with "company details swapped" and AI-generated placeholder photos — strongly suggesting the testimonials/stats are also placeholders. Typo: `index.html:350` "Fuairah to Sharjah" (should be "Fujairah"). No link to Google reviews anywhere; social icons point to `#`.
- **Why it matters:** Fake-looking reviews on a moving site (a high-distrust category) hurt more than help once compared against your real Google reviews. Misspellings compound the doubt. Google's reviewers also discount unattributable praise.
- **Severity:** Medium (High if the numbers are fiction and a customer or Google catches it)
- **Fix:** 1) Replace with 3 real quotes pulled from actual Google reviews + a "See all our Google reviews" link (once GBP exists — see F17). 2) Either substantiate the stats or remove them; a single true number ("1,200 moves completed") beats four rounded marketing numbers. 3) Fix "Fuairah". 4) Fill in or remove the `#` social icons.
- **Effort:** Low (code) / ongoing (getting reviews)

---

### F14. Hamburger-only navigation on desktop

- **Affected:** All pages — `header` contains only logo + "MENU" button; the nav is a fullscreen overlay on every screen size (`style.css` `.nav-overlay`, no desktop inline-nav rule)
- **Evidence (VERIFIED):** No breakpoint ever shows inline nav links; desktop users must click "Menu" to see 5 links, and the overlay dims the page.
- **Why it matters:** The site's 5 pages are its entire SEO surface; hiding them behind an extra click reduces internal-link discovery by users and (slightly) crawlers, and fullscreen-overlay menus test worse for orientation on desktop. This mirrors the Leader Relocations design, but it costs this site more than it gains.
- **Severity:** Medium
- **Fix:** At `min-width: 1024px`, render the 5 links inline in the header (`.nav-inline { display:flex; gap:28px; }`) and keep the hamburger for mobile. The overlay code stays for small screens.
- **Effort:** Low-Medium

---

### F15. Six font weights loaded, two essentially unused; render-blocking font CSS

- **Affected:** All 4 pages, `<head>`: `Poppins:wght@300;400;500;600;700;800`
- **Evidence (VERIFIED):** weight 300 appears once (`.flip-back p`); **weight 800 is used nowhere** in style.css; weights 500/600/700 carry the design. The Google Fonts stylesheet is a render-blocking request on every page.
- **Why it matters:** Two dead font files (≈30–60 KB) and one unnecessary blocking request on the critical path — small, but free to fix while doing F2.
- **Severity:** Low
- **Fix:** Trim the URL to `wght@400;500;600;700` (swap `.flip-back p` to 400), keep `display=swap` (already present — good), and optionally `preload` the fonts CSS or self-host.
- **Effort:** Low

---

### F16. No privacy policy; no `vercel.json` security headers

- **Affected:** Site-wide; hosting config
- **Evidence (VERIFIED):** No privacy/terms page exists; the form collects name + phone. No `vercel.json` in the repo, so no custom headers are set at the code level. Live headers/SSL: **NOT VERIFIED** (run securityheaders.com against the deployed URL).
- **Why it matters:** You collect personal data (name/phone) — a short privacy policy is expected, and required if you ever run Google/Meta ads. Security headers are one config file on Vercel and lift the security grade for free. Note: no cookies are set and there's no backend, so cookie consent is not currently required (re-assess if analytics with cookies is added — GA4 without consent mode + an EU audience would need a banner; a UAE-only audience currently has no local consent law).
- **Severity:** Medium (privacy) / Low (headers, static site)
- **Fix:** 1) Add `privacy.html` (what you collect, that quotes go to the business's WhatsApp, contact email) and link it in the footer-bottom bar. 2) Add `vercel.json`:
  ```json
  {
    "headers": [
      { "source": "/(.*)", "headers": [
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ] }
    ]
  }
  ```
  3) Re-check with securityheaders.com after deploy.
- **Effort:** Low

---

### F17. Off-page/brand layer is empty (from what's visible in code)

- **Affected:** Brand-wide
- **Evidence (VERIFIED code, rest NOT VERIFIED):** Social icons → `#` (README confirms placeholders). No GBP links, no review widgets. Backlink profile, GBP existence, NAP consistency, brand mentions: **no data supplied — not verified.**
- **Why it matters:** For local movers, the Google Business Profile (reviews + photos + posts) typically drives more leads than the website itself; the website should be the trust anchor that links it all together.
- **Severity:** Unknown → treat as High-priority to *find out*
- **Fix:** 1) Create/claim the GBP for "Discount Movers & Packers" with the same phone `+971505091592`, service areas = the 7 cities, website = final domain. 2) Get the first 10–15 reviews (ask every customer; send the WhatsApp review link after each job). 3) Fill footer social links with real profiles. 4) Ensure NAP (name/phone) is identical on GBP, site, and any directories.
- **Effort:** High (ongoing, but the highest-leverage marketing work)

---

### F18. Minor polish items (batch together)

- **Evidence & fixes (all VERIFIED in code):**
  - `contact.html` top-bar "Free Quote" button links to `contact.html` itself — make it `tel:`/`wa.me` on that page, or hide it.
  - `style.css:131` — `transition: … opacity 03s` typo (3 s, not 0.3 s) on the menu bars; currently harmless (nothing animates bar opacity) but fix to `0.3s`.
  - Homepage index meta description is ~163 chars — will truncate in SERPs; tighten to ≤155.
  - No `rel="canonical"` on any page — low risk for this site, but add self-referencing canonicals when the final domain is live (one line per page).
  - Consider an Arabic version later (hreflang) — a large share of UAE moving searches are in Arabic; **not verified** with keyword data, flag as an opportunity to research, not a defect.
  - HTTPS/www/redirect behavior, mixed content, TTFB, caching headers on the live host: **NOT VERIFIED** — see the live checks in §6.

---

## 5. Prioritized Action Plan

### Quick wins — this week (order matters)

| # | Action | Finding | Effort |
|---|---|---|---|
| 1 | Fix the WhatsApp `encodeURIComponent` bug + popup fallback + validation (F1, F10) | Critical | ~1 hr |
| 2 | Re-encode images to WebP at display size; add lazy loading + width/height; preload hero (F2) | High | Half day |
| 3 | Add LocalBusiness/MovingCompany JSON-LD (F3) | High | 1 hr |
| 4 | Add OG/Twitter cards + one og-cover image (F4) | High | 1 hr |
| 5 | Connect `discountmovers.ae` as the primary domain (F5) | High | 1–2 hrs (DNS) |
| 6 | Install GA4 + call/WhatsApp/form events; verify GSC + Bing (F9) | High | 2 hrs |
| 7 | Contrast fix `--text:#6B6B6B` + focus-visible styles + flip-card `:focus-within` (F11) | High | 1 hr |
| 8 | robots.txt + sitemap.xml + 404.html + PNG/ICO favicons (F6) | Medium | 2 hrs |

### 30-day priorities

1. **Full accessibility pass** (F11 remainder + F12): carousel pause/reduced-motion block, mobile swipeable testimonials, 24-px dot targets, skip link, no-JS fallbacks, then run WAVE + keyboard walkthrough.
2. **Desktop inline navigation** (F14).
3. **Trust reboot** (F13): real Google-review quotes, substantiated stats, "Fuairah" typo, real social links.
4. **privacy.html + vercel.json security headers** (F16), then re-scan.
5. **H1/heading + title tightening** (F8, F18).
6. **Google Business Profile** live with 10+ reviews, linked to the site (F17).
7. Run PageSpeed Insights + Lighthouse on the final domain and re-check F2 results; capture a GSC baseline.

### 60–90 day strategic improvements

1. **City landing pages** — Dubai, Abu Dhabi, Sharjah first; each with unique content, local photos, `Service` schema, and its own quote CTA (F7).
2. **Service depth** — expand the 9 thin service blurbs on `services.html` into full sections or pages (what's included, materials, typical timings, FAQs + FAQPage schema).
3. **Arabic version research** — decide based on GSC query data once it accumulates (F18).
4. **Review flywheel** — systematic post-job WhatsApp review requests; embed a review summary on the homepage.
5. **Measurement maturity** — GA4 funnel report (page → WhatsApp click), monthly GSC review, quarterly re-audit of this list.

---

## 6. Tools to verify or monitor fixes

| Purpose | Tool |
|---|---|
| Speed / CWV after image compression | PageSpeed Insights (pagespeed.web.dev) on the final domain, mobile + desktop; Chrome DevTools Lighthouse |
| Structured data validity | validator.schema.org (and Google Rich Results Test) |
| Accessibility | WAVE (wave.webaim.org), axe DevTools, manual keyboard-only walkthrough, contrast checks in DevTools |
| Security headers / SSL | securityheaders.com, SSL Labs (ssllabs.com/ssltest) |
| Redirects / canonical host | `curl -I` on http/https and www/non-www variants; Redirect Checker |
| Indexation / sitemap / queries | Google Search Console (Performance + Pages + Core Web Vitals reports) |
| Open Graph previews | WhatsApp "paste link" test on a real phone; Facebook Sharing Debugger; Twitter Card Validator |
| WhatsApp form flow | Fill the form on Android + iPhone after the F1 fix — confirm the full message arrives |
| Uptime (optional) | UptimeRobot or BetterStack free tier on the final domain |
| Rank tracking (later) | Google Search Console impressions/position; optionally a local rank tracker for "movers + city" queries |

---

*Prepared from the repository source at commit `d16a240` on 13 Nov 2026. All code-level findings are verifiable in the repo; live-host and market metrics are marked NOT VERIFIED and require the exports listed in §1.*
