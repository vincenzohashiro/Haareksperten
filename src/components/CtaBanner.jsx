import './CtaBanner.css'

export default function CtaBanner({ onCtaClick }) {
  return (
    <section className="ctabanner" id="behandlinger">
      <div className="container ctabanner__inner">
        <h2 className="ctabanner__heading">
          Tag stilling, før<br />hårtabet udvikler sig yderligere
        </h2>
        <div className="ctabanner__right">
          <p className="ctabanner__sub">
            En konsultation giver dig klarhed over, om du er egnet – og
            hvordan en realistisk plan ser ud for dig.
          </p>
          <button
            className="btn btn--olive btn--lg"
            onClick={() => onCtaClick?.('#kontakt')}
          >
            Book konsultation
          </button>
        </div>
      </div>
    </section>
  )
}
