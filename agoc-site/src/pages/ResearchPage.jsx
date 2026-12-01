import { ArrowRight, BookOpenCheck, Compass, Info } from 'lucide-react'
import { RESEARCH } from '../data/siteContent.js'
import { ResearchIcon } from '../components/DivisionIcon.jsx'

export default function ResearchPage({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">{RESEARCH.eyebrow}</span>
          <h1>{RESEARCH.headline}</h1>
          <p className="page-hero-lead">{RESEARCH.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">RESEARCH AGENDA</span>
          <h2 className="section-title">{RESEARCH.focusAreasTitle}</h2>
          <p className="section-sub">
            Our interdisciplinary research framework spans seven proposed priority domains connecting
            scientific inquiry with practical, real-world engineering.
          </p>

          <div className="research-grid">
            {RESEARCH.focusAreas.map((area, idx) => (
              <article key={area.title} className="research-card">
                <span className="research-card-icon">
                  <ResearchIcon index={idx} size={22} />
                </span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container two-col-cards">
          <article className="panel-card accent-top-navy">
            <span className="eyebrow">
              <Compass size={14} /> {RESEARCH.visionTitle.toUpperCase()}
            </span>
            <h2 className="section-title">{RESEARCH.visionTitle}</h2>
            <p className="lead-text">{RESEARCH.visionText}</p>
            <div className="action-row">
              <a href="#/careers" className="btn btn-navy" onClick={(e) => go(e, '/careers')}>
                Collaborate With Us <ArrowRight size={15} />
              </a>
            </div>
          </article>

          <article className="panel-card accent-top-red">
            <span className="eyebrow">
              <BookOpenCheck size={14} /> SCHOLARLY RECORD
            </span>
            <h2 className="section-title">{RESEARCH.publicationsTitle}</h2>
            <p className="body-text">{RESEARCH.publicationsText}</p>
            <div className="notice-banner subtle">
              <Info size={18} />
              <p>{RESEARCH.publicationsNote}</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
