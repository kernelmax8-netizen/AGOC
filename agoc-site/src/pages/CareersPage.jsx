import { ArrowRight, Briefcase, GraduationCap, Handshake } from 'lucide-react'
import { CAREERS, RESEARCH } from '../data/siteContent.js'

const PATHWAY_ICONS = [
  <Briefcase key="b" size={22} />,
  <GraduationCap key="g" size={22} />,
  <Handshake key="h" size={22} />,
]

export default function CareersPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">{CAREERS.eyebrow}</span>
          <h1>{CAREERS.title}</h1>
          <p className="page-hero-lead">{CAREERS.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pathways-grid">
            {CAREERS.pathways.map((p, idx) => (
              <article key={p.title} className="pathway-card">
                <div className="pathway-top">
                  <span className="division-icon">{PATHWAY_ICONS[idx]}</span>
                  <span className="status-badge future">{p.badge}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <a
                  href="#/contact"
                  className="btn btn-navy"
                  onClick={(e) => go(e, '/contact')}
                >
                  Submit an Inquiry <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="advisers-card">
            <span className="mv-icon red">
              <Handshake size={22} />
            </span>
            <div>
              <span className="eyebrow">ACADEMIC &amp; INDUSTRY PARTNERSHIPS</span>
              <h3>{RESEARCH.visionTitle}</h3>
              <p className="body-text">{RESEARCH.visionText}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
