/**
 * Quote form logic — kept free of React so it can be unit-tested directly.
 * UAE phone numbers are normalised to +971 50 509 1592 style.
 */

/** Property sizes offered in the form. */
export const PROPERTY_SIZES = ['studio', '1br', '2br', '3br', 'villa', 'office']

export const EMPTY_QUOTE = {
  name: '',
  phone: '',
  service: '',
  fromEmirate: '',
  fromArea: '',
  toEmirate: '',
  toArea: '',
  date: '',
  propertySize: '',
  notes: '',
}

/** Today as YYYY-MM-DD in the visitor's local time (used for the date minimum). */
export function todayISO(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Parse a UAE phone number typed in any common format.
 * Accepts 050 509 1592, 0505091592, +971 50 509 1592, 00971505091592, 971505091592.
 * @returns {{ local: string, e164: string, display: string } | null}
 */
export function parseUaePhone(value = '') {
  const raw = String(value).trim()
  // Only digits and the usual separators are allowed — letters invalidate the input.
  if (!raw || !/^[\d\s+\-()]+$/.test(raw)) return null

  const digits = raw.replace(/\D/g, '')
  if (!digits) return null

  let local = digits
  if (local.startsWith('00971')) local = local.slice(5)
  else if (local.startsWith('971')) local = local.slice(3)
  else if (local.startsWith('0')) local = local.slice(1)

  const isMobile = /^5\d{8}$/.test(local) // 50 509 1592
  const isLandline = /^[234679]\d{7}$/.test(local) // 2 123 4567
  if (!isMobile && !isLandline) return null

  return { local, e164: `+971${local}`, display: formatUaePhone(local) }
}

/** 505091592 → "+971 50 509 1592";  21234567 → "+971 2 123 4567" */
export function formatUaePhone(local) {
  if (!local) return ''
  if (/^5\d{8}$/.test(local)) {
    return `+971 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`
  }
  return `+971 ${local.slice(0, 1)} ${local.slice(1, 4)} ${local.slice(4)}`
}

/**
 * Validate every field. Notes are optional but length-limited.
 * Returns `{ errors, phone }` where `errors` maps a field name to an error code.
 */
export function validateQuote(values, { today = todayISO(), emirates, services } = {}) {
  const errors = {}
  const value = (key) => String(values[key] ?? '').trim()

  if (!value('name')) errors.name = 'required'
  else if (value('name').length < 2) errors.name = 'tooShort'

  if (!value('phone')) errors.phone = 'required'
  else if (!parseUaePhone(value('phone'))) errors.phone = 'invalid'

  if (!value('service')) errors.service = 'required'
  else if (services && !services.includes(value('service'))) errors.service = 'required'

  if (!value('fromEmirate')) errors.fromEmirate = 'required'
  else if (emirates && !emirates.includes(value('fromEmirate'))) errors.fromEmirate = 'required'
  if (!value('fromArea')) errors.fromArea = 'required'
  else if (value('fromArea').length < 2) errors.fromArea = 'tooShort'

  if (!value('toEmirate')) errors.toEmirate = 'required'
  else if (emirates && !emirates.includes(value('toEmirate'))) errors.toEmirate = 'required'
  if (!value('toArea')) errors.toArea = 'required'
  else if (value('toArea').length < 2) errors.toArea = 'tooShort'

  if (!value('date')) errors.date = 'required'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(value('date'))) errors.date = 'invalid'
  else if (value('date') < today) errors.date = 'past'

  if (!value('propertySize')) errors.propertySize = 'required'
  else if (!PROPERTY_SIZES.includes(value('propertySize'))) errors.propertySize = 'required'

  if (String(values.notes ?? '').length > 500) errors.notes = 'tooLong'

  return { errors, phone: parseUaePhone(value('phone')), valid: Object.keys(errors).length === 0 }
}

/** Human-readable date for the WhatsApp message (Latin digits in both languages). */
export function formatQuoteDate(iso, lang = 'en') {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const locale = lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB'
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

/**
 * Build the WhatsApp message body.
 * `labels` supplies the translated line labels; `values` holds the form values.
 */
export function buildQuoteMessage({ values, labels, phone, services, areas, propertySizes, lang = 'en' }) {
  const line = (label, text) => `${label}: ${text}`

  const lines = [
    labels.heading,
    '',
    line(labels.name, values.name.trim()),
    line(labels.phone, phone?.display ?? values.phone.trim()),
    line(labels.service, services[values.service] ?? values.service),
    line(
      labels.from,
      `${areas[values.fromEmirate] ?? values.fromEmirate} — ${values.fromArea.trim()}`,
    ),
    line(labels.to, `${areas[values.toEmirate] ?? values.toEmirate} — ${values.toArea.trim()}`),
    line(labels.date, formatQuoteDate(values.date, lang)),
    line(labels.property, propertySizes[values.propertySize] ?? values.propertySize),
  ]

  if (values.notes.trim()) {
    lines.push(line(labels.notes, values.notes.trim()))
  }

  return lines.join('\n')
}
