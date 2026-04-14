import './Expertise.css'

const STATS = [
  { value: '+15',    label: 'Års kirurgisk erfaring' },
  { value: '+2.000', label: 'Gennemførte behandlinger' },
  { value: '98%',    label: 'Patienttilfredshed' },
  { value: '50%',    label: 'Får deres naturlige hårlinje igen' },
]

export default function Expertise() {
  return (
    <section className="expertise section" id="ekspertise" style={{ background: 'var(--off-white)' }}>
      <div className="container expertise__inner">

        {/* Left */}
        <div className="expertise__left">
          <span className="overline">Ekspertise</span>
          <h2 className="expertise__heading">
            En af de mest erfarne aktører inden for hårtransplantation i Norden
          </h2>
          <p className="expertise__body">
            Hos Håreksperten arbejder vi udelukkende med mandligt hårtab.
            Vores team har gennemført tusindvis af transplantationer og planlægger
            altid med respekt for donorområdet og det langsigtede resultat.
          </p>
          <p className="expertise__body" style={{ marginTop: '0.6rem' }}>
            Vi fokuserer ikke på hurtige løsninger – men på holdbare resultater.
          </p>
        </div>

        {/* Right: 2x2 stats */}
        <div className="expertise__stats">
          {STATS.map(s => (
            <div key={s.label} className="exp-stat">
              <span className="exp-stat__value">{s.value}</span>
              <span className="exp-stat__label">{s.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
