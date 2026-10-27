import Reveal from './Reveal'

/**
 * Section heading: eyebrow, h2, supporting line, optional action on the right.
 * tone: 'light' on white/grey surfaces, 'dark' on navy.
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
  as: Heading = 'h2',
}) {
  const dark = tone === 'dark'
  const centered = align === 'center'

  return (
    <div
      className={[
        'flex flex-col gap-5',
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      ].join(' ')}
    >
      <Reveal className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`eyebrow ${dark ? 'text-orange' : ''}`}>
            <span aria-hidden="true" className="h-px w-6 bg-current" />
            {eyebrow}
          </p>
        )}
        <Heading
          id={headingId}
          className={`mt-2.5 text-[clamp(1.6rem,3.6vw,2.4rem)] ${dark ? 'text-white' : 'text-navy'}`}
        >
          {title}
        </Heading>
        {subtitle && (
          <p
            className={`mt-3 max-w-xl text-[15px] leading-relaxed ${dark ? 'text-white/65' : 'text-muted'}`}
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
