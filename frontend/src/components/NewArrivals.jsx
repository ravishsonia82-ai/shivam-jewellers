import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'

/**
 * "New Arrivals" – products flagged with `newArrival: true`.
 */
export default function NewArrivals() {
  const { products } = useSiteData()
  const { setActiveProduct } = useUI()
  const arrivals = products.filter((p) => p.newArrival)

  if (arrivals.length === 0) return null

  return (
    <section className="bg-ivory pt-12 pb-14 md:pt-14 md:pb-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Just In"
          title="New Arrivals"
          description="Freshly crafted designs added to our shelves this season."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {arrivals.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>
      </div>
    </section>
  )
}
