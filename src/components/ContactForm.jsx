import { useState } from 'react'
import { createLead } from '../api/monday'
import './ContactForm.css'

const TREATMENTS = [
  { value: '', label: 'Vælg behandling...' },
  { value: 'Sapphire FUE', label: 'Sapphire FUE' },
  { value: 'DHI', label: 'DHI (Direct Hair Implantation)' },
  { value: 'Ikke sikker', label: 'Ikke sikker – vil have råd' },
]

const INIT = { name: '', phone: '', email: '', treatment: '', message: '', consent: false }

function validate(f) {
  const e = {}
  if (!f.name.trim())    e.name = 'Navn er påkrævet'
  if (!f.phone.trim())   e.phone = 'Telefon er påkrævet'
  else if (!/^\+?[\d\s\-()]{7,15}$/.test(f.phone.trim())) e.phone = 'Ugyldigt telefonnummer'
  if (!f.email.trim())   e.email = 'E-mail er påkrævet'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Ugyldig e-mailadresse'
  if (!f.treatment)      e.treatment = 'Vælg en behandling'
  if (!f.consent)        e.consent = 'Du skal acceptere privatlivspolitikken'
  return e
}

export default function ContactForm() {
  const [fields, setFields]     = useState(INIT)
  const [errors, setErrors]     = useState({})
  const [status, setStatus]     = useState('idle')
  const [serverErr, setServerErr] = useState('')

  const change = (e) => {
    const { name, value, type, checked } = e.target
    setFields(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length) {
      setErrors(errs)
      document.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus()
      return
    }
    setStatus('loading')
    setServerErr('')
    const res = await createLead({
      name: fields.name.trim(), phone: fields.phone.trim(),
      email: fields.email.trim(), treatment: fields.treatment, message: fields.message.trim(),
    })
    if (res.success) { setStatus('success'); setFields(INIT); setErrors({}) }
    else { setStatus('error'); setServerErr(res.error || 'Noget gik galt. Ring til os direkte.') }
  }

  if (status === 'success') {
    return (
      <section className="cf section" id="kontakt" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="cf__success">
            <div className="cf__success-icon">✓</div>
            <h2>Tak for din henvendelse!</h2>
            <p>Vi kontakter dig inden for 1–2 hverdage for at bekræfte din gratis konsultation.</p>
            <button className="btn btn--outline" onClick={() => setStatus('idle')}>Send ny henvendelse</button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="cf section" id="kontakt" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        <div className="cf__layout">

          {/* Info */}
          <div className="cf__info">
            <span className="overline">Kom i gang</span>
            <h2 className="cf__heading">Book gratis<br />konsultation</h2>
            <p className="cf__info-sub">
              Udfyld formularen — vi kontakter dig inden 1–2 hverdage.
              Helt gratis og uforpligtende.
            </p>
            <ul className="cf__perks">
              {['Ingen venteliste', 'Dansktalende specialist', 'Fortroligt og uforpligtende', 'Svar inden 1–2 hverdage'].map(p => (
                <li key={p} className="cf__perk">
                  <span className="cf__perk-dot" aria-hidden="true">✓</span>{p}
                </li>
              ))}
            </ul>
            <div className="cf__contacts">
              <a href="tel:+4522000000" className="cf__contact-link">
                <span aria-hidden="true">📞</span> +45 22 00 00 00
              </a>
              <a href="mailto:info@haareksperten.dk" className="cf__contact-link">
                <span aria-hidden="true">✉</span> info@haareksperten.dk
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="cf__card">
            <form onSubmit={submit} noValidate aria-label="Konsultationsformular">
              <div className="cf__row">
                <div className={`cf__group${errors.name ? ' --err' : ''}`}>
                  <label htmlFor="cf-name" className="cf__label">Fuldt navn *</label>
                  <input id="cf-name" name="name" type="text" className="cf__input"
                    placeholder="Mads Jensen" value={fields.name} onChange={change}
                    autoComplete="name" aria-required="true" />
                  {errors.name && <span className="cf__err" role="alert">{errors.name}</span>}
                </div>
                <div className={`cf__group${errors.phone ? ' --err' : ''}`}>
                  <label htmlFor="cf-phone" className="cf__label">Telefon *</label>
                  <input id="cf-phone" name="phone" type="tel" className="cf__input"
                    placeholder="+45 22 00 00 00" value={fields.phone} onChange={change}
                    autoComplete="tel" aria-required="true" />
                  {errors.phone && <span className="cf__err" role="alert">{errors.phone}</span>}
                </div>
              </div>

              <div className={`cf__group${errors.email ? ' --err' : ''}`}>
                <label htmlFor="cf-email" className="cf__label">E-mailadresse *</label>
                <input id="cf-email" name="email" type="email" className="cf__input"
                  placeholder="mads@eksempel.dk" value={fields.email} onChange={change}
                  autoComplete="email" aria-required="true" />
                {errors.email && <span className="cf__err" role="alert">{errors.email}</span>}
              </div>

              <div className={`cf__group${errors.treatment ? ' --err' : ''}`}>
                <label htmlFor="cf-treat" className="cf__label">Interesseret i *</label>
                <select id="cf-treat" name="treatment" className="cf__input cf__select"
                  value={fields.treatment} onChange={change} aria-required="true">
                  {TREATMENTS.map(t => <option key={t.value} value={t.value} disabled={!t.value}>{t.label}</option>)}
                </select>
                {errors.treatment && <span className="cf__err" role="alert">{errors.treatment}</span>}
              </div>

              <div className="cf__group">
                <label htmlFor="cf-msg" className="cf__label">Besked (valgfrit)</label>
                <textarea id="cf-msg" name="message" className="cf__input cf__textarea"
                  rows={4} placeholder="Beskriv din situation eller stil os et spørgsmål..."
                  value={fields.message} onChange={change} />
              </div>

              <div className={`cf__group cf__group--check${errors.consent ? ' --err' : ''}`}>
                <label className="cf__check-label">
                  <input type="checkbox" name="consent" checked={fields.consent} onChange={change} aria-required="true" />
                  <span>
                    Jeg accepterer, at Håreksperten gemmer og bruger mine oplysninger.
                    Se vores <a href="/privatlivspolitik" className="cf__link">privatlivspolitik</a>.
                  </span>
                </label>
                {errors.consent && <span className="cf__err" role="alert">{errors.consent}</span>}
              </div>

              {status === 'error' && (
                <div className="cf__server-err" role="alert"><strong>Fejl:</strong> {serverErr}</div>
              )}

              <button type="submit" className="btn btn--olive btn--lg cf__submit"
                disabled={status === 'loading'} aria-busy={status === 'loading'}>
                {status === 'loading' ? <><span className="cf__spin" aria-hidden /> Sender...</> : 'Send forespørgsel'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
