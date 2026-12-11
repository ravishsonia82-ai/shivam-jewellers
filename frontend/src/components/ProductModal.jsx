import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, X } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Product detail dialog – sample piece information + enquiry actions.
 */
export default function ProductModal({ product, onClose }) {
  const { site, waLink, waMessages } = useSiteData()

  // Keep the latest onClose without re-running the scroll lock on every render
  // (the parent passes a fresh callback each time it re-renders).
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!product) return

    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current()
    }

    // iOS-safe scroll lock: `overflow: hidden` alone still lets the page behind
    // drift on touch devices, which makes the dialog look like it is moving.
    const scrollY = window.scrollY
    const { style } = document.body
    const previous = {
      position: style.position,
      top: style.top,
      width: style.width,
      overflow: style.overflow,
    }
    style.position = 'fixed'
    style.top = `-${scrollY}px`
    style.width = '100%'
    style.overflow = 'hidden'

    window.addEventListener('keydown', onKey)

    return () => {
      style.position = previous.position
      style.top = previous.top
      style.width = previous.width
      style.overflow = previous.overflow
      window.scrollTo(0, scrollY)
      window.removeEventListener('keydown', onKey)
    }
  }, [product])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="fixed inset-0 z-[80] flex items-center justify-center overscroll-none p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 touch-none bg-maroon-950/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 touch-pan-y select-none overflow-y-auto overscroll-contain bg-ivory shadow-card md:grid-cols-2"
            initial={{ opacity: 0, y: 34, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center bg-ivory/90 text-charcoal/70 backdrop-blur transition-colors hover:text-maroon-600"
            >
              <X className="h-5 w-5" strokeWidth={1.7} />
            </button>

            <div className="relative min-h-[280px] bg-beige md:min-h-full">
              <img
                src={product.image}
                alt={product.alt}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col p-7 md:p-9">
              <p className="text-[10px] font-medium uppercase tracking-widest2 text-gold-dark">
                {product.category}
              </p>
              <h3 className="mt-2.5 font-serif text-3xl leading-tight text-charcoal">
                {product.name}
              </h3>
              <span className="gold-rule mt-5 !mx-0" aria-hidden="true" />
              <p className="mt-5 text-[15px] leading-[1.85] text-charcoal/75">
                {product.description}
              </p>
              <p className="mt-5 border-l-2 border-gold/60 pl-4 text-[13px] italic leading-relaxed text-charcoal/60">
                A sample piece from our design preview. Price, weight, purity and
                availability are shared personally on enquiry.
              </p>

              <div className="mt-auto flex items-center gap-3 pt-8">
                <a
                  href={waLink(waMessages.collection(product.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${product.name} on WhatsApp`}
                  title="Enquire on WhatsApp"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-soft transition-colors hover:bg-whatsappDark"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                </a>
                <a
                  href={`tel:${site.phoneHref}`}
                  aria-label={`Call showroom on ${site.phoneDisplay}`}
                  title="Call showroom"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-maroon-600/40 text-maroon-600 transition-colors hover:bg-maroon-600 hover:text-ivory"
                >
                  <Phone className="h-5 w-5" strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
