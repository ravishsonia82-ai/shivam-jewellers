import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { categoryPath } from '../lib/routes'
import Reveal from './Reveal'

/**
 * "Shop by Category" – circular collection cards that link to each
 * category's product page, with previous/next controls.
 */
export default function Collections() {
  const { collections } = useSiteData()
  const visible = collections.slice(0, 5)
  const scrollerRef = useRef(null)

  const scrollByItem = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({
      left: direction * Math.max(el.clientWidth, 160),
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="collections"
      aria-label="Shop by category"
      className="scroll-mt-24 bg-ivory pt-6 pb-0 md:pt-8 md:pb-0"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl font-semibold text-maroon-600 md:text-[2.6rem] md:leading-[1.15]">
            Shop by Category
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-charcoal/65">
            Six worlds of fine jewellery — from feather-light diamonds to heirloom gold — each
            waiting to be discovered.
          </p>
        </Reveal>

        <div className="mt-10 flex items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => scrollByItem(-1)}
            aria-label="Previous categories"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory text-maroon-600 shadow-soft transition-colors hover:border-gold hover:bg-maroon-600 hover:text-ivory sm:flex"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
          </button>

          <div
            ref={scrollerRef}
            className="no-scrollbar flex w-full min-w-0 max-w-[640px] flex-1 snap-x snap-mandatory items-start gap-3 overflow-x-auto scroll-smooth py-2 pr-px sm:gap-8"
          >
            {visible.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08} y={0} className="flex w-[calc((100%-1.5rem)/3)] shrink-0 snap-start flex-col items-center text-center sm:w-[calc((100%-6rem)/4)]">
                <Link
                  to={categoryPath(c.category)}
                  aria-label={`Explore ${c.name} collection`}
                  className="group relative block w-full"
                >
                  <span className="relative block overflow-hidden rounded-full ring-1 ring-gold/30 transition-shadow duration-500 group-hover:ring-2 group-hover:ring-gold/60">
                    <img
                      src={c.image}
                      alt={c.alt}
                      loading={i < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-square w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.08]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[linear-gradient(to_top,rgba(21,5,10,0.45)_0%,rgba(21,5,10,0)_45%)]"
                    />
                  </span>
                </Link>

                <h3 className="mt-3 whitespace-nowrap font-serif text-[10px] text-charcoal sm:text-[14px]">
                  {c.name}
                </h3>
              </Reveal>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByItem(1)}
            aria-label="Next categories"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory text-maroon-600 shadow-soft transition-colors hover:border-gold hover:bg-maroon-600 hover:text-ivory"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  )
}
