import { useState } from 'react'
import { ArrowRight, Diamond, Gem } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import { ChainNecklace, Earrings } from './JewelleryMotifs'

/**
 * "All Products" – full product grid, capped at 8 with a "View All" action.
 */
export default function AllProducts() {
  const { products } = useSiteData()
  const { setActiveProduct } = useUI()
  const [showAll, setShowAll] = useState(false)

  // Products are shown here unless explicitly excluded from All Products.
  const visible = products.filter((p) => p.allProducts !== false)
  const displayed = showAll ? visible : visible.slice(0, 8)

  return (
    <section
      id="products"
      className="relative scroll-mt-28 overflow-hidden bg-beige/60 pt-6 pb-14 md:pt-8 md:pb-16"
    >
      {/* Faint gold jewellery motifs – chain necklace, earrings, ring, diamond */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ChainNecklace
          className="absolute -left-12 top-12 h-52 w-52 rotate-6 text-gold-dark/[0.10]"
          strokeWidth={1.2}
        />
        <Earrings
          className="absolute -right-10 top-4 h-48 w-48 text-gold-dark/[0.09]"
          strokeWidth={1.2}
        />
        <Gem
          className="absolute -bottom-6 left-8 h-40 w-40 -rotate-12 text-gold-dark/[0.08]"
          strokeWidth={0.6}
        />
        <Earrings
          className="absolute bottom-16 right-12 h-36 w-36 text-gold-dark/[0.08]"
          strokeWidth={1}
        />
        <Diamond
          className="absolute left-[46%] top-8 h-24 w-24 text-gold-dark/[0.07]"
          strokeWidth={0.6}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-serif text-2xl font-semibold text-maroon-600 md:text-[2.2rem] md:leading-[1.15]">
            All Products
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {displayed.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>

        {!showAll && visible.length > 8 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="group inline-flex items-center gap-2 border border-maroon-600 bg-transparent px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-maroon-600 transition-colors duration-300 hover:bg-maroon-600 hover:text-ivory"
            >
              View All Products
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
