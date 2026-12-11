import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Field, btnPrimary, inputCls, labelCls } from './Field'

const SCALAR_FIELDS = [
  { name: 'businessName', label: 'Business name', type: 'text' },
  { name: 'logoUrl', label: 'Logo image URL', type: 'image' },
  { name: 'announcement', label: 'Announcement bar text', type: 'text' },
  { name: 'city', label: 'City', type: 'text' },
  { name: 'phoneDisplay', label: 'Phone (display)', type: 'text' },
  { name: 'phoneHref', label: 'Phone (tel: link)', type: 'text' },
  { name: 'whatsappNumber', label: 'WhatsApp number (digits only)', type: 'text' },
  { name: 'email', label: 'Email', type: 'text' },
  { name: 'instagramUrl', label: 'Instagram URL', type: 'text' },
  { name: 'facebookUrl', label: 'Facebook URL', type: 'text' },
  { name: 'mapsEmbedUrl', label: 'Maps embed URL', type: 'text' },
  { name: 'mapsDirectionsUrl', label: 'Maps directions URL', type: 'text' },
]

const HERO_FIELDS = [
  { name: 'heroTitle', label: 'Hero heading', type: 'text' },
  { name: 'heroAccent', label: 'Hero accent word (italic gold)', type: 'text' },
  { name: 'heroSubtitle', label: 'Hero subtitle', type: 'textarea' },
]

/**
 * Editor for the site config object (business details, contact, hours, address).
 */
export default function SiteSettingsEditor({ value = {}, onChange, busy }) {
  const [draft, setDraft] = useState(value)

  useEffect(() => setDraft(value), [value])

  const set = (name, v) => setDraft((d) => ({ ...d, [name]: v }))

  const setAddressLine = (i, v) =>
    setDraft((d) => ({ ...d, addressLines: d.addressLines.map((line, idx) => (idx === i ? v : line)) }))
  const addAddressLine = () =>
    setDraft((d) => ({ ...d, addressLines: [...(d.addressLines || []), ''] }))
  const removeAddressLine = (i) =>
    setDraft((d) => ({ ...d, addressLines: d.addressLines.filter((_, idx) => idx !== i) }))

  const setHour = (i, key, v) =>
    setDraft((d) => ({
      ...d,
      hours: d.hours.map((h, idx) => (idx === i ? { ...h, [key]: v } : h)),
    }))
  const addHour = () => setDraft((d) => ({ ...d, hours: [...(d.hours || []), { days: '', time: '' }] }))
  const removeHour = (i) => setDraft((d) => ({ ...d, hours: d.hours.filter((_, idx) => idx !== i) }))

  return (
    <div className="rounded-xl border border-gold/30 bg-white p-6 shadow-soft">
      <h3 className="font-serif text-xl text-charcoal">Business Details</h3>
      <p className="mt-1.5 text-sm text-charcoal/60">
        Contact info, opening hours, address and social links shown across the site.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SCALAR_FIELDS.map((f) => (
          <Field key={f.name} field={f} value={draft[f.name]} onChange={set} />
        ))}
      </div>

      {/* Hero banner text */}
      <div className="mt-8">
        <p className={labelCls}>Hero banner text</p>
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {HERO_FIELDS.map((f) => (
            <Field key={f.name} field={f} value={draft[f.name]} onChange={set} />
          ))}
        </div>
      </div>

      {/* Address lines */}
      <div className="mt-8">
        <p className={labelCls}>Address lines</p>
        {(draft.addressLines || []).map((line, i) => (
          <div key={i} className="mb-2 flex items-center gap-2">
            <input
              type="text"
              value={line}
              onChange={(e) => setAddressLine(i, e.target.value)}
              className={inputCls}
              placeholder={`Line ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => removeAddressLine(i)}
              aria-label="Remove address line"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-maroon-600/20 text-maroon-600/60 transition-colors hover:bg-maroon-600 hover:text-ivory"
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addAddressLine}
          className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-gold-dark hover:text-maroon-600"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          Add line
        </button>
      </div>

      {/* Opening hours */}
      <div className="mt-8">
        <p className={labelCls}>Opening hours</p>
        {(draft.hours || []).map((h, i) => (
          <div key={i} className="mb-2 flex items-center gap-2">
            <input
              type="text"
              value={h.days}
              onChange={(e) => setHour(i, 'days', e.target.value)}
              className={`${inputCls} flex-[1.2]`}
              placeholder="Days (e.g. Monday – Saturday)"
            />
            <input
              type="text"
              value={h.time}
              onChange={(e) => setHour(i, 'time', e.target.value)}
              className={`${inputCls} flex-1`}
              placeholder="Time (e.g. 10:00 AM – 8:30 PM)"
            />
            <button
              type="button"
              onClick={() => removeHour(i)}
              aria-label="Remove hours row"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-maroon-600/20 text-maroon-600/60 transition-colors hover:bg-maroon-600 hover:text-ivory"
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addHour}
          className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-gold-dark hover:text-maroon-600"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          Add hours row
        </button>
      </div>

      <div className="mt-8 flex justify-end border-t border-[#EAE2D2] pt-5">
        <button type="button" onClick={() => onChange(draft)} disabled={busy} className={btnPrimary}>
          {busy ? 'Saving…' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}
