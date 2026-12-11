import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { EditorModal } from './Field'

/**
 * Generic CRUD editor for an array of objects.
 * Shows a list of items (with an optional thumbnail) and add/edit/delete actions.
 */
export default function CollectionEditor({
  title,
  description,
  items,
  fields,
  onAdd,
  onUpdate,
  onDelete,
  busy,
  emptyLabel = 'No items yet.',
}) {
  const [editing, setEditing] = useState(null) // { item, isNew } or null

  const openNew = () => setEditing({ item: {}, isNew: true })
  const openEdit = (item) => setEditing({ item, isNew: false })

  const handleSave = async (values) => {
    if (editing.isNew) await onAdd(values)
    else await onUpdate(editing.item.id, values)
    setEditing(null)
  }

  const imageField = fields.find((f) => f.type === 'image')
  const previewField = imageField?.name
  const titleField = fields.find((f) => f.name === 'name' || f.name === 'label' || f.name === 'caption' || f.name === 'quote')

  const itemTitle = (item) => {
    if (!titleField) return item.id
    const v = item[titleField.name]
    if (typeof v === 'string') return v.length > 60 ? `${v.slice(0, 60)}…` : v
    return String(v ?? item.id)
  }

  return (
    <div className="rounded-xl border border-gold/30 bg-white p-6 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl text-charcoal">{title}</h3>
          {description && <p className="mt-1.5 text-sm text-charcoal/60">{description}</p>}
          <p className="mt-1 text-xs text-charcoal/40">{items.length} item{items.length === 1 ? '' : 's'}</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex shrink-0 items-center gap-2 bg-gold px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-maroon-900 transition-colors hover:bg-gold-light">
          <Plus className="h-4 w-4" strokeWidth={2} />
          Add
        </button>
      </div>

      {items.length === 0 ? (
        <p className="mt-6 border border-dashed border-[#D9CFBC] py-10 text-center text-sm text-charcoal/45">
          {emptyLabel}
        </p>
      ) : (
        <ul className="mt-5 divide-y divide-[#EAE2D2]">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 py-3">
              {previewField && item[previewField] && (
                <img
                  src={item[previewField]}
                  alt=""
                  className="h-14 w-14 shrink-0 border border-[#E3D9C6] object-cover"
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden'
                  }}
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-charcoal">{itemTitle(item)}</p>
                {titleField && item[titleField.name] !== itemTitle(item) && (
                  <p className="mt-0.5 truncate text-xs text-charcoal/50">{item.id}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => openEdit(item)}
                aria-label={`Edit ${itemTitle(item)}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-charcoal/15 text-charcoal/60 transition-colors hover:border-gold hover:text-maroon-600"
              >
                <Pencil className="h-4 w-4" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Delete "${itemTitle(item)}"?`)) onDelete(item.id)
                }}
                aria-label={`Delete ${itemTitle(item)}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-maroon-600/20 text-maroon-600/60 transition-colors hover:border-maroon-600 hover:bg-maroon-600 hover:text-ivory"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <EditorModal
          title={editing.isNew ? `Add — ${title}` : `Edit — ${title}`}
          fields={fields}
          initial={editing.item}
          onCancel={() => setEditing(null)}
          onSave={handleSave}
          saving={busy}
        />
      )}
    </div>
  )
}
