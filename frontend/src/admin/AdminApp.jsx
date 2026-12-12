import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Gem, LogOut, ExternalLink, Loader2, Menu, X } from 'lucide-react'
import { api, clearToken, clearAdminUser, isAuthenticated } from '../lib/api'
import { useSiteData } from '../context/SiteDataContext'
import { logoSrc } from '../lib/cloudinary'
import Login from './Login'
import CollectionEditor from './CollectionEditor'
import FeatureImagesEditor from './FeatureImagesEditor'
import SiteSettingsEditor from './SiteSettingsEditor'
import AdminAccounts from './AdminAccounts'
import {
  SIDEBAR,
  PRODUCT_FIELDS,
  COLLECTION_FIELDS,
  NAV_ITEM_FIELDS,
} from './sections'

const SECTION_META = {
  products: { title: 'Products', description: 'Featured jewellery shown in the "Timeless Pieces" grid.' },
  collections: { title: 'Collections', description: 'The "Shop by Category" category cards.' },
  gallery: { title: 'Gallery & Images', description: 'Hero imagery used on the homepage.' },
  settings: { title: 'Site Settings', description: 'Business details, navigation and filter categories.' },
  admins: { title: 'Admin Accounts', description: 'Login IDs and passwords that can manage this website.' },
}

export default function AdminApp() {
  const { refresh, site } = useSiteData()
  const navigate = useNavigate()
  const [authed, setAuthed] = useState(() => isAuthenticated())
  const [content, setContent] = useState(null)
  const [active, setActive] = useState('products')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const load = useCallback(async () => {
    try {
      const data = await api.getContent()
      setContent(data)
      setError('')
    } catch (e) {
      setError(e.message || 'Failed to load content')
    }
  }, [])

  useEffect(() => {
    if (authed) load()
  }, [authed, load])

  useEffect(() => {
    const handleSessionExpired = () => {
      setAuthed(false)
      setContent(null)
      setActive('products')
    }

    window.addEventListener('shivam:admin-session-expired', handleSessionExpired)

    return () => window.removeEventListener('shivam:admin-session-expired', handleSessionExpired)
  }, [])

  useEffect(() => {
    if (!authed) return

    // A stored token may have expired or been invalidated by a deploy. The
    // request helper clears the session and triggers the login screen on 401.
    api.me().catch(() => {})
  }, [authed])

  // Lock the page while the mobile menu drawer is open and close it with Esc.
  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const notify = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  const run = async (fn, successMsg) => {
    setBusy(true)
    setError('')
    try {
      await fn()
      await load()
      refresh()
      notify(successMsg)
    } catch (e) {
      setError(e.message || 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  const handleLogin = async (email, password) => {
    await api.login(email, password)
    setAuthed(true)
  }

  const handleLogout = () => {
    clearToken()
    clearAdminUser()
    setAuthed(false)
    setContent(null)
    setActive('products')
  }

  if (!authed) {
    return (
      <Login
        onLogin={handleLogin}
        logoUrl={site.logoUrl}
        businessName={site.businessName}
      />
    )
  }

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-charcoal/60">
        {error ? (
          <div className="text-center">
            <p className="text-sm text-maroon-600">{error}</p>
            <button type="button" onClick={load} className="mt-3 text-xs uppercase tracking-widest2 text-gold-dark underline">
              Retry
            </button>
          </div>
        ) : (
          <span className="flex items-center gap-2 text-sm uppercase tracking-widest2">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </span>
        )}
      </div>
    )
  }

  const addItem = (section) => (data) => run(() => api.addItem(section, data), 'Item added')
  const updateItem = (section) => (id, data) =>
    run(() => api.updateItem(section, id, data), 'Changes saved')
  const deleteItem = (section) => (id) => run(() => api.deleteItem(section, id), 'Item deleted')
  const updateSection = (section) => (data) =>
    run(() => api.updateSection(section, data), 'Changes saved')

  return (
    <div className="flex min-h-screen bg-beige/50 text-charcoal">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-gold/25 bg-maroon-900 text-ivory/80 md:flex">
        <div className="flex items-center gap-3 border-b border-gold/20 px-5 py-5">
          {site.logoUrl ? (
            <img
              src={logoSrc(site.logoUrl)}
              alt={site.businessName}
              className="h-10 w-10 shrink-0 object-contain"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center border border-gold/60 text-gold">
              <Gem className="h-4 w-4" strokeWidth={1.5} />
            </span>
          )}
          <span className="flex flex-col leading-none">
            <span className="font-serif text-base text-ivory">Shivam</span>
            <span className="mt-1 text-[0.55rem] uppercase tracking-widest2 text-gold">Admin</span>
          </span>
        </div>

        <nav className="flex-1 px-3 py-5">
          {SIDEBAR.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(s.key)}
              className={`mb-1 flex w-full items-center px-3 py-2.5 text-left text-[12px] font-medium uppercase tracking-[0.14em] transition-colors ${
                active === s.key
                  ? 'bg-gold text-maroon-900'
                  : 'text-ivory/70 hover:bg-maroon-800 hover:text-ivory'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="border-t border-gold/20 px-3 py-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory/70 transition-colors hover:text-gold"
          >
            <ExternalLink className="h-4 w-4" strokeWidth={1.7} />
            View Site
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] font-medium uppercase tracking-[0.14em] text-ivory/70 transition-colors hover:text-gold"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.7} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="flex items-center justify-between border-b border-gold/25 bg-ivory px-4 py-3 md:hidden">
          <span className="flex items-center gap-2.5">
            {site.logoUrl ? (
              <img
                src={logoSrc(site.logoUrl)}
                alt={site.businessName}
                className="h-8 w-8 object-contain"
              />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center border border-gold/60 text-gold-dark">
                <Gem className="h-4 w-4" strokeWidth={1.5} />
              </span>
            )}
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg text-maroon-600">Admin</span>
              <span className="mt-1 text-[0.55rem] uppercase tracking-widest2 text-charcoal/50">
                {SECTION_META[active].title}
              </span>
            </span>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open admin menu"
            aria-expanded={menuOpen}
            aria-controls="admin-mobile-menu"
            className="flex h-10 w-10 items-center justify-center border border-gold/40 text-maroon-600 transition-colors hover:bg-gold/10"
          >
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </header>

        <main className="flex-1 p-4 md:p-8">
          <div className="mb-6">
            <h2 className="font-serif text-2xl text-charcoal md:text-3xl">{SECTION_META[active].title}</h2>
            <p className="mt-1.5 text-sm text-charcoal/60">{SECTION_META[active].description}</p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest2 text-gold-dark transition-colors hover:text-maroon-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
              Back to site
            </button>
          </div>

          {error && (
            <div className="mb-5 border border-maroon-600/30 bg-maroon-50 px-4 py-3 text-sm text-maroon-700">
              {error}
            </div>
          )}

          <div className="space-y-6">
            {active === 'products' && (
              <CollectionEditor
                title="Products"
                description="Add, edit or remove featured jewellery pieces."
                items={content.products || []}
                fields={PRODUCT_FIELDS}
                onAdd={addItem('products')}
                onUpdate={updateItem('products')}
                onDelete={deleteItem('products')}
                busy={busy}
              />
            )}

            {active === 'collections' && (
              <CollectionEditor
                title="Collections"
                description="Collection category cards and their layout."
                items={content.collections || []}
                fields={COLLECTION_FIELDS}
                onAdd={addItem('collections')}
                onUpdate={updateItem('collections')}
                onDelete={deleteItem('collections')}
                busy={busy}
              />
            )}

            {active === 'gallery' && (
              <FeatureImagesEditor
                value={content.featureImages || {}}
                onChange={updateSection('featureImages')}
                busy={busy}
              />
            )}

            {active === 'settings' && (
              <>
                <SiteSettingsEditor
                  value={content.site || {}}
                  onChange={updateSection('site')}
                  busy={busy}
                />
                <CollectionEditor
                  title="Navigation"
                  description="Primary menu links (section anchors and category filters)."
                  items={content.navItems || []}
                  fields={NAV_ITEM_FIELDS}
                  onAdd={addItem('navItems')}
                  onUpdate={updateItem('navItems')}
                  onDelete={deleteItem('navItems')}
                  busy={busy}
                />
              </>
            )}

            {active === 'admins' && <AdminAccounts />}
          </div>
        </main>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close admin menu"
            className="absolute inset-0 bg-maroon-900/55 backdrop-blur-[1px]"
          />
          <div
            id="admin-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Admin sections"
            className="absolute right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col border-l border-gold/25 bg-maroon-900 text-ivory/80 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
              <span className="flex flex-col leading-none">
                <span className="font-serif text-base text-ivory">Shivam</span>
                <span className="mt-1 text-[0.55rem] uppercase tracking-widest2 text-gold">Admin Menu</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close admin menu"
                className="flex h-9 w-9 items-center justify-center text-ivory/70 transition-colors hover:text-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {SIDEBAR.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => {
                    setActive(s.key)
                    setMenuOpen(false)
                  }}
                  aria-current={active === s.key ? 'page' : undefined}
                  className={`mb-1 flex w-full items-center px-3 py-3 text-left text-[12px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    active === s.key
                      ? 'bg-gold text-maroon-900'
                      : 'text-ivory/70 hover:bg-maroon-800 hover:text-ivory'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </nav>

            <div className="border-t border-gold/20 px-3 py-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  navigate('/')
                }}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] font-medium uppercase tracking-[0.14em] text-ivory/70 transition-colors hover:text-gold"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.7} />
                View Site
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  handleLogout()
                }}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] font-medium uppercase tracking-[0.14em] text-ivory/70 transition-colors hover:text-gold"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.7} />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-maroon-600 px-5 py-3 text-sm font-medium uppercase tracking-[0.14em] text-ivory shadow-card">
          {toast}
        </div>
      )}
    </div>
  )
}
