import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { galleryImages } from '../data/gallery'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

/**
 * Editorial masonry gallery with zoom-on-hover and a lightbox viewer.
 */
export default function Gallery() {
  const [selected, setSelected] = useState(null) // index or null
  const total = galleryImages.length

  const next = useCallback(
    () => setSelected((s) => (s === null ? s : (s + 1) % total)),
    [total]
  )
  const prev = useCallback(
    () => setSelected((s) => (s === null ? s : (s - 1 + total) % total)),
    [total]
  )

  useEffect(() => {
    const onKey = (e) => {
      if (selected === null) return
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, next, prev])

  useEffect(() => {
    document.body.style.overflow = selected !== null ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <section
      id="gallery"
      aria-label="Jewellery gallery"
      className="scroll-mt-24 bg-ivory py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="The Gallery"
          title={
            <>
              Moments in <em className="italic text-maroon-600">Gold</em>
            </>
          }
          description="A closer look at the craft — necklaces, bridal sets, rings, earrings and traditional treasures from our collection preview."
        />

        <div className="mt-14 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {galleryImages.map((img, i) => (
            <Reveal key={img.src} delay={(i % 3) * 0.07} className="break-inside-avoid">
              <figure
                role="button"
                tabIndex={0}
                aria-label={`Open image: ${img.caption}`}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelected(i)
                }}
                className={`group relative cursor-pointer overflow-hidden ${img.ratio}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-maroon-950/0 transition-colors duration-500 group-hover:bg-maroon-950/40"
                />
                <figcaption className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 text-gold-light">
                    <Plus className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span className="px-4 text-center font-serif text-sm text-ivory md:text-base">
                    {img.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={galleryImages[selected].caption}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-maroon-950/90 backdrop-blur-sm"
              onClick={() => setSelected(null)}
              aria-hidden="true"
            />

            <motion.figure
              key={selected}
              className="relative z-10 flex max-h-full flex-col items-center"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={galleryImages[selected].src}
                alt={galleryImages[selected].alt}
                className="max-h-[72vh] w-auto max-w-full object-contain shadow-card"
              />
              <figcaption className="mt-5 flex items-center gap-4 text-center">
                <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
                <span>
                  <span className="block font-serif text-lg text-ivory">
                    {galleryImages[selected].caption}
                  </span>
                  <span className="mt-1 block text-[11px] uppercase tracking-widest2 text-gold-light">
                    {selected + 1} of {total}
                  </span>
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
              </figcaption>
            </motion.figure>

            {/* Controls */}
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center border border-gold/40 text-gold-light transition-colors hover:bg-gold/10 md:right-8 md:top-8"
            >
              <X className="h-5 w-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-gold/40 text-gold-light transition-colors hover:bg-gold/10 md:left-6"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-gold/40 text-gold-light transition-colors hover:bg-gold/10 md:right-6"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
