import { ArrowRight } from 'lucide-react'
import { waLink, waMessages } from '../data/siteConfig'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Premium product card – sample piece with detail + WhatsApp enquiry actions.
 * No prices, weights, purity or availability claims are shown.
 */
export default function ProductCard({ product, onOpen }) {
  return (
    <article className="group flex h-full flex-col border border-[#E3D9C6] bg-ivory transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card">
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`View details of ${product.name}`}
        className="relative block overflow-hidden text-left"
      >
        <span className="block aspect-[4/5] overflow-hidden bg-beige">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
          />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[10px] font-medium uppercase tracking-widest2 text-gold-dark">
          {product.category}
        </p>
        <h3 className="mt-2 font-serif text-xl leading-snug text-charcoal">
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between border-t border-[#EDE4D5] pt-4">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-maroon-600 transition-colors hover:text-gold-dark"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>

          <a
            href={waLink(waMessages.collection(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-white transition-transform duration-300 hover:scale-105 hover:bg-whatsappDark"
          >
            <WhatsAppIcon className="h-[17px] w-[17px]" />
          </a>
        </div>
      </div>
    </article>
  )
}
