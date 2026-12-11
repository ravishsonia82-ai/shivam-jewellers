import { ArrowRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

/**
 * "A Tradition of Trust & Elegance" – editorial storytelling section.
 * No establishment year, certifications, awards or business history are claimed.
 */
export default function About({ onExploreMore }) {
  const { featureImages } = useSiteData()
  return (
    <section
      id="about"
      aria-label="About Shivam Jewellers"
      className="scroll-mt-28 bg-ivory py-24 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Visual composition */}
        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 border border-gold/50"
          />
          <img
            src={featureImages.aboutMain}
            alt={featureImages.aboutMainAlt}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/5] w-full object-cover"
          />
          <span className="absolute -top-5 right-8 bg-maroon-600 px-5 py-2.5 text-[10px] font-medium uppercase tracking-widest2 text-ivory shadow-card">
            Jind · Haryana
          </span>
          <img
            src={featureImages.aboutDetail}
            alt={featureImages.aboutDetailAlt}
            loading="lazy"
            decoding="async"
            className="absolute -bottom-10 -right-3 hidden w-44 border-4 border-ivory object-cover shadow-card sm:block md:w-56 lg:-right-8"
          />
        </Reveal>

        {/* Story */}
        <div className="lg:pl-2">
          <SectionHeading
            align="left"
            kicker="About Shivam Jewellers"
            title={
              <>
                A Tradition of Trust &amp; <em className="italic text-maroon-600">Elegance</em>
              </>
            }
          />

          <Reveal delay={0.1}>
            <p className="mt-7 text-[15px] leading-[1.95] text-charcoal/75 md:text-base">
              At Shivam Jewellers, we believe jewellery is more than an ornament. It
              represents emotions, celebrations and unforgettable memories. Our
              collection celebrates timeless beauty, traditional craftsmanship and
              modern elegance.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-[15px] leading-[1.95] text-charcoal/75 md:text-base">
              Walk into our Jind showroom and you will find more than display cases —
              you will find a team that listens first and suggests later. Whether it is
              a first pair of earrings, a mangalsutra for a new beginning or a complete
              bridal ensemble, we help you choose pieces that carry your story forward.
            </p>
          </Reveal>

          <Reveal delay={0.22} className="mt-10">
            <button type="button" onClick={onExploreMore} className="btn-maroon">
              Explore More
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
