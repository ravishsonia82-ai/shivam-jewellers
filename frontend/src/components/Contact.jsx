import { useState } from 'react'
import { MessageCircle, MessageSquare, Phone, Send } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const INTERESTS = ['Gold Jewellery', 'Diamond Jewellery', 'Bridal Jewellery', 'Other Enquiry']

/**
 * "Visit Shivam Jewellers" – centred enquiry form (opens WhatsApp).
 * Showroom details live in the footer.
 */
export default function Contact() {
  const { waLink, waMessages } = useSiteData()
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
      className="relative scroll-mt-28 overflow-hidden bg-ivory pt-12 pb-24 md:pt-14 md:pb-28"
    >
      {/* Faint gold conversation motifs – chat, call, message, send */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <MessageCircle
          className="absolute -left-10 top-16 h-52 w-52 -rotate-12 text-gold-dark/[0.09]"
          strokeWidth={0.6}
        />
        <Phone
          className="absolute -right-8 top-10 h-44 w-44 rotate-12 text-gold-dark/[0.08]"
          strokeWidth={0.6}
        />
        <MessageSquare
          className="absolute bottom-10 left-6 h-40 w-40 text-gold-dark/[0.08]"
          strokeWidth={0.6}
        />
        <Send
          className="absolute -bottom-6 right-10 h-40 w-40 -rotate-12 text-gold-dark/[0.09]"
          strokeWidth={0.6}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          title={
            <>
              Visit <em className="italic text-maroon-600">Shivam Jewellers</em>
            </>
          }
          description="We would love to welcome you — browse at your leisure, ask every question, and take your time choosing the piece that feels right."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          {/* Enquiry form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col border border-[#E3D9C6] bg-ivory p-8 shadow-soft md:p-10"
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
                  Enquiry
                </button>
                <p className="mt-4 text-xs leading-relaxed text-charcoal/50">
                  Submitting opens WhatsApp with your message pre-filled — nothing is
                  stored on this website.
                </p>
              </div>
            </form>
          </Reveal>
        </div>

      </div>
    </section>
  )
}
