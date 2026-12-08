import { AnimatePresence, motion } from 'framer-motion'
import { FILTER_CATEGORIES } from '../data/collections'
import { products } from '../data/products'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'

/**
 * "Timeless Pieces, Beautiful Stories" – filterable premium product grid.
 */
export default function FeaturedProducts({ filter, onFilterChange, onOpenProduct }) {
  const visible =
    filter === 'All' ? products : products.filter((p) => p.category === filter)

  return (
    <section
      id="featured"
      aria-label="Featured jewellery"
      className="scroll-mt-24 bg-beige/60 py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Featured Jewellery"
          title={
            <>
              Timeless Pieces, <em className="italic text-maroon-600">Beautiful Stories</em>
            </>
          }
          description="A glimpse of what awaits you at the showroom — sample pieces shown for preview, with every detail shared personally on enquiry."
        />

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter jewellery by category"
          className="no-scrollbar mt-12 flex justify-start gap-2.5 overflow-x-auto pb-1 md:justify-center"
        >
          {FILTER_CATEGORIES.map((cat) => {
            const active = cat === filter
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(cat)}
                className={`shrink-0 border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-all duration-300 ${
                  active
                    ? 'border-maroon-600 bg-maroon-600 text-ivory'
                    : 'border-charcoal/15 bg-transparent text-charcoal/65 hover:border-gold hover:text-maroon-600'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="mt-10 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={onOpenProduct} />
            ))}
          </motion.div>
        </AnimatePresence>

        {visible.length === 0 && (
          <p className="mt-12 text-center font-serif text-xl italic text-charcoal/50">
            New designs for this collection are arriving soon — enquire on WhatsApp.
          </p>
        )}

        <p className="mt-10 text-center text-xs tracking-wide text-charcoal/50">
          Sample pieces shown until the live showroom inventory is added · No prices,
          weights or purity are displayed online
        </p>
      </div>
    </section>
  )
}
