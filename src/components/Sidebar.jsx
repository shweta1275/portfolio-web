import { NavLink } from 'react-router-dom'
import ContactButton from './ContactCard'
import './Sidebar.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/internships', label: 'Internships' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar surface-glass">
      <div className="sidebar-player">
        <img className="sidebar-avatar" src="/photos/meinmyfavplace.jpg" alt="Shweta" />
        <div>
          <p className="sidebar-name label-mono">Shweta Karandikar</p>
          <p className="sidebar-sub label-mono">CS Student</p>
        </div>
      </div>
      <nav className="sidebar-nav">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `sidebar-link label-mono ${isActive ? 'is-active' : ''}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <ContactButton className="btn-primary sidebar-cta" label="Get in touch" />
    </aside>
  )
}
