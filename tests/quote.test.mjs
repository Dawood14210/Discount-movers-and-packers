import assert from 'node:assert/strict'
import {
  EMPTY_QUOTE,
  PROPERTY_SIZES,
  buildQuoteMessage,
  formatQuoteDate,
  formatUaePhone,
  parseUaePhone,
  todayISO,
  validateQuote,
} from '../src/lib/quote.js'

let passed = 0
const test = (name, fn) => {
  try { fn(); passed++; console.log('✓', name) }
  catch (error) { console.error('✗', name, '\n   ', error.message); process.exitCode = 1 }
}

// ---------- phone parsing ----------
const variants = [
  '0505091592', '050 509 1592', '050-509-1592', '+971505091592', '+971 50 509 1592',
  '00971505091592', '971505091592', '  050 509 1592  ', '(+971) 50 509 1592',
]
for (const input of variants) {
  test(`accepts ${JSON.stringify(input)}`, () => {
    const parsed = parseUaePhone(input)
    assert.ok(parsed, 'should parse')
    assert.equal(parsed.e164, '+971505091592')
    assert.equal(parsed.display, '+971 50 509 1592')
  })
}

for (const input of ['', '123', '05050915', '05050915923', '04012345678', 'abc', '+44 20 7946 0958', '050509159a']) {
  test(`rejects ${JSON.stringify(input)}`, () => assert.equal(parseUaePhone(input), null))
}

test('formats landline as +971 2 123 4567', () => {
  assert.equal(formatUaePhone('21234567'), '+971 2 123 4567')
  assert.equal(parseUaePhone('02 123 4567').display, '+971 2 123 4567')
})

// ---------- validation ----------
const valid = {
  name: 'Ahmed Khan',
  phone: '+971 50 509 1592',
  service: 'packing',
  fromEmirate: 'dubai',
  fromArea: 'Business Bay',
  toEmirate: 'abu-dhabi',
  toArea: 'Al Reem Island',
  date: '2030-01-15',
  propertySize: '2br',
  notes: '',
}

test('a complete form is valid', () => {
  const { errors, valid: ok, phone } = validateQuote(valid, { today: '2026-10-27' })
  assert.deepEqual(errors, {})
  assert.equal(ok, true)
  assert.equal(phone.display, '+971 50 509 1592')
})

test('empty form reports every required field', () => {
  const { errors, valid: ok } = validateQuote(EMPTY_QUOTE)
  assert.equal(ok, false)
  assert.deepEqual(Object.keys(errors).sort(), [
    'date', 'fromArea', 'fromEmirate', 'name', 'phone', 'propertySize', 'service', 'toArea', 'toEmirate',
  ])
  assert.equal(errors.name, 'required')
})

test('name needs at least 2 characters', () => {
  assert.equal(validateQuote({ ...valid, name: 'A' }).errors.name, 'tooShort')
  assert.equal(validateQuote({ ...valid, name: '   ' }).errors.name, 'required')
})

test('phone must be a UAE number', () => {
  assert.equal(validateQuote({ ...valid, phone: '' }).errors.phone, 'required')
  assert.equal(validateQuote({ ...valid, phone: '12345' }).errors.phone, 'invalid')
  assert.equal(validateQuote({ ...valid, phone: '0505091592' }).errors.phone, undefined)
})

test('date must be today or later', () => {
  const today = '2026-10-27'
  assert.equal(validateQuote({ ...valid, date: '' }, { today }).errors.date, 'required')
  assert.equal(validateQuote({ ...valid, date: '26/10/2026' }, { today }).errors.date, 'invalid')
  assert.equal(validateQuote({ ...valid, date: '2026-10-26' }, { today }).errors.date, 'past')
  assert.equal(validateQuote({ ...valid, date: '2026-10-27' }, { today }).errors.date, undefined)
})

test('areas need at least 2 characters', () => {
  assert.equal(validateQuote({ ...valid, fromArea: 'D' }).errors.fromArea, 'tooShort')
  assert.equal(validateQuote({ ...valid, toArea: 'Al' }).errors.toArea, undefined)
})

test('notes over 500 characters are rejected', () => {
  assert.equal(validateQuote({ ...valid, notes: 'x'.repeat(501) }).errors.notes, 'tooLong')
  assert.equal(validateQuote({ ...valid, notes: 'x'.repeat(500) }).errors.notes, undefined)
})

test('invalid property size is rejected', () => {
  assert.equal(validateQuote({ ...valid, propertySize: 'mansion' }).errors.propertySize, 'required')
  assert.deepEqual(PROPERTY_SIZES, ['studio', '1br', '2br', '3br', 'villa', 'office'])
})

test('service and emirate values must be real options', () => {
  const options = { today: '2026-10-27', services: ['packing', 'shifting'], emirates: ['dubai', 'abu-dhabi'] }
  assert.equal(validateQuote({ ...valid, service: 'rocket' }, options).errors.service, 'required')
  assert.equal(validateQuote({ ...valid, fromEmirate: 'atlantis' }, options).errors.fromEmirate, 'required')
  assert.equal(validateQuote({ ...valid, toEmirate: 'paris' }, options).errors.toEmirate, 'required')
  assert.deepEqual(validateQuote(valid, options).errors, {})
})

test('letters and stray symbols invalidate a phone number', () => {
  for (const input of ['050509159a', '0505091592#', 'call me 0505091592']) {
    assert.equal(parseUaePhone(input), null, input)
  }
  assert.ok(parseUaePhone('+971 (50) 509-1592'))
})

test('todayISO returns a local YYYY-MM-DD', () => {
  assert.match(todayISO(), /^\d{4}-\d{2}-\d{2}$/)
  assert.equal(todayISO(new Date(2026, 0, 5)), '2026-01-05')
})

// ---------- WhatsApp message ----------
const labels = {
  heading: 'New quote request — Discount Movers & Packers',
  name: 'Name', phone: 'Phone', service: 'Service', from: 'Moving from', to: 'Moving to',
  date: 'Moving date', property: 'Property size', notes: 'Notes',
}
const services = { packing: 'Packing' }
const areas = { dubai: 'Dubai', 'abu-dhabi': 'Abu Dhabi' }
const propertySizes = { '2br': '2 bedrooms' }

test('message contains every field, correctly formatted', () => {
  const body = buildQuoteMessage({
    values: { ...valid, notes: 'Third floor, no lift.' },
    labels,
    phone: parseUaePhone(valid.phone),
    services, areas, propertySizes, lang: 'en',
  })
  const lines = body.split('\n')
  assert.equal(lines[0], labels.heading)
  assert.ok(body.includes('Name: Ahmed Khan'))
  assert.ok(body.includes('Phone: +971 50 509 1592'))
  assert.ok(body.includes('Service: Packing'))
  assert.ok(body.includes('Moving from: Dubai — Business Bay'))
  assert.ok(body.includes('Moving to: Abu Dhabi — Al Reem Island'))
  assert.ok(body.includes('Moving date: 15 Jan 2030'))
  assert.ok(body.includes('Property size: 2 bedrooms'))
  assert.ok(body.includes('Notes: Third floor, no lift.'))
  assert.ok(!body.includes('undefined'))
})

test('notes line is omitted when empty', () => {
  const body = buildQuoteMessage({
    values: valid, labels, phone: parseUaePhone(valid.phone), services, areas, propertySizes,
  })
  assert.ok(!body.includes('Notes:'))
})

test('message encodes into a valid wa.me link', () => {
  const body = buildQuoteMessage({
    values: valid, labels, phone: parseUaePhone(valid.phone), services, areas, propertySizes,
  })
  const href = `https://wa.me/971505091592?text=${encodeURIComponent(body)}`
  assert.ok(href.startsWith('https://wa.me/971505091592?text='))
  const decoded = decodeURIComponent(new URL(href).searchParams.get('text'))
  assert.equal(decoded, body)
})

test('dates format for both languages', () => {
  assert.equal(formatQuoteDate('2030-01-15', 'en'), '15 Jan 2030')
  assert.match(formatQuoteDate('2030-01-15', 'ar'), /\d/)
  assert.equal(formatQuoteDate('bad', 'en'), 'bad')
})

console.log(`\n${passed} tests passed${process.exitCode ? ' with failures' : ''}`)
