import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

/**
 * "Best Sellers" – curated products flagged with `bestSeller: true`.
 */
export default function BestSellers() {
  const { products } = useSiteData()
  const { setActiveProduct } = useUI()
  const best = products.filter((p) => p.bestSeller)

  if (best.length === 0) return null

  return (
    <section className="bg-ivory pt-12 pb-8 md:pt-14 md:pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="font-serif text-2xl font-semibold text-maroon-600 md:text-[2.2rem] md:leading-[1.15]">
            Best Sellers
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {best.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>
      </div>
    </section>
  )
}
