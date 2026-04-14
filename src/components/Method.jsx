import './Method.css'

const IconDonor = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 4 C14 4 8 8 8 14 C8 17 10 20 14 22 C18 20 20 17 20 14 C20 8 14 4 14 4Z" stroke="#9B8B5A" strokeWidth="1.3" fill="none" strokeLinejoin="round"/>
    <line x1="14" y1="4" x2="14" y2="22" stroke="#9B8B5A" strokeWidth="1.2" strokeDasharray="2 2"/>
    <circle cx="14" cy="24" r="2" stroke="#9B8B5A" strokeWidth="1.3" fill="none"/>
  </svg>
)

const IconDensity = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 22 L6 12 C6 8 8 6 10 8 C11 9 11 12 11 15" stroke="#9B8B5A" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
    <path d="M14 22 L14 10 C14 7 16 5 17 7 C18 9 17 13 17 16" stroke="#9B8B5A" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
    <path d="M22 22 L22 13 C22 9 24 8 25 10 C26 12 25 16 25 19" stroke="#9B8B5A" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
  </svg>
)

const FEATURES = [
  {
    Icon: IconDonor,
    title: 'Donorstrategi',
    body: 'Vi vurderer tæthed, kvalitet og fremtidig bevarelse af donorområdet. Du har et begrænset antal grafts – planlægningen er afgørende.',
  },
  {
    Icon: IconDensity,
    title: 'Tæthedsplanlægning',
    body: 'Vi estimerer graftbehov og designer en naturlig hårlinje, der passer til din alder og ansigtsform.',
  },
]

export default function Method() {
  return (
    <section className="method section" id="metode" style={{ background: 'var(--white)' }}>
      <div className="container method__inner">

        {/* Left */}
        <div className="method__left">
          <span className="overline">Vores metode</span>
          <h2 className="method__heading">
            Sådan arbejder vi med<br />mandligt hårtab
          </h2>
          <p className="method__body">
            Hos Håreksperten starter vi ikke med en behandling. Vi starter med en <strong>vurdering</strong>. Vi
            analyserer hårtabets udvikling, donorområdets kapacitet og dit langsigtede behov.
            En transplantation handler ikke kun om i dag – men om hvordan dit hår ser ud om 5–10 år.
          </p>
          <p className="method__body" style={{ marginTop: '0.75rem' }}>
            Vores tilgang er struktureret, realistisk og baseret på kirurgisk erfaring.
          </p>
        </div>

        {/* Divider */}
        <div className="method__divider" aria-hidden="true" />

        {/* Right */}
        <div className="method__right">
          {FEATURES.map(({ Icon, title, body }) => (
            <div key={title} className="method__feature">
              <div className="method__feature-icon" aria-hidden="true"><Icon /></div>
              <div>
                <h3 className="method__feature-title">{title}</h3>
                <p className="method__feature-body">{body}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
