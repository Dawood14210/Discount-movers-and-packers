/**
 * Service icons — one drawing per service, all in a 24×24 box.
 * Stroke icons inherit `currentColor`; pass a className for sizing.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

/** Packing — an open box being filled */
export function PackingIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M3.5 8.5 12 4l8.5 4.5v7L12 20l-8.5-4.5z" />
      <path d="M3.5 8.5 12 13l8.5-4.5M12 13v7" />
      <path d="m8 6.2 8.5 4.4" />
      <path d="M8.4 10.1v3.4" />
    </svg>
  )
}

/** Shifting — a moving truck */
export function ShiftingIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M2.5 6.5h10.5v9.5H2.5z" />
      <path d="M13 9.5h4l3.5 3.2v3.3H13z" />
      <circle cx="6.5" cy="17.5" r="1.9" />
      <circle cx="17" cy="17.5" r="1.9" />
      <path d="M8.4 17.5h6.7" />
    </svg>
  )
}

/** Handyman — wrench and screwdriver */
export function HandymanIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M14.5 3.5a4.5 4.5 0 0 0-4 6.6L4 16.6a1.9 1.9 0 0 0 2.7 2.7l6.5-6.5a4.5 4.5 0 0 0 5.4-6l-2.8 2.8-2.2-.5-.5-2.2 2.8-2.8a4.5 4.5 0 0 0-1.4-.6Z" />
    </svg>
  )
}

/** Furniture moving — a sofa */
export function FurnitureIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11" />
      <path d="M3.5 11.5a1.8 1.8 0 0 1 3.6 0V15h9.8v-3.5a1.8 1.8 0 0 1 3.6 0V18H3.5z" />
      <path d="M5.5 18v1.5M18.5 18v1.5" />
    </svg>
  )
}

/** Why-choose-us icons (kept here so the page file stays readable) */

/** Trained crew — badge check */
export function CrewIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 3.2 19 6v5.6c0 4-2.9 7.5-7 9.2-4.1-1.7-7-5.2-7-9.2V6z" />
      <path d="m8.8 11.6 2.2 2.2 4.2-4.2" />
    </svg>
  )
}

/** Careful handling — two hands / package shield */
export function HandlingIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4 9.5 12 5l8 4.5v6L12 20l-8-4.5z" />
      <path d="M4 9.5 12 14l8-4.5M12 14v6" />
      <path d="M9 3.2c.6 1.1 1.7 1.8 3 1.8s2.4-.7 3-1.8" />
    </svg>
  )
}

/** On-time service — clock */
export function OnTimeIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.2V12l3.2 2" />
      <path d="M9 2.8h6" />
    </svg>
  )
}

/** Fair prices — price tag */
export function PriceIcon({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12.6 3.5H20v7.4l-8.8 8.8a1.8 1.8 0 0 1-2.6 0l-4.8-4.8a1.8 1.8 0 0 1 0-2.6z" />
      <circle cx="16.4" cy="7.1" r="1.4" />
    </svg>
  )
}

/** Star, used by the placeholder reviews */
export function StarIcon({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden focusable="false">
      <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z" />
    </svg>
  )
}

/** Quote mark, used by the placeholder reviews */
export function QuoteIcon({ className = 'size-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden focusable="false">
      <path d="M9.6 5C6.5 6.4 4.6 9.2 4.6 12.8V19h6.6v-6.4H7.7c0-2.3.8-3.9 2.6-4.9zm9.8 0c-3.1 1.4-5 4.2-5 7.8V19h6.6v-6.4h-3.5c0-2.3.8-3.9 2.6-4.9z" />
    </svg>
  )
}
