import { Globe, Mail, MapPin, Phone, Printer } from 'lucide-react'
import logo from '../assets/img/eagle-logo.png'
import { COMPANY, DIVISIONS } from '../data/siteContent.js'
import './Footer.css'

const COMPANY_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'News & Insights', path: '/news' },
  { label: 'Careers & Collaborations', path: '/careers' },
]

const RESEARCH_LINKS = [
  { label: 'Research & Innovation', path: '/research' },
  { label: 'Research Focus Areas', path: '/research' },
  { label: 'Publications & Contributions', path: '/research' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Privacy Policy', path: '/privacy' },
]

export default function Footer({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <footer className="footer">
      <div className="footer-accent-bar" aria-hidden="true" />
      <div className="footer-inner">
        <div className="f-brand">
          <a href="#/" className="f-logo" onClick={(e) => go(e, '/')}>
            <img src={logo} alt={COMPANY.name} />
            <span>
              <b>{COMPANY.shortName}</b>
              <small>{COMPANY.subName}</small>
            </span>
          </a>
          <p className="f-slogan">{COMPANY.slogan}</p>
          <p className="f-desc">
            Advancing research, innovation, technology, and sustainable business growth across
            diverse industries from Chicago, Illinois.
          </p>
        </div>

        <div className="f-col">
          <h6>ORGANIZATION</h6>
          {COMPANY_LINKS.map((l) => (
            <a key={l.label} href={`#${l.path}`} onClick={(e) => go(e, l.path)}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="f-col">
          <h6>PROPOSED DIVISIONS</h6>
          {DIVISIONS.map((d) => (
            <a
              key={d.slug}
              href={`#/divisions/${d.slug}`}
              onClick={(e) => go(e, `/divisions/${d.slug}`)}
            >
              {d.title}
            </a>
          ))}
        </div>

        <div className="f-col">
          <h6>RESEARCH &amp; RESOURCES</h6>
          {RESEARCH_LINKS.map((l) => (
            <a key={l.label} href={`#${l.path}`} onClick={(e) => go(e, l.path)}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="f-col f-touch">
          <h6>CONTACT US</h6>
          <div className="f-touch-row">
            <span>
              <MapPin size={13} />
            </span>
            <em>
              {COMPANY.addressLine1}
              <br />
              {COMPANY.addressLine2}
            </em>
          </div>
          <div className="f-touch-row">
            <span>
              <Phone size={13} />
            </span>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </div>
          <div className="f-touch-row">
            <span>
              <Printer size={13} />
            </span>
            <span>Fax: {COMPANY.fax}</span>
          </div>
          <div className="f-touch-row">
            <span>
              <Mail size={13} />
            </span>
            <a href={COMPANY.emailHref}>{COMPANY.email}</a>
          </div>
          <div className="f-touch-row">
            <span>
              <Globe size={13} />
            </span>
            <a href={COMPANY.websiteHref} target="_blank" rel="noreferrer">
              {COMPANY.website}
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 {COMPANY.name} All Rights Reserved.</p>
        <div className="f-legal">
          <a href="#/privacy" onClick={(e) => go(e, '/privacy')}>
            Privacy Policy &amp; Data Notice
          </a>
          <span className="f-sep" aria-hidden="true" />
          <a href="#/contact" onClick={(e) => go(e, '/contact')}>
            Inquiries
          </a>
        </div>
      </div>
    </footer>
  )
}
