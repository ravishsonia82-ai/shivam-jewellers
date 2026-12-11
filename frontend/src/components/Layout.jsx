import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import SearchOverlay from './SearchOverlay'
import ProductModal from './ProductModal'
import { useUI } from '../context/UIContext'

/**
 * Shared site chrome – navbar, page content (via <Outlet>), footer and the
 * global search / product-detail overlays.
 */
export default function Layout() {
  const { searchOpen, setSearchOpen, activeProduct, setActiveProduct } = useUI()

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenProduct={setActiveProduct}
      />
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </>
  )
}
