import { useId, useMemo, useRef, useState } from 'react'
import { AREAS, PHONE_DISPLAY, PHONE_HREF, SERVICES, whatsappHref } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import {
  EMPTY_QUOTE,
  PROPERTY_SIZES,
  buildQuoteMessage,
  todayISO,
  validateQuote,
} from '../../lib/quote'
import { ArrowRightIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from '../ui/Icons'

const fieldBase =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/30 transition ' +
  'focus:border-gold focus:ring-2 focus:ring-gold/25 focus:outline-none'

const labelBase = 'mb-1.5 block font-heading text-[13px] font-semibold text-navy'
const hintBase = 'mt-1 text-[11px] text-navy/40'

function fieldClass(error) {
  return `${fieldBase} ${error ? 'border-brand-red ring-2 ring-brand-red/15' : 'border-navy/15'}`
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1 text-[11px] font-medium text-brand-red">
      {message}
    </p>
  )
}

/**
 * Reusable quote form.
 *
 * All validation runs client-side; a valid submission builds a WhatsApp message
 * with every detail and opens `wa.me/971505091592`, then shows an inline success
 * panel with a fallback link (in case the browser blocks the popup).
 *
 * Props:
 *  - defaultService: preselect a service slug (e.g. when embedded on a service page)
 *  - compact: tighter layout and no outer card (for embedding)
 *  - onSubmitted?: called after a successful submit
 */
export default function QuoteForm({ defaultService = '', compact = false, onSubmitted }) {
  const { t, lang } = useLanguage()
  const formId = useId()
  const formRef = useRef(null)

  const [values, setValues] = useState({
    ...EMPTY_QUOTE,
    service: SERVICES.some((s) => s.slug === defaultService) ? defaultService : '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null) // { href } of the sent request

  const minDate = useMemo(() => todayISO(), [])
  const notesCount = values.notes.length

  // Translated labels for the WhatsApp message body.
  const messageLabels = useMemo(
    () => ({
      heading: t('quotePage.message.heading'),
      name: t('quotePage.message.name'),
      phone: t('quotePage.message.phone'),
      service: t('quotePage.message.service'),
      from: t('quotePage.message.from'),
      to: t('quotePage.message.to'),
      date: t('quotePage.message.date'),
      property: t('quotePage.message.property'),
      notes: t('quotePage.message.notes'),
    }),
    [t],
  )

  const services = useMemo(
    () => Object.fromEntries(SERVICES.map((s) => [s.slug, t(`services.${s.key}`)])),
    [t],
  )
  const areas = useMemo(
    () => Object.fromEntries(AREAS.map((a) => [a.slug, t(`areas.${a.key}`)])),
    [t],
  )
  const propertySizes = useMemo(
    () => Object.fromEntries(PROPERTY_SIZES.map((size) => [size, t(`quotePage.propertySizes.${size}`)])),
    [t],
  )

  const setField = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    // Clear the error as soon as the field is edited.
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))
  }

  const errorMessage = (field) => {
    const code = errors[field]
    if (!code) return null
    const map = {
      required: 'quotePage.errors.required',
      tooShort: 'quotePage.errors.tooShort',
      invalid: field === 'phone' ? 'quotePage.errors.phoneInvalid' : 'quotePage.errors.dateInvalid',
      past: 'quotePage.errors.datePast',
      tooLong: 'quotePage.errors.notesTooLong',
    }
    return t(map[code] ?? 'quotePage.errors.required')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const { errors: nextErrors, phone, valid } = validateQuote(values, {
      emirates: AREAS.map((area) => area.slug),
      services: SERVICES.map((service) => service.slug),
    })

    if (!valid) {
      setErrors(nextErrors)
      setSubmitted(null)
      // Focus the first field with a problem, in DOM order.
      const firstInvalid = Object.keys(nextErrors).find((key) => nextErrors[key])
      const node = firstInvalid && formRef.current?.querySelector(`[name="${firstInvalid}"]`)
      if (node instanceof HTMLElement) node.focus()
      return
    }

    const body = buildQuoteMessage({
      values,
      labels: messageLabels,
      phone,
      services,
      areas,
      propertySizes,
      lang,
    })
    const href = whatsappHref(body)

    setErrors({})
    setSubmitted({ href })

    // Open WhatsApp with the details pre-filled. If the popup is blocked the
    // success panel still exposes a link to the same chat.
    const opened = window.open(href, '_blank', 'noopener,noreferrer')
    if (!opened) window.location.href = href

    onSubmitted?.(values)
  }

  const reset = () => {
    setValues({ ...EMPTY_QUOTE })
    setErrors({})
    setSubmitted(null)
    formRef.current?.querySelector('input')?.focus()
  }

  return (
    <div className={compact ? '' : 'rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6 lg:p-8'}>
      {/* Success panel */}
      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 rounded-xl border border-whatsapp/30 bg-whatsapp/[0.07] p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
              <CheckIcon className="size-4" />
            </span>
            <div className="min-w-0">
              <h3 className="font-heading text-sm font-bold text-navy">{t('quotePage.successTitle')}</h3>
              <p className="mt-1 text-xs leading-relaxed text-navy/60">{t('quotePage.successBody')}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={submitted.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-whatsapp px-4 text-xs font-semibold text-white transition hover:bg-[#1eb856]"
                >
                  <WhatsAppIcon className="size-3.5" />
                  {t('quotePage.openWhatsapp')}
                </a>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex h-9 cursor-pointer items-center rounded-full border border-navy/15 px-4 text-xs font-semibold text-navy transition hover:border-navy/30"
                >
                  {t('quotePage.sendAnother')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5">
        <p className="text-xs text-navy/40">{t('quotePage.requiredNote')}</p>

        {/* Name + phone */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className={labelBase}>
              {t('quotePage.fields.name')} <span className="text-brand-red">*</span>
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={setField('name')}
              placeholder={t('quotePage.fields.namePlaceholder')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
              className={fieldClass(errors.name)}
            />
            <FieldError id={`${formId}-name-error`} message={errorMessage('name')} />
          </div>

          <div>
            <label htmlFor={`${formId}-phone`} className={labelBase}>
              {t('quotePage.fields.phone')} <span className="text-brand-red">*</span>
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              value={values.phone}
              onChange={setField('phone')}
              placeholder={t('quotePage.fields.phonePlaceholder')}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={`${formId}-phone-hint${errors.phone ? ` ${formId}-phone-error` : ''}`}
              className={fieldClass(errors.phone)}
            />
            <p id={`${formId}-phone-hint`} className={hintBase}>
              {t('quotePage.fields.phoneHint')}
            </p>
            <FieldError id={`${formId}-phone-error`} message={errorMessage('phone')} />
          </div>
        </div>

        {/* Service + property size */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-service`} className={labelBase}>
              {t('quotePage.fields.service')} <span className="text-brand-red">*</span>
            </label>
            <select
              id={`${formId}-service`}
              name="service"
              value={values.service}
              onChange={setField('service')}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? `${formId}-service-error` : undefined}
              className={fieldClass(errors.service)}
            >
              <option value="">{t('quotePage.fields.servicePlaceholder')}</option>
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {t(`services.${service.key}`)}
                </option>
              ))}
            </select>
            <FieldError id={`${formId}-service-error`} message={errorMessage('service')} />
          </div>

          <div>
            <label htmlFor={`${formId}-propertySize`} className={labelBase}>
              {t('quotePage.fields.property')} <span className="text-brand-red">*</span>
            </label>
            <select
              id={`${formId}-propertySize`}
              name="propertySize"
              value={values.propertySize}
              onChange={setField('propertySize')}
              aria-invalid={Boolean(errors.propertySize)}
              aria-describedby={errors.propertySize ? `${formId}-propertySize-error` : undefined}
              className={fieldClass(errors.propertySize)}
            >
              <option value="">{t('quotePage.fields.propertyPlaceholder')}</option>
              {PROPERTY_SIZES.map((size) => (
                <option key={size} value={size}>
                  {t(`quotePage.propertySizes.${size}`)}
                </option>
              ))}
            </select>
            <FieldError id={`${formId}-propertySize-error`} message={errorMessage('propertySize')} />
          </div>
        </div>

        {/* From / to */}
        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset className="rounded-xl border border-navy/10 bg-navy/[0.015] p-3.5">
            <legend className="px-1 font-heading text-[13px] font-bold text-navy">
              {t('quotePage.fields.from')} <span className="text-brand-red">*</span>
            </legend>
            <div className="space-y-3">
              <div>
                <label htmlFor={`${formId}-fromEmirate`} className="mb-1 block text-[11px] font-medium text-navy/55">
                  {t('quotePage.fields.fromEmirate')}
                </label>
                <select
                  id={`${formId}-fromEmirate`}
                  name="fromEmirate"
                  value={values.fromEmirate}
                  onChange={setField('fromEmirate')}
                  aria-invalid={Boolean(errors.fromEmirate)}
                  aria-describedby={errors.fromEmirate ? `${formId}-fromEmirate-error` : undefined}
                  className={fieldClass(errors.fromEmirate)}
                >
                  <option value="">{t('quotePage.fields.selectPlaceholder')}</option>
                  {AREAS.map((area) => (
                    <option key={area.slug} value={area.slug}>
                      {t(`areas.${area.key}`)}
                    </option>
                  ))}
                </select>
                <FieldError id={`${formId}-fromEmirate-error`} message={errorMessage('fromEmirate')} />
              </div>

              <div>
                <label htmlFor={`${formId}-fromArea`} className="mb-1 block text-[11px] font-medium text-navy/55">
                  {t('quotePage.fields.fromArea')}
                </label>
                <input
                  id={`${formId}-fromArea`}
                  name="fromArea"
                  type="text"
                  value={values.fromArea}
                  onChange={setField('fromArea')}
                  placeholder={t('quotePage.fields.fromAreaPlaceholder')}
                  aria-invalid={Boolean(errors.fromArea)}
                  aria-describedby={errors.fromArea ? `${formId}-fromArea-error` : undefined}
                  className={fieldClass(errors.fromArea)}
                />
                <FieldError id={`${formId}-fromArea-error`} message={errorMessage('fromArea')} />
              </div>
            </div>
          </fieldset>

          <fieldset className="rounded-xl border border-navy/10 bg-navy/[0.015] p-3.5">
            <legend className="px-1 font-heading text-[13px] font-bold text-navy">
              {t('quotePage.fields.to')} <span className="text-brand-red">*</span>
            </legend>
            <div className="space-y-3">
              <div>
                <label htmlFor={`${formId}-toEmirate`} className="mb-1 block text-[11px] font-medium text-navy/55">
                  {t('quotePage.fields.toEmirate')}
                </label>
                <select
                  id={`${formId}-toEmirate`}
                  name="toEmirate"
                  value={values.toEmirate}
                  onChange={setField('toEmirate')}
                  aria-invalid={Boolean(errors.toEmirate)}
                  aria-describedby={errors.toEmirate ? `${formId}-toEmirate-error` : undefined}
                  className={fieldClass(errors.toEmirate)}
                >
                  <option value="">{t('quotePage.fields.selectPlaceholder')}</option>
                  {AREAS.map((area) => (
                    <option key={area.slug} value={area.slug}>
                      {t(`areas.${area.key}`)}
                    </option>
                  ))}
                </select>
                <FieldError id={`${formId}-toEmirate-error`} message={errorMessage('toEmirate')} />
              </div>

              <div>
                <label htmlFor={`${formId}-toArea`} className="mb-1 block text-[11px] font-medium text-navy/55">
                  {t('quotePage.fields.toArea')}
                </label>
                <input
                  id={`${formId}-toArea`}
                  name="toArea"
                  type="text"
                  value={values.toArea}
                  onChange={setField('toArea')}
                  placeholder={t('quotePage.fields.toAreaPlaceholder')}
                  aria-invalid={Boolean(errors.toArea)}
                  aria-describedby={errors.toArea ? `${formId}-toArea-error` : undefined}
                  className={fieldClass(errors.toArea)}
                />
                <FieldError id={`${formId}-toArea-error`} message={errorMessage('toArea')} />
              </div>
            </div>
          </fieldset>
        </div>

        {/* Date */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-date`} className={labelBase}>
              {t('quotePage.fields.date')} <span className="text-brand-red">*</span>
            </label>
            <input
              id={`${formId}-date`}
              name="date"
              type="date"
              min={minDate}
              value={values.date}
              onChange={setField('date')}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={`${formId}-date-hint${errors.date ? ` ${formId}-date-error` : ''}`}
              className={fieldClass(errors.date)}
            />
            <p id={`${formId}-date-hint`} className={hintBase}>
              {t('quotePage.fields.dateHint')}
            </p>
            <FieldError id={`${formId}-date-error`} message={errorMessage('date')} />
          </div>

          <div className="flex items-end">
            <p className="w-full rounded-xl border border-dashed border-navy/15 px-3.5 py-2.5 text-[11px] leading-relaxed text-navy/45">
              {t('quotePage.formNote')}
            </p>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label htmlFor={`${formId}-notes`} className={labelBase}>
            {t('quotePage.fields.notes')}
          </label>
          <textarea
            id={`${formId}-notes`}
            name="notes"
            rows={3}
            maxLength={600}
            value={values.notes}
            onChange={setField('notes')}
            placeholder={t('quotePage.fields.notesPlaceholder')}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={`${formId}-notes-hint${errors.notes ? ` ${formId}-notes-error` : ''}`}
            className={`${fieldClass(errors.notes)} resize-y`}
          />
          <div className="flex items-baseline justify-between gap-3">
            <p id={`${formId}-notes-hint`} className={hintBase}>
              {t('quotePage.fields.notesHint')}
            </p>
            <span
              className={`mt-1 text-[11px] tabular-nums ${notesCount > 500 ? 'text-brand-red' : 'text-navy/35'}`}
            >
              {notesCount}/500
            </span>
          </div>
          <FieldError id={`${formId}-notes-error`} message={errorMessage('notes')} />
        </div>

        {/* Submit */}
        <div className="flex flex-col gap-3 border-t border-navy/8 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-heading text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1eb856] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp active:translate-y-0 sm:w-auto"
          >
            <WhatsAppIcon className="size-4" />
            {t('quotePage.submit')}
            <ArrowRightIcon className="size-4 rtl:rotate-180" />
          </button>

          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-navy transition hover:text-brand-red"
          >
            <PhoneIcon className="size-4 text-navy/40" />
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
        </div>

      </form>
    </div>
  )
}
