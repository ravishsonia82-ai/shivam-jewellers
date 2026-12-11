import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { categoryPath } from '../lib/routes'

/**
 * Full-screen jewellery search overlay.
 * Live-searches sample products and collections; selecting a result either
 * opens the product detail dialog or navigates to that collection.
 */
export default function SearchOverlay({ open, onClose, onOpenProduct }) {
  const { products, collections } = useSiteData()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      document.body.style.overflow = 'hidden'
      // focus after the overlay mounts
      setTimeout(() => inputRef.current?.focus(), 80)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const q = query.trim().toLowerCase()
  const productHits = useMemo(
    () =>
      q
        ? products.filter(
            (p) =>
              p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
          )
        : products.slice(0, 4)
  , [q])

  const collectionHits = useMemo(
    () =>
      q
        ? collections.filter(
            (c) =>
              c.name.toLowerCase().includes(q) ||
              c.description.toLowerCase().includes(q) ||
              c.category.toLowerCase().includes(q)
          )
        : []
  , [q])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search jewellery"
          className="fixed inset-0 z-[70] overflow-y-auto bg-ivory/[0.985] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="mx-auto max-w-3xl px-5 pb-20 pt-16 md:pt-24">
            <div className="flex items-center justify-between">
              <span className="kicker">
                <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
                Search the boutique
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-11 w-11 items-center justify-center border border-gold/40 text-gold-dark transition-colors hover:bg-gold/10"
              >
                <X className="h-5 w-5" strokeWidth={1.7} />
              </button>
            </div>

            <motion.div
              className="mt-6 flex items-center gap-4 border-b-2 border-gold/50 pb-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
            >
              <Search className="h-6 w-6 shrink-0 text-gold-dark" strokeWidth={1.6} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try “gold”, “diamond”, “bridal”, “jhumka”…"
                aria-label="Search jewellery"
                className="w-full bg-transparent font-serif text-2xl text-charcoal placeholder:text-charcoal/30 focus:outline-none md:text-3xl"
              />
            </motion.div>

            {/* Collections */}
            {(collectionHits.length > 0 || !q) && (
              <div className="mt-8">
                <p className="text-[11px] font-medium uppercase tracking-widest2 text-charcoal/50">
                  {q ? 'Collections' : 'Browse collections'}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {(q ? collectionHits : collections).map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        onClose()
                        navigate(categoryPath(c.category))
                      }}
                      className="group flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-[13px] text-charcoal/80 transition-all hover:border-gold hover:bg-gold/10 hover:text-maroon-600"
                    >
                      {c.name}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-gold-dark transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.8}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Products */}
            <div className="mt-10">
              <p className="text-[11px] font-medium uppercase tracking-widest2 text-charcoal/50">
                {q ? `Sample pieces (${productHits.length})` : 'Featured sample pieces'}
              </p>

              {productHits.length === 0 ? (
                <p className="mt-4 font-serif text-xl italic text-charcoal/45">
                  Nothing matched “{query}” — try gold, diamond, bridal, kada or mangalsutra.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#EAE2D2]">
                  {productHits.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose()
                          onOpenProduct(p)
                        }}
                        className="group flex w-full items-center gap-4 py-3.5 text-left"
                      >
                        <img
                          src={p.image}
                          alt={p.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-16 w-14 shrink-0 object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-serif text-lg text-charcoal transition-colors group-hover:text-maroon-600">
                            {p.name}
                          </span>
                          <span className="mt-0.5 block text-[11px] uppercase tracking-widest2 text-gold-dark">
                            {p.category}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-charcoal/30 transition-all group-hover:text-gold-dark"
                          strokeWidth={1.8}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="mt-10 text-center text-xs text-charcoal/45">
              Showing sample pieces — enquire on WhatsApp for the live showroom collection.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
