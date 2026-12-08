import { useState } from 'react'
import { Clock, ExternalLink, MapPin, Phone, Send } from 'lucide-react'
import { site, waLink, waMessages } from '../data/siteConfig'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'

const INTERESTS = ['Gold Jewellery', 'Diamond Jewellery', 'Bridal Jewellery', 'Other Enquiry']

/**
 * "Visit Shivam Jewellers" – showroom details, enquiry form (opens WhatsApp)
 * and a Google Maps embed. All business details are placeholders from siteConfig.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', interest: INTERESTS[0], message: '' })
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please tell us your name.'
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim()))
      errs.phone = 'Please enter a valid phone number.'
    if (!form.message.trim()) errs.message = 'Please write a short message.'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    window.open(
      waLink(waMessages.form(form.name.trim(), form.phone.trim(), form.interest, form.message.trim())),
      '_blank',
      'noopener,noreferrer'
    )
  }

  const inputCls =
    'w-full border border-[#D9CFBC] bg-transparent px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/35 transition-colors focus:border-gold focus:outline-none'
  const labelCls = 'mb-2 block text-[11px] font-medium uppercase tracking-widest2 text-charcoal/60'

  return (
    <section
      id="contact"
      aria-label="Contact and showroom details"
      className="scroll-mt-24 bg-ivory py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Find Us"
          title={
            <>
              Visit <em className="italic text-maroon-600">Shivam Jewellers</em>
            </>
          }
          description="We would love to welcome you — browse at your leisure, ask every question, and take your time choosing the piece that feels right."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* Showroom details card */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col bg-maroon-600 p-8 md:p-10">
              <p className="kicker !text-gold-light">
                <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
                Showroom Details
              </p>

              <ul className="mt-9 space-y-8">
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-light/80">
                      Address
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ivory/90">
                      {site.addressLines[0]}
                      <br />
                      {site.addressLines[1]}
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-light/80">
                      Call Us
                    </p>
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="mt-2 block text-[15px] text-ivory/90 transition-colors hover:text-gold"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest2 text-gold-light/80">
                      Opening Hours
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[15px] text-ivory/90">
                      {site.hours.map((h) => (
                        <li key={h.days} className="flex flex-wrap gap-x-2">
                          <span>{h.days}:</span>
                          <span className="text-gold-light">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>

              <div className="mt-auto space-y-4 pt-10">
                <a
                  href={waLink(waMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Chat on WhatsApp
                </a>
                <a
                  href={site.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-widest2 text-gold-light transition-colors hover:text-gold"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.7} />
                  Get Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Enquiry form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col border border-[#E3D9C6] bg-ivory p-8 shadow-soft md:p-10"
            >
              <h3 className="font-serif text-2xl text-charcoal">Send an Enquiry</h3>
              <p className="mt-2 text-sm text-charcoal/60">
                Tell us what you are looking for — we usually reply within business hours.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className={labelCls}>
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="e.g. Ananya Sharma"
                    className={inputCls}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-maroon-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-phone" className={labelCls}>
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+91 …"
                    className={inputCls}
                  />
                  {errors.phone && <p className="mt-1.5 text-xs text-maroon-600">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-interest" className={labelCls}>
                    I am interested in
                  </label>
                  <select id="c-interest" value={form.interest} onChange={set('interest')} className={inputCls}>
                    {INTERESTS.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-message" className={labelCls}>
                    Your Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="I am looking for… (occasion, budget guidance, design preferences)"
                    className={`${inputCls} resize-none`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-maroon-600">{errors.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-auto pt-8">
                <button type="submit" className="btn-maroon w-full sm:w-auto">
                  <Send className="h-4 w-4" strokeWidth={1.7} />
                  Send Enquiry on WhatsApp
                </button>
                <p className="mt-4 text-xs leading-relaxed text-charcoal/50">
                  Submitting opens WhatsApp with your message pre-filled — nothing is
                  stored on this website.
                </p>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Map embed */}
        <Reveal delay={0.12} className="mt-6">
          <div className="border border-[#E3D9C6]">
            <iframe
              title="Map – Shivam Jewellers, Jind, Haryana"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full md:h-[380px]"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-center text-xs italic text-charcoal/50">
            Address, phone number, opening hours and map location shown are placeholders —
            update them in one place: src/data/siteConfig.js
          </p>
        </Reveal>
      </div>
    </section>
  )
}
