import './PriserPage.css'

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6 10.5l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const packageIncludes = [
  'Forkonsultation med hårspecialisten',
  'Håranalyse inden din hårtransplantation',
  'Vejledning efter din operation',
  'Shampoo og medicin til efter din operation',
  'Første PRP behandling under operationen',
  '2 overnatninger på hotel med morgenmad',
  'Frokost på operationsdagen',
  'Transport under hele dit ophold',
  '1 års følgerforløb',
  'Hårplan i hårvækstperioden',
]

const addOns = [
  { name: 'Sedation',           price: '€ 160' },
  { name: 'Exosome behandling', price: '€ 800' },
  { name: 'DHI metode',         price: '€ 250' },
]

export default function PriserPage() {
  return (
    <main className="priser-page">

      {/* ── 1. Hero ── */}
      <section className="priser-hero">
        <div className="priser-hero__overlay" />
        <div className="priser-hero__img-placeholder" aria-hidden="true" />
        <div className="container priser-hero__content">
          <h1 className="priser-hero__title">Priser</h1>
          <p className="priser-hero__lead">Høj kvalitet og stor værdi for dine penge.</p>
          <p className="priser-hero__sub">
            Vi tilbyder vores klienter en fast pakkepris, som giver dig fuld kontrol over dit budget.
            Alt er inkluderet i vores pakke — ingen skjulte omkostninger.
            Vi ønsker, at du kan fokusere på det der er vigtigst — din behandling og din oplevelse.
          </p>
        </div>
      </section>

      {/* ── 2. Vi er her for at hjælpe dig ── */}
      <section className="priser-help section">
        <div className="container priser-help__inner">
          <div className="priser-help__image">
            <img src="/images/placeholder-help.jpg" alt="Håreksperten team hjælper klient" />
          </div>
          <div className="priser-help__copy">
            <h2>Vi er her for at hjælpe dig</h2>
            <p className="priser-help__subtitle">Lad os være din partner på din rejse</p>
            <p>
              Vores team af hårtransplantationseksperter er klar til at svare på alle dine spørgsmål
              og tilpasse vores tilbud til dine behov. Vi følger altid strenge standarder og den
              bedste behandlingskvalitet til vores klienter.
            </p>
            <p>
              Uanset om du vælger at tage kontakt via telefon eller e-mail, kan du altid stole på
              at vi er tilgængelige for at hjælpe dig — fra den første konsultation til den
              opfølgning du har behov for.
            </p>
            <div className="priser-help__actions">
              <a href="tel:+4593606936" className="btn btn--outline">Ring 93 60 69 36</a>
              <a href="/kontakt" className="btn btn--olive">Gratis konsultation</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Vores pakker ── */}
      <section className="priser-packages section" id="pakker">
        <div className="container">
          <h2 className="priser-packages__heading">Vores pakker</h2>
        </div>

        <div className="priser-packages__banner-img">
          <img src="/images/placeholder-operation.jpg" alt="Hårtransplantation operation på klinik" />
        </div>

        <div className="container priser-packages__content">
          <h3 className="priser-packages__price">27.500 DKK / 3.700 EUR</h3>

          <div className="priser-packages__box">
            <div className="priser-packages__includes">
              <h4>Din pakke inkluderer:</h4>
              <ul>
                {packageIncludes.map((item) => (
                  <li key={item}>
                    <span className="priser-check"><CheckIcon /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="priser-packages__addons">
              <h4>Yderligere tillægspriser</h4>
              <table>
                <tbody>
                  {addOns.map((a) => (
                    <tr key={a.name}>
                      <td>{a.name}:</td>
                      <td>{a.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <a href="/kontakt" className="btn btn--outline priser-packages__cta">
            BOOK KONSULTATION
          </a>
        </div>
      </section>

      {/* ── 4. PRP Behandlinger ── */}
      <section className="priser-prp section">
        <div className="container priser-prp__grid">

          <div className="priser-prp__card">
            <div className="priser-prp__img">
              <img src="/images/placeholder-prp-istanbul.jpg" alt="PRP Behandling i Istanbul" />
            </div>
            <div className="priser-prp__body">
              <h3>PRP Behandling i Istanbul</h3>
              <p className="priser-prp__price">1.600,-</p>
              <p>
                PRP (blodpladerigt plasma) er en af de primære behandlinger, der fremskynder
                kroppens naturlige helingsprocesser.
              </p>
              <a href="/kontakt" className="btn btn--outline">BOOK KONSULTATION</a>
            </div>
          </div>

          <div className="priser-prp__card">
            <div className="priser-prp__img">
              <img src="/images/placeholder-prp-denmark.jpg" alt="PRP Behandling i Danmark" />
            </div>
            <div className="priser-prp__body">
              <h3>PRP Behandling i Danmark</h3>
              <p className="priser-prp__price">2.500,-</p>
              <p>
                Vores eksperter i København og Aarhus anvender PRP-behandling for at fremme
                naturlig hårvækst og den bedste behandlingseffekt.
              </p>
              <a href="/kontakt" className="btn btn--outline">BOOK KONSULTATION</a>
            </div>
          </div>

        </div>
      </section>

      {/* ── 5. Hår-banner ── */}
      <section className="priser-hair-banner">
        <div className="priser-hair-banner__overlay" />
        <div className="priser-hair-banner__img-placeholder" aria-hidden="true" />
        <div className="container priser-hair-banner__content">
          <p>Håreksperten — Din vej til fantastisk hår</p>
        </div>
      </section>

      {/* ── 6. Nişantaşı ── */}
      <section className="priser-nisantasi section">
        <div className="container priser-nisantasi__inner">
          <div className="priser-nisantasi__image">
            <img src="/images/placeholder-nisantasi.jpg" alt="Nişantaşı, Istanbul" />
          </div>
          <div className="priser-nisantasi__copy">
            <h2>Nişantaşı — Istanbuls eksklusive område</h2>
            <p>
              Vores klinik er beliggende i et af Istanbuls mest attraktive og eksklusive kvarterer —
              Nişantaşı. Området er kendt som et af de mest fashionable distrikter i Istanbul med et
              stærkt blend af moderne og klassisk arkitektur og er hjemsted for internationale
              5-stjernede hoteller og eksklusive restauranter.
            </p>
            <p>
              Placeringen i Nişantaşı giver dig adgang til de bedste faciliteter og behandlinger.
              Vi bestræber os altid på at tilbyde vores klienter mere end en standardbehandling —
              vi garanterer en oplevelse på højeste niveau.
            </p>
            <a href="/kontakt" className="btn btn--outline">SE VIDEO</a>
          </div>
        </div>
      </section>

      {/* ── 7. Oplev Istanbul ── */}
      <section className="priser-istanbul section">
        <div className="container priser-istanbul__inner">
          <div className="priser-istanbul__copy">
            <h2>Oplev Istanbul</h2>
            <p>
              Drømmede du om at få lavet en hårtransplantation og samtidig opleve en spændende
              destination? Så er Istanbul det perfekte sted for dig. Vi hjælper vores klienter med
              at holde en mindeværdig oplevelse i Istanbul, mens du får lavet din hårtransplantation.
              Det er en enestående mulighed for at kombinere behandling og ferie.
            </p>
            <p>
              Vores klinik er beliggende tæt på mange attraktive restauranter og seværdigheder.
              Vores klienter har fortalt os, at de aldrig har tænkt, at et restaurantmiljø og en
              hårtransplantation gik hånd i hånd. For vores klienter håndplukker vi altid de bedste
              restauranter og sikrer den bedste oplevelse!
            </p>
            <a href="/kontakt" className="btn btn--olive">Bestil GRATIS KONSULTATION</a>
          </div>
          <div className="priser-istanbul__photos">
            <img src="/images/placeholder-istanbul-1.jpg" alt="Istanbul oplevelse" />
            <img src="/images/placeholder-istanbul-2.jpg" alt="Istanbul oplevelse" />
            <img src="/images/placeholder-istanbul-3.jpg" alt="Istanbul oplevelse" />
            <img src="/images/placeholder-istanbul-4.jpg" alt="Istanbul oplevelse" />
          </div>
        </div>
      </section>

      {/* ── 8. Hårtransplantation og unikke oplevelser ── */}
      <section className="priser-unique section">
        <div className="container priser-unique__inner">
          <div className="priser-unique__copy">
            <h2>Hårtransplantation og unikke oplevelser</h2>
            <h3>Oplev Istanbul med din partner eller ven</h3>
            <p>
              Vores hårtransplantation giver dig og din familie mulighed for at kombinere behandlingen
              med en uforglemmelig ferie i Istanbul. Udforsk nye steder, nyd de bedste restauranter
              og skab minder for livet.
            </p>
            <p>
              Der er mange muligheder i Nişantaşı, og vi hjælper altid med at planlægge aktiviteter
              for din partner eller ven, mens du er til behandling. Vi er her for at sikre den
              perfekte oplevelse for alle.
            </p>
            <a href="/kontakt" className="btn btn--outline">SE DIN & DENNES VIDEO</a>
          </div>
          <div className="priser-unique__photos">
            <img src="/images/placeholder-couple-1.jpg" alt="Par oplever Istanbul" />
            <img src="/images/placeholder-couple-2.jpg" alt="Par oplever Istanbul" />
          </div>
        </div>
      </section>

      {/* ── 9. Det perfekte sted ── */}
      <section className="priser-perfect section">
        <div className="container priser-perfect__inner">
          <div className="priser-perfect__copy">
            <h2>Det perfekte sted til skønhedsbehandlinger</h2>
            <h3>Forkæl dig selv og din kæreste</h3>
            <p>
              Istanbul er en by, hvori kultur, skønhed og tradition smelter sammen. Det er det
              perfekte destination for dem, der ønsker at kombinere en hårtransplantation med en
              spændende oplevelse i en af verdens smukkeste byer.
            </p>
            <p>
              Vores klinik er beliggende i en eksklusiv og professionel setting med adgang til
              luksusbutikker og restauranter i umiddelbar nærhed. Vi sørger for, at alle vores
              klienter får den ultimative oplevelse under hele opholdet.
            </p>
          </div>
          <div className="priser-perfect__photos">
            <img src="/images/placeholder-beauty-1.jpg" alt="Skønhedsbehandling i Istanbul" />
            <img src="/images/placeholder-beauty-2.jpg" alt="Skønhedsbehandling i Istanbul" />
          </div>
        </div>
      </section>

      {/* ── 10. Drengetur til Istanbul ── */}
      <section className="priser-drengetur section">
        <div className="container priser-drengetur__inner">
          <div className="priser-drengetur__copy">
            <h2>Drengetur til Istanbul</h2>
            <h3>En mindeværdig oplevelse</h3>
            <p>
              Istanbul er en by, hvori kultur, skønhed og tradition smelter sammen. Det er det
              perfekte destination for en drengetur — kombinér din hårtransplantation med en
              uforglemmelig oplevelse i Istanbul med vennerne.
            </p>
            <p>
              Hvorfor vente? Hos os kan du nyde Nişantaşıs bedste restauranter og seværdigheder
              og kombinere hårtransplantationen med en drengeweekend. Vi er altid her for at hjælpe
              dig med at planlægge den perfekte rejse.
            </p>
          </div>
          <div className="priser-drengetur__photo">
            <img src="/images/placeholder-boys-trip.jpg" alt="Drengetur til Istanbul" />
          </div>
        </div>
      </section>

      {/* ── 11. Hårtransplantation med danske klienter ── */}
      <section className="priser-danish section">
        <div className="container priser-danish__inner">
          <div className="priser-danish__copy">
            <h2>Hårtransplantation med danske klienter</h2>
            <h3>Det oplever mange</h3>
            <p>
              Vi har stor erfaring med at hjælpe danske klienter med hårtransplantation i Istanbul.
              Vi arrangerer alle aspekter af dit ophold og sikrer den bedste oplevelse fra start
              til slut.
            </p>
            <p>
              Hos os er du i trygge hænder. Vi har et dedikeret dansktalende team, der hjælper
              dig hele vejen. Kontakt os i dag for at få mere information og se om vi kan hjælpe dig.
            </p>
          </div>
          <div className="priser-danish__photo">
            <img src="/images/placeholder-danish-clients.jpg" alt="Danske klienter hos Håreksperten" />
          </div>
        </div>
      </section>

      {/* ── 12. Din tryghed (dark CTA) ── */}
      <section className="priser-trust">
        <div className="container priser-trust__content">
          <h2>Din tryghed er det vigtigste for os!</h2>
          <p className="priser-trust__lead">
            Vi garanterer 100 % tryghed. Vi er med dig fra start og slut.
          </p>
          <p>
            Under hele dit ophold i Istanbul vil din personlige konsulent Zari være på klinikken,
            og du vil have mulighed for at kontakte hende 24/7 ved akutte spørgsmål. Ved behov
            kommer Dr. Merih ud til dit hotel, og vi er kun et opkald væk fra dig. Når du er
            tilbage i Danmark, kan du kontakte din personlige konsulent, hvis du har spørgsmål
            i alle ugens dage inkl. lørdag & søndag fra kl. 09.00 – 18.00.
          </p>
        </div>
      </section>

    </main>
  )
}
