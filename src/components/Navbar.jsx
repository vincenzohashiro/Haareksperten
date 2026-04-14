import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSite } from '../context/SiteContext'
import './Navbar.css'

// Logo SVG — grid/bracket mark matching the reference
const LogoMark = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="1" y="1" width="34" height="34" rx="2" stroke="#2D2820" strokeWidth="1.5" fill="none"/>
    <line x1="12" y1="1" x2="12" y2="35" stroke="#2D2820" strokeWidth="1.5"/>
    <line x1="24" y1="1" x2="24" y2="35" stroke="#2D2820" strokeWidth="1.5"/>
    <line x1="1" y1="12" x2="35" y2="12" stroke="#2D2820" strokeWidth="1.5"/>
    <line x1="1" y1="24" x2="35" y2="24" stroke="#2D2820" strokeWidth="1.5"/>
  </svg>
)

const NAV_LINKS = [
  { label: 'Kendt fra TV',       href: '/kendt-fra-tv' },
  { label: 'Hårtransplantation', href: '/behandlinger' },
  { label: 'Priser',             href: '/priser'       },
  { label: 'Resultater',         href: '/resultater'   },
  { label: 'Om os',              href: '/om-os'        },
  { label: 'Kontakt',            href: '/kontakt'      },
]

export default function Navbar() {
  const { settings } = useSite()
  const { brand } = settings
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">

          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <LogoMark />
            <span className="navbar__logo-text">{brand.name}</span>
          </Link>

          {/* Desktop nav links */}
          <nav className="navbar__links" aria-label="Primær navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <NavLink
                key={href}
                to={href}
                className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link to="/kontakt" className="btn btn--olive navbar__cta">
            GRATIS KONSULTATION
          </Link>

          {/* Mobile hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Åbn menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`navbar__drawer${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_LINKS.map(({ label, href }) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) =>
              `navbar__drawer-link${isActive ? ' navbar__drawer-link--active' : ''}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
        <Link
          to="/kontakt"
          className="btn btn--olive navbar__drawer-cta"
          onClick={() => setMenuOpen(false)}
        >
          GRATIS KONSULTATION
        </Link>
      </div>

      {menuOpen && (
        <div
          className="navbar__overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden
        />
      )}
    </>
  )
}
