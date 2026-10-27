/**
 * Single source of truth for company details.
 * Everything the UI needs about the business lives here so that copy can be
 * translated while the numbers stay in one place.
 */

/** How the number should read on the page. */
export const PHONE_DISPLAY = '050 509 1592'

/** tel: link target (UAE country code). */
export const PHONE_TEL = '+971505091592'

/** wa.me target — no plus sign, no spaces. */
export const WHATSAPP_NUMBER = '971505091592'

export const PHONE_HREF = `tel:${PHONE_TEL}`

/**
 * Build a WhatsApp chat link with a pre-filled message.
 * @param {string} [message]
 * @returns {string}
 */
export function whatsappHref(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Services offered — `key` maps into the translation dictionaries. */
export const SERVICES = [
  { slug: 'packing', key: 'packing' },
  { slug: 'shifting', key: 'shifting' },
  { slug: 'handyman', key: 'handyman' },
  { slug: 'furniture-moving', key: 'furnitureMoving' },
]

/** Areas served — `key` maps into the translation dictionaries. */
export const AREAS = [
  { slug: 'abu-dhabi', key: 'abuDhabi' },
  { slug: 'al-ain', key: 'alAin' },
  { slug: 'dubai', key: 'dubai' },
  { slug: 'sharjah', key: 'sharjah' },
  { slug: 'ras-al-khaimah', key: 'rasAlKhaimah' },
  { slug: 'fujairah', key: 'fujairah' },
  { slug: 'ruwais', key: 'ruwais' },
]

export const LANGUAGES = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'ar', label: 'العربية', shortLabel: 'ع' },
]

/** Google Maps search, useful for the footer/contact later. */
export const MAPS_HREF = 'https://maps.google.com/?q=Discount+Movers+and+Packers+UAE'
