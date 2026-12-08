import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { featureImages } from '../data/gallery'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

/**
 * Editorial split hero – deep maroon panel with cinematic bridal imagery.
 */
export default function Hero({ onExplore, onContact }) {
  return (
    <section id="home" aria-label="Shivam Jewellers – the art of fine jewellery">
      <div className="grid min-h-[92vh] grid-cols-1 lg:grid-cols-[1.02fr_0.98fr]">
        {/* Maroon content panel */}
        <div className="relative order-2 flex items-center overflow-hidden bg-maroon-600 px-6 py-16 md:px-12 lg:order-1 lg:py-0 lg:pl-[8%] lg:pr-12 xl:pl-[10%]">
          {/* faint radial warmth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-gold/[0.07] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gold/20"
          />

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative mx-auto w-full max-w-xl lg:mx-0"
          >
            <motion.p
              variants={item}
              className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-widest2 text-gold md:text-xs"
            >
              <span className="h-px w-10 bg-gold/80" aria-hidden="true" />
              The Art of Fine Jewellery
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 font-serif text-[2.75rem] leading-[1.08] text-ivory md:text-6xl xl:text-[4.4rem]"
            >
              Elegance That
              <br />
              Lasts <em className="italic text-gold-light">Forever</em>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-md text-[15px] font-light leading-[1.9] text-ivory/75 md:text-base"
            >
              Celebrate your beautiful moments with timeless jewellery, exquisite
              craftsmanship and designs that become a part of your story.
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-col gap-3.5 sm:flex-row">
              <button type="button" onClick={onExplore} className="btn-gold">
                Explore Collections
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
              <button type="button" onClick={onContact} className="btn-outline-light">
                Contact Us
              </button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-12 flex items-center gap-4 text-[10px] font-medium uppercase tracking-widest2 text-ivory/45"
            >
              <span>Gold</span>
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold/70" />
              <span>Diamond</span>
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold/70" />
              <span>Bridal</span>
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold/70" />
              <span>Jind · Haryana</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Cinematic imagery panel */}
        <motion.div
          className="relative order-1 h-[54vh] overflow-hidden bg-maroon-900 lg:order-2 lg:h-auto lg:min-h-[92vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
        >
          <motion.img
            src={featureImages.hero}
            alt={featureImages.heroAlt}
            loading="eager"
            fetchpriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />
          {/* legibility scrim at the seam */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-maroon-950/10 lg:bg-[linear-gradient(to_right,rgba(21,5,10,0.45),rgba(21,5,10,0)_22%)]"
          />
          {/* thin champagne frame accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-ivory/25 md:inset-6 lg:border-gold/40"
          />
        </motion.div>
      </div>
    </section>
  )
}
