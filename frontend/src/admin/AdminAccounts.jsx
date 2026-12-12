import { useCallback, useEffect, useState } from 'react'
import { Pencil, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { api, getAdminUser } from '../lib/api'
import { EditorModal } from './Field'

const CREATE_FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'e.g. Ravi Sharma' },
  {
    name: 'username',
    label: 'Admin ID',
    type: 'text',
    required: true,
    placeholder: 'e.g. shivam or shivam@example.com',
    hint: 'Case-insensitive. Used with the password to sign in.',
  },
  { name: 'email', label: 'Email (optional)', type: 'text', placeholder: 'name@example.com' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    required: true,
    placeholder: 'At least 8 characters',
  },
]

const EDIT_FIELDS = CREATE_FIELDS.map((field) =>
  field.name === 'password'
    ? {
        ...field,
        required: false,
        placeholder: 'Leave blank to keep the current password',
        hint: 'Leave blank to keep the current password.',
      }
    : field,
)

/**
 * Manage the database-backed admin accounts used by the login screen.
 */
export default function AdminAccounts() {
  const [admins, setAdmins] = useState(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null) // { admin, isNew } or null
  const [saving, setSaving] = useState(false)
  const current = getAdminUser()

  const load = useCallback(async () => {
    try {
      setAdmins(await api.listAdmins())
      setError('')
    } catch (e) {
      setError(e.message || 'Failed to load admin accounts')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const handleSave = async (values) => {
    setSaving(true)
    setError('')

    try {
      const payload = {
        name: values.name?.trim() || null,
        username: values.username?.trim(),
        email: values.email?.trim() || null,
      }

      if (values.password) {
        payload.password = values.password
      }

      if (editing.isNew) {
        await api.createAdmin(payload)
      } else {
        await api.updateAdmin(editing.admin.id, payload)
      }

      setEditing(null)
      await load()
    } catch (e) {
      setError(e.message || 'Could not save the admin account')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (admin) => {
    if (!window.confirm(`Delete admin "${admin.username}"?`)) {
      return
    }

    setError('')

    try {
      await api.deleteAdmin(admin.id)
      await load()
    } catch (e) {
      setError(e.message || 'Could not delete the admin account')
    }
  }

  const isCurrent = (admin) =>
    (current?.id && current.id === admin.id) || current?.username === admin.username

  return (
    <div className="rounded-xl border border-gold/30 bg-white p-6 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl text-charcoal">Admin Accounts</h3>
          <p className="mt-1.5 text-sm text-charcoal/60">
            Login IDs that can manage the website. The current password is shown for reference.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ admin: {}, isNew: true })}
          className="inline-flex shrink-0 items-center gap-2 bg-gold px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-maroon-900 transition-colors hover:bg-gold-light"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          Add Admin
        </button>
      </div>

      {error && (
        <div className="mt-4 border border-maroon-600/30 bg-maroon-50 px-4 py-3 text-sm text-maroon-700">
          {error}
        </div>
      )}

      {admins === null ? (
        <p className="mt-6 text-sm text-charcoal/50">Loading admin accounts…</p>
      ) : (
        <ul className="mt-5 divide-y divide-[#EAE2D2]">
          {admins.map((admin) => (
            <li key={admin.id} className="flex items-center gap-4 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-gold-dark">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.7} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-charcoal">
                  {admin.name || admin.username}
                  {isCurrent(admin) && (
                    <span className="ml-2 border border-gold/50 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-gold-dark">
                      You
                    </span>
                  )}
                </p>
                <p className="mt-0.5 truncate text-xs text-charcoal/50">
                  {admin.username}
                  {admin.email && admin.email !== admin.username ? ` · ${admin.email}` : ''}
                </p>
                <p className="mt-0.5 truncate text-xs text-charcoal/40">
                  Password: <span className="font-mono text-charcoal/60">{admin.password || '—'}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing({ admin, isNew: false })}
                aria-label={`Edit ${admin.username}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-charcoal/15 text-charcoal/60 transition-colors hover:border-gold hover:text-maroon-600"
              >
                <Pencil className="h-4 w-4" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(admin)}
                disabled={isCurrent(admin)}
                aria-label={`Delete ${admin.username}`}
                title={isCurrent(admin) ? 'You cannot delete your own account' : 'Delete admin'}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-red-400/40 text-red-400 transition-colors hover:border-red-500 hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-red-400/40 disabled:hover:bg-transparent disabled:hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <EditorModal
          title={editing.isNew ? 'Add Admin' : 'Edit Admin'}
          fields={editing.isNew ? CREATE_FIELDS : EDIT_FIELDS}
          initial={editing.isNew ? editing.admin : { ...editing.admin, password: '' }}
          onCancel={() => setEditing(null)}
          onSave={handleSave}
          saving={saving}
        />
      )}
    </div>
  )
}
