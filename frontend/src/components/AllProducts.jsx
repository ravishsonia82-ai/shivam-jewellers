import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

/**
 * "All Products" – full product grid, capped at 8 with a "View All" action.
 */
export default function AllProducts() {
  const { products } = useSiteData()
  const { setActiveProduct } = useUI()
  const [showAll, setShowAll] = useState(false)

  const displayed = showAll ? products : products.slice(0, 8)

  return (
    <section id="products" className="scroll-mt-24 bg-beige/60 pt-6 pb-24 md:pt-8 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-serif text-2xl font-semibold text-maroon-600 md:text-[2.2rem] md:leading-[1.15]">
            All Products
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {displayed.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>

        {!showAll && products.length > 8 && (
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
