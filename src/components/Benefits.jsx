import './Benefits.css'

const CARDS = [
  {
    num: '01',
    title: 'Fast pris',
    body: 'Én pris — uansett antall grafts. Du får et komplett pristilbud uten skjulte kostnader fra første dag.',
  },
  {
    num: '02',
    title: 'Sapphire FUE & DHI',
    body: 'Vi bruker de to mest avanserte metodene. Minimal arr, naturlig hårretning og raskere helingstid.',
  },
  {
    num: '03',
    title: '1 års garanti',
    body: 'Så sikre er vi på resultatet at vi tilbyr full garanti i 12 måneder etter behandling.',
  },
  {
    num: '04',
    title: 'Norsktalende team',
    body: 'Hele prosessen på norsk — fra konsultasjon til oppfølging. Ingen misforståelser, bare trygghet.',
  },
  {
    num: '05',
    title: 'Sertifiserte kirurger',
    body: 'Alle inngrep utføres av internasjonalt akkrediterte kirurger med hundrevis av vellykkede behandlinger.',
  },
  {
    num: '06',
    title: '12 mnd. oppfølging',
    body: 'Vi følger deg gjennom hele vekstprosessen med regelmessige kontroller og rask respons på spørsmål.',
  },
]

export default function Benefits() {
  return (
    <section className="benefits section" id="om-oss" style={{ background: 'var(--off-white)' }}>
      <div className="container">
        {/* Header */}
        <div className="benefits__header">
          <div className="overline">Hvorfor velge oss</div>
          <h2 className="benefits__title">
            Alt du trenger —<br />samlet på ett sted
          </h2>
          <p className="benefits__sub">
            Fra første samtale til varig resultat er du i trygge hender.
          </p>
        </div>

        {/* Grid */}
        <div className="benefits__grid">
          {CARDS.map(c => (
            <div key={c.num} className="bcard">
              <span className="bcard__num">{c.num}</span>
              <h3 className="bcard__title">{c.title}</h3>
              <p className="bcard__body">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
