/**
 * Design-system regression guard: the redesign must not reintroduce the old
 * palette (gold / azure / brand-red) and must keep using the shared tokens.
 * Run with `npm run test:design`.
 */
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const files = []
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(full)
    else if (/\.(jsx?|css)$/.test(entry.name)) files.push(full)
  }
}
await walk(path.join(process.cwd(), 'src'))

let passed = 0
let failed = 0
const test = async (name, fn) => {
  try {
    await fn()
    passed++
    console.log('✓', name)
  } catch (error) {
    failed++
    console.error('✗', name, '\n   ', error.message)
    process.exitCode = 1
  }
}

const LEGACY = /\b(?:text|bg|border|ring|from|via|to|outline|decoration|shadow)-(?:gold|gold-\d{2,3}|azure|azure-\d{2,3}|brand-red|brand-red-\d{3})\b/

await test('no legacy palette classes remain', async () => {
  const hits = []
  for (const file of files) {
    const source = await readFile(file, 'utf8')
    source.split('\n').forEach((line, index) => {
      if (LEGACY.test(line)) hits.push(`${path.relative(process.cwd(), file)}:${index + 1}`)
    })
  }
  if (hits.length) throw new Error(`legacy colour classes: ${hits.join(', ')}`)
})

await test('the palette tokens exist in index.css', async () => {
  const css = await readFile(path.join(process.cwd(), 'src/index.css'), 'utf8')
  for (const token of [
    '--color-navy: #102a43',
    '--color-navy-700: #243b53',
    '--color-orange: #f5a623',
    '--color-surface: #f5f7fa',
    '--color-ink: #182230',
    '--color-muted: #526273',
    '--color-line: #dce3ea',
    '--color-success: #237a57',
    '--color-error: #c0392b',
  ]) {
    if (!css.includes(token)) throw new Error(`missing token ${token}`)
  }
})

await test('Manrope is the heading face and Cairo handles Arabic', async () => {
  const css = await readFile(path.join(process.cwd(), 'src/index.css'), 'utf8')
  if (!/--font-heading:[^;]*Manrope/.test(css)) throw new Error('Manrope missing from the heading stack')
  if (!/\[dir='rtl'\][\s\S]*?Cairo/.test(css)) throw new Error('Arabic font switch missing')
  const html = await readFile(path.join(process.cwd(), 'index.html'), 'utf8')
  if (!html.includes('family=Manrope')) throw new Error('Manrope not loaded in index.html')
})

await test('reusable primitives are used instead of one-off buttons', async () => {
  const button = await readFile(path.join(process.cwd(), 'src/components/ui/Button.jsx'), 'utf8')
  for (const variant of ['primary', 'secondary', 'outline', "'outline-light'", 'ghost', 'whatsapp', 'danger']) {
    if (!button.includes(`${variant}:`) && !button.includes(`  ${variant}:`))
      throw new Error(`Button variant "${variant}" missing`)
  }
  if (!/min-h-11|h-11/.test(button)) throw new Error('buttons should keep a 44px touch target')
})

await test('every photo goes through the responsive <Photo> component', async () => {
  const offenders = []
  for (const file of files) {
    if (!file.endsWith('.jsx') || file.endsWith('Photo.jsx')) continue
    const source = await readFile(file, 'utf8')
    if (/<img\b/.test(source)) offenders.push(path.relative(process.cwd(), file))
  }
  if (offenders.length) throw new Error(`raw <img> tags (use <Photo>): ${offenders.join(', ')}`)
})

console.log(`\n${passed} design-system checks passed${failed ? `, ${failed} failed` : ''}`)
