import './Process.css'

const STEPS = [
  {
    n: 1,
    title: 'Dokumentér din situation',
    body: 'Vedhæft 5 billeder (front, top, begge sider og baghoved). Vi analyserer hårtabets stadie og donorområdets potentiale, før vi anbefaler næste skridt.',
  },
  {
    n: 2,
    title: 'Få din personlige vurdering',
    body: 'Vores hårspecialist kontakter dig. Vi gennemgår graft-estimat, metode (FUE/DHI) og realistisk resultat.',
  },
  {
    n: 3,
    title: 'Modtag din hårplan og tilbud',
    body: 'Du får en konkret behandlingsplan og et skriftligt tilbud. Sammen taler vi datoer og planlægger, hvornår din behandling kan gennemføres.',
  },
  {
    n: 4,
    title: 'Du tager beslutningen',
    body: 'Ingen standardløsninger. Kun en plan, der passer til dig.',
  },
]

// Medical device placeholder image
const MedicalImage = () => (
  <div className="process__img-placeholder" aria-label="Medicinsk hårvurdering">
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="10" width="40" height="50" rx="4" stroke="#9B8B5A" strokeWidth="1.5" fill="none"/>
      <rect x="26" y="18" width="28" height="20" rx="2" stroke="#9B8B5A" strokeWidth="1.2" fill="none"/>
      <rect x="28" y="22" width="8" height="6" rx="1" fill="#9B8B5A" opacity="0.4"/>
      <rect x="40" y="22" width="10" height="3" rx="1" fill="#9B8B5A" opacity="0.3"/>
      <rect x="40" y="27" width="7" height="3" rx="1" fill="#9B8B5A" opacity="0.3"/>
      <line x1="26" y1="44" x2="54" y2="44" stroke="#9B8B5A" strokeWidth="1.2"/>
      <line x1="26" y1="49" x2="48" y2="49" stroke="#9B8B5A" strokeWidth="1.2"/>
      <line x1="40" y1="60" x2="40" y2="68" stroke="#9B8B5A" strokeWidth="1.5"/>
      <circle cx="40" cy="72" r="4" stroke="#9B8B5A" strokeWidth="1.5" fill="none"/>
    </svg>
    <p>Medicinsk hårvurdering</p>
  </div>
)

export default function Process({ onCtaClick }) {
  return (
    <section className="process section" id="prosessen" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        {/* Header */}
        <div className="process__header text-center">
          <span className="overline">Process</span>
          <h2 className="process__heading">
            Sådan foregår en konsultation<br />hos Håreksperten
          </h2>
        </div>

        {/* Body: image left, steps right */}
        <div className="process__body">
          <div className="process__img-wrap">
            <MedicalImage />
          </div>

          <div className="process__steps">
            {STEPS.map((s, i) => (
              <div key={s.n} className="pstep">
                <div className="pstep__track">
                  <div className="pstep__num">{s.n}</div>
                  {i < STEPS.length - 1 && <div className="pstep__line" />}
                </div>
                <div className="pstep__content">
                  <h3 className="pstep__title">{s.title}</h3>
                  <p className="pstep__body">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="process__cta">
          <p className="process__cta-label">Start din hårrejse her</p>
          <button className="btn btn--olive btn--lg" onClick={() => onCtaClick?.('#kontakt')}>
            Book konsultation
          </button>
        </div>
      </div>
    </section>
  )
}
