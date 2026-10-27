/**
 * Generates the static brand images in /public from inline SVG:
 *   - og-image.png        1200×630 Open Graph / Twitter card
 *   - favicon-32.png      PNG favicon fallback
 *   - apple-touch-icon.png 180×180 home-screen icon
 *
 * Run with: npm run images
 * (requires the `sharp` devDependency — `npm i -D sharp` if it is missing)
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const NAVY = '#102A43'
const NAVY_2 = '#243B53'
const GOLD = '#F5A623' // accent (orange)
const RED = '#E31B23' // logo mark only
const WHITE = '#FFFFFF'

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="${NAVY_2}"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0v60" fill="none" stroke="#ffffff" stroke-opacity="0.05"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <polygon points="1200,630 1200,150 760,0 460,0" fill="url(#gold)" opacity="0.35"/>
  <polygon points="0,630 0,470 210,260 400,260" fill="${GOLD}" opacity="0.10"/>
  <circle cx="1075" cy="120" r="210" fill="${GOLD}" opacity="0.06"/>

  <!-- logo mark: roof, DM, truck -->
  <g transform="translate(96 96)">
    <path d="M6 44 66 8l60 36" fill="none" stroke="${GOLD}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="66" y="120" text-anchor="middle" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="66" font-weight="bold" fill="${RED}" letter-spacing="1">DM</text>
    <g transform="translate(36 132)">
      <rect x="0" y="0" width="36" height="17" rx="3" fill="${WHITE}" opacity="0.9"/>
      <path d="M39 5h11l9 9v3H39z" fill="${WHITE}" opacity="0.9"/>
      <circle cx="11" cy="20" r="5" fill="${WHITE}" opacity="0.9"/>
      <circle cx="48" cy="20" r="5" fill="${WHITE}" opacity="0.9"/>
    </g>
  </g>

  <text x="300" y="132" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="26" font-weight="bold" fill="${GOLD}" letter-spacing="5">DISCOUNT</text>
  <text x="300" y="176" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="26" font-weight="bold" fill="${WHITE}" letter-spacing="5">MOVERS &amp; PACKERS</text>

  <text x="96" y="330" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="78" font-weight="bold" fill="${WHITE}">We help you move</text>
  <text x="99" y="382" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="30" fill="${GOLD}" opacity="0.95">Packing · Shifting · Furniture · Handyman</text>

  <line x1="96" y1="432" x2="1104" y2="432" stroke="${WHITE}" stroke-opacity="0.12" stroke-width="2"/>

  <text x="96" y="500" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="22" fill="${WHITE}" opacity="0.6">Call or WhatsApp</text>
  <text x="96" y="560" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="54" font-weight="bold" fill="${WHITE}">050 509 1592</text>

  <g transform="translate(690 462)">
    <rect x="0" y="0" width="414" height="96" rx="20" fill="${WHITE}" fill-opacity="0.06" stroke="${GOLD}" stroke-opacity="0.35"/>
    <text x="28" y="38" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="18" fill="${GOLD}" letter-spacing="2">ALL UAE</text>
    <text x="28" y="70" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="20" fill="${WHITE}" opacity="0.8">Abu Dhabi · Dubai · Sharjah · Al Ain</text>
  </g>
</svg>
`

const iconSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${NAVY}"/>
  <path d="M12 27 32 12l20 15" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="32" y="45" text-anchor="middle" font-family="Manrope, DejaVu Sans, Arial, sans-serif" font-size="21" font-weight="bold" fill="${RED}">DM</text>
  <path d="M20 50h13v5H20z" fill="${WHITE}" opacity="0.85"/>
  <path d="M35 52h4l3 2v1h-7z" fill="${WHITE}" opacity="0.85"/>
  <circle cx="25" cy="56" r="2" fill="${GOLD}"/>
  <circle cx="39" cy="56" r="2" fill="${GOLD}"/>
</svg>
`

const publicDir = path.join(process.cwd(), 'public')
await mkdir(publicDir, { recursive: true })

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(path.join(publicDir, 'og-image.png'))
await sharp(Buffer.from(iconSvg(32))).png().toFile(path.join(publicDir, 'favicon-32.png'))
await sharp(Buffer.from(iconSvg(180))).png().toFile(path.join(publicDir, 'apple-touch-icon.png'))

// Keep the SVG source next to the output so the card can be edited later.
await writeFile(path.join(publicDir, 'og-image.svg'), ogSvg.trim())

console.log('Wrote public/og-image.png, public/og-image.svg, public/favicon-32.png, public/apple-touch-icon.png')
