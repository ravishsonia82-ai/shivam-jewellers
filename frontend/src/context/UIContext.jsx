import { createContext, useContext, useState } from 'react'

const UIContext = createContext(null)

/**
 * Shared UI state: search overlay + product detail modal.
 * Kept in one place so they work across all routed pages.
 */
export function UIProvider({ children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)

  return (
    <UIContext.Provider value={{ searchOpen, setSearchOpen, activeProduct, setActiveProduct }}>
      {children}
    </UIContext.Provider>
  )
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used within a UIProvider')
  return ctx
}
