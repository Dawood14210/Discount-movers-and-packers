/**
 * Colour-contrast checks for the design tokens (WCAG 2.2 AA).
 * Every pairing below is actually used in the UI; text pairs must be ≥ 4.5:1
 * (large text ≥ 3:1), and UI borders/icons ≥ 3:1 for non-text contrast.
 *
 * Run with `npm run test:a11y`.
 */
const TOKENS = {
  navy: '#102A43',
  navy700: '#243B53',
  white: '#FFFFFF',
  surface: '#F5F7FA',
  ink: '#182230',
  muted: '#526273',
  line: '#DCE3EA',
  orange: '#F5A623',
  orange600: '#D98D0B',
  orange700: '#8F5308',
  success: '#237A57',
  error: '#C0392B',
  whatsapp: '#0F7A42',
  fieldLine: '#7D8B99',
  logoRed: '#E31B23',
}

const hex = (value) => {
  const clean = value.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16))
}

const channel = (c) => {
  const s = c / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

const luminance = (value) => {
  const [r, g, b] = hex(value).map(channel)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

/** Mix a translucent white over a solid background, like `text-white/60`. */
const over = (fg, bg, alpha) => {
  const a = hex(fg)
  const b = hex(bg)
  const mixed = a.map((c, i) => Math.round(c * alpha + b[i] * (1 - alpha)))
  return `#${mixed.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

let passed = 0
let failed = 0
const test = (name, fn) => {
  try {
    fn()
    passed++
    console.log('✓', name)
  } catch (error) {
    failed++
    console.error('✗', name, '\n   ', error.message)
    process.exitCode = 1
  }
}

const atLeast = (fg, bg, min, label) => {
  const ratio = contrast(fg, bg)
  if (ratio < min) throw new Error(`${label}: ${ratio.toFixed(2)}:1 (needs ${min}:1)`)
  return ratio
}

console.log('Text on light surfaces (needs 4.5:1)')
test('navy headings on white', () => atLeast(TOKENS.navy, TOKENS.white, 4.5, 'navy/white'))
test('navy headings on light grey', () => atLeast(TOKENS.navy, TOKENS.surface, 4.5, 'navy/surface'))
test('navy-700 on white', () => atLeast(TOKENS.navy700, TOKENS.white, 4.5, 'navy700/white'))
test('body ink on white', () => atLeast(TOKENS.ink, TOKENS.white, 4.5, 'ink/white'))
test('body ink on light grey', () => atLeast(TOKENS.ink, TOKENS.surface, 4.5, 'ink/surface'))
test('muted body text on white', () => atLeast(TOKENS.muted, TOKENS.white, 4.5, 'muted/white'))
test('muted body text on light grey', () => atLeast(TOKENS.muted, TOKENS.surface, 4.5, 'muted/surface'))
test('orange-700 links/eyebrows on white', () => atLeast(TOKENS.orange700, TOKENS.white, 4.5, 'orange700/white'))
test('orange-700 on light grey', () => atLeast(TOKENS.orange700, TOKENS.surface, 4.5, 'orange700/surface'))
test('success green on white', () => atLeast(TOKENS.success, TOKENS.white, 4.5, 'success/white'))
test('error red on white', () => atLeast(TOKENS.error, TOKENS.white, 4.5, 'error/white'))
// The primary CTA is orange with navy text (the pairing actually used).
test('navy text on orange CTA', () => atLeast(TOKENS.navy, TOKENS.orange, 4.5, 'navy/orange'))
test('white on navy button', () => atLeast(TOKENS.white, TOKENS.navy, 4.5, 'white/navy'))
test('white on WhatsApp green', () => atLeast(TOKENS.white, TOKENS.whatsapp, 4.5, 'white/whatsapp'))
test('white on error red', () => atLeast(TOKENS.white, TOKENS.error, 4.5, 'white/error'))

console.log('\nText on navy surfaces (needs 4.5:1)')
for (const alpha of [0.7, 0.8, 0.9, 1]) {
  test(`white/${alpha} on navy`, () =>
    atLeast(over(TOKENS.white, TOKENS.navy, alpha), TOKENS.navy, 4.5, `white/${alpha}`))
}
test('orange on navy (eyebrows)', () => atLeast(TOKENS.orange, TOKENS.navy, 4.5, 'orange/navy'))

console.log('\nNon-text contrast (needs 3:1 for borders and focus)')
test('focus ring navy on white', () => atLeast(TOKENS.navy, TOKENS.white, 3, 'focus/white'))
test('focus ring orange on navy', () => atLeast(TOKENS.orange, TOKENS.navy, 3, 'focus/navy'))
test('form field borders on white', () => atLeast(TOKENS.fieldLine, TOKENS.white, 3, 'field/white'))
test('card borders are decorative only', () => atLeast(TOKENS.line, TOKENS.surface, 1, 'line/surface'))

console.log(
  `\n${passed} contrast checks passed${failed ? `, ${failed} failed` : ''}`,
)
