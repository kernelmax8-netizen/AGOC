import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react'
import { DIVISIONS, DIVISIONS_NOTE } from '../data/siteContent.js'
import { DIVISION_IMAGES } from '../data/media.js'
import { DivisionIcon } from '../components/DivisionIcon.jsx'
import PhotoCard from '../components/PhotoCard.jsx'
import Reveal from '../components/Reveal.jsx'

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

        <Reveal as="section" className="section">
          <div className="container">
            <figure className="division-banner">
              <img
                src={DIVISION_IMAGES[division.slug].src}
                alt={DIVISION_IMAGES[division.slug].alt}
                width={1200}
                height={675}
                decoding="async"
              />
            </figure>
            <div className="detail-layout">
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
          </div>
        </Reveal>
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

      <Reveal as="section" className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} />
            <p>{DIVISIONS_NOTE}</p>
          </div>

          <div className="divisions-grid divisions-grid-large reveal-stagger">
            {DIVISIONS.map((div) => {
              const photo = DIVISION_IMAGES[div.slug]
              return (
                <PhotoCard
                  key={div.slug}
                  image={photo.src}
                  alt={photo.alt}
                  title={div.title}
                  summary={div.summary}
                  href={`/divisions/${div.slug}`}
                  onNavigate={onNavigate}
                  icon={<DivisionIcon slug={div.slug} size={18} />}
                  badge={div.status}
                  badgeTone={div.slug === 'research-development' ? 'flagship' : 'future'}
                  points={div.focusPoints}
                  linkLabel="View Division Page"
                />
              )
            })}
          </div>
        </div>
      </Reveal>
    </div>
  )
}
