import { useSite } from '../context/SiteContext'
import './Hero.css'

export default function Hero({ onCtaClick }) {
  const { settings } = useSite()
  const h = settings.hero

  return (
    <section className="hero section" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__heading">
            {h.heading}<br />
            <span className="hero__heading-accent">{h.headingAccent}</span>
          </h1>
          <p className="hero__sub">{h.subtext}</p>
          <div className="hero__actions">
            <button className="btn btn--olive btn--lg" onClick={() => onCtaClick?.(h.primaryHref)}>
              {h.primaryLabel}
            </button>
            <button className="btn btn--outline btn--lg" onClick={() => onCtaClick?.(h.secondaryHref)}>
              {h.secondaryLabel}
            </button>
          </div>
        </div>

        {/* Trust badges */}
        <div className="hero__trust">
          {[
            [h.badge1Title, h.badge1Sub],
            [h.badge2Title, h.badge2Sub],
            [h.badge3Title, h.badge3Sub],
          ].map(([title, sub]) => (
            <div key={title} className="hero__trust-item">
              <span className="hero__trust-check" aria-hidden="true">✓</span>
              <div>
                <strong>{title}</strong>
                <span>{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
