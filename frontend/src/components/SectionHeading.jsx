import Reveal from './Reveal'

/**
 * Consistent section heading: gold kicker, large serif title, optional lead.
 */
export default function SectionHeading({
  kicker,
  title,
  description,
  align = 'center',
  dark = false,
}) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  const titleColor = dark ? 'text-ivory' : 'text-charcoal'
  const descColor = dark ? 'text-ivory/65' : 'text-charcoal/65'

  return (
    <Reveal className={`flex flex-col ${alignCls}`}>
      {kicker && (
        <span className="kicker">
          <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
          {kicker}
          <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
        </span>
      )}
      <h2
        className={`${kicker ? 'mt-4' : ''} font-serif text-3xl leading-tight md:text-[2.6rem] md:leading-[1.15] ${titleColor} text-balance`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 max-w-2xl text-[15px] leading-relaxed ${descColor}`}>{description}</p>
      )}
    </Reveal>
  )
}
