import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { categoryPath } from '../lib/routes'
import Reveal from './Reveal'

/**
 * "Shop by Category" – circular collection cards that link to each
 * category's product page.
 */
export default function Collections() {
  const { collections } = useSiteData()
  const visible = collections.slice(0, 5)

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

        <div className="mt-12 flex flex-wrap items-start justify-center gap-5 sm:gap-8">
          {visible.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className={`flex w-28 flex-col items-center text-center sm:w-32 ${i === 4 ? 'hidden sm:flex' : ''}`}>
              <Link
                to={categoryPath(c.category)}
                aria-label={`Explore ${c.name} collection`}
                className="group relative block w-full"
              >
                {/* champagne ring on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full ring-1 ring-gold/0 transition-all duration-500 group-hover:ring-gold/50"
                />
                <span className="relative block overflow-hidden rounded-full ring-1 ring-gold/30">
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

                {/* hover arrow */}
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-ivory/90 group-hover:opacity-100">
                    <ArrowRight
                      className="h-5 w-5 text-maroon-600 transition-transform duration-300 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                  </span>
                </span>
              </Link>

              <h3 className="mt-3 whitespace-nowrap font-serif text-[12px] text-charcoal md:text-[14px]">
                {c.name}
              </h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
