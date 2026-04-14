import { useState, useRef, useEffect, useCallback } from 'react'
import { useSite } from '../../context/SiteContext'
import { deepMerge } from '../../context/SiteContext'
import { SITE_DEFAULTS } from '../../data/siteDefaults'
import './AdminPages.css'
import './SettingsPage.css'

// ── Field components ─────────────────────────────────────────────────────────

function Field({ label, hint, children }) {
  return (
    <div className="sf__field">
      <label className="sf__label">{label}</label>
      {hint && <p className="sf__hint">{hint}</p>}
      {children}
    </div>
  )
}

function TextInput({ value, onChange, placeholder, mono }) {
  return (
    <input
      type="text"
      className={`sf__input${mono ? ' sf__input--mono' : ''}`}
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}

function TextArea({ value, onChange, rows = 3, placeholder }) {
  return (
    <textarea
      className="sf__input sf__textarea"
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
    />
  )
}

// ── Section accordion ────────────────────────────────────────────────────────

function Section({ id, title, icon, children, dirty }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="sf__section" id={id}>
      <button className="sf__section-head" onClick={() => setOpen(v => !v)} type="button">
        <span className="sf__section-icon">{icon}</span>
        <span className="sf__section-title">{title}</span>
        {dirty && <span className="sf__dirty-dot" title="Unsaved changes" />}
        <span className={`sf__section-chevron${open ? ' open' : ''}`}>›</span>
      </button>
      {open && <div className="sf__section-body">{children}</div>}
    </div>
  )
}

// ── Sidebar nav ───────────────────────────────────────────────────────────────

const SECTIONS = [
  { id: 'brand',        icon: '🏢', label: 'Brand & Contact' },
  { id: 'navbar',       icon: '🔗', label: 'Navbar' },
  { id: 'hero',         icon: '🌟', label: 'Hero' },
  { id: 'painpoints',   icon: '💡', label: 'Pain Points' },
  { id: 'method',       icon: '🔬', label: 'Method' },
  { id: 'ctabanner',    icon: '📣', label: 'CTA Banner' },
  { id: 'beforeafter',  icon: '🖼️',  label: 'Before / After' },
  { id: 'process',      icon: '📋', label: 'Process' },
  { id: 'expertise',    icon: '🏆', label: 'Expertise' },
  { id: 'contact',      icon: '📧', label: 'Contact Form' },
  { id: 'footer',       icon: '🔻', label: 'Footer' },
  { id: 'integrations', icon: '🔌', label: 'Integrations' },
  { id: 'danger',       icon: '⚠️',  label: 'Reset / Export' },
]

// ── Toast notification ───────────────────────────────────────────────────────

function Toast({ message, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className={`sf__toast sf__toast--${type}`}>
      <span>{type === 'success' ? '✓' : '✕'}</span>
      {message}
    </div>
  )
}

// ── Deep equality check (lightweight) ────────────────────────────────────────

function isEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b)
}

// ── Main component ────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { settings, commitSettings, resetAll, exportSettings, importSettings } = useSite()

  // Draft = local copy, only pushed to live on Submit
  const [draft, setDraft]     = useState(() => deepMerge(SITE_DEFAULTS, settings))
  const [toast, setToast]     = useState(null)   // { message, type }
  const [saving, setSaving]   = useState(false)
  const [importError, setImportError] = useState('')
  const importRef = useRef()

  // Sync draft if settings change externally (e.g. import/reset)
  useEffect(() => {
    setDraft(deepMerge(SITE_DEFAULTS, settings))
  }, [settings])

  // Which sections have unsaved changes?
  const dirtyMap = useCallback(() => {
    const map = {}
    for (const key of Object.keys(settings)) {
      map[key] = !isEqual(settings[key], draft[key])
    }
    return map
  }, [settings, draft])

  const isDirty = !isEqual(settings, draft)

  // Setter helper — updates draft only
  const set = (section, key, value) => {
    setDraft(prev => ({
      ...prev,
      [section]: { ...prev[section], [key]: value },
    }))
  }

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      commitSettings(draft)
      setToast({ message: 'Changes saved — website updated!', type: 'success' })
    } catch {
      setToast({ message: 'Save failed. Please try again.', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  // ── Discard ─────────────────────────────────────────────────────────────────
  const handleDiscard = () => {
    if (!isDirty) return
    if (window.confirm('Discard all unsaved changes?')) {
      setDraft(deepMerge(SITE_DEFAULTS, settings))
    }
  }

  // ── Export / Import ──────────────────────────────────────────────────────────
  const handleExport = () => {
    const blob = new Blob([exportSettings()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'hareksperten-settings.json'
    a.click()
  }

  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const result = importSettings(ev.target.result)
      if (!result.ok) setImportError('Invalid JSON: ' + result.error)
      else { setImportError(''); setToast({ message: 'Settings imported and applied.', type: 'success' }) }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const D = draft        // shorthand
  const dirty = dirtyMap()

  return (
    <div className="admin-page settings-page">

      {/* Toast */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />
      )}

      {/* ── Sticky top bar ── */}
      <div className="admin-page__header settings-page__topbar">
        <div>
          <h1>Website Settings</h1>
          <p>Edit any field below, then click <strong>Save Changes</strong> to apply to the live website.</p>
        </div>
        <div className="settings-page__topbar-actions">
          {isDirty && (
            <span className="settings-page__unsaved-badge">
              ● Unsaved changes
            </span>
          )}
          <button
            type="button"
            className="btn btn--outline"
            onClick={handleDiscard}
            disabled={!isDirty}
          >
            Discard
          </button>
          <button
            type="submit"
            form="settings-form"
            className="btn btn--olive"
            disabled={saving || !isDirty}
          >
            {saving
              ? <><span className="sf__spin" aria-hidden />Saving…</>
              : '✓ Save Changes'}
          </button>
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn--outline">
            Preview ↗
          </a>
        </div>
      </div>

      <div className="settings-page__layout">

        {/* Sidebar */}
        <aside className="settings-page__sidebar">
          <nav>
            {SECTIONS.map(s => (
              <a key={s.id} href={`#${s.id}`} className={`settings-page__nav-link${dirty[s.id.replace('ctabanner','ctaBanner').replace('beforeafter','beforeAfter').replace('painpoints','painPoints')] ? ' dirty' : ''}`}>
                <span>{s.icon}</span>
                {s.label}
                {dirty[s.id] && <span className="sf__nav-dot" />}
              </a>
            ))}
          </nav>
          <div className="settings-page__sidebar-submit">
            <button
              type="submit"
              form="settings-form"
              className="btn btn--olive"
              style={{ width: '100%' }}
              disabled={saving || !isDirty}
            >
              {saving ? 'Saving…' : '✓ Save Changes'}
            </button>
          </div>
        </aside>

        {/* ── The form ── */}
        <form
          id="settings-form"
          className="settings-page__content"
          onSubmit={handleSubmit}
        >

          {/* ── Brand ── */}
          <Section id="brand" icon="🏢" title="Brand & Contact" dirty={dirty.brand}>
            <Field label="Brand name">
              <TextInput value={D.brand.name} onChange={v => set('brand','name',v)} />
            </Field>
            <Field label="Tagline" hint="Shown in footer and meta description.">
              <TextArea value={D.brand.tagline} rows={2} onChange={v => set('brand','tagline',v)} />
            </Field>
            <div className="sf__row">
              <Field label="Email">
                <TextInput value={D.brand.email} onChange={v => set('brand','email',v)} placeholder="info@…" />
              </Field>
              <Field label="Phone">
                <TextInput value={D.brand.phone} onChange={v => set('brand','phone',v)} placeholder="+45…" />
              </Field>
            </div>
            <div className="sf__row">
              <Field label="Address">
                <TextInput value={D.brand.address} onChange={v => set('brand','address',v)} />
              </Field>
              <Field label="Office hours">
                <TextInput value={D.brand.hours} onChange={v => set('brand','hours',v)} />
              </Field>
            </div>
          </Section>

          {/* ── Navbar ── */}
          <Section id="navbar" icon="🔗" title="Navbar" dirty={dirty.navbar}>
            <div className="sf__row">
              <Field label="CTA button label">
                <TextInput value={D.navbar.ctaLabel} onChange={v => set('navbar','ctaLabel',v)} />
              </Field>
              <Field label="CTA button link" hint="#kontakt or /kontakt">
                <TextInput value={D.navbar.ctaHref} onChange={v => set('navbar','ctaHref',v)} mono />
              </Field>
            </div>
          </Section>

          {/* ── Hero ── */}
          <Section id="hero" icon="🌟" title="Hero" dirty={dirty.hero}>
            <Field label="Main heading">
              <TextInput value={D.hero.heading} onChange={v => set('hero','heading',v)} />
            </Field>
            <Field label="Accent line (olive text)">
              <TextInput value={D.hero.headingAccent} onChange={v => set('hero','headingAccent',v)} />
            </Field>
            <Field label="Subtext">
              <TextArea value={D.hero.subtext} rows={3} onChange={v => set('hero','subtext',v)} />
            </Field>
            <div className="sf__row">
              <Field label="Primary button label">
                <TextInput value={D.hero.primaryLabel} onChange={v => set('hero','primaryLabel',v)} />
              </Field>
              <Field label="Primary button link">
                <TextInput value={D.hero.primaryHref} onChange={v => set('hero','primaryHref',v)} mono />
              </Field>
            </div>
            <div className="sf__row">
              <Field label="Secondary button label">
                <TextInput value={D.hero.secondaryLabel} onChange={v => set('hero','secondaryLabel',v)} />
              </Field>
              <Field label="Secondary button link">
                <TextInput value={D.hero.secondaryHref} onChange={v => set('hero','secondaryHref',v)} mono />
              </Field>
            </div>
            <p className="sf__group-label">Trust badges</p>
            {[1,2,3].map(n => (
              <div className="sf__row" key={n}>
                <Field label={`Badge ${n} title`}>
                  <TextInput value={D.hero[`badge${n}Title`]} onChange={v => set('hero',`badge${n}Title`,v)} />
                </Field>
                <Field label={`Badge ${n} subtitle`}>
                  <TextInput value={D.hero[`badge${n}Sub`]} onChange={v => set('hero',`badge${n}Sub`,v)} />
                </Field>
              </div>
            ))}
          </Section>

          {/* ── Pain Points ── */}
          <Section id="painpoints" icon="💡" title="Pain Points" dirty={dirty.painPoints}>
            <Field label="Section heading">
              <TextInput value={D.painPoints.heading} onChange={v => set('painPoints','heading',v)} />
            </Field>
            {[1,2,3].map(n => (
              <div key={n}>
                <p className="sf__group-label">Card {n}</p>
                <Field label="Title">
                  <TextInput value={D.painPoints[`card${n}Title`]} onChange={v => set('painPoints',`card${n}Title`,v)} />
                </Field>
                <Field label="Body text">
                  <TextArea value={D.painPoints[`card${n}Body`]} rows={2} onChange={v => set('painPoints',`card${n}Body`,v)} />
                </Field>
              </div>
            ))}
          </Section>

          {/* ── Method ── */}
          <Section id="method" icon="🔬" title="Method" dirty={dirty.method}>
            <div className="sf__row">
              <Field label="Overline"><TextInput value={D.method.overline} onChange={v => set('method','overline',v)} /></Field>
              <Field label="Heading"><TextInput value={D.method.heading} onChange={v => set('method','heading',v)} /></Field>
            </div>
            <Field label="Body paragraph 1"><TextArea value={D.method.body1} rows={3} onChange={v => set('method','body1',v)} /></Field>
            <Field label="Body paragraph 2"><TextArea value={D.method.body2} rows={2} onChange={v => set('method','body2',v)} /></Field>
            {[1,2].map(n => (
              <div key={n}>
                <p className="sf__group-label">Feature {n}</p>
                <Field label="Title"><TextInput value={D.method[`feature${n}Title`]} onChange={v => set('method',`feature${n}Title`,v)} /></Field>
                <Field label="Body"><TextArea value={D.method[`feature${n}Body`]} rows={2} onChange={v => set('method',`feature${n}Body`,v)} /></Field>
              </div>
            ))}
          </Section>

          {/* ── CTA Banner ── */}
          <Section id="ctabanner" icon="📣" title="CTA Banner" dirty={dirty.ctaBanner}>
            <Field label="Heading"><TextInput value={D.ctaBanner.heading} onChange={v => set('ctaBanner','heading',v)} /></Field>
            <Field label="Subtext"><TextArea value={D.ctaBanner.subtext} rows={2} onChange={v => set('ctaBanner','subtext',v)} /></Field>
            <div className="sf__row">
              <Field label="Button label"><TextInput value={D.ctaBanner.btnLabel} onChange={v => set('ctaBanner','btnLabel',v)} /></Field>
              <Field label="Button link"><TextInput value={D.ctaBanner.btnHref} onChange={v => set('ctaBanner','btnHref',v)} mono /></Field>
            </div>
          </Section>

          {/* ── Before/After ── */}
          <Section id="beforeafter" icon="🖼️" title="Before / After" dirty={dirty.beforeAfter}>
            <Field label="Section heading"><TextInput value={D.beforeAfter.heading} onChange={v => set('beforeAfter','heading',v)} /></Field>
            <Field label="Quote below gallery"><TextArea value={D.beforeAfter.quote} rows={2} onChange={v => set('beforeAfter','quote',v)} /></Field>
          </Section>

          {/* ── Process ── */}
          <Section id="process" icon="📋" title="Process" dirty={dirty.process}>
            <div className="sf__row">
              <Field label="Overline"><TextInput value={D.process.overline} onChange={v => set('process','overline',v)} /></Field>
              <Field label="Heading"><TextInput value={D.process.heading} onChange={v => set('process','heading',v)} /></Field>
            </div>
            {[1,2,3,4].map(n => (
              <div key={n}>
                <p className="sf__group-label">Step {n}</p>
                <Field label="Title"><TextInput value={D.process[`step${n}Title`]} onChange={v => set('process',`step${n}Title`,v)} /></Field>
                <Field label="Body"><TextArea value={D.process[`step${n}Body`]} rows={2} onChange={v => set('process',`step${n}Body`,v)} /></Field>
              </div>
            ))}
            <div className="sf__row">
              <Field label="CTA label above button"><TextInput value={D.process.ctaLabel} onChange={v => set('process','ctaLabel',v)} /></Field>
              <Field label="Button label"><TextInput value={D.process.btnLabel} onChange={v => set('process','btnLabel',v)} /></Field>
            </div>
          </Section>

          {/* ── Expertise ── */}
          <Section id="expertise" icon="🏆" title="Expertise & Stats" dirty={dirty.expertise}>
            <div className="sf__row">
              <Field label="Overline"><TextInput value={D.expertise.overline} onChange={v => set('expertise','overline',v)} /></Field>
            </div>
            <Field label="Heading"><TextInput value={D.expertise.heading} onChange={v => set('expertise','heading',v)} /></Field>
            <Field label="Body 1"><TextArea value={D.expertise.body1} rows={2} onChange={v => set('expertise','body1',v)} /></Field>
            <Field label="Body 2"><TextArea value={D.expertise.body2} rows={2} onChange={v => set('expertise','body2',v)} /></Field>
            <p className="sf__group-label">Statistics</p>
            {[1,2,3,4].map(n => (
              <div className="sf__row" key={n}>
                <Field label={`Stat ${n} value`}><TextInput value={D.expertise[`stat${n}Value`]} onChange={v => set('expertise',`stat${n}Value`,v)} /></Field>
                <Field label={`Stat ${n} label`}><TextInput value={D.expertise[`stat${n}Label`]} onChange={v => set('expertise',`stat${n}Label`,v)} /></Field>
              </div>
            ))}
          </Section>

          {/* ── Contact Form ── */}
          <Section id="contact" icon="📧" title="Contact Form" dirty={dirty.contact}>
            <div className="sf__row">
              <Field label="Overline"><TextInput value={D.contact.overline} onChange={v => set('contact','overline',v)} /></Field>
              <Field label="Heading"><TextInput value={D.contact.heading} onChange={v => set('contact','heading',v)} /></Field>
            </div>
            <Field label="Subtext"><TextArea value={D.contact.subtext} rows={2} onChange={v => set('contact','subtext',v)} /></Field>
            <Field label="Submit button label"><TextInput value={D.contact.btnLabel} onChange={v => set('contact','btnLabel',v)} /></Field>
            <p className="sf__group-label">Trust perks</p>
            {[1,2,3,4].map(n => (
              <Field key={n} label={`Perk ${n}`}><TextInput value={D.contact[`perk${n}`]} onChange={v => set('contact',`perk${n}`,v)} /></Field>
            ))}
          </Section>

          {/* ── Footer ── */}
          <Section id="footer" icon="🔻" title="Footer" dirty={dirty.footer}>
            <div className="sf__row">
              <Field label="Footer CTA heading"><TextInput value={D.footer.ctaHeading} onChange={v => set('footer','ctaHeading',v)} /></Field>
              <Field label="Footer CTA link"><TextInput value={D.footer.ctaHref} onChange={v => set('footer','ctaHref',v)} mono /></Field>
            </div>
          </Section>

          {/* ── Integrations ── */}
          <Section id="integrations" icon="🔌" title="Integrations" dirty={dirty.integrations}>
            <div className="sf__integration-notice">
              <span>🔐</span>
              <p>These values are stored in your browser only (localStorage). For production, move them to <code>.env</code> variables.</p>
            </div>
            <p className="sf__group-label">Monday.com CRM</p>
            <Field label="API Token" hint="Account → Admin → API → Generate token">
              <TextInput value={D.integrations.mondayApiToken} onChange={v => set('integrations','mondayApiToken',v)} mono placeholder="eyJhbGciOi…" />
            </Field>
            <Field label="Board ID" hint="From the board URL: monday.com/boards/BOARD_ID">
              <TextInput value={D.integrations.mondayBoardId} onChange={v => set('integrations','mondayBoardId',v)} mono placeholder="5052697723" />
            </Field>
            <p className="sf__group-label">Analytics</p>
            <Field label="Google Analytics Measurement ID" hint="e.g. G-XXXXXXXXXX">
              <TextInput value={D.integrations.googleAnalyticsId} onChange={v => set('integrations','googleAnalyticsId',v)} mono placeholder="G-XXXXXXXXXX" />
            </Field>
          </Section>

          {/* ── Danger zone ── */}
          <Section id="danger" icon="⚠️" title="Reset / Export / Import">
            <div className="sf__danger-grid">
              <div className="sf__danger-card">
                <h4>Export settings</h4>
                <p>Download all saved settings as a JSON backup file.</p>
                <button type="button" className="btn btn--outline" onClick={handleExport}>Download JSON</button>
              </div>

              <div className="sf__danger-card">
                <h4>Import settings</h4>
                <p>Restore a previously exported JSON file. Applied immediately.</p>
                <button type="button" className="btn btn--outline" onClick={() => importRef.current?.click()}>
                  Upload JSON
                </button>
                <input ref={importRef} type="file" accept=".json,application/json" style={{ display: 'none' }} onChange={handleImport} />
                {importError && <p className="sf__import-error">{importError}</p>}
              </div>

              <div className="sf__danger-card sf__danger-card--red">
                <h4>Reset to defaults</h4>
                <p>Remove all customizations and restore the original content. Cannot be undone.</p>
                <button
                  type="button"
                  className="btn"
                  style={{ background: '#c0392b', color: '#fff', borderColor: '#c0392b' }}
                  onClick={() => {
                    if (window.confirm('Reset ALL settings to defaults? This cannot be undone.')) {
                      resetAll()
                      setToast({ message: 'Settings reset to defaults.', type: 'success' })
                    }
                  }}
                >
                  Reset everything
                </button>
              </div>
            </div>
          </Section>

          {/* ── Floating bottom submit bar ── */}
          {isDirty && (
            <div className="settings-page__submit-bar">
              <span className="settings-page__submit-bar-hint">
                You have unsaved changes
              </span>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="btn btn--outline-white" onClick={handleDiscard}>
                  Discard
                </button>
                <button type="submit" className="btn btn--olive" disabled={saving}>
                  {saving
                    ? <><span className="sf__spin" aria-hidden />Saving…</>
                    : '✓ Save Changes'}
                </button>
              </div>
            </div>
          )}

        </form>
      </div>
    </div>
  )
}
