import './PainPoints.css'

// SVG icons matching the reference screenshots
const IconHairline = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="24" r="14" stroke="#9B8B5A" strokeWidth="1.5" fill="none"/>
    <path d="M18 38 C18 50 46 50 46 38" stroke="#9B8B5A" strokeWidth="1.5" fill="none"/>
    <path d="M26 10 C26 6 30 4 32 4 C34 4 38 6 38 10" stroke="#9B8B5A" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <path d="M22 8 C21 5 23 3 25 4" stroke="#9B8B5A" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M42 8 C43 5 41 3 39 4" stroke="#9B8B5A" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
  </svg>
)

const IconDensity = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 44 C24 36 22 28 22 20 C22 16 24 13 26 15 C27 16 27 20 27 24" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M32 46 C32 36 30 26 31 18 C31.5 14 34 12 35 14 C36 16 35 22 35 28" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M40 44 C40 36 38 28 39 21 C39.5 17 41 15 43 17 C44 19 43 26 43 32" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
)

const IconDecide = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="10" stroke="#9B8B5A" strokeWidth="1.5" fill="none"/>
    <path d="M10 32 L22 32" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M42 32 L54 32" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 28 L10 32 L14 36" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M50 28 L54 32 L50 36" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M32 20 L32 8" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M28 12 L32 8 L36 12" stroke="#9B8B5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
)

const CARDS = [
  {
    Icon: IconHairline,
    title: 'Hårlinjen ændrer form',
    body: 'Det er ikke voldsomt. Bare anderledes end før.',
  },
  {
    Icon: IconDensity,
    title: 'Tætheden er ikke den samme',
    body: 'Især i lys eller på billeder ser det mere åbent.',
  },
  {
    Icon: IconDecide,
    title: 'Du vil tage stilling',
    body: 'Før det udvikler sig mere.',
  },
]

export default function PainPoints() {
  return (
    <section className="painpoints section" id="om-oss">
      <div className="container">
        <h2 className="painpoints__heading">
          Du har allerede lagt mærke til det:
        </h2>

        <div className="painpoints__grid">
          {CARDS.map(({ Icon, title, body }) => (
            <div key={title} className="ppcard">
              <div className="ppcard__icon" aria-hidden="true">
                <Icon />
              </div>
              <h3 className="ppcard__title">{title}</h3>
              <p className="ppcard__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
