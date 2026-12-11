import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CollectionsPage from './pages/CollectionsPage'
import CategoryPage from './pages/CategoryPage'
import ContactPage from './pages/ContactPage'
import AdminApp from './admin/AdminApp'

/**
 * Route map:
 *   /                          → Home (full landing page)
 *   /collections               → Shop by Category
 *   /category/:slug            → products for a category (e.g. gold-jewellery)
 *   /contact                   → Contact / showroom
 *   /admin                     → admin panel
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
      <Route path="/admin" element={<AdminApp />} />
    </Routes>
  )
}
