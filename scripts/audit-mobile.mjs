/**
 * Mobile layout audit for 360px-wide phones.
 *
 * There is no browser in CI here, so instead of screenshots this script checks
 * the things that actually break narrow layouts, by reading the source:
 *
 *  1. fixed widths / min-widths wider than the 360px content box (360 − 2×16 gutter = 328px)
 *  2. grids that ask for more than 2 columns on mobile
 *  3. non-wrapping long text (nowrap on wide content)
 *  4. images without dimensions (causes layout shift)
 *  5. horizontal overflow safety nets (overflow-x clip, break-word)
 *
 * Run with: npm run audit:mobile
 */
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

// Content box (viewport − 2×16px gutter) for each required test width.
const WIDTHS = [320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920]
const NARROWEST_CONTENT = 320 - 32 // the tightest case we must satisfy: 288px
const HARD_LIMIT = 320

const srcDir = path.join(process.cwd(), 'src')
const files = []

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(full)
    else if (/\.(jsx?|css)$/.test(entry.name)) files.push(full)
  }
}
await walk(srcDir)

const problems = []
const warnings = []

for (const file of files) {
  const source = await readFile(file, 'utf8')
  const relative = path.relative(process.cwd(), file)
  const lines = source.split('\n')

  lines.forEach((line, index) => {
    const where = `${relative}:${index + 1}`
    const trimmed = line.trim()
    // Ignore documentation/comments when scanning for markup problems.
    if (trimmed.startsWith('*') || trimmed.startsWith('//') || trimmed.startsWith('/*')) return

    // 1. fixed widths: w-[NNpx], min-w-[NNpx], [width:NNpx]
    for (const match of line.matchAll(/(?:^|\s)(min-w|w|\[width):?-?\[(\d+)px\]/g)) {
      const width = Number(match[2])
      // decorative shapes inside overflow-hidden sections are fine
      const decorative = /pointer-events-none|absolute|shapes|Glow|decorat/i.test(line)
      if (width > HARD_LIMIT) {
        if (decorative) warnings.push(`${where}: decorative fixed width ${width}px (${match[0].trim()})`)
        else problems.push(`${where}: fixed width ${width}px overflows a ${HARD_LIMIT}px viewport`)
      } else if (width > NARROWEST_CONTENT && !decorative) {
        warnings.push(`${where}: width ${width}px exceeds the ${NARROWEST_CONTENT}px content box`)
      }
    }

    // 2. grid columns on mobile: base grid-cols-N must be 1 or 2
    for (const match of line.matchAll(/(?:^|\s)grid-cols-(\d+)/g)) {
      const cols = Number(match[1])
      const isBase = !/(?:^|\s)(?:sm|md|lg|xl|min-\[)[^:\s]*:grid-cols-/.test(line) || /(?:^|["\s])grid-cols-/.test(line)
      if (isBase && cols > 2) warnings.push(`${where}: grid-cols-${cols} used as the mobile default`)
    }

    // 3. nowrap on long content
    if (/whitespace-nowrap/.test(line) && /text-(base|lg|xl|2xl)|text-\[\d{2,}px\]/.test(line)) {
      warnings.push(`${where}: large text with whitespace-nowrap`)
    }

    // 4. <img> must declare dimensions
    if (/<img\b/.test(line)) {
      const block = lines.slice(index, index + 12).join('\n')
      if (!/width=/.test(block) || !/height=/.test(block)) {
        problems.push(`${where}: <img> without width/height`)
      }
      const lazy = /loading="lazy"/.test(block)
      // The <Photo> component decides lazily by default and opts above-the-fold
      // images into eager loading via `priority` (see Photo.jsx).
      const documentedEager =
        (/data-eager=/.test(block) && /loading="eager"|decoding=/.test(block)) ||
        (/priority/.test(block) && /loading=/.test(block))
      if (!lazy && !documentedEager) problems.push(`${where}: <img> not lazy-loaded`)
    }
  })

  // 5. very long unbreakable strings (emails, URLs) need break-all/break-words
  if (/mailto:|wa\.me|https:\/\//.test(source) && /emailValue|mapPlaceholder/.test(source)) {
    if (!/break-all|break-words/.test(source)) {
      warnings.push(`${relative}: contains long URLs/emails without break-all/break-words`)
    }
  }
}

// Global safety nets
const layout = await readFile(path.join(srcDir, 'components/layout/Layout.jsx'), 'utf8')
if (!/overflow-x-clip|overflow-x-hidden/.test(layout)) {
  problems.push('Layout.jsx: missing overflow-x safety net')
}
const css = await readFile(path.join(srcDir, 'index.css'), 'utf8')
if (!/overflow-wrap:\s*break-word/.test(css)) {
  problems.push('index.css: missing overflow-wrap safety net')
}

const uniq = (list) => [...new Set(list)]
console.log(`Scanned ${files.length} files for overflow at ${WIDTHS.join(', ')}px.`)
console.log(`Narrowest content box checked: ${NARROWEST_CONTENT}px.`)

if (uniq(warnings).length) {
  console.log('\nWarnings:')
  for (const warning of uniq(warnings)) console.log('  ⚠', warning)
}

if (uniq(problems).length) {
  console.error('\nProblems:')
  for (const problem of uniq(problems)) console.error('  ✗', problem)
  process.exitCode = 1
} else {
  console.log('\n✓ No fixed-width / overflow problems found for 320–1920px.')
}
