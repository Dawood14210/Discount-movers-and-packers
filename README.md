# Discount Movers & Packers — Website

A complete static website for **Discount Movers & Packers** (UAE), designed in the style of [leaderrelocations.com](https://www.leaderrelocations.com/) with all company details swapped for the client's own.

**We help you move** — Packing · Shifting · Handyman — serving Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah & Ruwais (All UAE). Phone: **0505091592**

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage — hero slider, about, coverage marquee, flip-box services, commitments, testimonials, animated stats, why-choose-us, CTA |
| `about.html` | About page — story, values, stats, commitments |
| `services.html` | Services — full service grid, coverage strip, how-it-works |
| `contact.html` | Contact — quote form (opens WhatsApp prefilled), contact cards |

## Design system (mirrors Leader Relocations)

- **Font:** Poppins (300–800), Google Fonts
- **Container:** 1140px
- **Colors:** navy `#1B3C89` (primary), red `#D8232A` (accent — brand red from the truck livery), blue `#1565C0`, grey text `#7A7A7A`, light `#F7F7F7`
- **Components:** top bar, sticky header w/ fullscreen overlay menu, 600px fade hero slider w/ dots + arrows, image+badge about block, scrolling coverage marquee, 3D flip service cards (photo front → navy back), overlay commitment banner, testimonial carousel (7px accent top-border cards), navy stat counters (count-up on scroll), shadow why-choose cards, mega footer, fixed floating contact buttons (Contact / WhatsApp / Phone / Email)
- **Motion:** scroll-reveal, count-up counters, auto-playing sliders, hover flips

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

No build step — plain HTML/CSS/JS.

## Notes

- The quote form composes a WhatsApp message to `wa.me/971505091592` (no backend needed).
- Images are AI-generated placeholders plus the client's truck photo (`assets/img/truck.jpg`); logos are SVG (`logo.svg`, `logo-white.svg`).
- Social links in the footer are placeholders (`#`) until real profiles are provided.
