import { ArrowRight } from 'lucide-react'
import { featureImages } from '../data/gallery'
import Reveal from './Reveal'

/**
 * Luxury editorial bridal banner – full-bleed imagery, maroon & gold atmosphere.
 */
export default function BridalBanner({ onExploreBridal }) {
  return (
    <section
      id="bridal"
      aria-label="Bridal jewellery collection"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div className="relative h-[78vh] min-h-[560px] md:h-[86vh]">
        <img
          src={featureImages.bridalBanner}
          alt={featureImages.bridalBannerAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_22%]"
        />
        {/* maroon & gold atmosphere */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-maroon-950/55 bg-[linear-gradient(to_right,rgba(21,5,10,0.75),rgba(21,5,10,0.25)_55%,rgba(74,16,28,0.35))]"
        />
        {/* double champagne frame */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-gold/35 md:inset-7" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[26px] border border-gold/15 md:inset-9"
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <Reveal>
            <span
              aria-hidden="true"
              className="mx-auto block h-2.5 w-2.5 rotate-45 border border-gold"
            />
            <p className="mt-5 text-[11px] font-medium uppercase tracking-widest2 text-gold-light md:text-xs">
              The Bridal Edit
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-[2.4rem] leading-[1.12] text-ivory md:text-6xl">
              Make Your Special Day Truly <em className="italic text-gold-light">Timeless</em>
            </h2>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.9] text-ivory/75">
              Discover exquisite bridal jewellery designed to make every celebration
              unforgettable.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <button type="button" onClick={onExploreBridal} className="btn-gold mt-9">
              Explore Bridal Collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
