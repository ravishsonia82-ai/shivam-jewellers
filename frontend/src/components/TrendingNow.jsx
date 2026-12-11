import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'

/**
 * "Trending Now" – products flagged with `trending: true`.
 */
export default function TrendingNow() {
  const { products } = useSiteData()
  const { setActiveProduct } = useUI()
  const trending = products.filter((p) => p.trending)

  if (trending.length === 0) return null

  return (
    <section className="bg-beige/60 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Hot Right Now"
          title="Trending Now"
          description="The pieces everyone's been talking about this week."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>
      </div>
    </section>
  )
}
