import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { useSiteData } from '../context/SiteDataContext'

/**
 * Ornamental arch frame traced in a normalised 0..1 space so the same path can
 * (a) clip the card content via `clipPathUnits="objectBoundingBox"` and
 * (b) be drawn as the metallic gold border with `preserveAspectRatio="none"`.
 */
const FRAME_PATH = [
  'M 0.5 0.018',
  'C 0.61 0.022, 0.805 0.05, 0.893 0.075',
  'C 0.918 0.082, 0.928 0.09, 0.928 0.1',
  'L 0.928 0.885',
  'C 0.928 0.907, 0.906 0.924, 0.872 0.924',
  'L 0.565 0.924',
  'C 0.554 0.95, 0.53 0.972, 0.5 0.984',
  'C 0.47 0.972, 0.446 0.95, 0.435 0.924',
  'L 0.128 0.924',
  'C 0.094 0.924, 0.072 0.907, 0.072 0.885',
  'L 0.072 0.1',
  'C 0.072 0.09, 0.082 0.082, 0.107 0.075',
  'C 0.195 0.05, 0.39 0.022, 0.5 0.018',
  'Z',
].join(' ')

const BOKEH = [
  { top: '10%', left: '13%', size: 88, delay: 0, dur: 7 },
  { top: '28%', left: '82%', size: 56, delay: 1.2, dur: 8 },
  { top: '55%', left: '8%', size: 46, delay: 2.1, dur: 6.5 },
  { top: '68%', left: '87%', size: 64, delay: 0.6, dur: 9 },
  { top: '16%', left: '60%', size: 34, delay: 1.8, dur: 7.5 },
]

function Monogram({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#D4AF62" strokeWidth="1.1" className={className} aria-hidden="true">
      <path d="M12 2.5 L18.5 9 L12 21.5 L5.5 9 Z" />
      <path d="M5.5 9 H18.5" />
      <path d="M12 2.5 L12 21.5" />
      <path d="M12 9 L18.5 9 M12 9 L5.5 9" />
    </svg>
  )
}

function FloralOrnament({ className = 'h-4 w-8' }) {
  return (
    <svg viewBox="0 0 32 16" fill="none" stroke="#D4AF62" strokeWidth="1" className={className} aria-hidden="true">
      <path d="M16 2 C17.3 3.4 17.3 5.4 16 7 C14.7 5.4 14.7 3.4 16 2 Z" />
      <path d="M16 14 C17.3 12.6 17.3 10.6 16 9 C14.7 10.6 14.7 12.6 16 14 Z" />
      <path d="M6 8 C7.4 9.3 9.4 9.3 11 8 C9.4 6.7 7.4 6.7 6 8 Z" />
      <path d="M26 8 C24.6 9.3 22.6 9.3 21 8 C22.6 6.7 24.6 6.7 26 8 Z" />
      <path d="M16 6.2 L18.2 8 L16 9.8 L13.8 8 Z" />
    </svg>
  )
}

/**
 * RoyalJewelleryCard – ultra-premium editorial jewellery card for Shivam Jewellers, Jind.
 *
 * @param {string}  productName        Product title (e.g. "Traditional Jhumka Earrings")
 * @param {string}  productImage       URL of the jewellery photograph
 * @param {string}  [collection]       Collection label shown under the ornament
 * @param {string}  [whatsappNumber]   Digits-only WhatsApp number (country code + number)
 * @param {string}  [productDescription] Short muted line shown under the title
 */
export default function RoyalJewelleryCard({
  productName = 'Traditional Jhumka Earrings',
  productImage,
  collection = 'Gold Collection',
  whatsappNumber,
  productDescription,
}) {
  const { site } = useSiteData()
  const resolvedWhatsapp = whatsappNumber || site.whatsappNumber
  const clipId = `royal-jewellery-card-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [wishlisted, setWishlisted] = useState(false)

  const [firstWord, ...restWords] = productName.split(' ')
  const rest = restWords.join(' ')

  const enquiryMessage = `Hello ${site.businessName}! I am interested in your ${productName}. Please share more details.`
  const waHref = `https://wa.me/${resolvedWhatsapp}?text=${encodeURIComponent(enquiryMessage)}`

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative mx-auto w-full max-w-[400px] aspect-[4/5]"
    >
      {/* Ambient golden halo behind the frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[48px] bg-[#D4AF62]/10 blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Card body – clipped to the ornamental arch shape */}
      <div
        className="absolute inset-0 flex flex-col"
        style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
      >
        {/* Deep black–burgundy base */}
        <div className="absolute inset-0 bg-[#16090C]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,#4A101C_0%,#350B16_48%,#16090C_100%)]" />

        {/* Golden bokeh lights */}
        {BOKEH.map((b, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute rounded-full"
            style={{
              top: b.top,
              left: b.left,
              width: b.size,
              height: b.size,
              background: 'radial-gradient(circle, rgba(212,175,98,0.18), transparent 70%)',
              filter: 'blur(6px)',
            }}
            animate={{ y: [0, -10, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
          />
        ))}

        {/* Soft golden spotlight near the top centre */}
        <motion.div
          aria-hidden="true"
          className="absolute -top-[12%] h-[45%] w-[90%]"
          style={{
            left: '5%',
            background: 'radial-gradient(closest-side, rgba(212,175,98,0.30), rgba(212,175,98,0) 70%)',
            filter: 'blur(10px)',
          }}
          animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.06, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Product photography — burgundy velvet */}
        <div className="relative h-[45%] shrink-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,#4A101C,#350B16_62%,#16090D)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#16090C]/70" />
          <img
            src={productImage}
            alt={productName}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
          />
          {/* Warm spotlight over the jewellery */}
          <div className="absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(70%_60%_at_50%_20%,rgba(245,223,168,0.16),transparent_70%)]" />
        </div>

        {/* Brand logo – upper left */}
        <div className="absolute left-8 top-14 z-30 flex items-center gap-2.5">
          <Monogram />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-sm tracking-[0.2em] text-[#F5DFA8]">SHIVAM</span>
            <span className="mt-1 h-px w-full bg-[#D4AF62]/70" />
            <span className="mt-1 text-[8px] tracking-[0.34em] text-[#D4AF62]">JEWELLERS</span>
          </div>
        </div>

        {/* Wishlist – upper right */}
        <button
          type="button"
          onClick={() => setWishlisted((v) => !v)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className="absolute right-8 top-14 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF62]/70 bg-[#16090C]/30 text-[#D4AF62] transition-all duration-300 hover:border-[#F5DFA8] hover:bg-[#D4AF62]/10 hover:shadow-[0_0_18px_rgba(212,175,98,0.35)]"
        >
          <Heart className={`h-4 w-4 transition-colors ${wishlisted ? 'fill-[#D4AF62]' : ''}`} strokeWidth={1.4} />
        </button>

        {/* Title, ornament & enquiry */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-7 pb-7 pt-4 text-center">
          <h3 className="font-serif text-[25px] leading-snug font-normal tracking-[0.05em] text-[#FFF3DF] sm:text-[28px]">
            <em className="italic text-[#F5DFA8]">{firstWord}</em> {rest}
          </h3>

          {productDescription ? (
            <p className="mt-2 line-clamp-1 font-serif text-[12px] italic text-[#FFF3DF]/50">
              {productDescription}
            </p>
          ) : null}

          {/* Decorative floral divider */}
          <div className="mt-4 flex items-center justify-center gap-2.5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF62]" />
            <FloralOrnament />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4AF62]" />
          </div>

          <p className="mt-3 text-[10px] uppercase tracking-[0.34em] text-[#D4AF62]">{collection}</p>

          {/* WhatsApp enquiry */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${productName} on WhatsApp`}
            className="group/btn mt-5 flex w-full items-center gap-3"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/70 bg-[#350B16]/40 text-[#D4AF62] transition-all duration-300 group-hover/btn:border-[#F5DFA8] group-hover/btn:shadow-[0_0_20px_rgba(212,175,98,0.35)]">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            <span className="flex flex-1 items-center justify-center gap-2.5 rounded-full border border-[#D4AF62]/70 bg-[#4A101C]/25 px-6 py-3.5 text-[#FFF3DF] transition-all duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:border-[#F5DFA8] group-hover/btn:bg-[#D4AF62]/15 group-hover/btn:shadow-[0_0_28px_rgba(212,175,98,0.4)]">
              <span className="font-serif text-[15px] tracking-[0.14em]">Enquire Now</span>
              <ArrowRight
                className="h-4 w-4 text-[#D4AF62] transition-transform duration-300 group-hover/btn:translate-x-1"
                strokeWidth={1.6}
              />
            </span>
          </a>
        </div>
      </div>

      {/* Ornamental metallic gold frame */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_0_8px_rgba(212,175,98,0.35)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_18px_rgba(212,175,98,0.6)]"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={FRAME_PATH} />
          </clipPath>
        </defs>
        <path
          d={FRAME_PATH}
          fill="none"
          stroke="#D4AF62"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={FRAME_PATH}
          fill="none"
          stroke="#F5DFA8"
          strokeWidth="0.6"
          opacity="0.45"
          vectorEffect="non-scaling-stroke"
          transform="translate(0.03 0.03) scale(0.94)"
        />
      </svg>
    </motion.article>
  )
}
