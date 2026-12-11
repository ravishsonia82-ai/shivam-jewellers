import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { site as fallbackSite, NAV_ITEMS as fallbackNavItems } from '../data/siteConfig'
import { products as fallbackProducts } from '../data/products'
import {
  collections as fallbackCollections,
  FILTER_CATEGORIES as fallbackFilterCategories,
} from '../data/collections'
import { featureImages as fallbackFeatureImages } from '../data/gallery'

/**
 * Static data files act as the offline/default fallback so the public site
 * keeps working even when the backend is not reachable (e.g. plain static
 * hosting). When the admin API is available, its content overrides the fallback.
 */
const fallback = {
  site: fallbackSite,
  navItems: fallbackNavItems,
  products: fallbackProducts,
  collections: fallbackCollections,
  filterCategories: fallbackFilterCategories,
  featureImages: fallbackFeatureImages,
}

const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const [content, setContent] = useState(fallback)
  const [live, setLive] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const data = await api.getContent()
      if (data && Object.keys(data).length > 0) {
        setContent({
          ...fallback,
          ...data,
          site: { ...fallback.site, ...(data.site || {}) },
        })
        setLive(true)
      }
    } catch {
      setLive(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const site = content.site

  const waLink = useCallback(
    (message) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`,
    [site.whatsappNumber]
  )

  const waMessages = useMemo(
    () => ({
      general: `Hello ${site.businessName}! I would like to know more about your jewellery collections.`,
      showroom: `Hello ${site.businessName}! I would like to plan a visit to your showroom in Jind.`,
      collection: (name) =>
        `Hello ${site.businessName}! I am interested in your ${name}. Please share more details.`,
      form: (name, phone, interest, message) =>
        `Hello ${site.businessName}!\n\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\n\n${message}`,
    }),
    [site.businessName]
  )

  const value = useMemo(
    () => ({
      site: content.site,
      navItems: content.navItems,
      products: content.products,
      collections: content.collections,
      filterCategories: content.filterCategories,
      featureImages: content.featureImages,
      waLink,
      waMessages,
      live,
      refresh,
    }),
    [content, waLink, waMessages, live, refresh]
  )

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext)
  if (!ctx) throw new Error('useSiteData must be used within a SiteDataProvider')
  return ctx
}
