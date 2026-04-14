/**
 * siteDefaults.js
 * ──────────────────────────────────────────────────────────────
 * Single source of truth for all editable website content.
 * These values are loaded into SiteContext and can be overridden
 * via the Settings page — overrides are persisted in localStorage.
 *
 * Keys here map 1:1 to settings fields shown in the Settings UI.
 * ──────────────────────────────────────────────────────────────
 */

export const SITE_DEFAULTS = {

  // ── Brand ──────────────────────────────────────────────────
  brand: {
    name:     'HÅREKSPERTEN',
    tagline:  'Specialiseret i mandligt hårtab. Fast pris, certificerede kirurger, varige resultater.',
    email:    'info@haareksperten.dk',
    phone:    '+45 22 00 00 00',
    address:  'København, Danmark',
    hours:    'Man–Fre: 09–17',
  },

  // ── Navbar ─────────────────────────────────────────────────
  navbar: {
    ctaLabel: 'Book Konsultation',
    ctaHref:  '#kontakt',
  },

  // ── Hero ───────────────────────────────────────────────────
  hero: {
    heading:      'Gendan dit hår',
    headingAccent:'— naturligt og permanent',
    subtext:      'Håreksperten er specialiseret i mandligt hårtab. Vi kombinerer kirurgisk erfaring med en individuel tilgang — og fokuserer på resultater, der holder.',
    primaryLabel: 'Book Konsultation',
    primaryHref:  '#kontakt',
    secondaryLabel: 'Se resultater',
    secondaryHref:  '#resultater',
    badge1Title:  'Fast pris',   badge1Sub: 'uanset antal grafts',
    badge2Title:  '1 års garanti', badge2Sub: 'på resultatet',
    badge3Title:  'Norsk-ledede', badge3Sub: 'specialister',
  },

  // ── Pain Points ────────────────────────────────────────────
  painPoints: {
    heading: 'Du har allerede lagt mærke til det:',
    card1Title: 'Hårlinjen ændrer form',
    card1Body:  'Det er ikke voldsomt. Bare anderledes end før.',
    card2Title: 'Tætheden er ikke den samme',
    card2Body:  'Især i lys eller på billeder ser det mere åbent.',
    card3Title: 'Du vil tage stilling',
    card3Body:  'Før det udvikler sig mere.',
  },

  // ── Method ────────────────────────────────────────────────
  method: {
    overline: 'Vores metode',
    heading:  'Sådan arbejder vi med mandligt hårtab',
    body1: 'Hos Håreksperten starter vi ikke med en behandling. Vi starter med en vurdering. Vi analyserer hårtabets udvikling, donorområdets kapacitet og dit langsigtede behov. En transplantation handler ikke kun om i dag – men om hvordan dit hår ser ud om 5–10 år.',
    body2: 'Vores tilgang er struktureret, realistisk og baseret på kirurgisk erfaring.',
    feature1Title: 'Donorstrategi',
    feature1Body:  'Vi vurderer tæthed, kvalitet og fremtidig bevarelse af donorområdet. Du har et begrænset antal grafts – planlægningen er afgørende.',
    feature2Title: 'Tæthedsplanlægning',
    feature2Body:  'Vi estimerer graftbehov og designer en naturlig hårlinje, der passer til din alder og ansigtsform.',
  },

  // ── CTA Banner ────────────────────────────────────────────
  ctaBanner: {
    heading: 'Tag stilling, før hårtabet udvikler sig yderligere',
    subtext: 'En konsultation giver dig klarhed over, om du er egnet – og hvordan en realistisk plan ser ud for dig.',
    btnLabel: 'Book konsultation',
    btnHref:  '#kontakt',
  },

  // ── Before/After ──────────────────────────────────────────
  beforeAfter: {
    heading: 'Naturlige resultater – skabt til den enkelte',
    quote:   '"Jeg synes, det er virkelig professionelt, at man bliver vejledt i, hvad der på sigt vil blive pænest."',
  },

  // ── Process ───────────────────────────────────────────────
  process: {
    overline: 'Process',
    heading:  'Sådan foregår en konsultation hos Håreksperten',
    step1Title: 'Dokumentér din situation',
    step1Body:  'Vedhæft 5 billeder (front, top, begge sider og baghoved). Vi analyserer hårtabets stadie og donorområdets potentiale, før vi anbefaler næste skridt.',
    step2Title: 'Få din personlige vurdering',
    step2Body:  'Vores hårspecialist kontakter dig. Vi gennemgår graft-estimat, metode (FUE/DHI) og realistisk resultat.',
    step3Title: 'Modtag din hårplan og tilbud',
    step3Body:  'Du får en konkret behandlingsplan og et skriftligt tilbud. Sammen taler vi datoer og planlægger, hvornår din behandling kan gennemføres.',
    step4Title: 'Du tager beslutningen',
    step4Body:  'Ingen standardløsninger. Kun en plan, der passer til dig.',
    ctaLabel: 'Start din hårrejse her',
    btnLabel: 'Book konsultation',
    btnHref:  '#kontakt',
  },

  // ── Expertise ─────────────────────────────────────────────
  expertise: {
    overline: 'Ekspertise',
    heading:  'En af de mest erfarne aktører inden for hårtransplantation i Norden',
    body1: 'Hos Håreksperten arbejder vi udelukkende med mandligt hårtab. Vores team har gennemført tusindvis af transplantationer og planlægger altid med respekt for donorområdet og det langsigtede resultat.',
    body2: 'Vi fokuserer ikke på hurtige løsninger – men på holdbare resultater.',
    stat1Value: '+15',     stat1Label: 'Års kirurgisk erfaring',
    stat2Value: '+2.000',  stat2Label: 'Gennemførte behandlinger',
    stat3Value: '98%',     stat3Label: 'Patienttilfredshed',
    stat4Value: '50%',     stat4Label: 'Får deres naturlige hårlinje igen',
  },

  // ── Contact form ──────────────────────────────────────────
  contact: {
    overline:  'Kom i gang',
    heading:   'Book gratis\nkonsultation',
    subtext:   'Udfyld formularen — vi kontakter dig inden 1–2 hverdage. Helt gratis og uforpligtende.',
    btnLabel:  'Send forespørgsel',
    perk1: 'Ingen venteliste',
    perk2: 'Dansktalende specialist',
    perk3: 'Fortroligt og uforpligtende',
    perk4: 'Svar inden 1–2 hverdage',
  },

  // ── Footer CTA ────────────────────────────────────────────
  footer: {
    ctaHeading: 'Book gratis konsultation',
    ctaHref:    '#kontakt',
  },

  // ── Integrations ──────────────────────────────────────────
  integrations: {
    mondayApiToken: '',   // set via Settings → Integrations
    mondayBoardId:  '',   // set via Settings → Integrations
    googleAnalyticsId: '',
  },
}
