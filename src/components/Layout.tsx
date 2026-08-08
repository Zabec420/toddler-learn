import { NavLink, Outlet } from 'react-router-dom'
import { useProgress } from '../store/ProgressContext'

const links = [
  { to: '/', label: 'Home', ico: '⌂', end: true },
  { to: '/week', label: 'Week', ico: '☰' },
  { to: '/projects', label: 'Projects', ico: '✦' },
  { to: '/progress', label: 'Progress', ico: '◎' },
  { to: '/library', label: 'Library', ico: '▤' },
]

export function Layout() {
  const { state } = useProgress()
  const name = state.childName.trim() || 'Your Toddler'

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <strong>Toddler Learn</strong>
          <span>Daily class for {name}</span>
        </div>
        <NavLink to="/settings" className="chip teal">
          Settings
        </NavLink>
      </header>
      <main className="page">
        <Outlet />
      </main>
      <nav className="bottom-nav" aria-label="Main">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `nav-item${isActive ? ' active' : ''}`
            }
          >
            <span className="ico" aria-hidden>
              {link.ico}
            </span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
