import { useSiteData } from '../context/SiteDataContext'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Fixed WhatsApp enquiry button – always reachable on every screen size.
 */
export default function WhatsAppFloat() {
  const { waLink, waMessages } = useSiteData()
  return (
    <a
      href={waLink(waMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="group fixed bottom-5 right-5 z-[55] flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-card transition-transform duration-300 hover:scale-105 active:scale-95"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-whatsapp/40 animate-[ping_3s_ease-out_infinite]"
      />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap bg-maroon-600 px-4 py-2.5 text-[11px] font-medium uppercase tracking-widest2 text-ivory opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100 md:block">
        Enquire on WhatsApp
      </span>
    </a>
  )
}
