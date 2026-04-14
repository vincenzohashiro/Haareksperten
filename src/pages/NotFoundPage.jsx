import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '4rem', color: 'var(--text-heading)', margin: 0 }}>404</h1>
      <p style={{ color: 'var(--text-muted)' }}>Siden blev ikke fundet.</p>
      <Link to="/" className="btn btn--olive">Tilbage til forsiden</Link>
    </main>
  )
}
