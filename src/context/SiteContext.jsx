/**
 * SiteContext.jsx
 * ──────────────────────────────────────────────────────────────
 * Provides all editable site content to every component.
 * The Settings page maintains its own draft; calling commitSettings()
 * pushes the full draft to localStorage and updates the live website.
 * ──────────────────────────────────────────────────────────────
 */
import { createContext, useContext, useState, useCallback } from 'react'
import { SITE_DEFAULTS } from '../data/siteDefaults'

export const STORAGE_KEY = 'hareksperten_site_settings'

/** Deep-merge b into a (non-mutating) */
export function deepMerge(a, b) {
  const out = { ...a }
  for (const key of Object.keys(b)) {
    if (b[key] && typeof b[key] === 'object' && !Array.isArray(b[key])) {
      out[key] = deepMerge(a[key] ?? {}, b[key])
    } else {
      out[key] = b[key]
    }
  }
  return out
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SITE_DEFAULTS
    return deepMerge(SITE_DEFAULTS, JSON.parse(raw))
  } catch {
    return SITE_DEFAULTS
  }
}

const SiteContext = createContext(null)

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings)

  /**
   * Commit a full settings object (called by Settings page on Submit).
   * Persists to localStorage and updates live website immediately.
   */
  const commitSettings = useCallback((newSettings) => {
    const merged = deepMerge(SITE_DEFAULTS, newSettings)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings))
    } catch { /* storage full */ }
    setSettings(merged)
  }, [])

  /** Reset everything back to defaults */
  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setSettings(SITE_DEFAULTS)
  }, [])

  /** Export current live settings as a JSON string */
  const exportSettings = useCallback(() => {
    return JSON.stringify(settings, null, 2)
  }, [settings])

  /** Import settings from JSON string — commits immediately */
  const importSettings = useCallback((jsonStr) => {
    try {
      const parsed = JSON.parse(jsonStr)
      commitSettings(parsed)
      return { ok: true }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  }, [commitSettings])

  return (
    <SiteContext.Provider value={{ settings, commitSettings, resetAll, exportSettings, importSettings }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>')
  return ctx
}
