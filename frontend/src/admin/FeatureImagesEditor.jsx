import { useEffect, useState } from 'react'
import { Field, btnPrimary, labelCls, inputCls } from './Field'

const GROUPS = [
  { key: 'hero', label: 'Hero image' },
  { key: 'heroMobile', label: 'Hero image — mobile' },
]

/**
 * Editor for the featureImages object (hero imagery + alt text).
 */
export default function FeatureImagesEditor({ value = {}, onChange, busy }) {
  const [draft, setDraft] = useState(value)

  useEffect(() => setDraft(value), [value])

  const set = (name, v) => setDraft((d) => ({ ...d, [name]: v }))

  return (
    <div className="rounded-xl border border-gold/30 bg-white p-6 shadow-soft">
      <h3 className="font-serif text-xl text-charcoal">Feature Images</h3>
      <p className="mt-1.5 text-sm text-charcoal/60">
        Hero imagery used on the homepage (desktop + mobile).
      </p>

      <div className="mt-6 space-y-8">
        {GROUPS.map((g) => (
          <div key={g.key} className="rounded-lg border border-[#E3D9C6] p-4">
            <p className={labelCls}>{g.label}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                field={{ name: g.key, label: 'Image URL', type: 'image' }}
                value={draft[g.key]}
                onChange={set}
              />
              <Field
                field={{ name: `${g.key}Alt`, label: 'Alt text', type: 'text' }}
                value={draft[`${g.key}Alt`]}
                onChange={set}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button type="button" onClick={() => onChange(draft)} disabled={busy} className={btnPrimary}>
          {busy ? 'Saving…' : 'Save Images'}
        </button>
      </div>
    </div>
  )
}
