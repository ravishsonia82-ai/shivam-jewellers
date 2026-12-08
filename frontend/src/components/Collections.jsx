import { ArrowRight } from 'lucide-react'
import { collections } from '../data/collections'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

/**
 * "Shop By Collection" – asymmetric editorial grid of category cards.
 * Every card filters the featured collection and scrolls to it.
 */
export default function Collections({ onCategory }) {
  return (
    <section
      id="collections"
      aria-label="Shop by collection"
      className="scroll-mt-24 bg-ivory py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Shop by Collection"
          title={
            <>
              Curated for Every <em className="italic text-maroon-600">Celebration</em>
            </>
          }
          description="Six worlds of fine jewellery — from feather-light diamonds to heirloom gold — each waiting to be discovered."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {collections.map((c, i) => (
            <Reveal
              key={c.name}
              delay={(i % 3) * 0.08}
              className={`relative md:col-span-1 ${c.span}`}
            >
              <article
                role="button"
                tabIndex={0}
                aria-label={`Explore ${c.name} collection`}
                onClick={() => onCategory(c.category)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onCategory(c.category)
                }}
                className={`group relative block w-full cursor-pointer overflow-hidden ${c.height}`}
              >
                <img
                  src={c.image}
                  alt={c.alt}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                />
                {/* legibility scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(21,5,10,0.88)_0%,rgba(21,5,10,0.35)_38%,rgba(21,5,10,0)_65%)]"
                />
                {/* champagne hover frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/60"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-medium tracking-widest text-gold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-2xl text-ivory md:text-[1.7rem]">{c.name}</h3>
                  </div>
                  <p className="mt-1.5 hidden text-sm text-ivory/70 md:block">{c.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2.5 border-b border-gold/70 pb-1 text-[11px] font-medium uppercase tracking-widest2 text-gold-light transition-colors group-hover:text-gold">
                    Explore Collection
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
                      strokeWidth={1.8}
                    />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
