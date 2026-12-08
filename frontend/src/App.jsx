import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import FeaturedProducts from './components/FeaturedProducts'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import BridalBanner from './components/BridalBanner'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import SearchOverlay from './components/SearchOverlay'
import ProductModal from './components/ProductModal'

/**
 * Shivam Jewellers – single-page premium showroom site.
 * All business details live in src/data/siteConfig.js.
 */
export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)
  const [filter, setFilter] = useState('All')

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  /** Category clicks (nav, collections, bridal CTA, footer) filter + scroll. */
  const handleCategory = useCallback(
    (category) => {
      setFilter(category)
      scrollToId('featured')
    },
    [scrollToId]
  )

  return (
    <>
      <Navbar
        onNavigate={scrollToId}
        onCategory={handleCategory}
        onSearch={() => setSearchOpen(true)}
      />

      <main>
        <Hero onExplore={() => scrollToId('collections')} onContact={() => scrollToId('contact')} />
        <Collections onCategory={handleCategory} />
        <FeaturedProducts
          filter={filter}
          onFilterChange={setFilter}
          onOpenProduct={setActiveProduct}
        />
        <About onExploreMore={() => scrollToId('featured')} />
        <WhyChooseUs />
        <BridalBanner onExploreBridal={() => handleCategory('Bridal Jewellery')} />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <Footer onNavigate={scrollToId} onCategory={handleCategory} />

      <WhatsAppFloat />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenProduct={setActiveProduct}
        onCategory={handleCategory}
      />
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </>
  )
}
