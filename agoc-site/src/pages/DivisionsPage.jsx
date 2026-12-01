import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react'
import { DIVISIONS, DIVISIONS_NOTE } from '../data/siteContent.js'
import { DivisionIcon } from '../components/DivisionIcon.jsx'

export default function DivisionsPage({ slug, onNavigate }) {
  const go = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  if (slug) {
    const division = DIVISIONS.find((d) => d.slug === slug)
    if (!division) {
      return (
        <div className="subpage">
          <section className="page-hero">
            <div className="container">
              <span className="eyebrow gold">OUR DIVISIONS</span>
              <h1>Division Not Found</h1>
              <p className="page-hero-lead">
                The requested division page could not be found. Browse all seven proposed core
                divisions below.
              </p>
              <div className="action-row">
                <a href="#/divisions" className="btn btn-gold" onClick={(e) => go(e, '/divisions')}>
                  <ArrowLeft size={15} /> Back to All Divisions
                </a>
              </div>
            </div>
          </section>
        </div>
      )
    }

    const otherDivisions = DIVISIONS.filter((d) => d.slug !== division.slug)

    return (
      <div className="subpage">
        <section className="page-hero">
          <div className="container">
            <a
              href="#/divisions"
              className="back-link light"
              onClick={(e) => go(e, '/divisions')}
            >
              <ArrowLeft size={15} /> All Seven Core Divisions
            </a>
            <div className="hero-badge-row">
              <span
                className={`status-badge ${
                  division.slug === 'research-development' ? 'flagship' : 'future-light'
                }`}
              >
                {division.status}
              </span>
            </div>
            <h1>{division.title}</h1>
            <p className="page-hero-lead">{division.summary}</p>
          </div>
        </section>

        <section className="section">
          <div className="container detail-layout">
            <div className="detail-main">
              <div className="notice-banner">
                <Info size={18} />
                <p>{DIVISIONS_NOTE}</p>
              </div>

              <span className="eyebrow">DIVISION OVERVIEW</span>
              <h2 className="section-title">Scope &amp; Proposed Focus</h2>
              <p className="lead-text">{division.overview}</p>

              <h3 className="sub-heading">Key Focus Areas</h3>
              <ul className="check-list">
                {division.focusPoints.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={18} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {division.relatedResearch?.length > 0 && (
                <>
                  <h3 className="sub-heading">Aligned Research Priorities</h3>
                  <div className="chip-list">
                    {division.relatedResearch.map((r) => (
                      <a
                        key={r}
                        href="#/research"
                        className="chip interactive"
                        onClick={(e) => go(e, '/research')}
                      >
                        {r}
                      </a>
                    ))}
                  </div>
                </>
              )}

              <div className="action-row">
                <a
                  href="#/contact"
                  className="btn btn-navy"
                  onClick={(e) => go(e, '/contact')}
                >
                  Inquire About This Division <ArrowRight size={15} />
                </a>
                <a
                  href="#/research"
                  className="btn btn-outline"
                  onClick={(e) => go(e, '/research')}
                >
                  Explore Research &amp; Innovation
                </a>
              </div>
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-card">
                <h4>Other Core Divisions</h4>
                <div className="sidebar-links">
                  {otherDivisions.map((d) => (
                    <a
                      key={d.slug}
                      href={`#/divisions/${d.slug}`}
                      onClick={(e) => go(e, `/divisions/${d.slug}`)}
                    >
                      <DivisionIcon slug={d.slug} size={16} />
                      <span>{d.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="subpage">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">OUR SEVEN CORE DIVISIONS</span>
          <h1>Multidisciplinary Sectors &amp; Research</h1>
          <p className="page-hero-lead">
            American Group of Companies, Inc. envisions seven interconnected business and research
            areas designed to advance innovation, technology, and sustainable economic growth.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} />
            <p>{DIVISIONS_NOTE}</p>
          </div>

          <div className="divisions-grid divisions-grid-large">
            {DIVISIONS.map((div) => (
              <article key={div.slug} className="division-card">
                <div className="division-card-top">
                  <span className="division-icon">
                    <DivisionIcon slug={div.slug} size={22} />
                  </span>
                  <span
                    className={`status-badge ${
                      div.slug === 'research-development' ? 'flagship' : 'future'
                    }`}
                  >
                    {div.status}
                  </span>
                </div>
                <h3>{div.title}</h3>
                <p>{div.summary}</p>
                <ul className="mini-bullets">
                  {div.focusPoints.map((fp) => (
                    <li key={fp}>{fp}</li>
                  ))}
                </ul>
                <a
                  href={`#/divisions/${div.slug}`}
                  className="text-link"
                  onClick={(e) => go(e, `/divisions/${div.slug}`)}
                >
                  View Division Page <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
