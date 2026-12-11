import { useParams } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from '../components/ProductCard'
import { slugify } from '../lib/routes'

/**
 * Category page – shows every product belonging to the given collection
 * (e.g. /category/gold-jewellery).
 */
export default function CategoryPage() {
  const { slug } = useParams()
  const { products, filterCategories } = useSiteData()
  const { setActiveProduct } = useUI()

  const category = filterCategories.find((c) => slugify(c) === slug)
  const items = category ? products.filter((p) => p.category === category) : []

  return (
    <section className="scroll-mt-24 bg-beige/60 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-center font-serif text-3xl font-semibold text-maroon-600 md:text-[2.6rem] md:leading-[1.15]">
          {category || 'Collection'}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-12 text-center font-serif text-xl italic text-charcoal/50">
            New designs for this collection are arriving soon — enquire on WhatsApp.
          </p>
        )}
      </div>
    </section>
  )
}
