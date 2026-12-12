import { useSiteData } from '../context/SiteDataContext'

/**
 * Full-bleed hero banner – shows only the hero image uploaded in the admin.
 * Uses a dedicated mobile image on small screens when one is provided.
 */
export default function Hero() {
  const { featureImages, site } = useSiteData()
  const heroAlt = featureImages.heroAlt || site.businessName
  const heroMobileAlt = featureImages.heroMobileAlt || heroAlt

  return (
    <section
      id="home"
      aria-label="Shivam Jewellers"
      className="relative overflow-hidden bg-maroon-900"
    >
      <div className="relative h-[60vh] min-h-[400px] md:h-[88vh]">
        <img
          src={featureImages.heroMobile || featureImages.hero}
          alt={heroMobileAlt}
          loading="eager"
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover lg:hidden"
        />
        <img
          src={featureImages.hero}
          alt={heroAlt}
          loading="eager"
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 hidden h-full w-full object-cover lg:block"
        />
      </div>
    </section>
  )
}
