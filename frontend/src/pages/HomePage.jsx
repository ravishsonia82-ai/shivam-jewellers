import Hero from '../components/Hero'
import Collections from '../components/Collections'
import AllProducts from '../components/AllProducts'
import BestSellers from '../components/BestSellers'
import TrendingNow from '../components/TrendingNow'
import NewArrivals from '../components/NewArrivals'
import Contact from '../components/Contact'

/**
 * Home – the full landing page (hero, shop by category, all products,
 * best sellers, trending now, new arrivals, contact).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <AllProducts />
      <BestSellers />
      <TrendingNow />
      <NewArrivals />
      <Contact />
    </>
  )
}
