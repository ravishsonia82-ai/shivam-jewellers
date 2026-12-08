import { Facebook, Gem, Instagram } from 'lucide-react'
import { NAV_ITEMS, site, waLink, waMessages } from '../data/siteConfig'
import { collections } from '../data/collections'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Premium deep-maroon footer with champagne gold accents.
 */
export default function Footer({ onNavigate, onCategory }) {
  const year = new Date().getFullYear()
  const quickLinks = NAV_ITEMS.filter((n) => n.kind === 'section')

  return (
    <footer className="bg-maroon-900 text-ivory/70" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="Back to top">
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
            </a>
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-light transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                <WhatsAppIcon className="h-[17px] w-[17px]" />
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title={site.instagramUrl === '#' ? 'Instagram link to be added' : 'Instagram'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-light transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                <Instagram className="h-[17px] w-[17px]" strokeWidth={1.6} />
              </a>
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title={site.facebookUrl === '#' ? 'Facebook link to be added' : 'Facebook'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-light transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                <Facebook className="h-[17px] w-[17px]" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <h4 className="text-[11px] font-medium uppercase tracking-widest2 text-gold">
              Quick Links
            </h4>
            <span aria-hidden="true" className="mt-4 block h-px w-8 bg-gold/40" />
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(l.target)}
                    className="transition-colors hover:text-gold"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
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
                  <button
                    type="button"
                    onClick={() => onCategory(c.category)}
                    className="transition-colors hover:text-gold"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-widest2 text-gold">
              Visit Us
            </h4>
            <span aria-hidden="true" className="mt-4 block h-px w-8 bg-gold/40" />
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed">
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
              <p className="text-ivory/55">{site.hours[0].days}</p>
              <p className="text-gold-light">{site.hours[0].time}</p>
            </address>
            <a
              href={waLink(waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 border border-gold/50 px-5 py-3 text-[11px] font-medium uppercase tracking-widest2 text-gold-light transition-all hover:bg-gold hover:text-maroon-900"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-ivory/45 md:flex-row md:px-8 md:text-left">
          <p>© {year} Shivam Jewellers, Jind. All rights reserved.</p>
          <p className="tracking-widest2">Fine Gold · Diamond · Bridal — Jind, Haryana</p>
        </div>
      </div>
    </footer>
  )
}
