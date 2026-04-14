import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__logo">HÅREKSPERTEN</p>
          <p className="footer__tagline">
            Specialiseret i mandligt hårtab. Fast pris, certificerede kirurger, varige resultater.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4>Behandlinger</h4>
            <a href="#om-oss">Sapphire FUE</a>
            <a href="#om-oss">DHI Hårtransplantation</a>
            <a href="#kontakt">Gratis konsultation</a>
          </div>
          <div className="footer__col">
            <h4>Selskab</h4>
            <a href="#om-oss">Om os</a>
            <a href="#prosessen">Processen</a>
            <a href="#resultater">Resultater</a>
            <a href="/privatlivspolitik">Privatlivspolitik</a>
          </div>
          <div className="footer__col">
            <h4>Kontakt</h4>
            <a href="tel:+4522000000">+45 22 00 00 00</a>
            <a href="mailto:info@haareksperten.dk">info@haareksperten.dk</a>
            <span>København, Danmark</span>
            <span>Man–Fre: 09–17</span>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} Håreksperten. Alle rettigheder forbeholdt.</p>
          <p>CVR: 00 00 00 00 · Medicinsk godkendt klinik</p>
        </div>
      </div>
    </footer>
  )
}
