/**
 * analytics.js — Website → KPI Dashboard Bridge
 * ───────────────────────────────────────────────────────────────────────────
 * Tracks key website events and stores them in localStorage under the key
 * "hareksperten_analytics". The KPI dashboard reads this store to populate
 * the "Website Leads" row in the overview KPI grid.
 *
 * Events tracked:
 *   page_view        — every page load
 *   form_open        — user interacts with the contact form
 *   form_submit      — user submits the contact form
 *   form_success     — Monday.com confirmed the lead was created
 *   cta_click        — any "Book Konsultation" button clicked
 *
 * Dashboard reads the aggregated totals via readWebsiteKPIs().
 * ───────────────────────────────────────────────────────────────────────────
 */

const STORE_KEY = 'hareksperten_analytics'
const SESSION_KEY = 'hareksperten_session'

// ── Internal helpers ───────────────────────────────────────────────────────

function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') }
  catch { return {} }
}

function saveStore(data) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)) }
  catch { /* storage full */ }
}

function today() {
  return new Date().toISOString().slice(0, 10) // "YYYY-MM-DD"
}

function ensureDay(store, date) {
  if (!store[date]) {
    store[date] = { page_views: 0, form_opens: 0, form_submits: 0, form_success: 0, cta_clicks: 0 }
  }
}

// ── Session tracking (one session per browser tab, 30 min timeout) ─────────

function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (raw) {
      const s = JSON.parse(raw)
      if (Date.now() - s.ts < 30 * 60 * 1000) return s
    }
  } catch { /* */ }
  const s = { id: Math.random().toString(36).slice(2), ts: Date.now(), pages: [] }
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(s))
  return s
}

function touchSession(page) {
  try {
    const s = getSession()
    s.ts = Date.now()
    if (!s.pages.includes(page)) s.pages.push(page)
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(s))
  } catch { /* */ }
}

// ── Public API ─────────────────────────────────────────────────────────────

/** Call on every page mount */
export function trackPageView(pageName) {
  const store = loadStore()
  const d = today()
  ensureDay(store, d)
  store[d].page_views += 1
  saveStore(store)
  touchSession(pageName)
}

/** Call when user first focuses/interacts with the contact form */
export function trackFormOpen() {
  const store = loadStore()
  const d = today()
  ensureDay(store, d)
  store[d].form_opens += 1
  saveStore(store)
}

/** Call on form submit attempt */
export function trackFormSubmit() {
  const store = loadStore()
  const d = today()
  ensureDay(store, d)
  store[d].form_submits += 1
  saveStore(store)
}

/** Call when Monday.com confirms lead created */
export function trackFormSuccess() {
  const store = loadStore()
  const d = today()
  ensureDay(store, d)
  store[d].form_success += 1
  saveStore(store)
}

/** Call on any CTA button click */
export function trackCtaClick(label = '') {
  const store = loadStore()
  const d = today()
  ensureDay(store, d)
  store[d].cta_clicks += 1
  // also log with label for debugging
  if (!store._cta_log) store._cta_log = []
  store._cta_log.push({ label, ts: new Date().toISOString() })
  if (store._cta_log.length > 200) store._cta_log = store._cta_log.slice(-200)
  saveStore(store)
}

/**
 * Returns aggregated KPIs formatted for the dashboard.
 * Called by the KPI dashboard to populate the website row.
 *
 * @param {'today'|'7d'|'30d'|'all'} range
 * @returns {{ pageViews, formOpens, formSubmits, leads, ctaClicks, conversionRate }}
 */
export function readWebsiteKPIs(range = '7d') {
  const store = loadStore()
  const dates = Object.keys(store).filter(k => k.match(/^\d{4}-\d{2}-\d{2}$/)).sort()

  let cutoff = null
  if (range === 'today')  cutoff = today()
  if (range === '7d')     cutoff = new Date(Date.now() - 7  * 86400000).toISOString().slice(0, 10)
  if (range === '30d')    cutoff = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10)

  const relevant = cutoff ? dates.filter(d => d >= cutoff) : dates

  const totals = relevant.reduce((acc, d) => {
    const row = store[d]
    acc.pageViews    += row.page_views   || 0
    acc.formOpens    += row.form_opens   || 0
    acc.formSubmits  += row.form_submits || 0
    acc.leads        += row.form_success || 0
    acc.ctaClicks    += row.cta_clicks   || 0
    return acc
  }, { pageViews: 0, formOpens: 0, formSubmits: 0, leads: 0, ctaClicks: 0 })

  totals.conversionRate = totals.pageViews > 0
    ? +((totals.leads / totals.pageViews) * 100).toFixed(2)
    : 0

  return totals
}

/**
 * Returns daily time-series for charting.
 * @param {number} days
 * @returns {Array<{ date, pageViews, leads }>}
 */
export function readWebsiteTimeSeries(days = 30) {
  const store = loadStore()
  const result = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10)
    const row = store[d] || {}
    result.push({ date: d, pageViews: row.page_views || 0, leads: row.form_success || 0 })
  }
  return result
}

/**
 * Clears all analytics data (useful in settings / reset).
 */
export function clearAnalytics() {
  localStorage.removeItem(STORE_KEY)
  sessionStorage.removeItem(SESSION_KEY)
}
