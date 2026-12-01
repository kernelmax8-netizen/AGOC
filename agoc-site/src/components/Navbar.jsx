import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import logo from '../assets/img/eagle-logo.png'
import { COMPANY, NAV_ITEMS } from '../data/siteContent.js'

export default function Navbar({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = (e, path) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(path)
  }

  const isActive = (itemPath) => {
    if (itemPath === '/') return currentPath === '/'
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`)
  }

  return (
    <header className="nav-wrap">
      <div className="nav">
        <a href="#/" className="brand" onClick={(e) => handleLinkClick(e, '/')}>
          <img src={logo} alt={COMPANY.name} className="brand-logo" />
          <span className="brand-text">
            <span className="brand-name">{COMPANY.shortName}</span>
            <span className="brand-sub">{COMPANY.subName}</span>
          </span>
        </a>

        <nav id="primary-nav" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={`#${item.path}`}
              className={isActive(item.path) ? 'active' : ''}
              aria-current={isActive(item.path) ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a
            href="#/contact"
            className="btn-touch"
            onClick={(e) => handleLinkClick(e, '/contact')}
          >
            Contact Us <ArrowRight size={14} />
          </a>
          <button
            type="button"
            className={`burger${menuOpen ? ' open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
