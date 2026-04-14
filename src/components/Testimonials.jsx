import './Testimonials.css'

const REVIEWS = [
  {
    name: 'Andreas Bo Christensen',
    text: '"Det har været en virkelig god oplevelse, og jeg er indtil videre meget tilfreds med resultatet. Gennem hele forløbet har der været god og hurtig kommunikation, hvilket har gjort mig meget tryg på rejsen"',
  },
  {
    name: 'Jakob Gøttge Nielsen',
    text: '"Den største anbefaling her fra. super oplevelse den telefoniske kontakt har været så hjælpsom hele vejen igennem forløbet også efter man er kommet hjem. operationen gik så let som ingenting."',
  },
  {
    name: 'Jesper',
    text: '"Jeg har ventet med at skrive på trustpilot, selvom jeg var meget tilfreds med min oplevelse hos Håreksperten i hele forløbet. Nu kan jeg 100% give 5 store stjerner for både rejsen og hele oplevelsen i Istanbul"',
  },
  {
    name: 'Michael',
    text: '"Jeg vil gerne rose Håreksperten for hele forløbet. Jeg har hele tiden følt jeg var i gode hænder. Konsultationen var grundig og de svarede tålmodigt på alle mine spørgsmål."',
  },
  {
    name: 'Christian H.',
    text: '"Kæmpe succesoplevelse!!! Jeg er virkelig blevet behandlet fantastisk og fået en super service hele vejen rundt. Kan ikke andet end give 5 stjerner og anbefale Håreksperten."',
  },
  {
    name: 'Thomas P.',
    text: '"Fuldstændig fantastisk forløb. Der var tjek på det hele fra første møde til selve operationen. Meget professionelt team og dejligt at alt foregik på dansk."',
  },
]

const Stars = () => (
  <div className="trev__stars" aria-label="5 stjerner">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} aria-hidden="true">★</span>
    ))}
  </div>
)

export default function Testimonials() {
  return (
    <section className="testimonials section" id="anbefalinger" style={{ background: 'var(--white)' }}>
      <div className="container">
        <h2 className="testimonials__heading">Kunde anbefalinger</h2>

        <div className="testimonials__grid">
          {REVIEWS.map(r => (
            <div key={r.name} className="trev">
              <Stars />
              <p className="trev__text">{r.text}</p>
              <strong className="trev__name">{r.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
