import Reveal from './Reveal'

/**
 * Section heading used by the home page sections.
 * tone: 'light' for light backgrounds, 'dark' for navy backgrounds.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = 'light',
  align = 'start',
  action,
  className = '',
  headingId,
}) {
  const dark = tone === 'dark'
  const centered = align === 'center'

  return (
    <div
      className={[
        'flex flex-col gap-4 sm:flex-row sm:items-end',
        centered ? 'items-center text-center sm:flex-col sm:items-center' : 'justify-between',
        className,
      ].join(' ')}
    >
      <Reveal className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`eyebrow ${dark ? 'text-gold-200' : 'text-gold'}`}>
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2
          id={headingId}
          className={`mt-3 font-heading text-[clamp(1.6rem,4.6vw,2.6rem)] leading-[1.15] font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-3 max-w-xl text-sm leading-relaxed sm:text-[15px] ${
              dark ? 'text-white/60' : 'text-navy/55'
            }`}
          >
            {subtitle}
          </p>
        )}
      </Reveal>

      {action && (
        <Reveal delay={80} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  )
}
