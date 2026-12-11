import { Link } from 'react-router-dom'
import { Diamond, Gem, Lock, Sparkles } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { navItemPath, categoryPath } from '../lib/routes'
import { logoSrc } from '../lib/cloudinary'
import WhatsAppIcon from './WhatsAppIcon'

/** Filled Instagram brand glyph. */
function InstagramGlyph({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
    </svg>
  )
}

/** Filled Facebook "f" brand glyph. */
function FacebookGlyph({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 320 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4.4 37 1.2V7.9C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4v42.1H14v97.8h66z" />
    </svg>
  )
}

/**
 * Premium deep-maroon footer with champagne gold accents.
 */
export default function Footer() {
  const { navItems, site, collections, waLink, waMessages } = useSiteData()
  const year = new Date().getFullYear()
  const quickLinks = navItems.filter((n) => n.kind === 'section')

  return (
    <footer
      className="relative overflow-hidden bg-maroon-900 text-ivory/70"
      aria-label="Footer"
    >
      {/* Faint gold jewellery motifs in the background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Gem
          className="absolute -left-14 -top-14 h-64 w-64 rotate-12 text-gold/[0.07]"
          strokeWidth={0.6}
        />
        <Diamond
          className="absolute -bottom-16 right-4 h-64 w-64 -rotate-12 text-gold/[0.06]"
          strokeWidth={0.6}
        />
        <Sparkles
          className="absolute left-1/3 top-6 h-24 w-24 text-gold/[0.08]"
          strokeWidth={0.8}
        />
        <Gem
          className="absolute bottom-10 left-[46%] h-28 w-28 text-gold/[0.05]"
          strokeWidth={0.7}
        />
        <Sparkles
          className="absolute right-[26%] top-1/2 h-16 w-16 text-gold/[0.08]"
          strokeWidth={0.8}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-x-4 gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1fr_1.1fr_1.15fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Home">
              {site.logoUrl ? (
                <img
                  src={logoSrc(site.logoUrl)}
                  alt={site.businessName}
                  className="h-11 w-auto max-w-[200px] object-contain"
                />
              ) : (
                <>
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/60 text-gold">
                    <Gem className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="flex flex-col leading-none">
                    <span className="font-serif text-2xl font-semibold tracking-wide text-ivory">
                      Shivam
                    </span>
                    <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-widest2 text-gold">
                      Jewellers
                    </span>
                  </span>
                </>
              )}
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-[1.9] text-ivory/60">
              A premium jewellery destination in Jind, Haryana — celebrating life's
              beautiful moments with gold, diamond and bridal collections.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={waLink(waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md ring-1 ring-white/20 transition-all duration-300 hover:scale-110 hover:brightness-110"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title={site.instagramUrl === '#' ? 'Instagram link to be added' : 'Instagram'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] text-white shadow-md ring-1 ring-white/20 transition-all duration-300 hover:scale-110 hover:brightness-110"
              >
                <InstagramGlyph />
              </a>
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title={site.facebookUrl === '#' ? 'Facebook link to be added' : 'Facebook'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-md ring-1 ring-white/20 transition-all duration-300 hover:scale-110 hover:brightness-110"
              >
                <FacebookGlyph className="h-[18px] w-[10px]" />
              </a>
            </div>
          </div>

          {/* Quick links + collections – side by side on mobile, separate
              grid items from md upwards */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:contents">
            {/* Quick links */}
            <nav aria-label="Footer quick links">
              <h4 className="text-[11px] font-medium uppercase tracking-widest2 text-gold">
                Quick Links
              </h4>
              <span aria-hidden="true" className="mt-4 block h-px w-8 bg-gold/40" />
              <ul className="mt-5 space-y-3 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={navItemPath(l)}
                      className="transition-colors hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                  >
                    <Lock className="h-3 w-3" strokeWidth={1.6} />
                    Admin
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Collections */}
            <nav aria-label="Footer collections">
              <h4 className="text-[11px] font-medium uppercase tracking-widest2 text-gold">
                Our Collections
              </h4>
              <span aria-hidden="true" className="mt-4 block h-px w-8 bg-gold/40" />
              <ul className="mt-5 space-y-3 text-sm">
                {collections.map((c) => (
                  <li key={c.name}>
                    <Link
                      to={categoryPath(c.category)}
                      className="transition-colors hover:text-gold"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-widest2 text-gold">
              Visit Us
            </h4>
            <span aria-hidden="true" className="mt-4 block h-px w-8 bg-gold/40" />
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed">
              <p>
                {site.addressLines[0]}
                <br />
                {site.addressLines[1]}
              </p>
              <p>
                <a href={`tel:${site.phoneHref}`} className="transition-colors hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-ivory/55">{site.hours[0].days}</span>
                <br />
                <span className="text-gold-light">{site.hours[0].time}</span>
              </p>
            </address>
          </div>

          {/* Map */}
          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-widest2 text-gold">
              Find Us
            </h4>
            <span aria-hidden="true" className="mt-4 block h-px w-8 bg-gold/40" />
            <div className="mt-5 overflow-hidden border border-gold/20">
              <iframe
                title="Map – Shivam Jewellers, Jind, Haryana"
                src={site.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-52 w-full sm:h-60"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gold/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-ivory/45 md:flex-row md:px-8 md:text-left">
          <p>© {year} Shivam Jewellers, Jind. All rights reserved.</p>
          <p className="tracking-widest2">
            Design by{' '}
            <a
              href="https://nexabey.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold transition-colors hover:text-gold-light"
            >
              Nexabey Technology
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
