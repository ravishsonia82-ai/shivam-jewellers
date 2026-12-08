import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../data/testimonials'
import SectionHeading from './SectionHeading'

/**
 * Elegant testimonial slider.
 * Placeholder testimonials – clearly marked, to be replaced with genuine reviews.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = testimonials.length

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 6000)
    return () => clearInterval(id)
  }, [paused, total])

  const current = testimonials[index]

  return (
    <section
      id="testimonials"
      aria-label="Customer testimonials"
      className="scroll-mt-24 bg-beige/60 py-24 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading
          kicker="Customer Stories"
          title={
            <>
              Stories of Trust &amp; <em className="italic text-maroon-600">Happiness</em>
            </>
          }
        />

        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              className="px-2 text-center md:px-10"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <span
                aria-hidden="true"
                className="block font-serif text-[5rem] leading-[0.4] text-gold"
              >
                &ldquo;
              </span>
              <blockquote className="mt-8">
                <p className="mx-auto max-w-2xl font-serif text-xl italic leading-[1.75] text-charcoal/85 md:text-[1.55rem]">
                  {current.quote}
                </p>
              </blockquote>
              <figcaption className="mt-9">
                <span className="mx-auto block h-px w-10 bg-gold/70" aria-hidden="true" />
                <p className="mt-5 text-[13px] font-semibold uppercase tracking-widest2 text-maroon-600">
                  {current.name}
                </p>
                <p className="mt-1.5 text-xs text-charcoal/55">{current.location}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-11 flex items-center justify-center gap-7">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + total) % total)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-gold-dark transition-colors hover:bg-gold hover:text-maroon-900"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === index ? 'w-8 bg-gold' : 'w-3 bg-gold/30 hover:bg-gold/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % total)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-gold-dark transition-colors hover:bg-gold hover:text-maroon-900"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>

        <p className="mt-10 text-center text-xs italic tracking-wide text-charcoal/50">
          Sample testimonials shown for layout preview — to be replaced with genuine
          customer reviews before launch.
        </p>
      </div>
    </section>
  )
}
