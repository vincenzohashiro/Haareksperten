import { NavLink, Outlet } from 'react-router-dom'
import './AdminLayout.css'

const NAV = [
  { to: '/admin',          label: 'Dashboard',  icon: '📊', end: true },
  { to: '/admin/settings', label: 'Settings',   icon: '⚙️' },
]

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      {/* Top nav bar */}
      <header className="admin-shell__bar">
        <div className="admin-shell__bar-left">
          <span className="admin-shell__logo">⚡ Admin</span>
          <nav className="admin-shell__tabs">
            {NAV.map(n => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) => `admin-shell__tab${isActive ? ' active' : ''}`}
              >
                {n.icon} {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="admin-shell__bar-right">
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-shell__preview">
            ↗ View website
          </a>
        </div>
      </header>

      {/* Page content */}
      <Outlet />
    </div>
  )
}
