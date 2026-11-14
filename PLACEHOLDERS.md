# Placeholders — replace before launch

Every placeholder used across the site, with where it appears. Search for the token (e.g. `[DOMAIN]`) to find all occurrences.

## Must replace (site is broken/clicking does nothing without them)

| Placeholder | Where | Notes |
|---|---|---|
| `[DOMAIN]` | canonical/OG/Twitter URLs in all 15 pages, JSON-LD, `robots.txt`, `sitemap.xml` | e.g. `https://discountmovers.ae` — decide www vs non-www and be consistent |
| `GTM-XXXXXXX` | GTM snippet, all 15 pages | Real Google Tag Manager container ID (creates a GTM account/container, then replace in all pages) |
| `[GOOGLE-SITE-VERIFICATION-CODE]` | `<meta name="google-site-verification">`, all 15 pages | From Google Search Console → verify via meta tag |
| `https://www.facebook.com/[FACEBOOK-PAGE]` | JSON-LD `sameAs` on `index.html` | Real Facebook page URL (or delete from schema) |

## Business facts — do NOT publish invented values

| Placeholder | Where |
|---|---|
| `[TRADE LICENCE NO.]` | `about.html` trust section |
| `[OFFICE ADDRESS]` | `about.html` trust section, `privacy.html` |
| `[INSURANCE COVERAGE DETAILS — …]` | `about.html` trust section |
| `[CONFIRM HOW HANDYMAN WORK IS CHARGED …]` | `handyman-services.html` (body copy) |
| `[CONFIRM WHETHER PARTS AND FIXINGS ARE INCLUDED …]` | `handyman-services.html` (body copy) |
| `[CONFIRM COMBO PRICING FOR MOVING DAY PLUS HANDYMAN]` | `handyman-services.html` (body copy) |
| `[CONFIRM TYPICAL NOTICE PERIOD FOR ABU DHABI MOVES AND ANY VILLA COMMUNITY REQUIREMENTS …]` | `movers-abu-dhabi.html` (body copy) |
| `[CONFIRM WHETHER SMALL-LOAD OR SINGLE-ITEM MOVES …]` | `movers-abu-dhabi.html` (body copy) |
| `[CONFIRM TYPICAL NOTICE PERIOD FOR AL AIN MOVES AND SAME-DAY AVAILABILITY]` | `movers-al-ain.html` (body copy) |
| `[CONFIRM HOW ARRIVAL WINDOWS ARE COMMUNICATED …]` | `movers-dubai.html` (body copy) |
| `[CONFIRM WHETHER THE CREW HELPS ARRANGE PARKING/PERMITS]` | `movers-dubai.html` (body copy) |
| `[CONFIRM TIME-WINDOW FLEXIBILITY ON THE SHARJAH TO DUBAI ROUTE]` | `movers-sharjah.html` (body copy) |
| `[CONFIRM WEEKEND AVAILABILITY AND ANY PRICE DIFFERENCE FOR SHARJAH MOVES]` | `movers-sharjah.html` (body copy) |
| `[CONFIRM WHETHER A MOVE COORDINATOR IS ASSIGNED …]` | `office-shifting.html` (body copy) |
| `[CONFIRM WHETHER PHASED OFFICE MOVES …]` | `office-shifting.html` (body copy) |
| `[CONFIRM WHETHER CRATES CAN BE LEFT ON SITE …]` | `office-shifting.html` (body copy) |
| `[CONFIRM WHETHER MATERIALS ARE INCLUDED IN A PACKING QUOTE …]` | `packing-services.html` (body copy) |
| `[CONFIRM IF EXPORT PACKING IS OFFERED]` | `packing-services.html` (body copy) |
| `[CONFIRM WHETHER A PACKING INVENTORY IS PROVIDED …]` | `packing-services.html` (body copy) |
| `[CONFIRM TYPICAL MOVE DURATION FOR A VILLA AND FOR AN APARTMENT]` | `villa-moves.html` (body copy) |
| `[CONFIRM FLEXIBILITY OF TIME WINDOWS ON MOVE DAY]` | `villa-moves.html` (body copy) |
| `[CONFIRM ANALYTICS CONFIGURATION …]` | `privacy.html` |
| `[CONFIRM RETENTION PERIOD …]` | `privacy.html` |
| `[DATE]` (last updated) | `privacy.html` |

## Content marked TODO (comments in the HTML)

- **Stats** (`index.html`, `about.html`): "5K+ families / 98% / 60+ team" carry `data-confirmed="false"` — confirm or change each, then set `data-confirmed="true"` (or remove the attribute). The years stat is settled: the company was **established in 2018** (owner-confirmed, also in the JSON-LD `foundingDate`).
- **Photos**: most images are AI-generated placeholders (`about-team`, `hero-*`, `service-*`) — swap for real team/truck/job photos when available; alts may then need updating.
- **Social icons** (footer): only WhatsApp is live; the Facebook icon is removed until a real profile exists (see the TODO comment in each footer).
- **`og-share.jpg`**: a generated placeholder share card — replace with a designed one when available.

## After replacing

1. Find/replace `[DOMAIN]` (and remove this file or tick items off).
2. Run `node tools/test-quote-form.js` (still passing) and a quick link check.
3. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
