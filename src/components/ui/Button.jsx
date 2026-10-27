import { Link } from 'react-router-dom'

/**
 * Shared button. One place for the paddings, radii, hover/active states and
 * touch targets used across the site.
 *
 * variants: primary (orange, main conversion), secondary (navy),
 *           outline (white/navy), ghost (transparent), whatsapp
 * Sizes keep a 44px minimum height (sm = 40px for dense headers only).
 */
const base =
  'inline-flex select-none items-center justify-center gap-2 rounded-lg font-heading font-bold ' +
  'transition-[background-color,color,border-color,box-shadow,transform] duration-150 ' +
  'focus-visible:outline-3 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'bg-orange text-navy shadow-[0_1px_2px_rgba(16,42,67,0.12)] hover:bg-[#ffb63a] active:bg-orange-600 focus-visible:outline-navy',
  secondary: 'bg-navy text-white hover:bg-navy-700 active:bg-navy-600 focus-visible:outline-orange',
  outline:
    'border border-line bg-white text-navy hover:border-navy/40 hover:bg-surface active:bg-navy-100/60 focus-visible:outline-navy',
  'outline-light':
    'border border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10 active:bg-white/15 focus-visible:outline-orange',
  ghost: 'text-navy hover:bg-navy/[0.06] active:bg-navy/10 focus-visible:outline-navy',
  whatsapp: 'bg-whatsapp text-white hover:bg-[#0b6436] active:bg-[#095430] focus-visible:outline-navy',
  danger: 'bg-error text-white hover:bg-[#a5301f] focus-visible:outline-navy',
}

const sizes = {
  sm: 'h-10 px-3.5 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-[3.25rem] px-6 text-[15px]',
}

/**
 * @param {object} props
 * @param {string} [props.to]   internal route → renders a <Link>
 * @param {string} [props.href] external/tel/mailto → renders an <a>
 * @param {boolean} [props.block] full width
 */
export default function Button({
  as,
  to,
  href,
  variant = 'primary',
  size = 'md',
  block = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    base,
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    block ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href || as === 'a') {
    const external = typeof href === 'string' && /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }

  const Tag = as ?? 'button'
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
