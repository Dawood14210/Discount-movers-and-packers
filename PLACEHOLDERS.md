# Placeholders — replace before launch

Every placeholder used across the site, with where it appears. Search for the token (e.g. `[DOMAIN]`) to find all occurrences.

## Must replace (site is broken/clicking does nothing without them)

| Placeholder | Where | Notes |
|---|---|---|
| `[DOMAIN]` | canonical/OG/Twitter URLs in all 15 pages, JSON-LD, `robots.txt`, `sitemap.xml` | e.g. `https://discountmovers.ae` — decide www vs non-www and be consistent |
| `GTM-XXXXXXX` | GTM snippet, all 15 pages | Real Google Tag Manager container ID (creates a GTM account/container, then replace in all pages) |
| `[GOOGLE-SITE-VERIFICATION-CODE]` | `<meta name="google-site-verification">`, all 15 pages | From Google Search Console → verify via meta tag |
| Google reviews link (`href="#"`) | `index.html` testimonials section | Real Google Business Profile reviews URL |
| `https://www.facebook.com/[FACEBOOK-PAGE]` | JSON-LD `sameAs` on `index.html` | Real Facebook page URL (or delete from schema) |
| `https://www.instagram.com/[INSTAGRAM-PAGE]` | JSON-LD `sameAs` on `index.html` | Real Instagram page URL (or delete from schema) |

## Business facts — do NOT publish invented values

| Placeholder | Where |
|---|---|
| `[TRADE LICENCE NO.]` | `about.html` trust section |
| `[OFFICE ADDRESS]` | `about.html` trust section, `privacy.html` |
| `[INSURANCE COVERAGE DETAILS — …]` | `index.html` FAQ, `house-shifting.html` FAQ, `about.html` trust section |
| `[PRICE FROM AED X]` | "How Pricing Works" on `index.html` + `services.html`, `house-shifting.html` FAQ |
| `[CONFIRM CANCELLATION POLICY — …]` | `index.html` FAQ |
| `[CONFIRM WHETHER PACKING MATERIALS ARE INCLUDED OR BILLED SEPARATELY]` | `index.html` FAQ, `packing-services.html` |
| `[CONFIRM WHETHER THE CREW HELPS ARRANGE PARKING/PERMITS]` | `index.html` FAQ, `movers-dubai.html` |
| `[CONFIRM MINIMUM NOTICE PERIOD …]` / `[CONFIRM TYPICAL NOTICE PERIOD …]` | `house-shifting.html`, `movers-abu-dhabi.html`, `movers-al-ain.html`, `office-shifting.html` |
| `[CONFIRM WEEKEND AVAILABILITY …]` | `villa-moves.html`, `services.html` FAQ, `movers-sharjah.html` |
| `[CONFIRM WHETHER … INCLUDED IN THE PRICE OR BILLED …]` | `house-shifting.html`, `handyman-services.html` (several) |
| `[CONFIRM STANDALONE BOOKING TERMS …]` | `services.html` FAQ, `handyman-services.html` |
| `[CONFIRM TYPICAL CREW SIZES …]` | `services.html` FAQ |
| `[CONFIRM MOVE COORDINATOR …]` | `office-shifting.html` |
| `[CONFIRM WHETHER PHASED OFFICE MOVES …]` | `office-shifting.html` |
| `[CONFIRM CRATE RENTAL / CRATES LEFT ON SITE …]` | `office-shifting.html` |
| `[CONFIRM TYPICAL MOVE DURATION …]` | `villa-moves.html` |
| `[CONFIRM FLEXIBILITY OF TIME WINDOWS …]` | `villa-moves.html`, `movers-dubai.html`, `movers-sharjah.html` |
| `[CONFIRM IF EXPORT PACKING IS OFFERED]` | `packing-services.html` |
| `[CONFIRM WHETHER A PACKING INVENTORY IS PROVIDED …]` | `packing-services.html` |
| `[CONFIRM PARTS BILLING POLICY]` / parts & fixings | `handyman-services.html` |
| `[CONFIRM HOW HANDYMAN WORK IS CHARGED …]` | `handyman-services.html` |
| `[CONFIRM COMBO PRICING FOR MOVING DAY PLUS HANDYMAN]` | `handyman-services.html` |
| `[CONFIRM WHETHER SMALL-LOAD / SINGLE-ITEM MOVES …]` | `movers-abu-dhabi.html`, `movers-sharjah.html` |
| `[CONFIRM HOW ARRIVAL WINDOWS ARE COMMUNICATED …]` | `movers-dubai.html` |
| `[CONFIRM VILLA COMMUNITY REQUIREMENTS …]` | `movers-abu-dhabi.html` |
| `[CONFIRM TIME-WINDOW FLEXIBILITY …]` | `movers-sharjah.html` |
| `[CONFIRM ANALYTICS CONFIGURATION …]` | `privacy.html` |
| `[CONFIRM RETENTION PERIOD …]` | `privacy.html` |
| `[DATE]` (last updated) | `privacy.html` |

## Content marked TODO (comments in the HTML)

- **Testimonials** (`index.html`): the six quotes are template placeholders — replace with real Google reviews, and update the `data-confirmed`/TODO markers.
- **Stats** (`index.html`, `about.html`): "12+ years / 5K+ families / 98% / 60+ team" carry `data-confirmed="false"` — confirm or change each, then set `data-confirmed="true"` (or remove the attribute).
- **Photos**: most images are AI-generated placeholders (`about-team`, `hero-*`, `service-*`) — swap for real team/truck/job photos when available; alts may then need updating.
- **Social icons** (footer): only WhatsApp is live; Facebook/Instagram are removed until real profiles exist (see the TODO comment in each footer).
- **`og-share.jpg`**: a generated placeholder share card — replace with a designed one when available.

## After replacing

1. Find/replace `[DOMAIN]` (and remove this file or tick items off).
2. Run `node tools/test-quote-form.js` (still passing) and a quick link check.
3. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
