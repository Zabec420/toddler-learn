import { NavLink, Outlet } from 'react-router-dom'
import {
  IconHome,
  IconLibrary,
  IconMascot,
  IconProgress,
  IconProjects,
  IconSettings,
  IconWeek,
} from './Icons'
import { useProgress } from '../store/ProgressContext'

const links = [
  { to: '/', label: 'Home', Icon: IconHome, end: true },
  { to: '/week', label: 'Week', Icon: IconWeek },
  { to: '/projects', label: 'Projects', Icon: IconProjects },
  { to: '/progress', label: 'Progress', Icon: IconProgress },
  { to: '/library', label: 'Library', Icon: IconLibrary },
]

export function Layout() {
  const { state } = useProgress()
  const name = state.childName.trim() || 'Your Toddler'

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <IconMascot className="brand-mark" />
          <div className="brand-text">
            <strong>Toddler Learn</strong>
            <span>Play & learn with {name}</span>
          </div>
        </div>
        <NavLink to="/settings" className="settings-chip">
          <IconSettings />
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
              <link.Icon />
            </span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
