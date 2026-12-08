import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gem, Menu, Phone, Search, X } from 'lucide-react'
import { NAV_ITEMS, site, waLink, waMessages } from '../data/siteConfig'
import WhatsAppIcon from './WhatsAppIcon'

function BrandLockup({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="group flex items-center gap-3"
      aria-label="Shivam Jewellers – back to top"
    >
      <span className="flex h-10 w-10 items-center justify-center border border-gold/60 text-gold-dark transition-colors group-hover:bg-gold/10">
        <Gem className="h-[18px] w-[18px]" strokeWidth={1.5} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-semibold tracking-wide text-maroon-600">
          Shivam
        </span>
        <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-widest2 text-gold-dark">
          Jewellers
        </span>
      </span>
    </a>
  )
}

export default function Navbar({ onNavigate, onCategory, onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleItem = (item) => {
    setMenuOpen(false)
    if (item.kind === 'category') onCategory(item.target)
    else onNavigate(item.target)
  }

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-maroon-700 py-2.5 text-center">
        <p className="px-4 text-[11px] font-medium uppercase tracking-widest2 text-gold-pale">
          {site.announcement}
        </p>
      </div>

      {/* Sticky main header */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-gold/25 bg-ivory/95 shadow-soft backdrop-blur-md'
            : 'border-transparent bg-ivory'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <BrandLockup onClick={() => setMenuOpen(false)} />

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItem(item)}
                className="group relative py-2 text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal/75 transition-colors hover:text-maroon-600 focus:outline-none focus-visible:text-maroon-600"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                />
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 md:gap-2.5">
            <button
              type="button"
              onClick={onSearch}
              aria-label="Search jewellery"
              className="flex h-10 w-10 items-center justify-center text-charcoal/70 transition-colors hover:text-maroon-600"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.7} />
            </button>

            <a
              href={waLink(waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden h-10 w-10 items-center justify-center text-charcoal/70 transition-colors hover:text-whatsapp sm:flex"
            >
              <WhatsAppIcon className="h-[19px] w-[19px]" />
            </a>

            <a
              href={`tel:${site.phoneHref}`}
              aria-label={`Call ${site.businessName}`}
              className="hidden h-10 w-10 items-center justify-center text-charcoal/70 transition-colors hover:text-maroon-600 md:flex"
            >
              <Phone className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center text-charcoal transition-colors hover:text-maroon-600 xl:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-maroon-950/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[61] flex w-[86%] max-w-sm flex-col bg-ivory shadow-card"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <div className="flex items-center justify-between border-b border-gold/25 px-6 py-5">
                <span className="font-serif text-lg text-maroon-600">Menu</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center text-charcoal/70 hover:text-maroon-600"
                >
                  <X className="h-5 w-5" strokeWidth={1.7} />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item, i) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => handleItem(item)}
                        className="group flex w-full items-baseline gap-4 border-b border-[#EAE2D2] py-4 text-left"
                      >
                        <span className="text-[11px] font-medium tracking-widest text-gold-dark">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-[1.35rem] text-charcoal transition-colors group-hover:text-maroon-600">
                          {item.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-gold/25 px-6 py-6">
                <a
                  href={waLink(waMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  WhatsApp Us
                </a>
                <p className="mt-4 text-center text-[11px] uppercase tracking-widest2 text-charcoal/50">
                  Jind · Haryana
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
