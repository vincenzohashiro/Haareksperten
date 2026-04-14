import './BeforeAfter.css'

// Placeholder pairs — replace src with real image URLs
const PAIRS = [
  { id: 1, label: 'Patient 1' },
  { id: 2, label: 'Patient 2' },
  { id: 3, label: 'Patient 3' },
  { id: 4, label: 'Patient 4' },
  { id: 5, label: 'Patient 5' },
  { id: 6, label: 'Patient 6' },
]

const PlaceholderImg = ({ label, side }) => (
  <div className={`ba-img ba-img--${side}`} aria-label={`${label} ${side === 'before' ? 'før' : 'efter'}`}>
    <span className="ba-img__label">{side === 'before' ? 'Før' : 'Efter'}</span>
  </div>
)

export default function BeforeAfter() {
  return (
    <section className="beforeafter section" id="resultater" style={{ background: 'var(--white)' }}>
      <div className="container">
        <h2 className="beforeafter__heading">
          Naturlige resultater – skabt til den enkelte
        </h2>

        <div className="beforeafter__grid">
          {PAIRS.map(p => (
            <div key={p.id} className="ba-pair">
              <PlaceholderImg label={p.label} side="before" />
              <PlaceholderImg label={p.label} side="after" />
            </div>
          ))}
        </div>

        <p className="beforeafter__quote">
          "Jeg synes, det er virkelig professionelt, at man bliver vejledt i, hvad der på sigt vil blive pænest."
        </p>
      </div>
    </section>
  )
}
