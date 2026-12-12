import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, UploadCloud, X } from 'lucide-react'
import { uploadImage } from '../lib/cloudinary'

/** Shared input styling for the admin panel. */
export const inputCls =
  'w-full border border-[#D9CFBC] bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 transition-colors focus:border-gold focus:outline-none'
export const labelCls =
  'mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-charcoal/60'
export const btnPrimary =
  'inline-flex items-center justify-center gap-2 bg-maroon-600 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-maroon-700 disabled:opacity-50'
export const btnGhost =
  'inline-flex items-center justify-center gap-2 border border-charcoal/20 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal/70 transition-colors hover:border-gold hover:text-maroon-600'

/**
 * A single form field driven by a field definition.
 * type: 'text' | 'url' | 'textarea' | 'select' | 'image'
 */
export function Field({ field, value, onChange }) {
  const { name, label, type = 'text', required, placeholder, options = [], hint } = field
  const id = `f-${name}`
  const val = value ?? ''
  const fileRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [showSecret, setShowSecret] = useState(false)

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadImage(file)
      onChange(name, url)
    } catch (err) {
      window.alert(`Upload failed: ${err?.message || 'Unknown error'}`)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  let control
  if (type === 'textarea') {
    control = (
      <textarea
        id={id}
        rows={4}
        value={val}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className={`${inputCls} resize-y`}
      />
    )
  } else if (type === 'select') {
    control = (
      <select
        id={id}
        value={val}
        onChange={(e) => onChange(name, e.target.value)}
        className={inputCls}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    )
  } else if (type === 'boolean') {
    control = (
      <label className="flex cursor-pointer items-center gap-2.5 py-2">
        <input
          id={id}
          type="checkbox"
          checked={Boolean(val)}
          onChange={(e) => onChange(name, e.target.checked)}
          className="h-4 w-4 accent-maroon-600"
        />
        <span className="text-sm text-charcoal/70">{val ? 'Yes' : 'No'}</span>
      </label>
    )
  } else if (type === 'image') {
    control = (
      <div className="flex items-start gap-2">
        <input
          id={id}
          type="text"
          value={val}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          className={inputCls}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex shrink-0 items-center gap-1.5 border border-charcoal/20 px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-charcoal/70 transition-colors hover:border-gold hover:text-maroon-600 disabled:opacity-50"
        >
          <UploadCloud className="h-4 w-4" strokeWidth={1.7} />
          {uploading ? 'Uploading…' : 'Upload'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
      </div>
    )
  } else if (type === 'password') {
    control = (
      <div className="relative">
        <input
          id={id}
          type={showSecret ? 'text' : 'password'}
          value={val}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          className={`${inputCls} pr-11`}
        />
        <button
          type="button"
          onClick={() => setShowSecret((visible) => !visible)}
          aria-label={showSecret ? 'Hide password' : 'Show password'}
          title={showSecret ? 'Hide password' : 'Show password'}
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-charcoal/45 transition-colors hover:text-maroon-600"
        >
          {showSecret ? (
            <EyeOff className="h-4 w-4" strokeWidth={1.7} />
          ) : (
            <Eye className="h-4 w-4" strokeWidth={1.7} />
          )}
        </button>
      </div>
    )
  } else {
    control = (
      <input
        id={id}
        type={type === 'url' ? 'text' : type}
        value={val}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className={inputCls}
      />
    )
  }

  return (
    <div className={type === 'textarea' ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="text-maroon-600"> *</span>}
      </label>
      {control}
      {type === 'image' && val && (
        <img
          src={val}
          alt=""
          className="mt-2 h-24 w-24 border border-[#E3D9C6] object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      )}
      {hint && <p className="mt-1.5 text-xs text-charcoal/50">{hint}</p>}
    </div>
  )
}

/**
 * Reusable add/edit modal that renders a set of fields.
 */
export function EditorModal({ title, fields, initial, onCancel, onSave, saving }) {
  const [values, setValues] = useState({})

  useEffect(() => {
    const v = {}
    fields.forEach((f) => {
      let fallback = ''
      if (f.type === 'select') fallback = f.options?.[0] ?? ''
      else if (f.type === 'boolean') fallback = Boolean(f.default)
      v[f.name] = initial?.[f.name] ?? fallback
    })
    setValues(v)
  }, [initial, fields])

  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(values)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-maroon-950/60 p-4 backdrop-blur-sm md:p-10">
      <div className="my-4 w-full max-w-2xl bg-ivory shadow-card">
        <div className="flex items-center justify-between border-b border-gold/25 px-6 py-4">
          <h3 className="font-serif text-xl text-charcoal">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center text-charcoal/60 hover:text-maroon-600"
          >
            <X className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <Field key={f.name} field={f} value={values[f.name]} onChange={set} />
            ))}
          </div>

          <div className="mt-7 flex items-center justify-end gap-3 border-t border-[#EAE2D2] pt-5">
            <button type="button" onClick={onCancel} className={btnGhost}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className={btnPrimary}>
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

/**
 * Editor for a simple array of strings (e.g. filter categories).
 */
export function StringListEditor({ title, description, items, onChange, busy }) {
  const [text, setText] = useState(items.join('\n'))

  useEffect(() => setText(items.join('\n')), [items])

  const save = () => {
    const next = text
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
    onChange(next)
  }

  return (
    <div className="rounded-xl border border-gold/30 bg-white p-6 shadow-soft">
      <h3 className="font-serif text-xl text-charcoal">{title}</h3>
      {description && <p className="mt-1.5 text-sm text-charcoal/60">{description}</p>}
      <textarea
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={`${inputCls} mt-4 resize-y font-mono text-sm`}
      />
      <div className="mt-4 flex justify-end">
        <button type="button" onClick={save} disabled={busy} className={btnPrimary}>
          {busy ? 'Saving…' : 'Save List'}
        </button>
      </div>
    </div>
  )
}
