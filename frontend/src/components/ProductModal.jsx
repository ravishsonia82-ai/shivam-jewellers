import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, X } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Product detail dialog – sample piece information + enquiry actions.
 */
export default function ProductModal({ product, onClose }) {
  const { site, waLink, waMessages } = useSiteData()
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (product) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-maroon-950/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto bg-ivory shadow-card md:grid-cols-2"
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

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                <a
                  href={waLink(waMessages.collection(product.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp flex-1"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Enquire on WhatsApp
                </a>
                <a href={`tel:${site.phoneHref}`} className="btn-outline-maroon flex-1">
                  <Phone className="h-4 w-4" strokeWidth={1.7} />
                  Call Showroom
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
