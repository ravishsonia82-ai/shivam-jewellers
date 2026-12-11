import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'

/**
 * Premium product card – deep "coffee" maroon editorial style with champagne-gold
 * ornamentation. No prices, weights or purity claims are shown.
 */
export default function ProductCard({ product, onOpen }) {
  const { waLink, waMessages } = useSiteData()
  const titleRef = useRef(null)

  // Shrink the title just enough to keep the full product name on one line,
  // which matters most on the narrow two-column mobile grid.
  useLayoutEffect(() => {
    const el = titleRef.current
    if (!el) return

    let lastWidth = -1

    const fit = () => {
      const available = el.clientWidth

      // Only react to width changes: shrinking the font alters the title's
      // height, which would otherwise re-trigger the observer in a loop.
      if (available <= 0 || available === lastWidth) return
      lastWidth = available

      el.style.fontSize = ''
      const base = parseFloat(getComputedStyle(el).fontSize) || 16

      if (el.scrollWidth > available) {
        const size = Math.max(6.5, (base * available) / el.scrollWidth)
        el.style.fontSize = `${size.toFixed(2)}px`
      }
    }

    fit()

    // Re-fit once the web font has loaded (fallback metrics differ).
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          lastWidth = -1
          fit()
        })
        .catch(() => {})
    }

    const observer = new ResizeObserver(fit)
    observer.observe(el)

    return () => observer.disconnect()
  }, [product.name])

  return (
    <article className="group relative flex h-full flex-col rounded-[20px] border border-gold-deep/60 bg-gradient-to-b from-maroon-500 via-maroon-600 to-maroon-800 p-2 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-gold-dark hover:shadow-[0_24px_60px_-24px_rgba(138,107,49,0.45)] sm:p-2.5">
      {/* Ornamental inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[14px] border border-gold-deep/50 sm:inset-2.5"
      />

      {/* Product photograph */}
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`View details of ${product.name}`}
        className="relative block overflow-hidden rounded-[12px] text-left"
      >
        <span className="block aspect-[4/5] overflow-hidden bg-maroon-900">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
          />
        </span>
        {/* Category badge – hidden on mobile where the card is too narrow */}
        <span className="absolute left-3 top-3 hidden rounded-full border border-gold-deep/60 bg-maroon-950/70 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-gold-dark backdrop-blur-sm sm:inline-block">
          {product.category}
        </span>
      </button>

      {/* Copy */}
      <div className="relative flex flex-1 flex-col px-1.5 pb-1.5 pt-4 sm:px-2.5">
        <h3
          ref={titleRef}
          title={product.name}
          className="truncate font-serif text-base font-medium leading-snug text-gold-light drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)] sm:text-xl"
        >
          {product.name}
        </h3>

        {/* Gold diamond divider */}
        <div className="mt-3 flex items-center gap-2" aria-hidden="true">
          <span className="h-px flex-1 bg-gold-deep/70" />
          <span className="h-1.5 w-1.5 rotate-45 border border-gold-deep" />
          <span className="h-px flex-1 bg-gold-deep/70" />
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-2.5 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pt-3">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="inline-flex items-center justify-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:text-gold-light sm:justify-start"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.8} />
          </button>

          <a
            href={waLink(waMessages.collection(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="inline-flex w-full items-center justify-center rounded-full border border-gold-deep/60 bg-green-900 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-card transition-all duration-300 hover:scale-105 hover:bg-green-800 hover:text-white sm:w-auto"
          >
            ENQUIRY
          </a>
        </div>
      </div>
    </article>
  )
}
